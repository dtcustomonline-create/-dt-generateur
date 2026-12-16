import { useEffect, useRef, useState } from 'react';

type DeckId = 'A' | 'B';
type DeckState = { name: string; playing: boolean; volume: number; pitch: number; bpm: number; baseBpm: number; range: number; low: number; mid: number; high: number; progress: number; cue: number };const startDeck = (bpm: number): DeckState => ({ name: 'Aucun MP3 chargé', playing: false, volume: 85, pitch: 0, bpm, baseBpm: bpm, range: 8, low: 0, mid: 0, high: 0, progress: 0, cue: 0 });
export default function Mixer() {
  const [decks, setDecks] = useState<Record<DeckId, DeckState>>({ A: startDeck(122), B: startDeck(126) });
  const [cross, setCross] = useState(50);
  const [echo, setEcho] = useState(false);
  const [filterOn, setFilterOn] = useState(false);
  const [micOn, setMicOn] = useState(false);
  const [voiceVol, setVoiceVol] = useState(90);
  const [voiceFx, setVoiceFx] = useState('normale');
  const [recording, setRecording] = useState(false);
  const [recUrl, setRecUrl] = useState('');
  const [message, setMessage] = useState('Charge un MP3 sur chaque platine pour commencer.');
  const [loops, setLoops] = useState<Record<DeckId, { beats: number; start: number; end: number }>>({ A: { beats: 0, start: 0, end: 0 }, B: { beats: 0, start: 0, end: 0 } });
  const audioRefs = useRef<Record<DeckId, HTMLAudioElement | null>>({ A: null, B: null });
  const ctxRef = useRef<AudioContext | null>(null);
  
  const masterRef = useRef<GainNode | null>(null);
  const recDestRef = useRef<MediaStreamAudioDestinationNode | null>(null);
  const deckGainRef = useRef<Partial<Record<DeckId, GainNode>>>({});
  const crossGainRef = useRef<Partial<Record<DeckId, GainNode>>>({});
  const eqRef = useRef<Partial<Record<DeckId, BiquadFilterNode[]>>>({});
  const echoGainRef = useRef<GainNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const micGainRef = useRef<GainNode | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const scratchRef = useRef<{ deck: DeckId; angle: number; wasPlaying: boolean } | null>(null);

  const setDeck = (id: DeckId, patch: Partial<DeckState>) => setDecks((d) => ({ ...d, [id]: { ...d[id], ...patch } }));

  const ensureAudio = () => {
    if (ctxRef.current) { void ctxRef.current.resume(); return ctxRef.current; }
    const ctx = new AudioContext();
    const master = ctx.createGain(); master.gain.value = 0.9;
    const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 18000;
    const recDest = ctx.createMediaStreamDestination();
    master.connect(filter); filter.connect(ctx.destination); filter.connect(recDest);
    const delay = ctx.createDelay(1); delay.delayTime.value = 0.32;
    const feedback = ctx.createGain(); feedback.gain.value = 0.35;
    const echoGain = ctx.createGain(); echoGain.gain.value = 0;
    master.connect(delay); delay.connect(feedback); feedback.connect(delay); delay.connect(echoGain); echoGain.connect(filter);
    ctxRef.current = ctx; masterRef.current = master; recDestRef.current = recDest; echoGainRef.current = echoGain; filterRef.current = filter;
    (['A', 'B'] as DeckId[]).forEach((id) => {
      const el = audioRefs.current[id]; if (!el) return;
      const source = ctx.createMediaElementSource(el);
      const low = ctx.createBiquadFilter(); low.type = 'lowshelf'; low.frequency.value = 200;
      const mid = ctx.createBiquadFilter(); mid.type = 'peaking'; mid.frequency.value = 1000;
      const high = ctx.createBiquadFilter(); high.type = 'highshelf'; high.frequency.value = 4000;
      const gain = ctx.createGain(); const crossGain = ctx.createGain();
      source.connect(low); low.connect(mid); mid.connect(high); high.connect(gain); gain.connect(crossGain); crossGain.connect(master);
      deckGainRef.current[id] = gain; crossGainRef.current[id] = crossGain; eqRef.current[id] = [low, mid, high];
    });
    return ctx;
  };

  useEffect(() => {
    const a = Math.cos((cross / 100) * Math.PI * 0.5); const b = Math.cos(((100 - cross) / 100) * Math.PI * 0.5);
    if (crossGainRef.current.A) crossGainRef.current.A.gain.value = a;
    if (crossGainRef.current.B) crossGainRef.current.B.gain.value = b;
  }, [cross]);

  useEffect(() => { if (echoGainRef.current) echoGainRef.current.gain.value = echo ? 0.45 : 0; }, [echo]);
  useEffect(() => { if (filterRef.current) filterRef.current.frequency.value = filterOn ? 900 : 18000; }, [filterOn]);
  useEffect(() => { if (micGainRef.current) micGainRef.current.gain.value = voiceVol / 100; }, [voiceVol]);

  const loadFile = (id: DeckId, file: File | undefined) => {
    if (!file) return; ensureAudio();
    const el = audioRefs.current[id]; if (!el) return;
    el.src = URL.createObjectURL(file); el.load();
    setDeck(id, { name: file.name, playing: false, progress: 0, cue: 0 });
    setMessage('MP3 chargé sur la platine ' + id + ' : ' + file.name);
  };

  const togglePlay = async (id: DeckId) => {
    ensureAudio(); const el = audioRefs.current[id]; if (!el || !el.src) { setMessage('Charge d abord un MP3 sur la platine ' + id + '.'); return; }
    if (el.paused) { await el.play(); setDeck(id, { playing: true }); } else { el.pause(); setDeck(id, { playing: false }); }
  };

  const cue = (id: DeckId) => { ensureAudio(); const el = audioRefs.current[id]; if (!el || !el.src) { setMessage('Charge d abord un MP3 sur la platine ' + id + ' pour le CUE.'); return; } if (!el.paused) { el.pause(); el.currentTime = decks[id].cue; setDeck(id, { playing: false, progress: el.duration ? (decks[id].cue / el.duration) * 100 : 0 }); setMessage('CUE platine ' + id + ' : retour à ' + decks[id].cue.toFixed(1) + ' s, en pause.'); } else if (Math.abs(el.currentTime - decks[id].cue) > 0.05) { setDeck(id, { cue: el.currentTime }); setMessage('CUE platine ' + id + ' posé à ' + el.currentTime.toFixed(1) + ' s. Rappuie sur CUE pour partir de là.'); } else { void el.play(); setDeck(id, { playing: true }); setMessage('CUE platine ' + id + ' : lecture depuis ' + decks[id].cue.toFixed(1) + ' s.'); } };
  const changeVolume = (id: DeckId, v: number) => { setDeck(id, { volume: v }); if (deckGainRef.current[id]) deckGainRef.current[id]!.gain.value = v / 100; };
  const changePitch = (id: DeckId, v: number) => { const bpm = decks[id].baseBpm * (1 + v / 100); setDeck(id, { pitch: v, bpm }); const el = audioRefs.current[id]; if (el) el.playbackRate = 1 + v / 100; };
  const changeEq = (id: DeckId, index: number, v: number) => { const keys = ['low', 'mid', 'high'] as const; setDeck(id, { [keys[index]]: v }); const eq = eqRef.current[id]; if (eq) eq[index].gain.value = v; };
  const sync = () => { const bpm = decks.A.bpm; const pitch = (bpm / decks.B.baseBpm - 1) * 100; const range = Math.abs(pitch) <= 8 ? 8 : Math.abs(pitch) <= 10 ? 10 : Math.abs(pitch) <= 20 ? 20 : 100; setDeck('B', { bpm, pitch, range }); const el = audioRefs.current.B; if (el) el.playbackRate = bpm / decks.B.baseBpm; setMessage('SYNC : platine B calée sur ' + bpm.toFixed(1) + ' BPM, pitch ' + pitch.toFixed(1) + ' %.'); };   
  const changeBpm = (id: DeckId, delta: number) => { const bpm = Math.max(40, Math.min(300, decks[id].bpm + delta)); const pitch = (bpm / decks[id].baseBpm - 1) * 100; const range = Math.abs(pitch) <= 8 ? 8 : Math.abs(pitch) <= 10 ? 10 : Math.abs(pitch) <= 20 ? 20 : 100; setDeck(id, { bpm, pitch, range }); const el = audioRefs.current[id]; if (el) el.playbackRate = bpm / decks[id].baseBpm; };
  const setLoop = (id: DeckId, beats: number) => { const el = audioRefs.current[id]; if (!el || !el.src) { setMessage('Charge d abord un MP3 sur la platine ' + id + ' pour la boucle.'); return; } if (loops[id].beats === beats) { setLoops((l) => ({ ...l, [id]: { beats: 0, start: 0, end: 0 } })); setMessage('Boucle platine ' + id + ' enlevée.'); return; } const start = el.currentTime; const end = start + beats * 60 / decks[id].bpm; setLoops((l) => ({ ...l, [id]: { beats, start, end } })); setMessage('Boucle ' + beats + ' temps platine ' + id + ' à ' + decks[id].bpm.toFixed(1) + ' BPM. Rappuie sur ' + beats + ' pour l enlever.'); };
  const scratchStart = (id: DeckId, e: React.PointerEvent<HTMLDivElement>) => {
    ensureAudio(); const el = audioRefs.current[id]; if (!el || !el.src) return;
    const r = e.currentTarget.getBoundingClientRect(); const angle = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
    scratchRef.current = { deck: id, angle, wasPlaying: !el.paused }; el.pause(); e.currentTarget.setPointerCapture(e.pointerId);
  };
  const scratchMove = (id: DeckId, e: React.PointerEvent<HTMLDivElement>) => {
    const s = scratchRef.current; const el = audioRefs.current[id]; if (!s || s.deck !== id || !el) return;
    const r = e.currentTarget.getBoundingClientRect(); const angle = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
    let delta = angle - s.angle; if (delta > Math.PI) delta -= Math.PI * 2; if (delta < -Math.PI) delta += Math.PI * 2;
    el.currentTime = Math.max(0, Math.min(el.duration || 0, el.currentTime + delta * 0.45)); s.angle = angle;
  };
  const scratchEnd = (id: DeckId) => { const s = scratchRef.current; const el = audioRefs.current[id]; scratchRef.current = null; if (s && s.wasPlaying && el) void el.play(); };

  const djSound = (kind: string) => {
    const ctx = ensureAudio(); const master = masterRef.current; if (!master) return;
    const osc = ctx.createOscillator(); const gain = ctx.createGain(); osc.connect(gain); gain.connect(master);
    const t = ctx.currentTime; gain.gain.setValueAtTime(0.22, t); gain.gain.exponentialRampToValueAtTime(0.001, t + 1.1);
    if (kind === 'sirene') { osc.frequency.setValueAtTime(700, t); osc.frequency.linearRampToValueAtTime(1400, t + 0.5); osc.frequency.linearRampToValueAtTime(700, t + 1); }
    else if (kind === 'laser') { osc.frequency.setValueAtTime(1600, t); osc.frequency.exponentialRampToValueAtTime(180, t + 0.7); }
    else if (kind === 'horn') { osc.type = 'sawtooth'; osc.frequency.value = 370; }
    else { osc.type = 'square'; osc.frequency.setValueAtTime(900, t); osc.frequency.linearRampToValueAtTime(300, t + 0.35); }
    osc.start(t); osc.stop(t + 1.15);
  };

  const toggleMic = async () => {
    const ctx = ensureAudio(); const master = masterRef.current; if (!master) return;
    if (micOn) { micStreamRef.current?.getTracks().forEach((track) => track.stop()); micStreamRef.current = null; setMicOn(false); if (masterRef.current) masterRef.current.gain.value = 0.9; setMessage('Micro coupé, musique remontée.'); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      const source = ctx.createMediaStreamSource(stream);
      const voiceFilter = ctx.createBiquadFilter(); voiceFilter.type = voiceFx === 'grave' ? 'lowpass' : voiceFx === 'aigue' ? 'highpass' : 'allpass'; voiceFilter.frequency.value = voiceFx === 'grave' ? 900 : voiceFx === 'aigue' ? 1200 : 1000;
      const gain = ctx.createGain(); gain.gain.value = voiceVol / 100;
      source.connect(voiceFilter); voiceFilter.connect(gain); gain.connect(master);
      micStreamRef.current = stream; micGainRef.current = gain; master.gain.value = 0.45; setMicOn(true);
      setMessage('Micro ON : parle pendant le mix, ta voix est dans le REC. Casque recommandé.');
    } catch { setMessage('Micro refusé ou bloqué : autorise le micro dans le navigateur.'); }
  };

  const toggleRec = () => {
    ensureAudio(); const dest = recDestRef.current; if (!dest) return;
    if (recording) { recorderRef.current?.stop(); setRecording(false); return; }
    chunksRef.current = []; setRecUrl('');
    const recorder = new MediaRecorder(dest.stream);
    recorder.ondataavailable = (e) => { if (e.data.size) chunksRef.current.push(e.data); };
    recorder.onstop = () => { const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' }); setRecUrl(URL.createObjectURL(blob)); setMessage('Mix enregistré avec musique, effets et voix. Tu peux le télécharger.'); };
    recorderRef.current = recorder; recorder.start(); setRecording(true); setMessage('REC en cours : mixe et parle, tout est enregistré.');
  };

  const deckCard = (id: DeckId) => {
    const d = decks[id]; const color = id === 'A' ? '#22d3ee' : '#fb2c5d';
    return (
      <section style={{ background: '#151d2e', border: '1px solid #334155', borderRadius: 24, padding: 18, flex: 1, minWidth: 270 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}><strong style={{ color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{d.name}</strong><strong style={{ color }}>{d.bpm.toFixed(1)} BPM</strong></div>
        <label style={{ display: 'block', margin: '14px 0', background: '#0b1220', color: '#facc15', border: '1px dashed ' + color, borderRadius: 14, padding: 12, textAlign: 'center', cursor: 'pointer', fontWeight: 700 }}>Importer MP3 platine {id}<input type="file" accept="audio/*,.mp3" style={{ display: 'none' }} onChange={(e) => loadFile(id, e.target.files?.[0])} /></label>
        <div onPointerDown={(e) => scratchStart(id, e)} onPointerMove={(e) => scratchMove(id, e)} onPointerUp={() => scratchEnd(id)} style={{ width: 220, height: 220, maxWidth: '80vw', aspectRatio: '1', margin: '10px auto', borderRadius: '50%', background: 'radial-gradient(circle, ' + color + ' 0 18%, #111 19% 68%, #27272a 69% 72%, #09090b 73%)', boxShadow: '0 0 35px ' + color, display: 'grid', placeItems: 'center', touchAction: 'none', cursor: 'grab', animation: d.playing ? 'dtspin 1.8s linear infinite' : 'none' }}><span style={{ fontSize: 54, fontWeight: 900, color: '#000' }}>{id}</span></div>
        <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: 13 }}>Attrape le disque pour scratcher</p>
        <input type="range" min={0} max={100} value={d.progress} style={{ width: '100%', accentColor: color }} onChange={(e) => { const el = audioRefs.current[id]; if (el && el.duration) el.currentTime = (Number(e.target.value) / 100) * el.duration; }} />
        <div style={{ display: 'flex', gap: 10 }}><button onClick={() => void togglePlay(id)} style={{ flex: 1, background: color, border: 0, borderRadius: 14, padding: 15, fontWeight: 900, fontSize: 18 }}>{d.playing ? '❚❚ PAUSE' : '▶ PLAY'}</button><button onClick={() => cue(id)} style={{ flex: 1, background: '#334155', color: '#fff', border: 0, borderRadius: 14, padding: 15, fontWeight: 900 }}>CUE</button></div>
        <p style={{ color: '#94a3b8', fontSize: 12 }}>VOLUME {d.volume} %</p><input type="range" min={0} max={100} value={d.volume} style={{ width: '100%', accentColor: color }} onChange={(e) => changeVolume(id, Number(e.target.value))} />
                <p style={{ color: '#94a3b8', fontSize: 12 }}>PITCH {d.pitch.toFixed(1)} % · {d.bpm.toFixed(1)} BPM · plage ±{d.range}</p><input type="range" min={-d.range} max={d.range} step={d.range === 100 ? 0.5 : 0.1} value={d.pitch} style={{ width: '100%', accentColor: color }} onChange={(e) => changePitch(id, Number(e.target.value))} /><div style={{ display: 'flex', gap: 8, margin: '6px 0 10px' }}>{[8, 10, 20, 100].map((r) => (<button key={r} onClick={() => { setDeck(id, { range: r }); if (Math.abs(d.pitch) > r) changePitch(id, Math.sign(d.pitch) * r); }} style={{ flex: 1, padding: 10, borderRadius: 10, border: 0, fontWeight: 900, background: d.range === r ? color : '#263449', color: d.range === r ? '#000' : '#fff' }}>{r}</button>))}</div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}><button onClick={() => changeBpm(id, -1)} style={{ flex: 1, padding: 10, borderRadius: 10 }}>BPM -</button><button onClick={() => changeBpm(id, 1)} style={{ flex: 1, padding: 10, borderRadius: 10 }}>BPM +</button></div>
        {(['AIGUS', 'MÉDIUMS', 'BASSES'] as const).map((label, i) => (<div key={label}><p style={{ color: '#94a3b8', fontSize: 12, margin: '10px 0 2px' }}>{label}</p><input type="range" min={-15} max={15} value={[d.high, d.mid, d.low][i]} style={{ width: '100%', accentColor: '#e5e7eb' }} onChange={(e) => changeEq(id, [2, 1, 0][i], Number(e.target.value))} /></div>))}        <audio ref={(el) => { audioRefs.current[id] = el; }} preload="auto" onTimeUpdate={(e) => { const el = e.currentTarget; if (el.duration) setDeck(id, { progress: (el.currentTime / el.duration) * 100 }); }} onEnded={() => setDeck(id, { playing: false })} />
         <audio ref={(el) => { audioRefs.current[id] = el; }} preload="auto" onTimeUpdate={(e) => { const el = e.currentTarget; const loop = loops[id]; if (loop.beats && el.currentTime >= loop.end) el.currentTime = loop.start; if (el.duration) setDeck(id, { progress: (el.currentTime / el.duration) * 100 }); }} onEnded={() => setDeck(id, { playing: false })} />S   );
  };

  return (
    <div style={{ background: '#070d1a', color: '#fff', borderRadius: 24, padding: 18 }}>
      <style>{'@keyframes dtspin{to{transform:rotate(360deg)}}'}</style>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
        <h2 style={{ margin: 0, fontSize: 30 }}>DT-Création <span style={{ color: '#facc15' }}>Studio Mixage</span></h2>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}><button onClick={toggleRec} style={{ background: recording ? '#dc2626' : '#1e293b', color: '#fff', border: 0, borderRadius: 999, padding: '12px 18px', fontWeight: 900 }}>● {recording ? 'STOP REC' : 'REC'}</button>{recUrl ? <a href={recUrl} download="dt-creation-mix.webm" style={{ background: '#facc15', color: '#000', borderRadius: 999, padding: '12px 18px', fontWeight: 900, textDecoration: 'none' }}>Télécharger mon mix</a> : <span style={{ background: '#854d0e', color: '#fef3c7', borderRadius: 999, padding: '12px 18px', fontWeight: 900 }}>Télécharger mon mix</span>}</div>
      </div>
      <p style={{ color: '#cbd5e1' }}>{message}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'stretch' }}>
        {deckCard('A')}
        <section style={{ background: '#151d2e', border: '1px solid #334155', borderRadius: 24, padding: 18, flex: 1, minWidth: 270 }}>
          <p style={{ color: '#94a3b8', letterSpacing: 2, fontSize: 12 }}>EFFETS SUR LA MUSIQUE</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 9 }}>
            <button onClick={() => setEcho(!echo)} style={{ padding: 14, borderRadius: 14, background: echo ? '#facc15' : '#263449', color: echo ? '#000' : '#fff', fontWeight: 800 }}>Écho</button>
            <button onClick={() => setFilterOn(!filterOn)} style={{ padding: 14, borderRadius: 14, background: filterOn ? '#facc15' : '#263449', color: filterOn ? '#000' : '#fff', fontWeight: 800 }}>Filtre</button>
            <button onClick={() => { setEcho(false); setFilterOn(false); }} style={{ padding: 14, borderRadius: 14, background: '#450a0a', color: '#fda4af', fontWeight: 800 }}>Tout couper</button>
          </div>
          <p style={{ color: '#94a3b8', letterSpacing: 2, fontSize: 12, marginTop: 22 }}>SONS DJ : UN APPUI, UN SON</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9 }}>
            {['sirene', 'horn', 'laser', 'scratch'].map((kind) => <button key={kind} onClick={() => djSound(kind)} style={{ padding: 14, borderRadius: 14, background: '#263449', color: '#facc15', fontWeight: 900 }}>{kind === 'sirene' ? 'Sirène' : kind === 'horn' ? 'Air horn' : kind === 'laser' ? 'Laser' : 'Scratch'}</button>)}
          </div>
          <button onClick={sync} style={{ width: '100%', marginTop: 22, padding: 15, borderRadius: 14, border: 0, background: '#facc15', color: '#000', fontWeight: 900 }}>SYNC B sur A</button>
          <p style={{ color: '#94a3b8', letterSpacing: 2, fontSize: 12, marginTop: 26 }}>CROSSFADER · LES DEUX PLATINES</p>
          <input type="range" min={0} max={100} value={cross} onChange={(e) => setCross(Number(e.target.value))} style={{ width: '100%', height: 34, accentColor: '#facc15' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><strong style={{ color: '#22d3ee' }}>A</strong><strong style={{ color: '#fb2c5d' }}>B</strong></div>
          <p style={{ color: '#94a3b8', letterSpacing: 2, fontSize: 12, marginTop: 26 }}>VOIX DJ · PARLER PENDANT LE MIX</p>
          <button onClick={() => void toggleMic()} style={{ width: '100%', padding: 16, borderRadius: 14, border: 0, background: micOn ? '#dc2626' : '#16a34a', color: '#fff', fontWeight: 900, fontSize: 17 }}>{micOn ? 'MICRO ON · COUPER' : 'MICRO OFF · PARLER'}</button>
          <p style={{ color: '#94a3b8', fontSize: 12 }}>VOLUME VOIX {voiceVol} % · musique baissée automatiquement quand le micro est ON</p>
          <input type="range" min={0} max={150} value={voiceVol} onChange={(e) => setVoiceVol(Number(e.target.value))} style={{ width: '100%', accentColor: '#22c55e' }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>{['normale', 'grave', 'aigue'].map((fx) => <button key={fx} onClick={() => setVoiceFx(fx)} style={{ padding: 11, borderRadius: 12, background: voiceFx === fx ? '#facc15' : '#263449', color: voiceFx === fx ? '#000' : '#fff', fontWeight: 800 }}>Voix {fx}</button>)}</div>
          <p style={{ color: '#94a3b8', fontSize: 13 }}>Casque recommandé pour éviter le sifflement du micro. Ta voix passe dans le mix et dans le REC.</p>
        </section>
        {deckCard('B')}
      </div>
    </div>
  );
}
