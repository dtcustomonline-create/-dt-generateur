import './index.css';
import refBgUrl from './assets/539a8dbf8cd2c9c3-Gemini_Generated_Image_1c6zr91c6zr91c6z.jpeg';
import logoUrl from './assets/963d6e2f381bc426-logo_DT_cr_ation.jpg';
import rockBgUrl from './assets/c9e8b3d03ee33a28-image_20261214_130850.webp';
import hipHopBgUrl from './assets/fa4843f4c90b59e5-image_20261214_131314.webp';
import afrobeatBgUrl from './assets/e41deb9b48c482fd-image_20261214_131729.webp';
import electroBgUrl from './assets/ba6e5c48cc41beea-image_20261214_132112.webp';
import classiqueBgUrl from './assets/5bb8fcac258c3790-image_20261214_132323.webp';
import jazzBgUrl from './assets/ceb11cf4564f5ad5-image_20261214_132542.webp';
import loveBgUrl from './assets/462cd63a8b317124-image_20261214_132917.webp';
import gypsyBgUrl from './assets/ee81427d44d60e19-image_20261214_133220.webp';
import reggaeBgUrl from './assets/6e96e79b16c0e5dc-image_20261214_133523.webp';

import comptinesBgUrl from './assets/85bc1dbb5d379c57-image_20261214_134128.webp';
import flamencoBgUrl from './assets/0fa38eb0cf7e8b7c-image_20261214_134442.webp';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Download, Trash2, Maximize2, X, Save, Upload, AlertTriangle, FileUp, Type, Palette, Sparkles, Image as ImageIcon, Expand, ShoppingBag } from 'lucide-react';
import Mixer from './Mixer';
type StyleKey = 'ROCK' | 'HIP HOP' | 'AFROBEAT' | 'ELECTRO' | 'CLASSIQUE' | 'JAZZ' | 'LOVE' | 'GYPSY' | 'REGGAE' | 'COMPTINES' | 'FLAMENCO';
type FormatKey = '9:16' | '1:1' | '16:9';
type ToolTab = 'FICHIER' | 'TEXTE' | 'DESIGN' | 'PARTICULES' | 'LOGO' | 'FORMAT' | 'BOUTIQUE';
type ParticleKey = 'NOTES' | 'FEUILLES' | 'ETINCELLES' | 'COEURS' | 'AUCUNE' | 'FEU' | 'PAILLETTES' | 'SOLEIL' | 'LASERS' | 'POUSSIERE_OR' | 'PLUIE_OR' | 'DIAMANTS' | 'PAPILLONS' | 'COEURS_DORES' | 'FLOCONS_3D' | 'PETALES_ROSES' | 'ETINCELLES_FEU' | 'BULLES_VIP' | 'ECLAIR_ROSE_VIP';
type PanelStyleKey = 'BOIS' | 'NEON' | 'BLANCHE' | 'AUTOCOLLANT' | 'BANDEAU' | 'SANS_FOND';
type TextPanel = { id: string; text: string; style: PanelStyleKey; color: string; size: number; rotation: number; x: number; y: number };
type FontKey = 'CLASSIQUE' | 'GRAS' | 'SERIF' | 'MANUSCRIT' | 'MANUSCRIT_DORES' | 'TROIS_D' | 'NEON' | 'RETRO' | 'ELEGANT' | 'STREET' | 'LUXE' | 'GOSPEL_FONT' | 'FUTUR';
type AnimatedBgKey = 'AUCUN' | 'LUMIERES_CHAUDES' | 'POUSSIERE_OR' | 'VAGUES' | 'FUMEE' | 'NEONS' | 'FEU' | 'PLUIE' | 'ETOILES';
type EqualizerKey = 'BARRES' | 'RONDES' | 'VAGUE' | 'CERCLE' | 'AUCUN';
type BarColorKey = 'OR' | 'BLEU' | 'ROUGE' | 'VIOLET_ROSE' | 'VERT' | 'ARC_EN_CIEL' | 'OR_ROUGE' | 'BLANC' | 'ROSE' | 'CYAN' | 'ORANGE' | 'JAUNE' | 'FEU' | 'NEON' | 'PASTEL' | 'OR_VERT' | 'BLEU_VIOLET' | 'MULTICOLORE' | 'JAUNE_ROUGE_VERT';
type TitleColorKey = 'OR' | 'BLANC' | 'NOIR' | 'BLEU' | 'ROUGE' | 'JAUNE' | 'VERT' | 'ROSE' | 'VIOLET';

type TrashKind = 'TITLE' | 'ARTIST' | 'VINYL' | 'BACKGROUND' | 'EQUALIZER' | 'PARTICLES';

function pseudo(i: number, seed: number) { const x = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453; return x - Math.floor(x); }

const DESIGNS: Record<StyleKey, { label: string; mood: string; desc: string; gradient: string; accent: string; accent2: string; explainer: string; particle: ParticleKey; barColor: BarColorKey; titleColor: TitleColorKey; artistColor: TitleColorKey; fontKey: FontKey; animatedBg: AnimatedBgKey; equalizer: EqualizerKey }> = {
  ROCK: { label: 'ROCK', mood: 'Scène de concert • guitare • fumée', desc: 'Noir + rouge feu, projecteurs, guitare, fumée, équalizer en flammes.', gradient: 'linear-gradient(135deg,#000000 0%,#4a0202 55%,#ff2d00 100%)', accent: '#ff2d00', accent2: '#ff7a00', explainer: 'ROCK : noir + rouge feu, équalizer en flammes, étincelles de feu', particle: 'FEU', barColor: 'OR_ROUGE', titleColor: 'BLANC', artistColor: 'OR', fontKey: 'GRAS', animatedBg: 'FUMEE', equalizer: 'BARRES' },
  'HIP HOP': { label: 'HIP HOP', mood: 'Club nuit urbain • graffitis • néons', desc: 'Noir + violet + or, graffitis, buildings, équalizer néon.', gradient: 'linear-gradient(135deg,#0a0a0a 0%,#2a0a4a 55%,#ffd400 100%)', accent: '#ff2bd6', accent2: '#00e5ff', explainer: 'HIP HOP : noir + violet + or, équalizer néon rose/cyan', particle: 'PAILLETTES', barColor: 'VIOLET_ROSE', titleColor: 'BLANC', artistColor: 'ROSE', fontKey: 'STREET', animatedBg: 'NEONS', equalizer: 'RONDES' },
  AFROBEAT: { label: 'AFROBEAT', mood: 'Chaleur africaine • soleil • percussions', desc: 'Orange + jaune + vert, soleil, motifs wax, poussière dorée.', gradient: 'linear-gradient(135deg,#ff7a00 0%,#ffd400 50%,#009b4d 100%)', accent: '#ffd400', accent2: '#ff7a00', explainer: 'AFROBEAT : orange + jaune + vert, soleil, poussière dorée', particle: 'SOLEIL', barColor: 'OR_ROUGE', titleColor: 'OR', artistColor: 'JAUNE', fontKey: 'MANUSCRIT_DORES', animatedBg: 'AUCUN', equalizer: 'BARRES' },
  ELECTRO: { label: 'ÉLECTRO', mood: 'Club électro • lasers • stroboscopes', desc: 'Bleu électrique + cyan néon, lasers, équalizer très vif.', gradient: 'linear-gradient(135deg,#030014 0%,#2a0a6a 55%,#00e5ff 100%)', accent: '#00e5ff', accent2: '#a855f7', explainer: 'ÉLECTRO : bleu + cyan néon, lasers, équalizer vif', particle: 'LASERS', barColor: 'BLEU', titleColor: 'BLANC', artistColor: 'BLEU', fontKey: 'NEON', animatedBg: 'NEONS', equalizer: 'VAGUE' },
  CLASSIQUE: { label: 'CLASSIQUE', mood: 'Grande salle dorée • rideaux velours bordeaux • lustres cristal', desc: 'Noir + or élégant, lustres, rideaux bordeaux, poussière d’or.', gradient: 'linear-gradient(135deg,#000000 0%,#1a1a1a 50%,#ffd400 100%)', accent: '#ffd400', accent2: '#fff3b0', explainer: 'CLASSIQUE : noir + or, équalizer doré élégant, poussière d’or', particle: 'POUSSIERE_OR', barColor: 'OR', titleColor: 'OR', artistColor: 'JAUNE', fontKey: 'ELEGANT', animatedBg: 'AUCUN', equalizer: 'BARRES' },
  JAZZ: { label: 'JAZZ', mood: 'Petit club intimiste • brique • lumière ambrée chaude', desc: 'Bleu nuit + bordeaux, saxophone doré, guirlandes chaudes.', gradient: 'linear-gradient(135deg,#050a2a 0%,#0b1a5e 50%,#7a0a12 100%)', accent: '#ffb200', accent2: '#2ea5ff', explainer: 'JAZZ : bleu nuit + bordeaux, équalizer ambre / or doux', particle: 'POUSSIERE_OR', barColor: 'OR', titleColor: 'OR', artistColor: 'JAUNE', fontKey: 'ELEGANT', animatedBg: 'AUCUN', equalizer: 'BARRES' },
  LOVE: { label: 'LOVE', mood: 'Scène bois romantique • pergola • roses • néons LOVE', desc: 'Rose + rouge, cœurs, pergola, roses, lumière douce.', gradient: 'linear-gradient(135deg,#ff5ea8 0%,#e11d2e 55%,#7a0a2e 100%)', accent: '#ff5ea8', accent2: '#ffd400', explainer: 'LOVE : rose + rouge, cœurs, équalizer doux et romantique', particle: 'COEURS', barColor: 'OR', titleColor: 'ROSE', artistColor: 'OR', fontKey: 'MANUSCRIT_DORES', animatedBg: 'AUCUN', equalizer: 'BARRES' },
  GYPSY: { label: 'GYPSY', mood: 'Roulotte bohème • nuit • guirlandes chaudes', desc: 'Violet + turquoise + or, motifs bohèmes, fanions colorés.', gradient: 'linear-gradient(135deg,#6b21a8 0%,#2dd4bf 50%,#ffd400 100%)', accent: '#ff7a00', accent2: '#ff2d55', explainer: 'GYPSY : violet + turquoise + or, équalizer chaud et festif', particle: 'ETINCELLES', barColor: 'OR_ROUGE', titleColor: 'OR', artistColor: 'JAUNE', fontKey: 'MANUSCRIT_DORES', animatedBg: 'LUMIERES_CHAUDES', equalizer: 'BARRES' },
  REGGAE: { label: 'REGGAE', mood: 'Cabane bambou tropicale • néons REGGAE • ONE LOVE', desc: 'Vert + jaune + rouge, soleil, palmiers, lumière ensoleillée.', gradient: 'linear-gradient(135deg,#009b4d 0%,#ffd400 50%,#e11d2e 100%)', accent: '#ffd400', accent2: '#009b4d', explainer: 'REGGAE : vert + jaune + rouge, équalizer festif et solaire', particle: 'ETINCELLES', barColor: 'OR_ROUGE', titleColor: 'BLANC', artistColor: 'OR', fontKey: 'MANUSCRIT_DORES', animatedBg: 'AUCUN', equalizer: 'BARRES' },

  COMPTINES: { label: 'COMPTINES', mood: 'Petite scène douce pour enfants • arc-en-ciel pastel • soleil souriant', desc: 'Ciel bleu + arc-en-ciel + nuages, couleurs douces, notes.', gradient: 'linear-gradient(135deg,#bfeaff 0%,#fff3b0 35%,#ff8ab8 70%,#a5e8a0 100%)', accent: '#ff5ea8', accent2: '#ffd400', explainer: 'COMPTINES : ciel bleu + arc-en-ciel, équalizer pastel joyeux', particle: 'NOTES', barColor: 'ARC_EN_CIEL', titleColor: 'BLANC', artistColor: 'JAUNE', fontKey: 'MANUSCRIT', animatedBg: 'AUCUN', equalizer: 'BARRES' },
  FLAMENCO: { label: 'FLAMENCO', mood: 'Petite scène tablao espagnol • briques • néons rouges', desc: 'Violet → rouge → orange, éventail, guitares, roses rouges.', gradient: 'linear-gradient(135deg,#2a0a4a 0%,#e11d2e 50%,#ff7a00 100%)', accent: '#ff2d00', accent2: '#ffd400', explainer: 'FLAMENCO : violet → rouge → orange, équalizer passionné', particle: 'ETINCELLES', barColor: 'OR_ROUGE', titleColor: 'BLANC', artistColor: 'OR', fontKey: 'MANUSCRIT_DORES', animatedBg: 'AUCUN', equalizer: 'BARRES' },
};
type DesignPalette = { bgFrom: string; bgTo: string; title: string; artist: string; accent: string; vinyl: string; eq1: string; eq2: string; particle: string };
const DESIGN_PALETTES: Record<StyleKey, DesignPalette> = {
  ROCK: { bgFrom: '#000000', bgTo: '#8B0000', title: '#FF2D2D', artist: '#FFFFFF', accent: '#FF2D00', vinyl: '#FF2D00', eq1: '#FF2D00', eq2: '#FFD400', particle: '#FF2D00' },
  'HIP HOP': { bgFrom: '#0A0A0A', bgTo: '#4B0082', title: '#FFD400', artist: '#FFFFFF', accent: '#FFD400', vinyl: '#FFD400', eq1: '#A855F7', eq2: '#FFD400', particle: '#FF2BD6' },
  AFROBEAT: { bgFrom: '#FF7A00', bgTo: '#009B4D', title: '#00C853', artist: '#FFD60A', accent: '#FFD400', vinyl: '#FFD400', eq1: '#FFD400', eq2: '#009B4D', particle: '#FFD400' },
  ELECTRO: { bgFrom: '#050A2A', bgTo: '#00E5FF', title: '#00E5FF', artist: '#FF2BD6', accent: '#00E5FF', vinyl: '#00E5FF', eq1: '#00E5FF', eq2: '#FF2BD6', particle: '#00E5FF' },
  CLASSIQUE: { bgFrom: '#F5E6C8', bgTo: '#0A0A0A', title: '#FFC107', artist: '#0A0A0A', accent: '#FFD400', vinyl: '#FFD400', eq1: '#FFD400', eq2: '#FFF3B0', particle: '#FFD400' },
  JAZZ: { bgFrom: '#050A2A', bgTo: '#B8860B', title: '#FFC107', artist: '#FFF3B0', accent: '#FFB200', vinyl: '#FFB200', eq1: '#FFB200', eq2: '#FFF3B0', particle: '#FFB200' },
  LOVE: { bgFrom: '#FF5EA8', bgTo: '#7A0A2E', title: '#FF2D78', artist: '#FFFFFF', accent: '#FF5EA8', vinyl: '#FF5EA8', eq1: '#FF5EA8', eq2: '#FFD400', particle: '#FF5EA8' },
  GYPSY: { bgFrom: '#6B21A8', bgTo: '#FF7A00', title: '#FF7A00', artist: '#FFD60A', accent: '#FF7A00', vinyl: '#FF7A00', eq1: '#FF7A00', eq2: '#FFD400', particle: '#FF7A00' },
  REGGAE: { bgFrom: '#009B4D', bgTo: '#E11D2E', title: '#00C853', artist: '#FF3B30', accent: '#FFD400', vinyl: '#FFD400', eq1: '#FFD400', eq2: '#E11D2E', particle: '#FFD400' },

  COMPTINES: { bgFrom: '#BFEAFF', bgTo: '#FF8AB8', title: '#FF5EA8', artist: '#2D9CDB', accent: '#FF5EA8', vinyl: '#FF5EA8', eq1: '#FF5EA8', eq2: '#FFD400', particle: '#FF5EA8' },
  FLAMENCO: { bgFrom: '#E11D2E', bgTo: '#FF7A00', title: '#FFD400', artist: '#FFFFFF', accent: '#FFD400', vinyl: '#FFD400', eq1: '#E11D2E', eq2: '#FFD400', particle: '#FFD400' },
};
const MES_DESIGNS: Array<{ key: StyleKey; label: string; gradient: string; desc: string }> = (Object.keys(DESIGNS) as StyleKey[]).map((k) => ({ key: k, label: DESIGNS[k].label, gradient: `linear-gradient(135deg,${DESIGN_PALETTES[k].bgFrom} 0%,${DESIGN_PALETTES[k].bgTo} 100%)`, desc: DESIGNS[k].desc }));
const LAYOUTS: Record<string, { label: string; short: string; desc: string }> = {
  VINYLE: { label: 'ROND VINYLE', short: 'VINYLE', desc: 'Vinyle qui tourne au centre' },
  PLEIN_ECRAN: { label: 'PLEIN ÉCRAN POCHETTE', short: 'PLEIN ÉCRAN', desc: 'Vinyle au centre, barres en bas — sans texte' },
  ROCK_DESIGN: { label: 'ROCK', short: 'ROCK', desc: 'Fond noir et rouge, guitare, flammes' },
  URBAIN_NEON: { label: 'URBAIN NÉON', short: 'URBAIN NÉON', desc: 'Ville la nuit, néons dorés' },
  AFROBEAT_DESIGN: { label: 'AFROBEAT', short: 'AFROBEAT', desc: 'Motifs et vagues dorées' },
  ELECTRO_DESIGN: { label: 'ÉLECTRO', short: 'ÉLECTRO', desc: 'Bleu nuit et violet néon, lasers' },
};
const PARTICLES: Record<ParticleKey, { label: string; desc: string; preview: string }> = {
  NOTES: { label: 'NOTES DE MUSIQUE', desc: 'Tombent vers le bas en tournant, reflet doré', preview: '♪ ♫' },
  FEUILLES: { label: "FEUILLES D'AUTOMNE", desc: 'Tombent vers le bas en virevoltant', preview: '🍂 🍁' },
  ETINCELLES: { label: 'ÉTINCELLES SIMPLES', desc: 'Petites étincelles dorées qui tombent', preview: '✦ ✧' },
  COEURS: { label: 'CŒURS ROUGES SIMPLES', desc: 'Cœurs rouges qui tombent en tournant', preview: '♥ ♥' },
  FEU: { label: 'ÉTINCELLES DE FEU', desc: 'Étincelles rouges / oranges qui montent — ROCK', preview: '🔥 ✦' },
  PAILLETTES: { label: 'PAILLETTES / ÉTOILES URBAINES', desc: 'Paillettes rose / cyan qui brillent — HIP HOP', preview: '✦ ★' },
  SOLEIL: { label: 'SOLEIL / POUSSIÈRE DORÉE', desc: 'Soleil et poussière dorée chaude — AFROBEAT', preview: '☀ ✦' },
  LASERS: { label: 'LASERS / POINTS NÉON', desc: 'Points néon bleu / cyan / magenta — ÉLECTRO', preview: '⚡ ✦' },
  POUSSIERE_OR: { label: 'POUSSIÈRE D’OR LENTE', desc: 'Poussière d’or lente — CLASSIQUE', preview: '✦ ✧' },
  AUCUNE: { label: 'AUCUNE', desc: 'Aucune particule, vidéo propre', preview: '—' },
  PLUIE_OR: { label: 'PLUIE D’OR', desc: 'Gouttes dorées qui tombent', preview: '✦' },
  DIAMANTS: { label: 'DIAMANTS', desc: 'Diamants brillants qui tombent', preview: '◆' },
  PAPILLONS: { label: 'PAPILLONS', desc: 'Papillons qui volent doucement', preview: '🦋' },
  COEURS_DORES: { label: 'CŒURS DORÉS', desc: 'Cœurs dorés qui tombent', preview: '♥' },
  FLOCONS_3D: { label: 'FLOCONS 3D', desc: 'Flocons qui tombent en tournant', preview: '❄' },
  PETALES_ROSES: { label: 'PÉTALES ROSES', desc: 'Pétales roses qui tombent', preview: '🌸' },
  ETINCELLES_FEU: { label: 'ÉTINCELLES DE FEU', desc: 'Étincelles chaudes qui tombent', preview: '✦' },
  BULLES_VIP: { label: 'BULLES', desc: 'Bulles brillantes qui tombent', preview: '○' },
  ECLAIR_ROSE_VIP: { label: 'ÉCLAIR ROSE', desc: 'Éclairs roses élégants', preview: '⚡' },
};
const PANEL_STYLES: Record<PanelStyleKey, { label: string; desc: string }> = {
  BOIS: { label: 'Panneau bois', desc: 'Fond marron bois, bordure, texte crème' },
  NEON: { label: 'Néon', desc: 'Texte lumineux, fond transparent, effet glow' },
  BLANCHE: { label: 'Pancarte blanche', desc: 'Fond blanc, bordure, comme une pancarte' },
  AUTOCOLLANT: { label: 'Autocollant', desc: 'Fond jaune, texte gras, coins arrondis' },
  BANDEAU: { label: 'Bandeau noir', desc: 'Fond noir, texte clair' },
  SANS_FOND: { label: 'Sans fond', desc: 'Juste le texte, comme EASY' },
};
const PANEL_COLORS: Array<{ label: string; hex: string }> = [
  { label: 'Blanc', hex: '#FFFFFF' },
  { label: 'Noir', hex: '#0A0A0A' },
  { label: 'Jaune', hex: '#FFD60A' },
  { label: 'Rouge', hex: '#FF3B30' },
  { label: 'Vert', hex: '#00C853' },
  { label: 'Rose', hex: '#FF5EA8' },
  { label: 'Bleu', hex: '#2D9CDB' },
];
// Section « Designs VIP » supprimée : aucun fond VIP n’est proposé ni appliqué.
// Les réglages sauvegardés qui contenaient un design VIP sont ramenés vers VINYLE au chargement.
const FONTS: Record<FontKey, { label: string; family: string; weight: number; style: string; effect: string }> = {
  CLASSIQUE: { label: 'CLASSIQUE', family: 'Arial, Helvetica, sans-serif', weight: 800, style: 'normal', effect: 'NONE' }, GRAS: { label: 'GRAS', family: "'Arial Black', Arial, sans-serif", weight: 900, style: 'normal', effect: 'NONE' }, SERIF: { label: 'SERIF', family: "Georgia, 'Times New Roman', serif", weight: 700, style: 'normal', effect: 'NONE' }, MANUSCRIT: { label: 'MANUSCRIT', family: "'Segoe Script', 'Comic Sans MS', cursive", weight: 700, style: 'normal', effect: 'NONE' }, MANUSCRIT_DORES: { label: 'MANUSCRIT DORÉ', family: "'Segoe Script', 'Comic Sans MS', cursive", weight: 700, style: 'normal', effect: 'GOLD' }, TROIS_D: { label: '3D', family: "'Arial Black', Arial, sans-serif", weight: 900, style: 'normal', effect: 'SHADOW_3D' }, NEON: { label: 'NÉON', family: "Verdana, Geneva, sans-serif", weight: 900, style: 'normal', effect: 'NEON' }, RETRO: { label: 'RÉTRO', family: "Impact, 'Arial Narrow Bold', sans-serif", weight: 700, style: 'normal', effect: 'NONE' }, ELEGANT: { label: 'ÉLÉGANT', family: "Georgia, 'Times New Roman', serif", weight: 700, style: 'italic', effect: 'NONE' }, STREET: { label: 'STREET', family: "'Comic Sans MS', 'Segoe Script', cursive", weight: 900, style: 'italic', effect: 'NONE' }, LUXE: { label: 'LUXE', family: "'Palatino Linotype', Palatino, serif", weight: 700, style: 'normal', effect: 'GOLD' }, GOSPEL_FONT: { label: 'GOSPEL', family: "'Book Antiqua', Georgia, serif", weight: 700, style: 'italic', effect: 'NONE' }, FUTUR: { label: 'FUTUR', family: "'Courier New', Courier, monospace", weight: 700, style: 'normal', effect: 'NONE' },
};
const ANIMATED_BGS: Record<AnimatedBgKey, { label: string; desc: string; preview: string }> = {
  AUCUN: { label: 'AUCUN', desc: 'Fond fixe, image brute', preview: '—' },
  LUMIERES_CHAUDES: { label: 'LUMIÈRES CHAUDES', desc: 'Halos dorés / oranges qui pulsent et se déplacent, comme des lanternes', preview: '🪔 ✦' },
  POUSSIERE_OR: { label: 'POUSSIÈRE DORÉE', desc: 'Petites particules dorées qui montent lentement et scintillent', preview: '✦ ✧' },
  VAGUES: { label: 'VAGUES', desc: '3 vagues larges superposées qui traversent l’aperçu de gauche à droite, en boucle', preview: '〰 〰' },
  FUMEE: { label: 'FUMÉE DORÉE', desc: 'Brume dorée chaude, lanternes bokeh et poussière d’or qui montent — ambiance gypsy dorée', preview: '🪔 ✦' },
  NEONS: { label: 'NÉONS', desc: 'Éclats néon qui clignotent doucement, lueurs roses / cyanes qui bougent', preview: '✦ ⚡' },
  FEU: { label: 'FEU', desc: 'Braises / étincelles orange / rouges qui montent, lueur de feu qui pulse en bas', preview: '🔥 ✦' },
  PLUIE: { label: 'PLUIE', desc: 'Gouttes qui tombent en continu + petits éclats sur le bas', preview: '💧' },
  ETOILES: { label: 'ÉTOILES', desc: 'Étoiles qui scintillent + étoiles filantes de temps en temps', preview: '★ ✨' },
};
const EQUALIZERS: Record<EqualizerKey, { label: string; desc: string }> = { BARRES: { label: 'BARRES', desc: 'Barres classiques qui montent' }, RONDES: { label: 'RONDES', desc: 'Barres arrondies brillantes' }, VAGUE: { label: 'VAGUE', desc: 'Vague qui suit la musique' }, CERCLE: { label: 'CERCLE', desc: 'Cercle autour du vinyle' }, AUCUN: { label: 'AUCUN', desc: 'Pas d’équalizeur' } };
const BAR_COLORS: Record<BarColorKey, { label: string; hex: string; hex2: string }> = { OR: { label: 'Or', hex: '#ffd400', hex2: '#fff3b0' }, BLEU: { label: 'Bleu', hex: '#2ea5ff', hex2: '#cfeeff' }, ROUGE: { label: 'Rouge', hex: '#ff2d55', hex2: '#ffb200' }, VIOLET_ROSE: { label: 'Violet / Rose', hex: '#a855f7', hex2: '#ff2bd6' }, VERT: { label: 'Vert', hex: '#00c853', hex2: '#b9f6ca' }, ARC_EN_CIEL: { label: 'Arc-en-ciel', hex: '#ff2d55', hex2: '#00e5ff' }, OR_ROUGE: { label: 'Or / Rouge', hex: '#ffd400', hex2: '#e11d2e' }, BLANC: { label: 'Blanc', hex: '#ffffff', hex2: '#e0e0e0' }, ROSE: { label: 'Rose', hex: '#ff5ea8', hex2: '#ffb3d9' }, CYAN: { label: 'Cyan', hex: '#00e5ff', hex2: '#7df9ff' }, ORANGE: { label: 'Orange', hex: '#ff7a00', hex2: '#ffb200' }, JAUNE: { label: 'Jaune', hex: '#ffd60a', hex2: '#fff176' }, FEU: { label: 'Feu', hex: '#ff2d00', hex2: '#ffd400' }, NEON: { label: 'Néon', hex: '#00e5ff', hex2: '#ff2bd6' }, PASTEL: { label: 'Pastel', hex: '#ffb3d9', hex2: '#a5d8ff' }, OR_VERT: { label: 'Or / Vert', hex: '#ffd400', hex2: '#00c853' }, BLEU_VIOLET: { label: 'Bleu / Violet', hex: '#2d9cdb', hex2: '#a855f7' }, MULTICOLORE: { label: 'Multicolore', hex: '#ff2d55', hex2: '#00e5ff' }, JAUNE_ROUGE_VERT: { label: 'Jaune Rouge Vert', hex: '#FFD400', hex2: '#FF1E1E' } };
// Chaque barre tire sa couleur du choix actif : un choix multicolore ne doit
// jamais retomber sur les deux seules couleurs eqHex1 / eqHex2.
const RAINBOW_COLORS = ['#ff2d55', '#ff7a00', '#ffd60a', '#00c853', '#00e5ff', '#2d9cdb', '#a855f7', '#ff5ea8'];
const PASTEL_COLORS = ['#ffb3d9', '#a5d8ff', '#b9f6ca', '#d8b4fe', '#ffe0b2', '#fff9c4'];
const MULTICOLOR_COLORS = ['#ff2d55', '#ff9500', '#ffcc00', '#34c759', '#00c7be', '#007aff', '#af52de', '#ff375f', '#ff6b00', '#00e5ff'];
const JAUNE_ROUGE_VERT_COLORS = ['#FFD400', '#FF1E1E', '#22D93A', '#FFD400', '#FF1E1E'];
const FEU_STOPS = ['#ff2d00', '#ff7a00', '#ffd400'];
const NEON_STOPS = ['#00e5ff', '#ff2bd6', '#e6ff00'];
function particleSpeedFactor(speed: number): number {
  const clamped = Math.min(100, Math.max(0, speed));
  // 50% = vitesse d'origine (facteur 1). 0% = presque immobile, 100% = très rapide.
  return 0.08 + (clamped / 100) * 1.84;
}
function particleGlyphFor(key: ParticleKey): string {
  if (key === 'NOTES') return '♪';
  if (key === 'FEUILLES') return '🍂';
  if (key === 'COEURS' || key === 'COEURS_DORES') return '♥';
  if (key === 'FEU' || key === 'ETINCELLES_FEU') return '🔥';
  if (key === 'PAILLETTES') return '✦';
  if (key === 'SOLEIL') return '☀';
  if (key === 'LASERS' || key === 'ECLAIR_ROSE_VIP') return '⚡';
  if (key === 'DIAMANTS') return '◆';
  if (key === 'PAPILLONS') return '🦋';
  if (key === 'FLOCONS_3D') return '❄';
  if (key === 'PETALES_ROSES') return '🌸';
  if (key === 'BULLES_VIP') return '○';
  return '✦';
}
function hexToRgb(hex: string): [number, number, number] { const h = hex.replace('#', ''); const v = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16); return [(v >> 16) & 255, (v >> 8) & 255, v & 255]; }
function mixHex(a: string, b: string, t: number): string { const [r1, g1, b1] = hexToRgb(a); const [r2, g2, b2] = hexToRgb(b); const mix = (x: number, y: number) => Math.round(x + (y - x) * t); return `rgb(${mix(r1, r2)}, ${mix(g1, g2)}, ${mix(b1, b2)})`; }
function gradientColorAt(t: number, stops: string[]): string { if (stops.length <= 1) return stops[0] ?? '#ffffff'; const clamped = Math.min(1, Math.max(0, t)); const pos = clamped * (stops.length - 1); const i = Math.min(stops.length - 2, Math.floor(pos)); return mixHex(stops[i] as string, stops[i + 1] as string, pos - i); }
function barColorAt(index: number, total: number, barColor: BarColorKey, eqHex1: string, eqHex2: string): string {
  if (barColor === 'JAUNE_ROUGE_VERT') return JAUNE_ROUGE_VERT_COLORS[index % JAUNE_ROUGE_VERT_COLORS.length] as string;
  if (barColor === 'ARC_EN_CIEL') return RAINBOW_COLORS[index % RAINBOW_COLORS.length] as string;
  if (barColor === 'PASTEL') return PASTEL_COLORS[index % PASTEL_COLORS.length] as string;
  if (barColor === 'MULTICOLORE') return MULTICOLOR_COLORS[index % MULTICOLOR_COLORS.length] as string;
  if (barColor === 'FEU') return gradientColorAt(total <= 1 ? 0 : index / (total - 1), FEU_STOPS);
  if (barColor === 'NEON') return gradientColorAt(total <= 1 ? 0 : index / (total - 1), NEON_STOPS);
  if (barColor === 'OR_VERT') return index % 2 ? '#00c853' : '#ffd400';
  if (barColor === 'BLEU_VIOLET') return index % 2 ? '#a855f7' : '#2d9cdb';
  return index % 2 ? eqHex1 : eqHex2;
}
function barGradientStops(barColor: BarColorKey, eqHex1: string, eqHex2: string): string[] {
  if (barColor === 'JAUNE_ROUGE_VERT') return JAUNE_ROUGE_VERT_COLORS;
  if (barColor === 'ARC_EN_CIEL') return RAINBOW_COLORS;
  if (barColor === 'PASTEL') return PASTEL_COLORS;
  if (barColor === 'MULTICOLORE') return MULTICOLOR_COLORS;
  if (barColor === 'FEU') return FEU_STOPS;
  if (barColor === 'NEON') return NEON_STOPS;
  if (barColor === 'OR_VERT') return ['#ffd400', '#00c853', '#ffd400', '#00c853'];
  if (barColor === 'BLEU_VIOLET') return ['#2d9cdb', '#a855f7', '#2d9cdb', '#a855f7'];
  return [eqHex1, eqHex2];
}
const TITLE_COLORS: Record<TitleColorKey, { label: string; hex: string; hex2: string }> = { BLANC: { label: 'Blanc', hex: '#FFFFFF', hex2: '#D7DBE6' }, NOIR: { label: 'Noir', hex: '#0A0A0A', hex2: '#333333' }, BLEU: { label: 'Bleu', hex: '#2D9CDB', hex2: '#7DF9FF' }, ROUGE: { label: 'Rouge', hex: '#FF3B30', hex2: '#FF8A00' }, JAUNE: { label: 'Jaune', hex: '#FFD60A', hex2: '#FFF176' }, VERT: { label: 'Vert', hex: '#00C853', hex2: '#B9F6CA' }, ROSE: { label: 'Rose', hex: '#FF5EA8', hex2: '#FFB3D9' }, OR: { label: 'Or', hex: '#FFC107', hex2: '#FFE082' }, VIOLET: { label: 'Violet', hex: '#A855F7', hex2: '#D8B4FE' } };

const FORMATS: Record<FormatKey, { label: string; sub: string; w: number; h: number }> = { '9:16': { label: '9:16 Vertical', sub: 'Format vertical', w: 540, h: 960 }, '1:1': { label: '1:1 Carré', sub: 'Format carré', w: 720, h: 720 }, '16:9': { label: '16:9 Large', sub: 'Format large', w: 960, h: 540 } };
const TOOLS: Array<{ key: ToolTab; label: string; Icon: typeof FileUp }> = [{ key: 'FICHIER', label: 'Fichier', Icon: FileUp }, { key: 'TEXTE', label: 'Texte', Icon: Type }, { key: 'DESIGN', label: 'Design', Icon: Palette }, { key: 'PARTICULES', label: 'Particules', Icon: Sparkles }, { key: 'LOGO', label: 'Mon Logo', Icon: ImageIcon }, { key: 'FORMAT', label: 'Format', Icon: Expand }, { key: 'BOUTIQUE', label: 'Boutique', Icon: ShoppingBag }];
const SHOP_BOUTIQUE_URL = 'https://www.xn--dtcration-dtc-ehb.fr/vos-2-packs';

type Settings = {
  title: string; artist: string; titleVisible: boolean; artistVisible: boolean;
  style: StyleKey; format: FormatKey; design: string; particle: ParticleKey; particleIntensity: number; particleSpeed: number; particleColor: string;
  fontKey: FontKey; equalizer: EqualizerKey; barColor: BarColorKey; titleColor: TitleColorKey; artistColor: TitleColorKey;
  animatedBg: AnimatedBgKey; animatedBgSpeed: number;
  coverZoom: number; bgZoom: number; bgX: number; bgY: number; importedOpacity: number; importedFit: 'COVER' | 'CONTAIN'; backgroundFit: 'COVER' | 'CONTAIN'; coverKeepWhole: boolean;
  backgroundMode: 'LOGO' | 'CUSTOM' | 'BLACK'; hiddenElements: TrashKind[]; panels: TextPanel[];
  framing: { bgFit: 'COVER' | 'CONTAIN' | 'FILL'; vinylSize: number; vinylX: number; vinylY: number; vinylZoom: number };
  titleLayout: { titleX: number; titleY: number; artistX: number; artistY: number; titleScale: number; artistScale: number; titleSize: number; artistSize: number };
  logoX: number; logoY: number; logoSize: number;
  bgFrom: string; bgTo: string; accentHex: string; vinylHex: string; eqHex1: string; eqHex2: string; titleHex: string; artistHex: string; particleHex: string;
};
const DEFAULT_SETTINGS: Settings = {
  title: 'EASY', artist: 'DJ SIMBAX', titleVisible: true, artistVisible: true, style: 'FLAMENCO', format: '9:16', design: 'VINYLE',
  particle: 'POUSSIERE_OR', particleIntensity: 100, particleSpeed: 50, particleColor: 'AUTO', fontKey: 'ELEGANT', equalizer: 'BARRES', barColor: 'VIOLET_ROSE',
  titleColor: 'OR', artistColor: 'JAUNE', animatedBg: 'AUCUN', animatedBgSpeed: 100,
  coverZoom: 100, bgZoom: 83, bgX: -18, bgY: -91, importedOpacity: 100, importedFit: 'COVER', backgroundFit: 'COVER', coverKeepWhole: true, backgroundMode: 'LOGO', hiddenElements: [], panels: [],
  framing: { bgFit: 'COVER', vinylSize: 100, vinylX: 53, vinylY: 29, vinylZoom: 78 },
  titleLayout: { titleX: 29.3, titleY: 54.8, artistX: 52.7, artistY: 75.4, titleScale: 100, artistScale: 100, titleSize: 64, artistSize: 32 },
  logoX: 50, logoY: 12, logoSize: 18,
  bgFrom: '#E11D2E', bgTo: '#FF7A00', accentHex: '#FFD400', vinylHex: '#FFD400', eqHex1: '#a855f7', eqHex2: '#ff2bd6', titleHex: '#FFD400', artistHex: '#FFFFFF', particleHex: '#FFD400',
};

// VERROU DÉFINITIF ANTI-FILTRE : ces champs d'un vieux réglage ne doivent
// jamais être appliqués à l'aperçu, ni ré-enregistrés. Aucun `filter: ...`
// ni overlay coloré n'est appliqué à l'aperçu, même si une valeur filtre
// existe dans un réglage sauvegardé.
const LEGACY_FILTER_KEYS = ['veilOpacity', 'veilColor', 'veil', 'filter', 'filterColor', 'tint', 'teinte', 'overlay', 'gradientOverlay'] as const;
function stripLegacyFilterFields(value: Record<string, unknown>): Record<string, unknown> {
  const clean: Record<string, unknown> = { ...value };
  for (const key of LEGACY_FILTER_KEYS) delete clean[key];
  return clean;
}

async function callRecordsApi(action: string, args: Record<string, unknown>) {
  const res = await fetch("actions", { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action, args }) });
  const json = await res.json().catch(() => ({})) as { data?: unknown; error?: string };
  if (!res.ok || json.error) throw new Error(json.error || `Erreur ${res.status}`);
  return json.data as { records?: Array<{ id: string; value?: Record<string, unknown> }>; id?: string; value?: Record<string, unknown> } | undefined;
}
type VipLogo = { id: string; name: string; url: string; x: number; y: number; size: number; opacity: number; layer: 'BEHIND' | 'FRONT'; hidden: boolean };

function AnimatedBackground({ kind, speed, colors }: { kind: AnimatedBgKey; speed: number; colors?: { from: string; to: string; accent: string; eq1: string; eq2: string } }) {
  const palette = colors ?? { from: '#ff7a00', to: '#e11d2e', accent: '#ffd400', eq1: '#e11d2e', eq2: '#ffd400' };
  const factor = Math.max(0.05, speed / 100);
  const dur = (base: number) => `${(base / factor).toFixed(2)}s`;
  const playState: React.CSSProperties['animationPlayState'] = speed === 0 ? 'paused' : 'running';
  const wrap = (children: React.ReactNode) => (
    <div aria-hidden="true" className="dt-anim-bg pointer-events-none absolute inset-0 z-[2] overflow-hidden" style={{ opacity: 0.35 }}>
      {children}
    </div>
  );
  if (kind === 'LUMIERES_CHAUDES') {
    const halos = [
      { left: '-8%', top: '8%', size: '62%', color: 'rgba(255,180,0,0.85)', d: 16, p: 6, delay: 0 },
      { left: '48%', top: '42%', size: '55%', color: 'rgba(255,110,20,0.8)', d: 19, p: 7, delay: -4 },
      { left: '18%', top: '62%', size: '48%', color: 'rgba(255,210,90,0.75)', d: 14, p: 5, delay: -2 },
      { left: '62%', top: '-6%', size: '42%', color: 'rgba(255,90,160,0.55)', d: 22, p: 8, delay: -7 },
    ];
    return wrap(halos.map((h, i) => (
      <span key={i} className="absolute rounded-full" style={{ left: h.left, top: h.top, width: h.size, height: h.size, background: `radial-gradient(circle, ${h.color} 0%, rgba(255,140,0,0.25) 42%, transparent 70%)`, filter: 'blur(10px)', animation: `dt-halo-drift ${dur(h.d)} ease-in-out ${h.delay}s infinite alternate, dt-halo-pulse ${dur(h.p)} ease-in-out ${h.delay}s infinite alternate`, animationPlayState: playState }} />
    )));
  }
  if (kind === 'POUSSIERE_OR') {
    return wrap(Array.from({ length: 24 }).map((_, i) => {
      const left = pseudo(i, 31) * 96;
      const size = 2 + pseudo(i, 32) * 4;
      const delay = -pseudo(i, 33) * 12;
      return <span key={i} className="absolute rounded-full" style={{ left: `${left}%`, top: '-4%', width: size, height: size, background: '#ffe27a', boxShadow: '0 0 8px 2px rgba(255,212,0,0.9)', animation: `dt-fall ${dur(9 + pseudo(i, 34) * 7)} linear ${delay}s infinite`, animationPlayState: playState }} />;
    }));
  }
  if (kind === 'VAGUES') {
    // 3 vraies vagues ondulées, superposées, qui traversent de gauche à droite.
    // Chaque tracé se répète toutes les 600 unités (la moitié du SVG de 1200) :
    // décaler de -50% boucle donc sans coupure. Les couleurs suivent le design.
    const layers = [
      { height: '40%', d: 16, color: palette.to, opacity: 0.5, bob: 5.5, path: 'M0 118 C100 52 200 184 300 118 C400 52 500 184 600 118 C700 52 800 184 900 118 C1000 52 1100 184 1200 118 L1200 300 L0 300 Z', edge: 'M0 118 C100 52 200 184 300 118 C400 52 500 184 600 118 C700 52 800 184 900 118 C1000 52 1100 184 1200 118' },
      { height: '54%', d: 10, color: palette.eq1, opacity: 0.4, bob: 4, path: 'M0 132 C100 196 200 68 300 132 C400 196 500 68 600 132 C700 196 800 68 900 132 C1000 196 1100 68 1200 132 L1200 300 L0 300 Z', edge: 'M0 132 C100 196 200 68 300 132 C400 196 500 68 600 132 C700 196 800 68 900 132 C1000 196 1100 68 1200 132' },
      { height: '68%', d: 6.5, color: palette.accent, opacity: 0.32, bob: 3, path: 'M0 96 C100 152 200 40 300 96 C400 152 500 40 600 96 C700 152 800 40 900 96 C1000 152 1100 40 1200 96 L1200 300 L0 300 Z', edge: 'M0 96 C100 152 200 40 300 96 C400 152 500 40 600 96 C700 152 800 40 900 96 C1000 152 1100 40 1200 96' },
    ];
    return (
      <div aria-hidden="true" className="dt-anim-bg pointer-events-none absolute inset-0 z-[2] overflow-hidden">
        {layers.map((layer, i) => (
          <div key={i} className="absolute bottom-0 left-0" style={{ width: '200%', height: layer.height, animation: `dt-wave-travel ${dur(layer.d)} linear infinite`, animationPlayState: playState }}>
            <svg viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true" style={{ display: 'block', width: '100%', height: '100%', overflow: 'visible', animation: `dt-wave-bob ${dur(layer.bob)} ease-in-out ${-i * 0.8}s infinite alternate`, animationPlayState: playState }}>
              <defs>
                <linearGradient id={`dt-wave-grad-${i}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                  <stop offset="32%" stopColor="#ffffff" stopOpacity="0.55" />
                  <stop offset="44%" stopColor={layer.color} stopOpacity="0.9" />
                  <stop offset="100%" stopColor={layer.color} stopOpacity="0.95" />
                </linearGradient>
              </defs>
              <path d={layer.path} fill={`url(#dt-wave-grad-${i})`} opacity={layer.opacity} />
              <path d={layer.edge} fill="none" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" opacity="0.22" style={{ filter: 'blur(3px)' }} />
              <path d={layer.edge} fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
            </svg>
          </div>
        ))}
      </div>
    );
  }
  if (kind === 'FUMEE') {
    const mists = [
      { top: '55%', d: 24, delay: 0, w: '95%', h: '52%', color: 'rgba(255,170,20,0.6)' },
      { top: '30%', d: 30, delay: -9, w: '85%', h: '46%', color: 'rgba(255,120,10,0.45)' },
      { top: '70%', d: 20, delay: -5, w: '105%', h: '48%', color: 'rgba(255,205,80,0.52)' },
      { top: '8%', d: 27, delay: -14, w: '75%', h: '38%', color: 'rgba(255,150,40,0.36)' },
    ];
    const bokehs = Array.from({ length: 9 }).map((_, i) => ({
      left: pseudo(i, 71) * 88,
      size: 38 + pseudo(i, 72) * 74,
      d: 13 + pseudo(i, 73) * 9,
      delay: -pseudo(i, 74) * 16,
      color: i % 3 === 0 ? 'rgba(255,190,40,0.95)' : i % 3 === 1 ? 'rgba(255,140,20,0.9)' : 'rgba(255,220,110,0.95)',
      blur: 8 + pseudo(i, 75) * 8,
    }));
    const dust = Array.from({ length: 20 }).map((_, i) => ({
      left: pseudo(i, 81) * 96,
      size: 2 + pseudo(i, 82) * 3.5,
      d: 8 + pseudo(i, 83) * 8,
      delay: -pseudo(i, 84) * 12,
    }));
    return (
      <div aria-hidden="true" className="dt-anim-bg pointer-events-none absolute inset-0 z-[2] overflow-hidden" style={{ opacity: 0.85 }}>
        {mists.map((m, i) => (
          <span key={`mist-${i}`} className="absolute rounded-full" style={{ left: '-22%', top: m.top, width: m.w, height: m.h, background: `radial-gradient(ellipse, ${m.color} 0%, rgba(255,160,30,0.2) 52%, transparent 74%)`, filter: 'blur(20px)', animation: `dt-golden-mist ${dur(m.d)} ease-in-out ${m.delay}s infinite alternate`, animationPlayState: playState }} />
        ))}
        {bokehs.map((b, i) => (
          <span key={`bokeh-${i}`} className="absolute rounded-full" style={{ left: `${b.left}%`, top: '-12%', width: b.size, height: b.size, background: `radial-gradient(circle, ${b.color} 0%, rgba(255,170,30,0.4) 46%, transparent 70%)`, filter: `blur(${b.blur}px)`, animation: `dt-fall-bokeh ${dur(b.d)} linear ${b.delay}s infinite, dt-halo-pulse ${dur(3.2 + (i % 4))} ease-in-out ${b.delay}s infinite alternate`, animationPlayState: playState }} />
        ))}
        {dust.map((p, i) => (
          <span key={`dust-${i}`} className="absolute rounded-full" style={{ left: `${p.left}%`, top: '-3%', width: p.size, height: p.size, background: '#ffe27a', boxShadow: '0 0 7px 2px rgba(255,200,40,0.95)', animation: `dt-fall ${dur(p.d)} linear ${p.delay}s infinite, dt-twinkle ${dur(1.6 + (i % 3) * 0.5)} ease-in-out ${p.delay}s infinite alternate`, animationPlayState: playState }} />
        ))}
      </div>
    );
  }
  if (kind === 'NEONS') {
    const neons = [
      { left: '8%', top: '14%', color: '#ff2bd6', d: 3.2, delay: 0 },
      { left: '72%', top: '22%', color: '#00e5ff', d: 2.6, delay: -1 },
      { left: '42%', top: '58%', color: '#a855f7', d: 4, delay: -2 },
      { left: '84%', top: '66%', color: '#ffd400', d: 3.6, delay: -0.6 },
      { left: '18%', top: '78%', color: '#00e5ff', d: 2.9, delay: -1.8 },
    ];
    return wrap(neons.map((n, i) => (
      <span key={i} className="absolute rounded-full" style={{ left: n.left, top: n.top, width: 72, height: 72, background: `radial-gradient(circle, ${n.color} 0%, transparent 68%)`, filter: 'blur(6px)', animation: `dt-neon-blink ${dur(n.d)} ease-in-out ${n.delay}s infinite alternate`, animationPlayState: playState }} />
    )));
  }
  if (kind === 'FEU') {
    return wrap(<>
      <span className="absolute bottom-[-12%] left-[-10%] h-[48%] w-[120%] rounded-full" style={{ background: 'radial-gradient(ellipse, rgba(255,80,0,0.85) 0%, rgba(255,160,0,0.35) 45%, transparent 72%)', filter: 'blur(14px)', animation: `dt-fire-pulse ${dur(2.8)} ease-in-out infinite alternate`, animationPlayState: playState }} />
      {Array.from({ length: 16 }).map((_, i) => {
        const left = 8 + pseudo(i, 41) * 84;
        const size = 2 + pseudo(i, 42) * 4;
        const delay = -pseudo(i, 43) * 6;
        const color = i % 3 === 0 ? '#ff2d00' : i % 3 === 1 ? '#ff7a00' : '#ffd400';
        return <span key={i} className="absolute rounded-full" style={{ left: `${left}%`, top: '-4%', width: size, height: size, background: color, boxShadow: `0 0 8px 2px ${color}`, animation: `dt-fall ${dur(4.5 + pseudo(i, 44) * 3.5)} linear ${delay}s infinite`, animationPlayState: playState }} />;
      })}
    </>);
  }
  if (kind === 'PLUIE') {
    return wrap(<>
      {Array.from({ length: 28 }).map((_, i) => {
        const left = pseudo(i, 51) * 100;
        const len = 16 + pseudo(i, 52) * 18;
        const delay = -pseudo(i, 53) * 1.4;
        return <span key={i} className="absolute" style={{ left: `${left}%`, top: '-8%', width: 1.5, height: len, background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.9))', animation: `dt-rain-fall ${dur(0.9 + pseudo(i, 54) * 0.5)} linear ${delay}s infinite`, animationPlayState: playState }} />;
      })}
      {Array.from({ length: 6 }).map((_, i) => (
        <span key={`s${i}`} className="absolute rounded-full" style={{ left: `${8 + pseudo(i, 55) * 84}%`, bottom: '3%', width: 10, height: 3, background: 'rgba(255,255,255,0.7)', animation: `dt-twinkle ${dur(1.2 + i * 0.3)} ease-in-out ${-i}s infinite alternate`, animationPlayState: playState }} />
      ))}
    </>);
  }
  if (kind === 'ETOILES') {
    return wrap(<>
      {Array.from({ length: 22 }).map((_, i) => {
        const size = 1.5 + pseudo(i, 61) * 2.5;
        return <span key={i} className="absolute rounded-full" style={{ left: `${pseudo(i, 62) * 96}%`, top: '-4%', width: size, height: size, background: '#fffbe8', boxShadow: '0 0 6px 1px rgba(255,250,200,0.9)', animation: `dt-fall ${dur(7 + pseudo(i, 64) * 6)} linear ${-pseudo(i, 65) * 8}s infinite, dt-twinkle ${dur(2 + pseudo(i, 64) * 2.4)} ease-in-out ${-pseudo(i, 65) * 3}s infinite alternate`, animationPlayState: playState }} />;
      })}
      {[0, 1].map((i) => (
        <span key={`shoot${i}`} className="absolute" style={{ left: i === 0 ? '72%' : '28%', top: i === 0 ? '10%' : '22%', width: 62, height: 2, background: 'linear-gradient(90deg, #fff, transparent)', transform: 'rotate(-24deg)', animation: `dt-shooting ${dur(7 + i * 3)} ease-in ${-i * 2}s infinite`, animationPlayState: playState }} />
      ))}
    </>);
  }
  return null;
}

export default function App() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const update = useCallback((patch: Partial<Settings>) => setSettings((p) => ({ ...p, ...patch })), []);
  const updateFraming = useCallback((patch: Partial<Settings['framing']>) => setSettings((p) => ({ ...p, framing: { ...p.framing, ...patch } })), []);
  const updateTitleLayout = useCallback((patch: Partial<Settings['titleLayout']>) => setSettings((p) => ({ ...p, titleLayout: { ...p.titleLayout, ...patch } })), []);
  const [toolTab, setToolTab] = useState<ToolTab>('FICHIER');


  const [notice, setNotice] = useState<string | null>(null);
  const [coverUrl, setCoverUrl] = useState<string | null>(null);
  const [coverName, setCoverName] = useState<string | null>(null);
  const [coverError, setCoverError] = useState<string | null>(null);
  const [mp3Url, setMp3Url] = useState<string | null>(null);
  const [mp3Name, setMp3Name] = useState<string | null>(null);
  const [mp3Size, setMp3Size] = useState<number | null>(null);
  const [mp3Duration, setMp3Duration] = useState<number | null>(null);
  const [mp3Error, setMp3Error] = useState<string | null>(null);
  const [backgroundUrl, setBackgroundUrl] = useState<string | null>(null);
  const [backgroundName, setBackgroundName] = useState<string | null>(null);
  const [backgroundError, setBackgroundError] = useState<string | null>(null);
  const [isVip, setIsVip] = useState(false);
  const [isCreatorVip, setIsCreatorVip] = useState(false);
  const [vipOpen, setVipOpen] = useState(false);
  const [vipPlan, setVipPlan] = useState<'MOIS' | 'ANNEE'>('MOIS');
  const [vipCode, setVipCode] = useState('');
  const [vipMessage, setVipMessage] = useState<string | null>(null);
  const [creatorUnlocking, setCreatorUnlocking] = useState(false);
  const [vipLogos, setVipLogos] = useState<VipLogo[]>([]);
  const [rendering, setRendering] = useState(false);
  const [progress, setProgress] = useState(0);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [exportFormat, setExportFormat] = useState<'MP4' | 'WEBM'>('MP4');
  const [exportExt, setExportExt] = useState<'mp4' | 'webm'>('mp4');
  const [exportDurationChoice, setExportDurationChoice] = useState<'FULL' | '15' | '30' | '60'>('FULL');
  const [exportMessage, setExportMessage] = useState<string | null>(null);
  const [previewFullscreen, setPreviewFullscreen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [draggingText, setDraggingText] = useState<'TITLE' | 'ARTIST' | null>(null);
  const [draggingKind, setDraggingKind] = useState<string | null>(null);
  const [draggingLogoId, setDraggingLogoId] = useState<string | null>(null);
  const [draggingPanelId, setDraggingPanelId] = useState<string | null>(null);
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false);
  const [previewSeconds, setPreviewSeconds] = useState(0);
  const [previewRunId, setPreviewRunId] = useState(0);
  const [volume, setVolume] = useState(75);
  const [viewportW, setViewportW] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1200));
  useEffect(() => { const onResize = () => setViewportW(window.innerWidth); window.addEventListener('resize', onResize); return () => window.removeEventListener('resize', onResize); }, []);
  const [isMuted, setIsMuted] = useState(false);
  const [audioHint, setAudioHint] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const coverImageRef = useRef<HTMLImageElement | null>(null);
  const backgroundImageRef = useRef<HTMLImageElement | null>(null);
  const styleImageRef = useRef<HTMLImageElement | null>(null);
  const coverInputRef = useRef<HTMLInputElement | null>(null);
  const mp3InputRef = useRef<HTMLInputElement | null>(null);
  const backgroundInputRef = useRef<HTMLInputElement | null>(null);
  const previewFrameRef = useRef<HTMLDivElement | null>(null);
  const previewCardRef = useRef<HTMLDivElement | null>(null);
  const settingsIdRef = useRef<string | null>(null);
  const settingsLoadedRef = useRef(false);
  const textDragRef = useRef<null | { kind: 'TITLE' | 'ARTIST'; startX: number; startY: number; origX: number; origY: number }>(null);
  const dragRef = useRef<null | { kind: 'TITLE' | 'ARTIST' | 'VINYL' | 'COVER' | 'BACKGROUND' | 'LOGO' | 'PANEL'; startX: number; startY: number; origX: number; origY: number; logoId?: string; panelId?: string }>(null);
  const vipLogosRef = useRef<VipLogo[]>([]); vipLogosRef.current = vipLogos;
  const logoImagesRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const settingsRef = useRef(settings); settingsRef.current = settings;
  const coverUrlRef = useRef<string | null>(null); coverUrlRef.current = coverUrl;
  const mp3UrlRef = useRef<string | null>(null); mp3UrlRef.current = mp3Url;
  const bgUrlRef = useRef<string | null>(null); bgUrlRef.current = backgroundUrl;

  const styleBgUrl = settings.style === 'ROCK' ? rockBgUrl : settings.style === 'HIP HOP' ? hipHopBgUrl : settings.style === 'AFROBEAT' ? afrobeatBgUrl : settings.style === 'ELECTRO' ? electroBgUrl : settings.style === 'CLASSIQUE' ? classiqueBgUrl : settings.style === 'JAZZ' ? jazzBgUrl : settings.style === 'LOVE' ? loveBgUrl : settings.style === 'GYPSY' ? gypsyBgUrl : settings.style === 'REGGAE' ? reggaeBgUrl : settings.style === 'COMPTINES' ? comptinesBgUrl : flamencoBgUrl;

  useEffect(() => { const img = new Image(); img.onload = () => { styleImageRef.current = img; }; img.onerror = () => { styleImageRef.current = null; }; img.src = styleBgUrl; }, [styleBgUrl]);
  useEffect(() => { if (!isPreviewPlaying) return; const iv = window.setInterval(() => setPreviewSeconds((v) => v + 1), 1000); return () => window.clearInterval(iv); }, [isPreviewPlaying]);
  const formatPreviewTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const stopPreview = useCallback(() => { const a = audioRef.current; if (a) { a.pause(); a.currentTime = 0; } setIsPreviewPlaying(false); setPreviewSeconds(0); setPreviewRunId((v) => v + 1); }, []);
  const togglePreviewPlayback = useCallback(() => {
    if (isPreviewPlaying) { audioRef.current?.pause(); setIsPreviewPlaying(false); return; }
    setIsPreviewPlaying(true);
    if (mp3UrlRef.current) {
      setAudioHint(null);
      const a = audioRef.current;
      if (a) { a.volume = volume / 100; a.muted = isMuted; void a.play().catch(() => {}); }
    } else {
      setAudioHint("Choisis ton MP3 dans Fichier pour entendre l'aperçu");
    }
  }, [isPreviewPlaying, volume, isMuted]);
  useEffect(() => { const a = audioRef.current; if (a) { a.volume = volume / 100; a.muted = isMuted; } }, [volume, isMuted, mp3Url]);

  useEffect(() => {
    let cancelled = false;
    (async () => {

      try {
        const d = await callRecordsApi("records.list", { collection: "clip-settings" }); if (cancelled) return; const recs = d?.records ?? []; const last = recs[recs.length - 1];
        if (last?.value) {
          settingsIdRef.current = last.id; const v = stripLegacyFilterFields(last.value as Record<string, unknown>) as Partial<Settings> & Record<string, unknown>;
          const allowed: Array<keyof Settings> = ['title', 'artist', 'titleVisible', 'artistVisible', 'style', 'format', 'design', 'particle', 'particleIntensity', 'particleSpeed', 'particleColor', 'fontKey', 'equalizer', 'barColor', 'titleColor', 'artistColor', 'animatedBg', 'animatedBgSpeed', 'coverZoom', 'bgZoom', 'bgX', 'bgY', 'importedOpacity', 'importedFit', 'backgroundFit', 'coverKeepWhole', 'backgroundMode', 'hiddenElements', 'panels', 'framing', 'titleLayout', 'logoX', 'logoY', 'logoSize', 'bgFrom', 'bgTo', 'accentHex', 'vinylHex', 'eqHex1', 'eqHex2', 'titleHex', 'artistHex', 'particleHex'];
          const picked: Partial<Settings> = {};
          for (const key of allowed) { if (v[key] !== undefined) (picked as Record<string, unknown>)[key] = v[key]; }
          const savedStyle = (typeof picked.style === 'string' && (picked.style as string) in DESIGN_PALETTES ? picked.style as StyleKey : 'FLAMENCO');
          // Un ancien réglage VIP ne doit jamais laisser l’aperçu sur un fond cassé.
          const vipDesignKeys = ['LUXE_OR', 'NEON_TOKYO', 'PLAGE_SUNSET', 'FORET', 'GALAXIE', 'FEU', 'GLACE', 'DIAMANT', 'RETRO_80S', 'GOSPEL', 'TRAP', 'AMAPIANO'];
          if (typeof picked.design !== 'string' || vipDesignKeys.includes(picked.design) || !(picked.design in LAYOUTS)) picked.design = 'VINYLE';
          const savedPalette = DESIGN_PALETTES[savedStyle];
          const paletteFallback = picked.bgFrom ? {} : { bgFrom: savedPalette.bgFrom, bgTo: savedPalette.bgTo, accentHex: savedPalette.accent, vinylHex: savedPalette.vinyl, eqHex1: savedPalette.eq1, eqHex2: savedPalette.eq2, titleHex: savedPalette.title, artistHex: savedPalette.artist, particleHex: savedPalette.particle };
          setSettings((p) => ({ ...p, ...DEFAULT_SETTINGS, ...picked, ...paletteFallback, title: typeof picked.title === 'string' && picked.title.trim() ? String(picked.title) : 'EASY', artist: typeof picked.artist === 'string' && picked.artist.trim() ? String(picked.artist) : 'DJ SIMBAX', format: '9:16' as FormatKey, backgroundFit: picked.backgroundFit === 'CONTAIN' ? 'CONTAIN' : 'COVER', coverKeepWhole: typeof picked.coverKeepWhole === 'boolean' ? picked.coverKeepWhole : true, framing: { ...DEFAULT_SETTINGS.framing, ...((picked.framing as Settings['framing']) || {}) }, titleLayout: { ...DEFAULT_SETTINGS.titleLayout, ...((picked.titleLayout as Settings['titleLayout']) || {}) }, hiddenElements: Array.isArray(picked.hiddenElements) ? (picked.hiddenElements as TrashKind[]) : [], panels: Array.isArray(picked.panels) ? (picked.panels as TextPanel[]).filter((x) => x && typeof x.id === 'string' && typeof x.text === 'string') : [] }));
        }
      } catch {}
      settingsLoadedRef.current = true;
    })();
    return () => { cancelled = true; };
  }, []);




  useEffect(() => {
    if (!settingsLoadedRef.current) return;
    const t = window.setTimeout(async () => { try { const cleanValue = stripLegacyFilterFields(settingsRef.current as unknown as Record<string, unknown>); if (settingsIdRef.current) await callRecordsApi("records.replace", { collection: "clip-settings", id: settingsIdRef.current, value: cleanValue }); else { const created = await callRecordsApi("records.create", { collection: "clip-settings", value: cleanValue }); if (created?.id) settingsIdRef.current = created.id; } } catch {} }, 250);
    return () => window.clearTimeout(t);
  }, [settings]);

  const applyStyle = useCallback((nextStyle: StyleKey) => {
    const palette = DESIGN_PALETTES[nextStyle];
    const preset = DESIGNS[nextStyle];
    const bars = BAR_COLORS[preset.barColor];
    // Un clic sur un design doit changer visiblement fond + titre + artiste + vinyle + égaliseur + particules + fond animé.
    setSettings((p) => ({ ...p, style: nextStyle, bgFrom: palette.bgFrom, bgTo: palette.bgTo, accentHex: palette.accent, vinylHex: palette.vinyl, eqHex1: bars.hex, eqHex2: bars.hex2, barColor: preset.barColor, titleHex: TITLE_COLORS[preset.titleColor].hex, artistHex: TITLE_COLORS[preset.artistColor].hex, titleColor: preset.titleColor, artistColor: preset.artistColor, particleHex: palette.particle, particleColor: 'AUTO', particle: preset.particle, equalizer: preset.equalizer, fontKey: preset.fontKey, animatedBg: preset.animatedBg }));
    setNotice(`Design ${DESIGNS[nextStyle].label} appliqué : fond, titre, artiste, vinyle, égaliseur et particules ont pris les couleurs du design.`);
  }, []);

  const handleCover = useCallback((file: File | null | undefined) => {
    if (!file) return; setCoverError(null); setNotice(null);
    if (!file.type.startsWith('image/') && !/\.(jpg|jpeg|png|webp|gif)$/i.test(file.name)) { setCoverError("Ce n'est pas une image, choisis un fichier JPG, PNG ou WebP"); return; }
    const url = URL.createObjectURL(file); const img = new Image();
    img.onload = () => { if (coverUrlRef.current) { try { URL.revokeObjectURL(coverUrlRef.current); } catch {} } coverImageRef.current = img; setCoverUrl(url); setCoverName(file.name); setNotice('Pochette chargée, elle tourne dans l’aperçu.'); };
    img.onerror = () => { URL.revokeObjectURL(url); setCoverError("Cette image n'a pas pu être lue. Essaie un autre fichier JPG ou PNG."); }; img.src = url;
  }, []);
  const removeCover = useCallback(() => { if (coverUrlRef.current) { try { URL.revokeObjectURL(coverUrlRef.current); } catch {} } coverImageRef.current = null; setCoverUrl(null); setCoverName(null); setCoverError(null); if (coverInputRef.current) coverInputRef.current.value = ''; setNotice('Pochette supprimée. Le clip utilisera le lion DT-CRÉATION.'); }, []);
  const formatMp3Size = useCallback((bytes: number) => {
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} Mo`;
    if (bytes >= 1024) return `${(bytes / 1024).toFixed(0)} Ko`;
    return `${bytes} o`;
  }, []);
  const handleMp3 = useCallback((file: File | null | undefined) => {
    if (!file) return; setMp3Error(null); setNotice(null);
    if (file.type !== 'audio/mpeg' && !/\.mp3$/i.test(file.name)) { setMp3Error("Ce n'est pas un MP3, choisis un fichier .mp3"); return; }
    if (mp3UrlRef.current) { try { URL.revokeObjectURL(mp3UrlRef.current); } catch {} }
    const url = URL.createObjectURL(file);
    setMp3Url(url); setMp3Name(file.name); setMp3Size(file.size); setMp3Duration(null);
    const probe = new Audio(); probe.preload = 'metadata';
    probe.onloadedmetadata = () => { if (Number.isFinite(probe.duration) && probe.duration > 0) setMp3Duration(probe.duration); };
    probe.onerror = () => { setMp3Duration(null); };
    probe.src = url;
    setNotice('MP3 chargé, prêt à télécharger.');
  }, []);
  const handleBackground = useCallback((file: File | null | undefined) => {
    if (!file) return; setBackgroundError(null); setNotice(null);
    if (!file.type.startsWith('image/') && !/\.(jpg|jpeg|png|webp|gif)$/i.test(file.name)) { setBackgroundError("Ce n'est pas une image, choisis un fichier JPG, PNG ou WebP"); return; }
    const url = URL.createObjectURL(file); const img = new Image();
    img.onload = () => { if (bgUrlRef.current) { try { URL.revokeObjectURL(bgUrlRef.current); } catch {} } backgroundImageRef.current = img; setBackgroundUrl(url); setBackgroundName(file.name); update({ backgroundMode: 'CUSTOM', importedOpacity: 100 }); setNotice('Fond importé chargé : il se met PAR-DESSUS le fond modèle. Baisse son opacité pour revoir le modèle à travers.'); };
    img.onerror = () => { URL.revokeObjectURL(url); setBackgroundError("Cette image n'a pas pu être lue. Essaie un autre fichier JPG ou PNG."); }; img.src = url;
  }, [update]);
  const revertToLogoBackground = useCallback(() => { update({ backgroundMode: 'LOGO', bgZoom: 100, bgX: 0, bgY: 0, importedOpacity: 100, importedFit: 'COVER' }); setBackgroundError(null); if (backgroundInputRef.current) backgroundInputRef.current.value = ''; setNotice('Fond par défaut remis : violet sombre et or, logo DT-CRÉATION en entier en fond.'); }, [update]);
  const removeBackground = useCallback(() => { if (bgUrlRef.current) { try { URL.revokeObjectURL(bgUrlRef.current); } catch {} } backgroundImageRef.current = null; setBackgroundUrl(null); setBackgroundName(null); update({ backgroundMode: 'LOGO' }); setNotice('Fond importé supprimé, retour au fond DT-CRÉATION.'); }, [update]);
  const toggleHidden = useCallback((kind: TrashKind) => {
    setSettings((p) => {
      if (kind === 'TITLE') return { ...p, titleVisible: !p.titleVisible, hiddenElements: p.titleVisible ? [...p.hiddenElements, 'TITLE'] : p.hiddenElements.filter((x) => x !== 'TITLE') };
      if (kind === 'ARTIST') return { ...p, artistVisible: !p.artistVisible, hiddenElements: p.artistVisible ? [...p.hiddenElements, 'ARTIST'] : p.hiddenElements.filter((x) => x !== 'ARTIST') };
      const has = p.hiddenElements.includes(kind); return { ...p, hiddenElements: has ? p.hiddenElements.filter((x) => x !== kind) : [...p.hiddenElements, kind] };
    });
  }, []);
  const resetAllFraming = useCallback(() => {
    update({ titleVisible: true, artistVisible: true, hiddenElements: [], titleLayout: { ...settingsRef.current.titleLayout, titleX: 50, titleY: 74, artistX: 50, artistY: 81 }, bgZoom: 100, bgX: 0, bgY: 0, coverZoom: 100, framing: { bgFit: 'COVER', vinylSize: 100, vinylX: 50, vinylY: 35, vinylZoom: 100 } });
    setNotice('Tout recentré : fond, vinyle, titre et artiste sont revenus à leur place d’origine.');
  }, [update]);
  const startDrag = useCallback((e: React.PointerEvent<HTMLElement>, kind: 'TITLE' | 'ARTIST' | 'VINYL' | 'COVER' | 'BACKGROUND' | 'LOGO' | 'PANEL', logoId?: string) => {
    e.stopPropagation(); e.preventDefault(); try { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); } catch {}
    const s = settingsRef.current;
    const logo = kind === 'LOGO' ? vipLogosRef.current.find((x) => x.id === logoId) : undefined;
    const panel = kind === 'PANEL' ? s.panels.find((x) => x.id === logoId) : undefined;
    const orig = kind === 'TITLE' ? { x: s.titleLayout.titleX, y: s.titleLayout.titleY } : kind === 'ARTIST' ? { x: s.titleLayout.artistX, y: s.titleLayout.artistY } : kind === 'BACKGROUND' ? { x: s.bgX, y: s.bgY } : kind === 'LOGO' ? { x: logo?.x ?? 50, y: logo?.y ?? 82 } : kind === 'PANEL' ? { x: panel?.x ?? 50, y: panel?.y ?? 38 } : { x: s.framing.vinylX, y: s.framing.vinylY };
    dragRef.current = { kind, startX: e.clientX, startY: e.clientY, origX: orig.x, origY: orig.y, logoId, panelId: kind === 'PANEL' ? logoId : undefined }; textDragRef.current = kind === 'TITLE' || kind === 'ARTIST' ? dragRef.current as never : textDragRef.current;
    setDraggingKind(kind); if (kind === 'TITLE' || kind === 'ARTIST') setDraggingText(kind); if (kind === 'LOGO') setDraggingLogoId(logoId ?? null); if (kind === 'PANEL') setDraggingPanelId(logoId ?? null);
  }, []);
  const onTextPointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>, kind: 'TITLE' | 'ARTIST') => { startDrag(e, kind); }, [startDrag]);
  const onDragPointerMove = useCallback((e: React.PointerEvent<HTMLElement>) => {
    const drag = dragRef.current || textDragRef.current; if (!drag) return; const rect = previewFrameRef.current?.getBoundingClientRect(); if (!rect) return;
    const dx = ((e.clientX - drag.startX) / Math.max(1, rect.width)) * 100; const dy = ((e.clientY - drag.startY) / Math.max(1, rect.height)) * 100;
    const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
    if (drag.kind === 'TITLE') updateTitleLayout({ titleX: Math.round(clamp(drag.origX + dx, 5, 95) * 10) / 10, titleY: Math.round(clamp(drag.origY + dy, 5, 95) * 10) / 10 });
    else if (drag.kind === 'ARTIST') updateTitleLayout({ artistX: Math.round(clamp(drag.origX + dx, 5, 95) * 10) / 10, artistY: Math.round(clamp(drag.origY + dy, 5, 95) * 10) / 10 });
    else if (drag.kind === 'VINYL' || drag.kind === 'COVER') updateFraming({ vinylX: Math.round(clamp(drag.origX + dx, 0, 100)), vinylY: Math.round(clamp(drag.origY + dy, 0, 100)) });
    else if (drag.kind === 'PANEL' && drag.panelId) { const nx = Math.round(clamp(drag.origX + dx, 5, 95) * 10) / 10; const ny = Math.round(clamp(drag.origY + dy, 5, 95) * 10) / 10; setSettings((p) => ({ ...p, panels: p.panels.map((x) => x.id === drag.panelId ? { ...x, x: nx, y: ny } : x) })); }
    else if (drag.kind === 'LOGO' && drag.logoId) { const lg = vipLogosRef.current.find((x) => x.id === drag.logoId); const halfX = lg ? lg.size / 2 : 5; const halfY = lg ? (lg.size * (rect.width / Math.max(1, rect.height))) / 2 : 5; const nx = Math.round(clamp(drag.origX + dx, halfX, 100 - halfX) * 10) / 10; const ny = Math.round(clamp(drag.origY + dy, halfY, 100 - halfY) * 10) / 10; setVipLogos((p) => p.map((x) => x.id === drag.logoId ? { ...x, x: nx, y: ny } : x)); }
    else if (drag.kind === 'BACKGROUND') update({ bgX: Math.round(clamp(drag.origX + dx * 2, -100, 100)), bgY: Math.round(clamp(drag.origY + dy * 2, -100, 100)) });
  }, [updateTitleLayout, updateFraming, update]);
  const onTextPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => { onDragPointerMove(e); }, [onDragPointerMove]);
  const onDragPointerUp = useCallback((e: React.PointerEvent<HTMLElement>) => { if (!dragRef.current && !textDragRef.current) return; dragRef.current = null; textDragRef.current = null; setDraggingText(null); setDraggingKind(null); setDraggingLogoId(null); setDraggingPanelId(null); try { (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId); } catch {} }, []);
  const onTextPointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => { onDragPointerUp(e); }, [onDragPointerUp]);

  const unlockCreatorVip = useCallback(async () => { setCreatorUnlocking(true); try { await callRecordsApi("records.create", { collection: "vip-access", value: { unlocked: true, creator: true } }); setIsVip(true); setIsCreatorVip(true); setVipMessage('VIP créateur débloqué : accès total, pour toujours.'); } catch { setIsVip(true); setIsCreatorVip(true); setVipMessage('VIP créateur débloqué pour cette session.'); } setCreatorUnlocking(false); }, []);
  const unlockVip = useCallback(async () => { if (vipCode.trim().toUpperCase() !== 'DT-VIP-2026') { setVipMessage('Code incorrect. Vérifie le code reçu après paiement.'); return; } try { await callRecordsApi("records.create", { collection: "vip-access", value: { unlocked: true, creator: false, plan: vipPlan } }); } catch {} setIsVip(true); setVipMessage('VIP débloqué. Bienvenue dans le VIP DT-CRÉATION.'); }, [vipCode, vipPlan]);
  const handleVipLogo = useCallback((file: File | null | undefined) => { if (!file) return; const url = URL.createObjectURL(file); const img = new Image(); img.onload = () => { const id = `vip-${Date.now()}`; logoImagesRef.current.set(id, img); setVipLogos((p) => [...p, { id, name: file.name, url, x: 50, y: 82, size: 28, opacity: 100, layer: 'FRONT', hidden: false }]); setNotice('Logo ajouté : déplace-le et règle sa taille dans « Mon Logo ».'); }; img.src = url; }, []);

  const addPanel = useCallback(() => {
    const id = `panel-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    const presets = ['ONE LOVE', 'GOOD VIBES', 'JAH VIBES', 'REGGAE', 'PEACE'];
    setSettings((p) => ({ ...p, panels: [...p.panels, { id, text: presets[p.panels.length % presets.length] as string, style: 'BOIS' as PanelStyleKey, color: '#FFFFFF', size: 100, rotation: p.panels.length % 2 === 0 ? -4 : 4, x: 50, y: 18 + (p.panels.length % 5) * 14 }] }));
    setNotice('Panneau ajouté : écris ton texte dans « Texte », puis déplace-le dans l’aperçu.');
  }, []);
  const updatePanel = useCallback((id: string, patch: Partial<TextPanel>) => { setSettings((p) => ({ ...p, panels: p.panels.map((x) => x.id === id ? { ...x, ...patch } : x) })); }, []);
  const removePanel = useCallback((id: string) => { setSettings((p) => ({ ...p, panels: p.panels.filter((x) => x.id !== id) })); setNotice('Panneau supprimé.'); }, []);
  const panelPreviewStyle = useCallback((panel: TextPanel): React.CSSProperties => {
    const base: React.CSSProperties = { color: panel.color, fontWeight: 900, lineHeight: 1.1, textAlign: 'center', maxWidth: '92%' };
    if (panel.style === 'BOIS') return { ...base, background: 'linear-gradient(180deg,#9C6B3F 0%,#7A4E26 55%,#5C3A1A 100%)', border: '3px solid #3E2610', borderRadius: 8, padding: '6px 12px', boxShadow: '0 3px 0 #2E1C0A, 0 6px 14px rgba(0,0,0,.55)' };
    if (panel.style === 'NEON') return { ...base, background: 'transparent', padding: '4px 8px', textShadow: `0 0 8px ${panel.color}, 0 0 18px ${panel.color}, 0 0 28px ${panel.color}, 0 2px 2px rgba(0,0,0,.8)` };
    if (panel.style === 'BLANCHE') return { ...base, background: '#FFFFFF', border: '3px solid #0A0A0A', borderRadius: 4, padding: '6px 12px', boxShadow: '0 4px 12px rgba(0,0,0,.45)' };
    if (panel.style === 'AUTOCOLLANT') return { ...base, background: '#FFD400', border: '2px solid #0A0A0A', borderRadius: 999, padding: '6px 14px', boxShadow: '0 4px 12px rgba(0,0,0,.45)' };
    if (panel.style === 'BANDEAU') return { ...base, background: '#000000', border: '2px solid rgba(255,255,255,.65)', borderRadius: 2, padding: '6px 12px', boxShadow: '0 4px 12px rgba(0,0,0,.55)' };
    return { ...base, background: 'transparent', padding: '2px 6px', textShadow: '0 3px 0 rgba(0,0,0,.95), 0 0 16px rgba(0,0,0,.9)' };
  }, []);

  const drawExport = useCallback((canvas: HTMLCanvasElement, time: number) => {
    const s = settingsRef.current; const f = FORMATS[s.format];
    if (canvas.width !== f.w) canvas.width = f.w; if (canvas.height !== f.h) canvas.height = f.h;
    const ctx = canvas.getContext('2d'); if (!ctx) return; const w = f.w, h = f.h;
    if (s.backgroundMode === 'BLACK') { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h); }
    else if (s.backgroundMode === 'CUSTOM' && backgroundImageRef.current) { const img = backgroundImageRef.current; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h); ctx.save(); ctx.globalAlpha = s.importedOpacity / 100; const isContain = s.backgroundFit === 'CONTAIN'; const baseSc = isContain ? Math.min(w / img.naturalWidth, h / img.naturalHeight) : Math.max(w / img.naturalWidth, h / img.naturalHeight); const zoomFactor = isContain ? Math.min(100, s.bgZoom) / 100 : Math.max(100, s.bgZoom) / 100; const sc = baseSc * zoomFactor; const dw = img.naturalWidth * sc, dh = img.naturalHeight * sc; const shiftX = isContain ? (s.bgX / 100) * w : Math.max(-(dw - w) / 2, Math.min((dw - w) / 2, (s.bgX / 100) * w)); const shiftY = isContain ? (s.bgY / 100) * h : Math.max(-(dh - h) / 2, Math.min((dh - h) / 2, (s.bgY / 100) * h)); ctx.drawImage(img, w / 2 + shiftX - dw / 2, h / 2 + shiftY - dh / 2, dw, dh); ctx.restore(); }
    else if (styleImageRef.current) { const img = styleImageRef.current; const isContain = s.backgroundFit === 'CONTAIN'; const baseSc = isContain ? Math.min(w / Math.max(1, img.naturalWidth), h / Math.max(1, img.naturalHeight)) : Math.max(w / Math.max(1, img.naturalWidth), h / Math.max(1, img.naturalHeight)); const zoomFactor = isContain ? Math.min(100, s.bgZoom) / 100 : Math.max(100, s.bgZoom) / 100; const sc = baseSc * zoomFactor; const dw = img.naturalWidth * sc, dh = img.naturalHeight * sc; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h); const shiftX = isContain ? (s.bgX / 100) * w : Math.max(-(dw - w) / 2, Math.min((dw - w) / 2, (s.bgX / 100) * w)); const shiftY = isContain ? (s.bgY / 100) * h : Math.max(-(dh - h) / 2, Math.min((dh - h) / 2, (s.bgY / 100) * h)); ctx.save(); ctx.globalAlpha = 1; ctx.drawImage(img, w / 2 + shiftX - dw / 2, h / 2 + shiftY - dh / 2, dw, dh); ctx.restore(); }
    else { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h); }
    // Particules exportées : même chute de haut en bas que l'aperçu, même vitesse.
    // Ce réglage ne touche ni le fond animé ni l'équalizeur.
    if (!s.hiddenElements.includes('PARTICLES') && s.particle !== 'AUCUNE') {
      const speedFactor = particleSpeedFactor(s.particleSpeed ?? 50);
      const glyph = particleGlyphFor(s.particle);
      const pColor = s.particleColor !== 'AUTO' ? s.particleColor : s.particleHex;
      ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (let i = 0; i < 24; i++) {
        if (pseudo(i, 7) * 100 > s.particleIntensity) continue;
        const individual = 0.7 + pseudo(i, 94) * 0.6;
        const offset = pseudo(i, 95);
        const progress = ((time * speedFactor * individual) / 5 + offset) % 1;
        const px = pseudo(i, 90) * w + Math.sin(time * 0.6 + i) * 8;
        const py = -20 + progress * (h + 40);
        const pSize = (10 + pseudo(i, 93) * 12) * (w / 540);
        ctx.font = `700 ${Math.round(pSize)}px Arial, sans-serif`;
        ctx.fillStyle = pColor; ctx.globalAlpha = 0.95;
        ctx.fillText(glyph, px, py);
      }
      ctx.restore();
    }
    // Le design est rendu brut, sans transformation.
    // EXPORT : le vinyle ET la pochette tournent ensemble, dans chaque frame.
    // La rotation est dessinée sur le canvas (pas en CSS) : un seul contexte
    // tourné contient le disque, la pochette qui le remplit et la pastille
    // centrale. Vitesse identique à l'aperçu : un tour en 2 s (π rad/s).
    if (!s.hiddenElements.includes('VINYL')) {
      const rad = Math.min(w, h) * 0.255 * (s.framing.vinylZoom / 100); const cx = (s.framing.vinylX / 100) * w; const cy = (s.framing.vinylY / 100) * h;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(time * Math.PI);
      // Disque de base : cercle parfait rempli (fond or comme l'aperçu, jamais noir ni carré).
      ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.fillStyle = '#ffd400'; ctx.fill();
      if (coverImageRef.current) {
        const img = coverImageRef.current;
        // Couche de base en mode COVER : elle remplit 100% du cercle, on recadre ce qui dépasse.
        // Jamais de dessin carré sans clip : on découpe d'abord en cercle parfait.
        ctx.save(); ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.clip();
        const baseSc = Math.max((rad * 2) / Math.max(1, img.naturalWidth), (rad * 2) / Math.max(1, img.naturalHeight));
        ctx.drawImage(img, (-img.naturalWidth * baseSc) / 2, (-img.naturalHeight * baseSc) / 2, img.naturalWidth * baseSc, img.naturalHeight * baseSc);
        ctx.restore();
        // Zoom pochette par-dessus (comme l'aperçu) : seulement si différent de 100%.
        // La couche de base reste dessous, donc même en zoom < 100% le cercle reste 100% rempli, sans pixel noir.
        if (s.coverZoom !== 100) {
          ctx.save(); ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.clip();
          const sc = baseSc * (s.coverZoom / 100);
          ctx.drawImage(img, (-img.naturalWidth * sc) / 2, (-img.naturalHeight * sc) / 2, img.naturalWidth * sc, img.naturalHeight * sc);
          ctx.restore();
        }
      }
      else { ctx.save(); ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.clip(); ctx.fillStyle = '#ffd400'; ctx.fillRect(-rad, -rad, rad * 2, rad * 2); ctx.font = `${Math.round(rad)}px Arial`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🦁', 0, 4); ctx.restore(); }
      // Repère de rotation visible même sur une pochette symétrique.
      ctx.save(); ctx.fillStyle = s.accentHex; ctx.beginPath(); ctx.arc(rad * 0.62, 0, Math.max(3, rad * 0.045), 0, Math.PI * 2); ctx.fill(); ctx.restore();
      // Petit trou central par-dessus, au centre, qui tourne avec le vinyle (contexte déjà tourné).
      ctx.fillStyle = '#2A0A4E'; ctx.beginPath(); ctx.arc(0, 0, rad * 0.08, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = s.accentHex; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = s.vinylHex; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
    if (!s.hiddenElements.includes('EQUALIZER') && s.equalizer === 'CERCLE' && !s.hiddenElements.includes('VINYL')) {
      const rad = Math.min(w, h) * 0.255 * (s.framing.vinylZoom / 100); const cx = (s.framing.vinylX / 100) * w; const cy = (s.framing.vinylY / 100) * h;
      const count = 36; const maxLen = Math.max(8, rad * 0.22); const barW = Math.max(2, 3 * (w / 540));
      for (let i = 0; i < count; i++) { const v = 0.3 + 0.7 * Math.max(0, Math.sin(time * 5 + i * 0.6)); const len = Math.max(4, v * maxLen); const angle = (i * Math.PI * 2) / count; ctx.save(); ctx.translate(cx, cy); ctx.rotate(angle); ctx.fillStyle = barColorAt(i, count, s.barColor, s.eqHex1, s.eqHex2); ctx.fillRect(-barW / 2, -rad - 5 - len, barW, len); ctx.restore(); }
    } else if (!s.hiddenElements.includes('EQUALIZER') && s.equalizer !== 'AUCUN') {
      const baseY = h * 0.985; const eqH = h * 0.12; const count = 28;
      for (let i = 0; i < count; i++) { const v = 0.25 + 0.65 * Math.max(0, Math.sin(time * 5 + i * 0.6)); const bh = Math.max(6, v * eqH); const x = w * 0.06 + (i * w * 0.88) / count; ctx.fillStyle = barColorAt(i, count, s.barColor, s.eqHex1, s.eqHex2); ctx.fillRect(x, baseY - bh, (w * 0.88) / count - 3, bh); }
    }
    if (s.design !== 'PLEIN_ECRAN') {
      const fontDef = FONTS[s.fontKey] || FONTS.CLASSIQUE;
      if (s.titleVisible) { ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const sz = s.titleLayout.titleSize * (w / 540); ctx.font = `${fontDef.style} ${fontDef.weight} ${Math.round(sz)}px ${fontDef.family}`; ctx.shadowColor = 'rgba(0,0,0,.95)'; ctx.shadowBlur = 18; ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(0,0,0,.9)'; const txt = (s.title.trim() ? s.title : 'EASY').toUpperCase(); ctx.strokeText(txt, (s.titleLayout.titleX / 100) * w, (s.titleLayout.titleY / 100) * h); ctx.fillStyle = s.titleHex; ctx.fillText(txt, (s.titleLayout.titleX / 100) * w, (s.titleLayout.titleY / 100) * h); ctx.restore(); }
      if (s.artistVisible) { ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const sz = s.titleLayout.artistSize * (w / 540); ctx.font = `${fontDef.style} ${fontDef.weight} ${Math.round(sz)}px ${fontDef.family}`; ctx.shadowColor = 'rgba(0,0,0,.95)'; ctx.shadowBlur = 14; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.9)'; const txt = (s.artist.trim() ? s.artist : 'DJ SIMBAX').toUpperCase(); ctx.strokeText(txt, (s.titleLayout.artistX / 100) * w, (s.titleLayout.artistY / 100) * h); ctx.fillStyle = s.artistHex; ctx.fillText(txt, (s.titleLayout.artistX / 100) * w, (s.titleLayout.artistY / 100) * h); ctx.restore(); }
    }
    for (const panel of s.panels ?? []) {
      const text = (panel.text.trim() ? panel.text : 'ONE LOVE').toUpperCase();
      const fontSize = Math.round(w * 0.07 * (panel.size / 100));
      ctx.save(); ctx.translate((panel.x / 100) * w, (panel.y / 100) * h); ctx.rotate((panel.rotation * Math.PI) / 180);
      ctx.font = `900 ${fontSize}px Arial, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const tw = ctx.measureText(text).width; const padX = fontSize * 0.65; const padY = fontSize * 0.42; const bw = tw + padX * 2; const bh = fontSize + padY * 2;
      const drawBg = (fill: string, stroke: string | null, radius: number) => { ctx.beginPath(); const c = ctx as CanvasRenderingContext2D & { roundRect?: (x: number, y: number, width: number, height: number, r: number) => void }; if (typeof c.roundRect === 'function') c.roundRect(-bw / 2, -bh / 2, bw, bh, radius); else c.rect(-bw / 2, -bh / 2, bw, bh); ctx.fillStyle = fill; ctx.fill(); if (stroke) { ctx.lineWidth = Math.max(2, fontSize * 0.08); ctx.strokeStyle = stroke; ctx.stroke(); } };
      if (panel.style === 'BOIS') drawBg('#7A4E26', '#3E2610', Math.max(4, fontSize * 0.2));
      else if (panel.style === 'BLANCHE') drawBg('#FFFFFF', '#0A0A0A', Math.max(2, fontSize * 0.1));
      else if (panel.style === 'AUTOCOLLANT') drawBg('#FFD400', '#0A0A0A', bh / 2);
      else if (panel.style === 'BANDEAU') drawBg('#000000', 'rgba(255,255,255,.65)', Math.max(2, fontSize * 0.06));
      ctx.shadowColor = panel.style === 'NEON' ? panel.color : 'rgba(0,0,0,.95)'; ctx.shadowBlur = panel.style === 'NEON' ? 18 : panel.style === 'SANS_FOND' ? 10 : 4;
      ctx.fillStyle = panel.color; ctx.fillText(text, 0, 0);
      if (panel.style === 'NEON') { ctx.shadowBlur = 28; ctx.fillText(text, 0, 0); }
      ctx.restore();
    }
    for (const lg of vipLogosRef.current) { if (lg.hidden) continue; const img = logoImagesRef.current.get(lg.id); if (!img || !img.naturalWidth) continue; const lw = (lg.size / 100) * w; const lh = lw * (img.naturalHeight / Math.max(1, img.naturalWidth)); ctx.save(); ctx.globalAlpha = lg.opacity / 100; ctx.drawImage(img, (lg.x / 100) * w - lw / 2, (lg.y / 100) * h - lh / 2, lw, lh); ctx.restore(); }
  }, []);

  const renderClip = useCallback(async (requested?: 'MP4' | 'WEBM') => {
    const canvas = canvasRef.current; if (!canvas) return; setRendering(true); setProgress(0); setNotice(null); setExportMessage(null);
    const wantMp4 = (requested ?? exportFormat) === 'MP4';
    const hasAudio = Boolean(mp3UrlRef.current);
    let exportAudio: HTMLAudioElement | null = null;
    let audioCtx: AudioContext | null = null;
    try {
      const previewAudio = audioRef.current; if (previewAudio) { try { previewAudio.pause(); } catch {} }
      const canvasStream = canvas.captureStream(30);
      const tracks: MediaStreamTrack[] = [...canvasStream.getVideoTracks()];
      if (hasAudio && mp3UrlRef.current) {
        audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
        await audioCtx.resume();
        exportAudio = new Audio(mp3UrlRef.current);
        exportAudio.volume = Math.min(1, Math.max(0, volume / 100));
        exportAudio.muted = false;
        exportAudio.loop = false;
        const source = audioCtx.createMediaElementSource(exportAudio);
        const dest = audioCtx.createMediaStreamDestination();
        source.connect(dest);
        source.connect(audioCtx.destination);
        tracks.push(...dest.stream.getAudioTracks());
      }
      const combined = new MediaStream(tracks);
      const mp4Mimes = ['video/mp4;codecs=avc1.42E0,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4'];
      const webmMimes = hasAudio
        ? ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm;codecs=opus', 'video/webm']
        : ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
      let mime = '';
      let isMp4 = false;
      let mp4Fallback = false;
      if (wantMp4) {
        mime = mp4Mimes.find((m) => MediaRecorder.isTypeSupported(m)) ?? '';
        if (mime) { isMp4 = true; } else { mp4Fallback = true; }
      }
      if (!mime) { mime = webmMimes.find((m) => MediaRecorder.isTypeSupported(m)) ?? 'video/webm'; isMp4 = false; }
      if (mp4Fallback) setExportMessage('Votre navigateur ne permet pas le MP4 avec son, voici le WEBM avec son');
      else if (!hasAudio) setExportMessage('Ajoutez votre MP3 pour avoir du son dans le clip');
      const rec = new MediaRecorder(combined, { mimeType: mime, videoBitsPerSecond: 5_000_000, ...(hasAudio ? { audioBitsPerSecond: 128000 } : {}) });
      const chunks: Blob[] = [];
      rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
      // Durée de l'export : toute la chanson (durée réelle du MP3) par défaut,
      // sinon la durée choisie. Plus aucun arrêt fixe à 9 ou 10 secondes.
      const total = exportDurationChoice === 'FULL' ? (mp3Duration && Number.isFinite(mp3Duration) && mp3Duration > 0 ? Math.ceil(mp3Duration) : 30) : Number(exportDurationChoice);
      const started = Date.now(); let raf = 0;
      const loop = () => { const elapsed = (Date.now() - started) / 1000; drawExport(canvas, elapsed); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop);
      const iv = window.setInterval(() => { setProgress(Math.min(99, Math.round(((Date.now() - started) / 1000 / total) * 100))); }, 250);
      rec.onstop = () => {
        window.clearInterval(iv); cancelAnimationFrame(raf);
        if (exportAudio) { try { exportAudio.pause(); } catch {} }
        if (audioCtx) { void audioCtx.close().catch(() => {}); }
        const blobType = isMp4 ? 'video/mp4' : 'video/webm';
        const blob = new Blob(chunks, { type: blobType });
        setVideoUrl(URL.createObjectURL(blob));
        setExportExt(isMp4 ? 'mp4' : 'webm');
        setExportFormat(isMp4 ? 'MP4' : 'WEBM');
        setProgress(100); setRendering(false);
        if (mp4Fallback) setExportMessage('Votre navigateur ne permet pas le MP4 avec son, voici le WEBM avec son');
        else if (hasAudio) setExportMessage(`Clip prêt en ${isMp4 ? 'MP4' : 'WEBM'} avec le son de ton MP3 à ${volume} %.`);
        else setExportMessage('Ajoutez votre MP3 pour avoir du son dans le clip');
        setNotice(hasAudio ? `Ton clip visuel est prêt en ${isMp4 ? 'MP4' : 'WEBM'} avec son : télécharge-le ci-dessous.` : 'Ton clip visuel est prêt, sans son : ajoute ton MP3 pour avoir du son dans le clip.');
      };
      rec.start(250);
      if (exportAudio) { try { exportAudio.currentTime = 0; await exportAudio.play(); } catch {} }
      window.setTimeout(() => { try { rec.stop(); } catch {} }, total * 1000);
    } catch {
      if (exportAudio) { try { exportAudio.pause(); } catch {} }
      if (audioCtx) { void audioCtx.close().catch(() => {}); }
      setRendering(false);
      if (wantMp4 && hasAudio) setExportMessage('Votre navigateur ne permet pas le MP4 avec son, voici le WEBM avec son');
      setNotice('Le rendu n’a pas pu démarrer dans ce navigateur. L’aperçu reste visible.');
    }
  }, [drawExport, exportFormat, volume, mp3Duration, exportDurationChoice]);

  const inFullscreen = isFullscreen || previewFullscreen;
  useEffect(() => { const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement)); document.addEventListener('fullscreenchange', onChange); return () => document.removeEventListener('fullscreenchange', onChange); }, []);
  useEffect(() => { const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && previewFullscreen) setPreviewFullscreen(false); }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); }, [previewFullscreen]);
  const toggleFullscreen = useCallback(async () => {
    if (document.fullscreenElement) { try { await document.exitFullscreen(); } catch {} setIsFullscreen(false); return; }
    if (previewFullscreen) { setPreviewFullscreen(false); return; }
    try { const el = previewCardRef.current; const req = el?.requestFullscreen?.bind(el) as unknown as (() => Promise<void>) | undefined; if (!req) throw new Error('fullscreen non supporté'); await req(); setIsFullscreen(true); } catch { setPreviewFullscreen(true); }
  }, [previewFullscreen]);

  const { w: fw, h: fh } = FORMATS[settings.format];
  const isSmallViewport = viewportW < 640;
  const isTabletViewport = viewportW >= 640 && viewportW < 1024;
  const basePreviewW = settings.format === '16:9' ? (isSmallViewport ? 340 : isTabletViewport ? 480 : 560) : settings.format === '1:1' ? (isSmallViewport ? 230 : isTabletViewport ? 320 : 400) : (isSmallViewport ? 165 : isTabletViewport ? 260 : 300);
  const basePreviewH = settings.format === '16:9' ? (isSmallViewport ? 191 : isTabletViewport ? 270 : 315) : settings.format === '1:1' ? (isSmallViewport ? 230 : isTabletViewport ? 320 : 400) : (isSmallViewport ? 293 : isTabletViewport ? 462 : 533);
  const previewW = basePreviewW;
  const previewH = basePreviewH;
  const vinylBasePx = previewW * 0.55;
  const vinylPx = Math.round(Math.min(vinylBasePx * (settings.framing.vinylZoom / 100), previewW * 0.98, previewH * 0.98));
  const vinylRadiusX = (vinylPx / Math.max(1, previewW)) * 50;
  const vinylRadiusY = (vinylPx / Math.max(1, previewH)) * 50;
  const safeMarginX = (12 / Math.max(1, previewW)) * 100;
  const safeMarginY = (12 / Math.max(1, previewH)) * 100;
  const vinylDisplayX = Math.min(100 - vinylRadiusX - safeMarginX, Math.max(vinylRadiusX + safeMarginX, settings.framing.vinylX));
  const vinylDisplayY = Math.min(100 - vinylRadiusY - safeMarginY, Math.max(vinylRadiusY + safeMarginY, settings.framing.vinylY));
  const titleHalfY = ((Math.round((settings.format === '16:9' ? 48 : settings.format === '1:1' ? 56 : 64) * (settings.titleLayout.titleSize / 56)) / 2) / Math.max(1, previewH)) * 100 + safeMarginY;
  const artistHalfY = ((Math.round((settings.format === '16:9' ? 22 : settings.format === '1:1' ? 24 : 28) * (settings.titleLayout.artistSize / 32)) / 2) / Math.max(1, previewH)) * 100 + safeMarginY;
  const titleDisplayY = Math.min(100 - titleHalfY, Math.max(titleHalfY, settings.titleLayout.titleY));
  const artistDisplayY = Math.min(100 - artistHalfY, Math.max(artistHalfY, settings.titleLayout.artistY));
  const clampX = (v: number) => Math.min(95, Math.max(5, v));
  const titleDisplayX = clampX(settings.titleLayout.titleX);
  const artistDisplayX = clampX(settings.titleLayout.artistX);
  const isBgContain = settings.backgroundFit === 'CONTAIN';
  const effectiveBgX = settings.bgX; const effectiveBgZoom = isBgContain ? Math.min(100, settings.bgZoom) : Math.max(30, settings.bgZoom);   
  const effectiveBgY = settings.bgY;
  const bgCoverExtra = 1;
  const bgTransform = `scale(${(effectiveBgZoom / 100) * bgCoverExtra}) translate(${(effectiveBgX / 100) * 20}px, ${(effectiveBgY / 100) * 20}px)`;
  const fileVisibleLabel = settings.coverKeepWhole ? 'oui' : 'coupé';
  const bgVisibleLabel = isBgContain ? 'Fichier entier (avec barres)' : 'Plein écran (sans barre)';
  const titlePx = Math.round((settings.format === '16:9' ? 48 : settings.format === '1:1' ? 56 : 64) * (settings.titleLayout.titleSize / 56));
  const artistPx = Math.round((settings.format === '16:9' ? 22 : settings.format === '1:1' ? 24 : 28) * (settings.titleLayout.artistSize / 32));
  const chip = (active: boolean) => `dt-chip min-h-[48px] rounded-full border-2 px-4 py-2.5 text-xs font-extrabold tracking-wide transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(255,212,0,.25)] active:scale-95 ${active ? 'border-[#ffd400] bg-[#ffd400] text-black shadow-[0_6px_18px_rgba(255,212,0,.45)]' : 'border-white/20 bg-black/60 text-white hover:border-[#ffd400]/70 hover:text-[#ffd400]'}`;
  const hidden = (k: TrashKind) => settings.hiddenElements.includes(k);
  const particleGlyph = settings.particle === 'NOTES' ? '♪' : settings.particle === 'FEUILLES' ? '🍂' : settings.particle === 'COEURS' || settings.particle === 'COEURS_DORES' ? '♥' : settings.particle === 'FEU' || settings.particle === 'ETINCELLES_FEU' ? '🔥' : settings.particle === 'PAILLETTES' ? '✦' : settings.particle === 'SOLEIL' ? '☀' : settings.particle === 'LASERS' ? '⚡' : settings.particle === 'DIAMANTS' ? '◆' : settings.particle === 'PAPILLONS' ? '🦋' : settings.particle === 'FLOCONS_3D' ? '❄' : settings.particle === 'PETALES_ROSES' ? '🌸' : settings.particle === 'BULLES_VIP' ? '○' : settings.particle === 'ECLAIR_ROSE_VIP' ? '⚡' : '✦';
  const particleColor = settings.particleColor !== 'AUTO' ? settings.particleColor : settings.particleHex;

  return (
    <div data-safe-area-inset-root className="relative min-h-[100dvh] w-full overflow-x-clip text-[#E0E0E0]" style={{ boxSizing: 'border-box', paddingTop: 'var(--safe-area-inset-top)' }}>
     
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" style={{ background: 'linear-gradient(180deg, rgba(5,5,10,.62), rgba(5,5,10,.78) 55%, rgba(5,5,10,.88))' }} />

      <canvas ref={canvasRef} width={fw} height={fh} aria-hidden="true" style={{ position: 'absolute', width: 1, height: 1, opacity: 0, pointerEvents: 'none' }} />
      <div className="page-content relative z-10 mx-auto max-w-[1240px] px-3 pb-12 sm:px-5">
        <header className="flex flex-wrap items-center justify-between gap-2 py-2">
          <div className="flex min-w-0 items-center gap-2"><img src={logoUrl} alt="Logo officiel DT-CRÉATION" className="h-10 w-10 shrink-0 rounded-full border-2 border-[#ffd400] object-cover" /><p className="text-xs font-bold tracking-[0.18em] text-[#9A9A9A]">DT-CRÉATION</p></div>

        </header>
        <h1 className="neon-title mt-2 text-center font-black leading-[1.05] tracking-tight [overflow-wrap:anywhere]" style={{ fontSize: 'clamp(1.6rem, 5.5vw, 2.8rem)' }}>DT-Création CUSTOM MP4</h1>
        <h2 className="subtitle-white mt-3 text-center font-black leading-[1.05] tracking-tight [overflow-wrap:anywhere]" style={{ fontSize: 'clamp(2rem, 7vw, 3.6rem)' }}>Crée ton fichier MP4 fun, comme un pro !</h2>
        {notice && <p role="status" className="mt-4 rounded-2xl border border-white/10 bg-white/[.04] px-4 py-3 text-sm [overflow-wrap:anywhere]">{notice}</p>}

        <main className="studio-main mt-5">
          <section id="apercu-clip" aria-label="Aperçu du clip" data-format={settings.format} className="studio-preview-col" style={{ '--preview-ar': settings.format === '16:9' ? '16 / 9' : settings.format === '1:1' ? '1 / 1' : '9 / 16' } as React.CSSProperties}>
            <div ref={previewCardRef} className={`preview-card metal-frame relative overflow-hidden rounded-[24px] border border-white/10 bg-black shadow-2xl ${previewFullscreen ? 'css-fullscreen' : ''}`}>
              <span aria-hidden="true" className="rivet rivet-tl" /><span aria-hidden="true" className="rivet rivet-tr" /><span aria-hidden="true" className="rivet rivet-bl" /><span aria-hidden="true" className="rivet rivet-br" />
              <div className="relative">
                <div ref={previewFrameRef} onPointerMove={onDragPointerMove} onPointerUp={onDragPointerUp} onPointerCancel={onDragPointerUp} className={`preview-frame relative cursor-grab overflow-hidden rounded-[16px] border border-white/10 active:cursor-grabbing [touch-action:none] ${isPreviewPlaying ? 'playing' : ''}`} style={{ position: 'relative', width: previewW, height: previewH, maxWidth: '92vw', flexShrink: 0, overflow: 'hidden', margin: '0 auto', backgroundColor: '#000' } as React.CSSProperties} aria-label={`Aperçu du clip ${settings.title || 'EASY'} de ${settings.artist || 'DJ SIMBAX'}`}>
                  {settings.backgroundMode === 'BLACK' ? <div aria-hidden="true" className="absolute inset-0 z-[1] bg-black" />
                    : settings.backgroundMode === 'CUSTOM' && backgroundUrl ? <img src={backgroundUrl} alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] h-full w-full" style={{ objectFit: isBgContain ? 'contain' : 'cover', opacity: settings.importedOpacity / 100, transform: bgTransform, transformOrigin: 'center center', width: '100%', height: '100%', top: 0, left: 0, margin: 0, padding: 0, background: '#000' }} />
                    : <><img src={styleBgUrl} alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] h-full w-full" style={{ objectFit: isBgContain ? 'contain' : 'cover', opacity: 1, transform: bgTransform, transformOrigin: 'center center', width: '100%', height: '100%', top: 0, left: 0, margin: 0, padding: 0, background: '#000' }} /></>}
                  <div aria-label="Fond : glisse pour déplacer le fond" title="Glisse pour déplacer le fond" onPointerDown={(e) => startDrag(e, 'BACKGROUND')} className="absolute inset-0 z-[3] cursor-grab active:cursor-grabbing [touch-action:none]" />
                  {settings.animatedBg !== 'AUCUN' && <AnimatedBackground kind={settings.animatedBg} speed={settings.animatedBgSpeed} colors={{ from: settings.bgFrom, to: settings.bgTo, accent: settings.accentHex, eq1: settings.eqHex1, eq2: settings.eqHex2 }} />}
                  {!hidden('PARTICLES') && settings.particle !== 'AUCUNE' && <div aria-hidden="true" className="dt-particles pointer-events-none absolute inset-0 z-[5]">{Array.from({ length: 12 }).map((_, i) => pseudo(i, 7) * 100 <= settings.particleIntensity ? <span key={i} className="absolute" style={{ left: `${pseudo(i, 90) * 92}%`, top: '-6%', fontSize: 13 + pseudo(i, 93) * 14, color: particleColor, animation: `dt-fall ${((3 + pseudo(i, 94) * 3) / particleSpeedFactor(settings.particleSpeed ?? 50)).toFixed(2)}s linear ${((-pseudo(i, 95) * 5) / particleSpeedFactor(settings.particleSpeed ?? 50)).toFixed(2)}s infinite` }}>{particleGlyph}</span> : null)}</div>}
                  {!hidden('VINYL') && (
                    <div aria-label="Vinyle : glisse pour déplacer" title="Glisse pour déplacer le vinyle" onPointerDown={(e) => startDrag(e, 'VINYL')} className="absolute z-[10] cursor-grab active:cursor-grabbing [touch-action:none]" style={{ left: `${vinylDisplayX}%`, top: `${vinylDisplayY}%`, width: vinylPx, height: vinylPx, transform: 'translate(-50%,-50%)' }}>
                      <div key={previewRunId} className="dt-vinyl-spin absolute inset-0 overflow-hidden rounded-full shadow-[0_0_40px_rgba(0,0,0,.8)]" style={{ background: '#ffd400', border: `3px solid ${settings.vinylHex}`, borderRadius: '50%' }}>
                        <div aria-label="Pochette : glisse pour déplacer" title="Glisse pour déplacer la pochette" onPointerDown={(e) => startDrag(e, 'COVER')} className="absolute inset-0 z-[1] flex cursor-grab items-center justify-center overflow-hidden rounded-full active:cursor-grabbing [touch-action:none]" style={{ width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden', background: '#ffd400' }}>
                          {coverUrl ? (<>
                            <img src={coverUrl} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }} />
                            <img src={coverUrl} alt="" className="absolute inset-0 h-full w-full" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', transform: `scale(${settings.coverZoom / 100})`, transformOrigin: 'center center' }} />
                          </>) : <span style={{ fontSize: Math.round(vinylPx * 0.38), lineHeight: 1 }}>🦁</span>}
                        </div>
                        <span className="absolute left-1/2 top-1/2 z-[2] rounded-full border-2 bg-[#2A0A4E]" style={{ width: Math.round(vinylPx * 0.16), height: Math.round(vinylPx * 0.16), transform: 'translate(-50%,-50%)', borderColor: settings.accentHex }} />
                      </div>
                    </div>
                  )}
                  {vipLogos.filter((l) => !l.hidden).map((logo) => (<div key={logo.id} role="button" tabIndex={0} aria-label={`Logo ${logo.name} : glisse-moi pour déplacer`} title="Glisse-moi pour déplacer le logo" onPointerDown={(e) => startDrag(e, 'LOGO', logo.id)} onPointerMove={onDragPointerMove} onPointerUp={onDragPointerUp} onPointerCancel={onDragPointerUp} className={`absolute z-[15] cursor-grab active:cursor-grabbing [touch-action:none] ${draggingLogoId === logo.id ? 'cursor-grabbing' : ''}`} style={{ left: `${logo.x}%`, top: `${logo.y}%`, width: `${logo.size}%`, opacity: logo.opacity / 100, transform: 'translate(-50%,-50%)' }}><img src={logo.url} alt={logo.name} draggable={false} className="pointer-events-none block h-auto w-full object-contain" /></div>))}
                  {settings.panels.map((panel) => (<div key={panel.id} role="button" tabIndex={0} aria-label={`Panneau ${panel.text || 'sans texte'} : glisse-moi pour déplacer`} title="Glisse-moi pour déplacer le panneau" onPointerDown={(e) => startDrag(e, 'PANEL', panel.id)} onPointerMove={onDragPointerMove} onPointerUp={onDragPointerUp} onPointerCancel={onDragPointerUp} className={`absolute z-[25] cursor-grab select-none active:cursor-grabbing [touch-action:none] ${draggingPanelId === panel.id ? 'cursor-grabbing' : ''}`} style={{ left: `${panel.x}%`, top: `${panel.y}%`, transform: `translate(-50%,-50%) rotate(${panel.rotation}deg)`, fontSize: Math.round(previewW * 0.07 * (panel.size / 100)), ...panelPreviewStyle(panel), overflowWrap: 'anywhere' }}><span className="pointer-events-none block" style={{ overflowWrap: 'anywhere' }}>{(panel.text.trim() ? panel.text : 'ONE LOVE').toUpperCase()}</span></div>))}
                  {!hidden('EQUALIZER') && settings.equalizer === 'CERCLE' && !hidden('VINYL') && (() => {
                    const circleCount = 36;
                    const circleSize = vinylPx + 24;
                    const circleGap = 12;
                    return (
                      <div key={previewRunId} aria-hidden="true" className="pointer-events-none absolute z-[11]" style={{ left: `${vinylDisplayX}%`, top: `${vinylDisplayY}%`, width: circleSize, height: circleSize, transform: 'translate(-50%,-50%)' }}>
                        {Array.from({ length: circleCount }).map((_, i) => {
                          const color = barColorAt(i, circleCount, settings.barColor, settings.eqHex1, settings.eqHex2);
                          return (
                            <span key={i} className="absolute inset-0" style={{ transform: `rotate(${(i * 360) / circleCount}deg)` }}>
                              <span className="dt-eq-circle-bar absolute" style={{ left: '50%', top: circleGap, width: 4, height: 12, borderRadius: 999, background: color, boxShadow: `0 0 6px ${color}`, animationDelay: `${(i % 7) * 0.12}s`, animationDuration: `${0.7 + (i % 5) * 0.13}s` }} />
                            </span>
                          );
                        })}
                      </div>
                    );
                  })()}
                  {!hidden('EQUALIZER') && settings.equalizer !== 'AUCUN' && settings.equalizer !== 'CERCLE' && (
                    <div key={previewRunId} aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 right-0 z-[30] flex items-end justify-center" style={{ display: 'flex', height: 70, gap: 4, padding: '0 12px' }}>
                      {settings.equalizer === 'VAGUE' ? (
                        <svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true" style={{ width: '100%', height: 70, display: 'block' }}><defs><linearGradient id="dt-eq-wave-grad" x1="0" y1="0" x2="1" y2="0">{barGradientStops(settings.barColor, settings.eqHex1, settings.eqHex2).map((c, idx, arr) => (<stop key={idx} offset={`${arr.length <= 1 ? 0 : (idx / (arr.length - 1)) * 100}%`} stopColor={c} />))}</linearGradient></defs><path d="M0 10 Q12 2 25 10 T50 10 T75 10 T100 10" fill="none" stroke="url(#dt-eq-wave-grad)" strokeWidth="3" /><path d="M0 15 Q12 7 25 15 T50 15 T75 15 T100 15" fill="none" stroke="url(#dt-eq-wave-grad)" strokeWidth="2.5" /><path d="M0 6 Q12 12 25 6 T50 6 T75 6 T100 6" fill="none" stroke="url(#dt-eq-wave-grad)" strokeWidth="1.5" opacity="0.7" /></svg>
                      ) : settings.equalizer === 'RONDES' ? (
                        Array.from({ length: 18 }).map((_, i) => (<span key={i} className="dt-eq-bar flex-1" style={{ height: '100%', borderRadius: 999, background: barColorAt(i, 18, settings.barColor, settings.eqHex1, settings.eqHex2), animationDelay: `${(i % 7) * 0.12}s`, animationDuration: `${0.7 + (i % 5) * 0.13}s` }} />))
                      ) : (
                        Array.from({ length: 28 }).map((_, i) => (<span key={i} className="dt-eq-bar flex-1 rounded-t" style={{ height: '100%', background: barColorAt(i, 28, settings.barColor, settings.eqHex1, settings.eqHex2), animationDelay: `${(i % 7) * 0.12}s`, animationDuration: `${0.7 + (i % 5) * 0.13}s` }} />))
                      )}
                    </div>
                  )}
                  {settings.titleVisible && settings.design !== 'PLEIN_ECRAN' && (
                    <div role="button" tabIndex={0} aria-label="Titre : glisse-moi pour déplacer" title="Glisse-moi" onPointerDown={(e) => onTextPointerDown(e, 'TITLE')} onPointerMove={onTextPointerMove} onPointerUp={onTextPointerUp} onPointerCancel={onTextPointerUp} className="group absolute z-[20] cursor-grab select-none text-center active:cursor-grabbing [touch-action:none]" style={{ position: 'absolute', left: `${titleDisplayX}%`, top: `${titleDisplayY}%`, transform: 'translate(-50%,-50%)', width: 'max-content', maxWidth: '90%', textAlign: 'center' }}>
                      <p className="leading-none [overflow-wrap:anywhere]" style={{ fontFamily: FONTS[settings.fontKey].family, fontWeight: FONTS[settings.fontKey].weight, fontStyle: FONTS[settings.fontKey].style, color: settings.titleHex, fontSize: titlePx, textShadow: '0 4px 0 rgba(0,0,0,.95), 0 0 24px rgba(0,0,0,.98)' }}>{(settings.title.trim() ? settings.title : 'EASY').toUpperCase()}</p>
                      <span className={`pointer-events-none mt-1 inline-block rounded-full bg-black/75 px-2 py-0.5 text-[10px] font-bold text-white transition ${draggingText === 'TITLE' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'}`}>Glisse-moi</span>
                    </div>
                  )}
                  {settings.artistVisible && settings.design !== 'PLEIN_ECRAN' && (
                    <div role="button" tabIndex={0} aria-label="Artiste : glisse-moi pour déplacer" title="Glisse-moi" onPointerDown={(e) => onTextPointerDown(e, 'ARTIST')} onPointerMove={onTextPointerMove} onPointerUp={onTextPointerUp} onPointerCancel={onTextPointerUp} className="group absolute z-[20] cursor-grab select-none text-center active:cursor-grabbing [touch-action:none]" style={{ position: 'absolute', left: `${artistDisplayX}%`, top: `${artistDisplayY}%`, transform: 'translate(-50%,-50%)', width: 'max-content', maxWidth: '90%', textAlign: 'center' }}>
                      <p className="leading-none [overflow-wrap:anywhere]" style={{ fontFamily: FONTS[settings.fontKey].family, fontWeight: FONTS[settings.fontKey].weight, fontStyle: FONTS[settings.fontKey].style, color: settings.artistHex, fontSize: artistPx, textShadow: '0 3px 0 rgba(0,0,0,.95), 0 0 18px rgba(0,0,0,.98)' }}>{(settings.artist.trim() ? settings.artist : 'DJ SIMBAX').toUpperCase()}</p>
                      <span className={`pointer-events-none mt-1 inline-block rounded-full bg-black/75 px-2 py-0.5 text-[10px] font-bold text-white transition ${draggingText === 'ARTIST' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'}`}>Glisse-moi</span>
                    </div>
                  )}
                </div>
              </div>
              {inFullscreen && (<button type="button" onClick={() => void toggleFullscreen()} className="absolute right-2 top-2 z-30 inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full bg-black/70 px-3 text-xs font-bold text-white"><X size={16} /> Quitter plein écran</button>)}
            </div>
            <div className="preview-controls mt-3 flex w-full flex-wrap items-center justify-center gap-2">
              <audio ref={audioRef} src={mp3Url ?? undefined} preload="auto" aria-hidden="true" className="hidden" />
              <button type="button" onClick={togglePreviewPlayback} aria-pressed={isPreviewPlaying} className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-[#ffd400] px-5 py-3 text-sm font-black text-black">{isPreviewPlaying ? '⏸️ PAUSE APERÇU' : '▶️ LECTURE APERÇU'}</button>
              <button type="button" onClick={stopPreview} className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/20 bg-black/50 px-4 py-3 text-sm font-bold text-white">⏹️ STOP APERÇU</button>
              <p role="status" aria-live="polite" className="inline-flex min-h-[52px] items-center rounded-full border border-white/15 bg-black/50 px-4 text-sm font-bold text-white">Aperçu : {formatPreviewTime(previewSeconds)}</p>
              <div className="flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-2">
                <span className="text-sm font-bold">🔊 VOLUME</span>
                <button type="button" onClick={() => setIsMuted((v) => !v)} aria-pressed={!isMuted} aria-label={isMuted ? 'Remettre le son' : 'Couper le son'} className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-white px-3 text-sm font-bold text-black">{isMuted ? '🔇 Muet' : '🔊 Son'}</button>
                <label className="flex items-center gap-2 text-sm font-bold" htmlFor="volume-apercu"><span className="sr-only">Volume de l'aperçu</span><input id="volume-apercu" type="range" min={0} max={100} value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="w-32 sm:w-40" /></label>
                <span aria-live="polite" className="min-w-[48px] text-center text-sm font-bold">{volume} %</span>
              </div>
            </div>
            {audioHint && <p role="status" className="mt-2 w-full text-center text-sm font-bold text-[#ffd400]">{audioHint}</p>}
          </section>
          <section aria-label="Bouger / Zoomer" className="studio-bouger-col">
            <div className="metal-panel mt-4 w-full rounded-[24px] border border-[#ffd400]/50 bg-black/45 p-4 backdrop-blur-sm sm:p-5">
              <h2 className="font-display text-xl">Bouger / Zoomer</h2>
              <p className="mt-1 text-sm text-[#9A9A9A]">Tous les curseurs changent l’aperçu tout de suite et sont sauvegardés. Tu peux aussi attraper chaque élément dans l’aperçu.</p>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2" role="group" aria-label="Mode d'affichage du fond">
                <button type="button" onClick={() => { update({ backgroundFit: 'COVER', framing: { ...settings.framing, bgFit: 'COVER' } }); setNotice('Fond : plein écran appliqué — le fond remplit 100% de l’aperçu, sans barre.'); }} aria-pressed={settings.backgroundFit === 'COVER'} className={`min-h-[64px] rounded-2xl border-2 px-4 py-3 text-left text-sm font-black ${settings.backgroundFit === 'COVER' ? 'border-[#ffd400] bg-[#ffd400] text-black' : 'border-white/20 bg-black/50 text-white'}`}>FOND : PLEIN ÉCRAN<span className={`mt-1 block text-xs font-normal ${settings.backgroundFit === 'COVER' ? 'text-black/70' : 'text-[#9A9A9A]'}`}>Remplit 100% de l’aperçu, aucune barre</span></button>
                <button type="button" onClick={() => { update({ backgroundFit: 'CONTAIN', framing: { ...settings.framing, bgFit: 'CONTAIN' } }); setNotice('Fond : fichier entier appliqué — tout le fichier visible, avec barres.'); }} aria-pressed={settings.backgroundFit === 'CONTAIN'} className={`min-h-[64px] rounded-2xl border-2 px-4 py-3 text-left text-sm font-black ${settings.backgroundFit === 'CONTAIN' ? 'border-[#ffd400] bg-[#ffd400] text-black' : 'border-white/20 bg-black/50 text-white'}`}>FOND : FICHIER ENTIER<span className={`mt-1 block text-xs font-normal ${settings.backgroundFit === 'CONTAIN' ? 'text-black/70' : 'text-[#9A9A9A]'}`}>Tout le fichier visible, avec barres</span></button>
              </div>
              <p className="mt-2 text-xs font-bold text-[#9A9A9A]">Fond actuel : {bgVisibleLabel}</p>
              <button type="button" onClick={() => { update({ coverKeepWhole: !settings.coverKeepWhole }); setNotice(settings.coverKeepWhole ? 'Pochette : mode remplir — la pochette peut être rognée.' : 'Pochette : ne pas couper — toute la pochette reste visible.'); }} aria-pressed={settings.coverKeepWhole} role="switch" aria-checked={settings.coverKeepWhole} className={`mt-3 flex min-h-[56px] w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 text-left text-sm font-bold ${settings.coverKeepWhole ? 'border-[#ffd400] bg-[#ffd400] text-black' : 'border-white/20 bg-black/50 text-white'}`}><span>Ne pas couper la pochette<br /><span className={`text-xs font-normal ${settings.coverKeepWhole ? 'text-black/70' : 'text-[#9A9A9A]'}`}>{settings.coverKeepWhole ? 'Activé : pochette entière visible (séparé du fond)' : 'Désactivé : pochette en plein cercle'}</span></span><span aria-hidden="true" className={`inline-flex min-h-[32px] min-w-[64px] shrink-0 items-center justify-center rounded-full px-2 text-xs font-black ${settings.coverKeepWhole ? 'bg-black text-[#ffd400]' : 'bg-white/10 text-white'}`}>{settings.coverKeepWhole ? 'ON' : 'OFF'}</span></button>
              <p className="mt-2 text-xs text-[#9A9A9A]">Zone de sécurité : titre, artiste, vinyle et pochette restent à l’intérieur du cadre avec 12px de marge — s’ils sortent, ils sont ramenés automatiquement.</p>
              <div className="mt-4 rounded-2xl border border-white/10 bg-black/40 p-3">
                <p className="text-sm font-bold">Aperçu animé</p>
                <p className="mt-2 text-xs text-[#9A9A9A]">Le vinyle tourne et l’équalizer bouge en continu dans l’aperçu.</p>
                {draggingKind && <p role="status" className="mt-2 text-xs font-bold text-[#ffd400]">Déplacement en cours : {draggingKind === 'VINYL' ? 'Vinyle' : draggingKind === 'COVER' ? 'Pochette' : draggingKind === 'BACKGROUND' ? 'Fond' : draggingKind === 'TITLE' ? 'Titre' : draggingKind === 'LOGO' ? 'Logo' : 'Artiste'}</p>}
              </div>
              <p className="mt-4 text-sm text-[#9A9A9A]">Zooms et positions : une seule fois, dans « Zooms – pochette, vinyle, fond » plus bas. Ici, glisse les éléments directement dans l’aperçu.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" onClick={() => { updateFraming({ vinylX: 50, vinylY: 35, vinylZoom: 100 }); update({ coverZoom: 100, bgZoom: 100, bgX: 0, bgY: 0 }); setNotice('Vinyle, pochette et fond recentrés.'); }} className="min-h-[44px] rounded-full bg-white px-4 text-sm font-bold text-black">Recentrer vinyle, pochette et fond</button>
                <button type="button" onClick={() => { updateTitleLayout({ titleX: 50, titleY: 50, artistX: 50, artistY: 70 }); setNotice('Texte recentré : titre et artiste au centre.'); }} className="min-h-[44px] rounded-full border border-white/15 px-4 text-sm font-bold">Recentrer le texte</button>
              </div>
              <p className="mt-3 text-xs text-[#9A9A9A]">Titre / Artiste : attrape-les directement dans l’aperçu pour les déplacer.</p>
            </div>
          </section>

          <section aria-label="Réglages du clip" className="studio-settings-col" style={{ position: 'relative', zIndex: 10, pointerEvents: 'auto' }}>
            <div role="tablist" aria-label="Onglets de réglages" className="dt-tabs z-30 mb-5 flex flex-wrap gap-2.5 rounded-[28px] border border-[#ffd400]/25 bg-black/70 p-3 shadow-[0_10px_30px_rgba(0,0,0,.5)] backdrop-blur-md">{TOOLS.map((t) => { const active = toolTab === t.key; const Icon = t.Icon; return (<button key={t.key} type="button" role="tab" aria-selected={active} onClick={() => setToolTab(t.key)} className={`group inline-flex min-h-[56px] flex-1 items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-extrabold tracking-wide transition-all duration-200 hover:-translate-y-0.5 active:scale-95 sm:flex-none sm:px-5 ${active ? 'bg-[#ffd400] text-black shadow-[0_8px_24px_rgba(255,212,0,.55)] ring-2 ring-white/60' : 'border-2 border-white/15 bg-[#1a1a1a] text-white hover:border-[#ffd400] hover:bg-[#ffd400]/10 hover:text-[#ffd400] hover:shadow-[0_8px_20px_rgba(255,212,0,.2)]'}`}><Icon size={19} strokeWidth={2.6} className={active ? 'text-black' : 'text-[#ffd400] group-hover:scale-110 transition-transform'} /><span>{t.label}</span>{active && <span aria-hidden="true" className="ml-0.5 inline-block h-2 w-2 rounded-full bg-black" />}</button>); })}</div>
            <div className={`metal-panel mt-4 rounded-[24px] p-4 sm:p-5 ${toolTab === 'FICHIER' ? 'files-frame-translucent' : 'border border-white/10 bg-black/45 backdrop-blur-sm'}`}>
              {toolTab === 'FICHIER' && (<div id="fichier-section">
                <h2 className="font-display text-xl sm:text-2xl">Fichier</h2>
                <p className="mt-1 text-sm text-[#9A9A9A]">Importe ta pochette et ton fond. L’aperçu EASY reste visible.</p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 px-3 text-xs">{settings.format} • {LAYOUTS[settings.design]?.label || settings.design}</span>
                </div>
                <p className="mt-2 text-xs font-bold [overflow-wrap:anywhere]">Fichier entier visible : {fileVisibleLabel}</p>
                <div className="files-inner mt-4 rounded-2xl border border-white/20 bg-black/10 p-4 backdrop-blur-sm">
                  <p className="font-bold">Ma pochette — lion par défaut</p>
                  <p className="mt-1 text-sm text-[#9A9A9A]">Sans pochette, le lion DT-CRÉATION tourne sur le vinyle. Avec pochette, c’est ta pochette qui tourne.</p>
                  <label className="mt-3 block text-sm font-bold" htmlFor="pochette-input">Choisir ma pochette</label>
                  <input ref={coverInputRef} id="pochette-input" type="file" accept="image/*,.jpg,.jpeg,.png,.webp" aria-label="Choisir ma pochette" onChange={(e) => { void handleCover(e.target.files?.[0]); e.target.value = ''; }} className="mt-2 block w-full cursor-pointer rounded-xl border border-white/20 bg-black/10 px-3 py-3 text-sm file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-white file:px-4 file:py-2 file:font-bold file:text-black" />
                  {coverError && <p role="alert" className="mt-2 flex items-start gap-2 text-sm text-red-300"><AlertTriangle size={16} className="mt-0.5 shrink-0" /> {coverError}</p>}
                  {coverName && <p className="mt-2 text-sm [overflow-wrap:anywhere]">Pochette : {coverName}</p>}
                  <p className="mt-2 text-xs font-bold [overflow-wrap:anywhere]">Pochette entière visible : {fileVisibleLabel} — réglage séparé du fond.</p>
                  <button type="button" onClick={removeCover} className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-black/40 px-4 text-sm font-bold"><Trash2 size={16} /> Supprimer la pochette</button>
                </div>
                <div className="files-inner mt-4 rounded-2xl border border-white/20 bg-black/10 p-4 backdrop-blur-sm">
                  <p className="font-bold">Mon MP3 - Télécharger</p>
                  <p className="mt-1 text-sm text-[#9A9A9A]">Choisis ton MP3 pour le télécharger avec son vrai nom.</p>
                  <input ref={mp3InputRef} type="file" accept=".mp3,audio/mpeg" aria-label="Choisir mon MP3" onChange={(e) => { void handleMp3(e.target.files?.[0]); e.target.value = ''; }} className="sr-only" />
                  <button type="button" onClick={() => mp3InputRef.current?.click()} className="mt-3 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-black">🎵 Choisir mon MP3</button>
                  {mp3Error && <p role="alert" className="mt-2 text-sm text-red-300">{mp3Error}</p>}
                  {mp3Name && mp3Size !== null && <p className="mt-3 text-sm font-bold [overflow-wrap:anywhere]">{mp3Name} - {formatMp3Size(mp3Size)}</p>}
                  {mp3Url && mp3Name ? (
                    <a href={mp3Url} download={mp3Name} className="mt-3 inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-xl bg-[#ffd400] px-4 py-3 text-base font-black text-black">⬇️ TÉLÉCHARGER MON MP3</a>
                  ) : (
                    <span aria-disabled="true" className="mt-3 inline-flex min-h-[56px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-[#ffd400]/50 px-4 py-3 text-base font-black text-black/60">⬇️ TÉLÉCHARGER MON MP3</span>
                  )}
                  {!mp3Url && <p className="mt-2 text-xs text-[#9A9A9A]">Choisis d&apos;abord ton MP3 pour le télécharger.</p>}
                </div>
                <div className="files-inner mt-4 rounded-2xl border border-white/20 bg-black/10 p-4 backdrop-blur-sm">
                  <p className="font-bold">Fond perso</p>
                  <p className="mt-1 text-sm text-[#9A9A9A] [overflow-wrap:anywhere]">{settings.backgroundMode === 'CUSTOM' && backgroundUrl ? `Fond personnalisé : ${backgroundName}` : settings.backgroundMode === 'BLACK' ? 'Fond noir propre, sans logo ni image.' : 'Fond par défaut DT-CRÉATION : violet sombre et or, logo en entier.'}</p>
                  <label className="mt-3 block text-sm font-bold" htmlFor="fond-input">Choisir un fond</label>
                  <input ref={backgroundInputRef} id="fond-input" type="file" accept="image/*,.jpg,.jpeg,.png,.webp" aria-label="Choisir mon fond" onChange={(e) => { void handleBackground(e.target.files?.[0]); e.target.value = ''; }} className="mt-2 block w-full cursor-pointer rounded-xl border border-white/20 bg-black/10 px-3 py-3 text-sm file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-white file:px-4 file:py-2 file:font-bold file:text-black" />
                  {backgroundError && <p role="alert" className="mt-2 text-sm text-red-300">{backgroundError}</p>}
                  <p className="mt-2 text-xs font-bold [overflow-wrap:anywhere]">Fond : {bgVisibleLabel}</p>
                  <div className="mt-3 flex flex-wrap gap-2"><button type="button" onClick={revertToLogoBackground} className="min-h-[44px] rounded-xl border border-white/15 px-3 text-sm font-bold">Fond DT-CRÉATION</button><button type="button" onClick={() => { update({ backgroundMode: 'BLACK' }); setNotice('Fond noir appliqué.'); }} className="min-h-[44px] rounded-xl border border-white/15 px-3 text-sm font-bold">Fond noir</button><button type="button" onClick={removeBackground} className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-red-500/40 bg-red-500/10 px-3 text-sm font-bold text-red-300"><Trash2 size={15} /> Supprimer le fond</button></div>
                  {settings.backgroundMode === 'CUSTOM' && <p className="mt-2 text-xs text-[#9A9A9A]">Opacité et zoom du fond : réglés dans « Zooms – pochette, vinyle, fond ».</p>}
                </div>
              </div>)}
              {toolTab === 'TEXTE' && (<div>
                <h2 className="font-display text-xl sm:text-2xl">Texte</h2>
                <p className="mt-1 text-sm text-[#9A9A9A]">Titre et artiste : écris ici, l’aperçu change tout de suite.</p>
                <label className="mt-4 block text-sm font-bold" htmlFor="studio-title">Titre du morceau</label>
                <input id="studio-title" type="text" value={settings.title} onChange={(e) => update({ title: e.target.value })} placeholder="EASY" maxLength={48} autoComplete="off" />
                <button type="button" onClick={() => toggleHidden('TITLE')} aria-pressed={settings.titleVisible} className={`mt-2 min-h-[44px] w-full rounded-xl px-4 py-2.5 text-sm font-bold ${!settings.titleVisible ? 'bg-[#ffd400] text-black' : 'border border-white/15 bg-black/40 text-white'}`}>{!settings.titleVisible ? 'Afficher le titre' : 'Masquer le titre'}</button>
                <label className="mt-3 block text-sm font-bold" htmlFor="studio-artist">Nom d’artiste</label>
                <input id="studio-artist" type="text" value={settings.artist} onChange={(e) => update({ artist: e.target.value })} placeholder="DJ SIMBAX" maxLength={48} autoComplete="off" />
                <button type="button" onClick={() => toggleHidden('ARTIST')} aria-pressed={settings.artistVisible} className={`mt-2 min-h-[44px] w-full rounded-xl px-4 py-2.5 text-sm font-bold ${!settings.artistVisible ? 'bg-[#ffd400] text-black' : 'border border-white/15 bg-black/40 text-white'}`}>{!settings.artistVisible ? 'Afficher l’artiste' : 'Masquer l’artiste'}</button>
                <p className="mt-5 text-sm font-bold">Police du titre</p>
                <div className="mt-2 flex flex-wrap gap-2">{(Object.keys(FONTS) as FontKey[]).map((k) => (<button key={k} type="button" onClick={() => update({ fontKey: k })} aria-pressed={settings.fontKey === k} className={chip(settings.fontKey === k)} style={{ fontFamily: FONTS[k].family, fontWeight: FONTS[k].weight, fontStyle: FONTS[k].style }}>{FONTS[k].label}</button>))}</div>
                <p className="mt-5 text-sm font-bold">Couleur du titre</p>
                <div className="mt-2 flex flex-wrap gap-2">{(Object.keys(TITLE_COLORS) as TitleColorKey[]).map((k) => (<button key={k} type="button" onClick={() => update({ titleColor: k, titleHex: TITLE_COLORS[k].hex })} aria-pressed={settings.titleHex === TITLE_COLORS[k].hex} className={chip(settings.titleHex === TITLE_COLORS[k].hex)}><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-full border border-white/40 align-middle" style={{ backgroundColor: TITLE_COLORS[k].hex }} />{TITLE_COLORS[k].label}</button>))}</div>
                <p className="mt-5 text-sm font-bold">Couleur de l’artiste</p>
                <div className="mt-2 flex flex-wrap gap-2">{(Object.keys(TITLE_COLORS) as TitleColorKey[]).map((k) => (<button key={k} type="button" onClick={() => update({ artistColor: k, artistHex: TITLE_COLORS[k].hex })} aria-pressed={settings.artistHex === TITLE_COLORS[k].hex} className={chip(settings.artistHex === TITLE_COLORS[k].hex)}><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-full border border-white/40 align-middle" style={{ backgroundColor: TITLE_COLORS[k].hex }} />{TITLE_COLORS[k].label}</button>))}</div>
                <label className="mt-5 block text-sm font-bold" htmlFor="titre-taille">Taille du titre — {settings.titleLayout.titleSize}</label>
                <input id="titre-taille" type="range" min={20} max={120} value={settings.titleLayout.titleSize} onChange={(e) => updateTitleLayout({ titleSize: Number(e.target.value) })} className="mt-1 w-full" />
                <label className="mt-3 block text-sm font-bold" htmlFor="artiste-taille">Taille de l’artiste — {settings.titleLayout.artistSize}</label>
                <input id="artiste-taille" type="range" min={16} max={90} value={settings.titleLayout.artistSize} onChange={(e) => updateTitleLayout({ artistSize: Number(e.target.value) })} className="mt-1 w-full" />
                <p className="mt-5 text-sm font-bold">Position du titre</p>
                <label className="mt-2 block text-sm font-bold" htmlFor="titre-x">Titre — gauche / droite — {settings.titleLayout.titleX}%</label>
                <input id="titre-x" type="range" min={5} max={95} value={settings.titleLayout.titleX} onChange={(e) => updateTitleLayout({ titleX: Number(e.target.value) })} className="mt-1 w-full" />
                <label className="mt-3 block text-sm font-bold" htmlFor="titre-y">Titre — haut / bas — {settings.titleLayout.titleY}%</label>
                <input id="titre-y" type="range" min={5} max={95} value={settings.titleLayout.titleY} onChange={(e) => updateTitleLayout({ titleY: Number(e.target.value) })} className="mt-1 w-full" />
                <p className="mt-5 text-sm font-bold">Position de l’artiste</p>
                <label className="mt-2 block text-sm font-bold" htmlFor="artiste-x">Artiste — gauche / droite — {settings.titleLayout.artistX}%</label>
                <input id="artiste-x" type="range" min={5} max={95} value={settings.titleLayout.artistX} onChange={(e) => updateTitleLayout({ artistX: Number(e.target.value) })} className="mt-1 w-full" />
                <label className="mt-3 block text-sm font-bold" htmlFor="artiste-y">Artiste — haut / bas — {settings.titleLayout.artistY}%</label>
                <input id="artiste-y" type="range" min={5} max={95} value={settings.titleLayout.artistY} onChange={(e) => updateTitleLayout({ artistY: Number(e.target.value) })} className="mt-1 w-full" />
                <p className="mt-1 text-xs text-[#9A9A9A]">Tu peux aussi attraper le titre ou l’artiste directement dans l’aperçu et les glisser où tu veux, à la souris ou au doigt.</p>
                <button type="button" onClick={() => { updateTitleLayout({ titleX: 50, titleY: 50, artistX: 50, artistY: 70 }); setNotice('Texte recentré : titre et artiste au centre.'); }} className="mt-3 min-h-[44px] w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm font-bold">Recentrer le texte</button>
                <div className="mt-6 rounded-2xl border border-[#ffd400]/50 bg-black/40 p-3 sm:p-4">
                  <p className="text-sm font-bold">Textes / Panneaux</p>
                  <p className="mt-1 text-xs text-[#9A9A9A]">Ajoute des pancartes comme ONE LOVE ou GOOD VIBES. Elles apparaissent dans l’aperçu et dans le clip exporté. Déplace-les à la souris ou au doigt.</p>
                  <button type="button" onClick={addPanel} className="mt-3 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#ffd400] px-4 py-3 text-sm font-black text-black">+ Ajouter un texte / panneau</button>
                  {settings.panels.length === 0 ? <p className="mt-3 text-sm text-[#9A9A9A]">Aucun panneau pour le moment.</p> : <div className="mt-4 space-y-4">{settings.panels.map((panel, panelIndex) => (
                    <div key={panel.id} className="rounded-2xl border border-white/10 bg-black/40 p-3">
                      <div className="flex items-center justify-between gap-2"><p className="text-sm font-bold">Panneau {panelIndex + 1}</p><button type="button" onClick={() => removePanel(panel.id)} className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-red-500/40 bg-red-500/10 px-3 text-xs font-bold text-red-300"><Trash2 size={14} /> Supprimer le panneau</button></div>
                      <label className="mt-3 block text-xs font-bold" htmlFor={`panel-text-${panel.id}`}>Texte du panneau</label>
                      <input id={`panel-text-${panel.id}`} type="text" value={panel.text} onChange={(e) => updatePanel(panel.id, { text: e.target.value })} placeholder="ONE LOVE" maxLength={30} autoComplete="off" />
                      <p className="mt-3 text-xs font-bold">Style du panneau</p>
                      <div className="mt-2 flex flex-wrap gap-2">{(Object.keys(PANEL_STYLES) as PanelStyleKey[]).map((k) => (<button key={k} type="button" onClick={() => updatePanel(panel.id, { style: k })} aria-pressed={panel.style === k} title={PANEL_STYLES[k].desc} className={chip(panel.style === k)}>{PANEL_STYLES[k].label}</button>))}</div>
                      <p className="mt-3 text-xs font-bold">Couleur du texte</p>
                      <div className="mt-2 flex flex-wrap gap-2">{PANEL_COLORS.map((c) => (<button key={c.hex} type="button" onClick={() => updatePanel(panel.id, { color: c.hex })} aria-pressed={panel.color === c.hex} className={chip(panel.color === c.hex)}><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-full border border-white/40 align-middle" style={{ backgroundColor: c.hex }} />{c.label}</button>))}</div>
                      <label className="mt-3 block text-xs font-bold" htmlFor={`panel-size-${panel.id}`}>Taille — {panel.size}%</label>
                      <input id={`panel-size-${panel.id}`} type="range" min={20} max={150} value={panel.size} onChange={(e) => updatePanel(panel.id, { size: Number(e.target.value) })} className="mt-1 w-full" />
                      <label className="mt-3 block text-xs font-bold" htmlFor={`panel-rotation-${panel.id}`}>Rotation — {panel.rotation}°</label>
                      <input id={`panel-rotation-${panel.id}`} type="range" min={-30} max={30} value={panel.rotation} onChange={(e) => updatePanel(panel.id, { rotation: Number(e.target.value) })} className="mt-1 w-full" />
                      <label className="mt-3 block text-xs font-bold" htmlFor={`panel-x-${panel.id}`}>Gauche / droite — {panel.x}%</label>
                      <input id={`panel-x-${panel.id}`} type="range" min={5} max={95} value={panel.x} onChange={(e) => updatePanel(panel.id, { x: Number(e.target.value) })} className="mt-1 w-full" />
                      <label className="mt-3 block text-xs font-bold" htmlFor={`panel-y-${panel.id}`}>Haut / bas — {panel.y}%</label>
                      <input id={`panel-y-${panel.id}`} type="range" min={5} max={95} value={panel.y} onChange={(e) => updatePanel(panel.id, { y: Number(e.target.value) })} className="mt-1 w-full" />
                    </div>
                  ))}</div>}
                </div>
              </div>)}
              {toolTab === 'DESIGN' && (<div>
                <h2 className="font-display text-xl sm:text-2xl">Design</h2>
                <p className="mt-1 text-sm text-[#9A9A9A]">Style, design, fond animé, équalizeur, couleurs et cadrage.</p>
                <div className="mt-4 rounded-2xl border border-[#ffd400]/50 bg-black/40 p-3 sm:p-4">
                  <p className="text-sm font-bold">Mes Designs — bibliothèque complète</p>
                  <p className="mt-1 text-sm text-[#9A9A9A]">Touche un design : le fond de l’aperçu change tout de suite et le choix est sauvegardé.</p>
                  <p aria-live="polite" className="mt-2 text-sm font-bold text-white [overflow-wrap:anywhere]">Style actuel : {DESIGNS[settings.style].label} — {DESIGNS[settings.style].mood}</p>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {MES_DESIGNS.map((d) => { const selected = settings.style === d.key; return (<button key={d.key} type="button" onClick={() => applyStyle(d.key)} aria-pressed={selected} title={d.desc} className={`min-h-[76px] rounded-2xl p-2 text-left ${selected ? 'border-4 border-[#ffd400] shadow-[0_0_0_2px_rgba(255,212,0,.45)]' : 'border border-white/25'}`} style={{ background: d.gradient }}><span className="block text-sm font-black tracking-wide text-white [overflow-wrap:anywhere]" style={{ textShadow: '0 2px 6px rgba(0,0,0,.9), 0 0 12px rgba(0,0,0,.7)' }}>{d.label}</span><span className="mt-1 block text-[11px] leading-snug text-white [overflow-wrap:anywhere]" style={{ textShadow: '0 1px 4px rgba(0,0,0,.9)' }}>{d.desc}</span>{selected && <span className="mt-1 inline-block rounded-full bg-[#ffd400] px-2 py-0.5 text-[10px] font-black text-black">✓ Sélectionné</span>}</button>); })}
                  </div>
                </div>

                <p className="mt-5 text-sm font-bold">Fond animé</p>
                <div className="mt-2 flex flex-wrap gap-2">{(Object.keys(ANIMATED_BGS) as AnimatedBgKey[]).map((k) => (<button key={k} type="button" onClick={() => update({ animatedBg: k })} aria-pressed={settings.animatedBg === k} title={ANIMATED_BGS[k].desc} className={chip(settings.animatedBg === k)}>{ANIMATED_BGS[k].label} {ANIMATED_BGS[k].preview}</button>))}</div>
                <label className="mt-4 block text-sm font-bold" htmlFor="vitesse-fond">Vitesse du fond animé — {settings.animatedBgSpeed}%{settings.animatedBgSpeed === 0 ? ' (pause)' : ''}</label>
                <input id="vitesse-fond" type="range" min={0} max={200} value={settings.animatedBgSpeed} onChange={(e) => update({ animatedBgSpeed: Number(e.target.value) })} className="mt-1 w-full" />
                <p className="mt-5 text-sm font-bold">Équalizeur</p>
                <div className="mt-2 flex flex-wrap gap-2">{(Object.keys(EQUALIZERS) as EqualizerKey[]).map((k) => (<button key={k} type="button" onClick={() => update({ equalizer: k })} aria-pressed={settings.equalizer === k} title={EQUALIZERS[k].desc} className={chip(settings.equalizer === k)}>{EQUALIZERS[k].label}</button>))}</div>
                <p className="mt-5 text-sm font-bold">Couleur des barres</p>
                <div className="mt-2 flex flex-wrap gap-2">{(Object.keys(BAR_COLORS) as BarColorKey[]).map((k) => (<button key={k} type="button" onClick={() => update({ barColor: k, eqHex1: BAR_COLORS[k].hex, eqHex2: BAR_COLORS[k].hex2 })} aria-pressed={settings.eqHex1 === BAR_COLORS[k].hex} className={chip(settings.eqHex1 === BAR_COLORS[k].hex)}>{BAR_COLORS[k].label}</button>))}</div>

                <p className="mt-5 text-sm font-bold">Cadrage — fond et vinyle</p>
                <div className="mt-2 flex flex-wrap gap-2">{(['COVER', 'CONTAIN'] as const).map((k) => (<button key={k} type="button" onClick={() => { update({ backgroundFit: k }); updateFraming({ bgFit: k }); }} aria-pressed={settings.backgroundFit === k} className={chip(settings.backgroundFit === k)}>{k === 'COVER' ? 'Fond : plein écran (Cover)' : 'Fond : fichier entier (Contain)'}</button>))}</div>
                <p className="mt-2 text-xs text-[#9A9A9A]">Zooms et positions : une seule fois, dans « Zooms – pochette, vinyle, fond » plus bas.</p>
              </div>)}
              {toolTab === 'PARTICULES' && (<div>
                <h2 className="font-display text-xl sm:text-2xl">Particules</h2>
                <p className="mt-1 text-sm text-[#9A9A9A]">Elles tombent vers le bas, en continu, dans l’aperçu et dans le clip.</p>
                <button type="button" onClick={() => toggleHidden('PARTICLES')} aria-pressed={!hidden('PARTICLES')} role="switch" aria-checked={!hidden('PARTICLES')} className="mt-4 flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border border-white/15 bg-black/40 px-4 text-left text-sm font-bold"><span>Activer les particules</span><span aria-hidden="true" className={`inline-flex min-h-[28px] min-w-[56px] items-center justify-center rounded-full px-2 text-xs font-bold ${!hidden('PARTICLES') ? 'bg-[#ffd400] text-black' : 'bg-white/10 text-white'}`}>{!hidden('PARTICLES') ? 'ON' : 'OFF'}</span></button>
                <label className="mt-4 block text-sm font-bold" htmlFor="particules-intensite">Intensité des particules — {settings.particleIntensity}%</label>
                <input id="particules-intensite" type="range" min={0} max={100} value={settings.particleIntensity} onChange={(e) => update({ particleIntensity: Number(e.target.value) })} className="mt-1 w-full" />
                <label className="mt-4 block text-sm font-bold" htmlFor="particules-vitesse">Vitesse des particules — {settings.particleSpeed ?? 50}%</label>
                <input id="particules-vitesse" type="range" min={0} max={100} value={settings.particleSpeed ?? 50} onChange={(e) => update({ particleSpeed: Number(e.target.value) })} className="mt-1 w-full" />
                <p className="mt-1 text-xs text-[#9A9A9A]">0% : très lent, presque immobile. 100% : très rapide. Les particules tombent toujours de haut en bas.</p>
                <p className="mt-4 text-sm font-bold">Couleur des particules</p>
                <div className="mt-2 flex flex-wrap gap-2">{([['AUTO', 'Automatique', '#ffd400'], ['#ffd400', 'Or', '#ffd400'], ['#ff5ea8', 'Rose', '#ff5ea8'], ['#00e5ff', 'Cyan', '#00e5ff'], ['#ffffff', 'Blanc', '#ffffff'], ['#ff2d00', 'Rouge', '#ff2d00']] as Array<[string, string, string]>).map(([value, label, hex]) => (<button key={value} type="button" onClick={() => update({ particleColor: value })} aria-pressed={settings.particleColor === value} className={chip(settings.particleColor === value)}><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-full border border-white/40 align-middle" style={{ backgroundColor: hex }} />{label}</button>))}</div>
                <div className="mt-4 grid gap-2">{(Object.keys(PARTICLES) as ParticleKey[]).map((k) => (<button key={k} type="button" onClick={() => update({ particle: k })} aria-pressed={settings.particle === k} className={`flex items-center justify-between gap-3 rounded-2xl border p-3 text-left ${settings.particle === k ? 'border-white bg-white text-black' : 'border-white/15 bg-black/40'}`}><span><span className="block font-bold">{PARTICLES[k].label}</span><span className={`block text-xs ${settings.particle === k ? 'text-black/70' : 'text-[#9A9A9A]'}`}>{PARTICLES[k].desc}</span></span><span className="text-xl">{PARTICLES[k].preview}</span></button>))}</div>

              </div>)}
              {toolTab === 'LOGO' && (<div>
                <h2 className="font-display text-xl sm:text-2xl">Mon Logo</h2>
                <p className="mt-1 text-sm text-[#9A9A9A]">Ajoute ton logo par-dessus le clip. Déplace-le, règle sa taille et son opacité. Sans logo, le lion DT-CRÉATION reste sur la pochette.</p>
                <p className="mt-2 rounded-xl border border-[#ffd400]/40 bg-[#ffd400]/10 px-3 py-2 text-xs font-bold text-[#ffd400]">Astuce : tu peux aussi déplacer le logo directement dans l’aperçu avec la souris ou le doigt.</p>
                <label className="mt-5 block text-sm font-bold" htmlFor="logo-vip-input">Ajouter mon logo</label>
                <input id="logo-vip-input" type="file" accept="image/*,.jpg,.jpeg,.png,.webp" aria-label="Ajouter mon logo" onChange={(e) => { void handleVipLogo(e.target.files?.[0]); e.target.value = ''; }} className="mt-2 block w-full cursor-pointer rounded-xl border border-[#333] bg-[#0c0c0c] px-3 py-3 text-sm file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-white file:px-4 file:py-2 file:font-bold file:text-black" />
                {vipLogos.length === 0 ? <p className="mt-3 text-sm text-[#9A9A9A]">Aucun logo pour le moment.</p> : <div className="mt-4 space-y-3">{vipLogos.map((logo) => (<div key={logo.id} className="rounded-2xl border border-white/10 bg-black/40 p-3"><div className="flex items-center justify-between gap-2"><p className="min-w-0 text-sm font-bold [overflow-wrap:anywhere]">{logo.name}</p><button type="button" onClick={() => setVipLogos((p) => p.filter((x) => x.id !== logo.id))} aria-label={`Supprimer ${logo.name}`} className="min-h-[40px] min-w-[40px] rounded-full border border-white/15 px-2">🗑</button></div><label className="mt-3 block text-xs font-bold" htmlFor={`logo-x-${logo.id}`}>Gauche / droite — {logo.x}%</label><input id={`logo-x-${logo.id}`} type="range" min={0} max={100} value={logo.x} onChange={(e) => setVipLogos((p) => p.map((x) => x.id === logo.id ? { ...x, x: Number(e.target.value) } : x))} className="mt-1 w-full" /><label className="mt-2 block text-xs font-bold" htmlFor={`logo-y-${logo.id}`}>Haut / bas — {logo.y}%</label><input id={`logo-y-${logo.id}`} type="range" min={0} max={100} value={logo.y} onChange={(e) => setVipLogos((p) => p.map((x) => x.id === logo.id ? { ...x, y: Number(e.target.value) } : x))} className="mt-1 w-full" /><label className="mt-2 block text-xs font-bold" htmlFor={`logo-size-${logo.id}`}>Taille — {logo.size}%</label><input id={`logo-size-${logo.id}`} type="range" min={5} max={90} value={logo.size} onChange={(e) => setVipLogos((p) => p.map((x) => x.id === logo.id ? { ...x, size: Number(e.target.value) } : x))} className="mt-1 w-full" /><div className="mt-2 flex flex-wrap gap-2"><button type="button" onClick={() => setVipLogos((p) => p.map((x) => x.id === logo.id ? { ...x, hidden: !x.hidden } : x))} className="min-h-[40px] rounded-full border border-white/15 px-3 text-xs font-bold">{logo.hidden ? 'Afficher' : 'Masquer'}</button><button type="button" onClick={() => setVipLogos((p) => p.map((x) => x.id === logo.id ? { ...x, layer: x.layer === 'FRONT' ? 'BEHIND' : 'FRONT' } : x))} className="min-h-[40px] rounded-full border border-white/15 px-3 text-xs font-bold">{logo.layer === 'FRONT' ? 'Devant le vinyle' : 'Derrière le vinyle'}</button></div></div>))}</div>}
              </div>)}
              {toolTab === 'BOUTIQUE' && (<div>
                <h2 className="font-display text-xl sm:text-2xl">Boutique</h2>
                <article className="mt-4 rounded-2xl border border-[#ffd400]/50 bg-black/40 p-4 sm:p-5">
                  <h3 className="font-display text-2xl leading-tight">PACK 38,55€ - MP4 Personnalisé + Cadre Vidéo 5 Pouces AVF-5.0 Blanc EU Plug</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#E0E0E0] sm:text-base">Cliquez sur le lien, tout se fait sur notre boutique : vous créez votre MP4 personnalisé, vous choisissez votre chanson faite par vous, vous nous l'envoyez, on le met dans votre cadre et on vous envoie le cadre prêt à brancher. Ou une chanson faite par nous pour 49,90€.</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2" aria-label="Les 2 choix">
                    <div className="rounded-2xl border-2 border-[#ffd400] bg-[#ffd400]/10 p-4">
                      <p className="font-display text-base font-black text-[#ffd400]">AVEC VOTRE CHANSON</p>
                      <p className="mt-2 text-sm leading-relaxed text-[#E0E0E0]">Vous créez votre MP4 + votre chanson faite par vous</p>
                      <p className="mt-3 inline-block rounded-full bg-[#ffd400] px-3 py-1 text-sm font-black text-black">Pack 38,55€</p>
                    </div>
                    <div className="rounded-2xl border-2 border-white/25 bg-black/40 p-4">
                      <p className="font-display text-base font-black text-white">CHANSON FAITE PAR NOUS</p>
                      <p className="mt-2 text-sm leading-relaxed text-[#E0E0E0]">On vous crée une chanson personnalisée</p>
                      <p className="mt-3 inline-block rounded-full bg-white px-3 py-1 text-sm font-black text-black">+ 49,90€</p>
                    </div>
                  </div>
                  <a href="https://www.xn--dtcration-dtc-ehb.fr/vos-2-packs" target="_blank" rel="noopener" className="mt-5 flex min-h-[76px] w-full items-center justify-center gap-2 rounded-2xl bg-[#ffd400] px-5 py-5 text-center font-display text-lg font-black text-black sm:text-xl">ALLER SUR NOTRE BOUTIQUE - COMMANDER MON PACK 38,55€ ↗</a>

                </article>
              </div>)}
              {toolTab === 'FORMAT' && (<div>
                <h2 className="font-display text-xl sm:text-2xl">Format</h2>
                <p className="mt-1 text-sm text-[#9A9A9A]">Choisis le format de ton clip. L’aperçu change tout de suite.</p>
                <div className="mt-4 grid gap-2">{(Object.keys(FORMATS) as FormatKey[]).map((k) => (<button key={k} type="button" onClick={() => { update({ format: k }); setNotice(`Format ${FORMATS[k].label} appliqué : l’aperçu change tout de suite.`); }} aria-pressed={settings.format === k} className={`rounded-2xl border p-3 text-left ${settings.format === k ? 'border-white bg-white text-black' : 'border-white/15 bg-black/40'}`}><span className="block font-bold">{FORMATS[k].label}</span><span className={`block text-xs ${settings.format === k ? 'text-black/70' : 'text-[#9A9A9A]'}`}>{FORMATS[k].sub} • {FORMATS[k].w} × {FORMATS[k].h}</span></button>))}</div>
                <button type="button" onClick={() => void toggleFullscreen()} aria-pressed={inFullscreen} className="mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm font-bold"><Maximize2 size={16} /> {inFullscreen ? 'Quitter le plein écran' : 'Plein écran'}</button>
                <div className="mt-4 rounded-2xl border border-white/10 bg-black/40 p-4"><p className="flex items-center gap-2 font-bold"><Save size={16} /> Sauvegarde automatique</p><p className="mt-1 text-sm text-[#9A9A9A]">Tes réglages, ton cadrage et ton VIP sont enregistrés et retrouvés après rechargement.</p></div>
              </div>)}
            </div>
            <div className="metal-panel mt-4 rounded-[24px] border border-white/10 bg-black/45 p-4 backdrop-blur-sm sm:p-5">
              <p className="font-display text-lg">Zooms — pochette, vinyle, fond</p>
              <p className="mt-1 text-sm text-[#9A9A9A]">Déplace / zoome la pochette / le vinyle en glissant dans l’aperçu : glisse le titre ou l’artiste pour les déplacer, et utilise les curseurs ci-dessous pour les zooms.</p>
              <label className="mt-4 block text-sm font-bold" htmlFor="zoom-pochette-bas">Zoom Pochette — {settings.coverZoom}%</label>
              <input id="zoom-pochette-bas" type="range" min={50} max={200} value={settings.coverZoom} onChange={(e) => update({ coverZoom: Number(e.target.value) })} className="mt-1 w-full" />
              <p className="mt-1 text-xs text-[#9A9A9A]">Seule la pochette zoome ici (50 % à 200 %).</p>
              <label className="mt-4 block text-sm font-bold" htmlFor="zoom-vinyle-bas">Zoom Vinyle — {settings.framing.vinylZoom}% (50–200%)</label>
              <input id="zoom-vinyle-bas" type="range" min={50} max={200} value={settings.framing.vinylZoom} onChange={(e) => updateFraming({ vinylZoom: Number(e.target.value) })} className="mt-1 w-full" />
              <p className="mt-1 text-xs text-[#9A9A9A]">Le zoom vinyle ne touche que le vinyle, pas la pochette, pas le fond.</p>
              <label className="mt-4 block text-sm font-bold" htmlFor="zoom-fond-bas">Zoom du fond — {settings.bgZoom}% (10–300%)</label>
              <input id="zoom-fond-bas" type="range" min={10} max={300} value={settings.bgZoom} onChange={(e) => update({ bgZoom: Number(e.target.value) })} className="mt-1 w-full" />
              <label className="mt-3 block text-sm font-bold" htmlFor="fond-x-bas">Fond — gauche / droite — {settings.bgX}%</label>
              <input id="fond-x-bas" type="range" min={-200} max={200} value={settings.bgX} onChange={(e) => update({ bgX: Number(e.target.value) })} className="mt-1 w-full" />
              <label className="mt-3 block text-sm font-bold" htmlFor="fond-y-bas">Fond — haut / bas — {settings.bgY}%</label>
              <input id="fond-y-bas" type="range" min={-200} max={200} value={settings.bgY} onChange={(e) => update({ bgY: Number(e.target.value) })} className="mt-1 w-full" />
              <label className="mt-3 block text-sm font-bold" htmlFor="vinyle-x-bas">Vinyle — gauche / droite — {settings.framing.vinylX}%</label>
              <input id="vinyle-x-bas" type="range" min={0} max={100} value={settings.framing.vinylX} onChange={(e) => updateFraming({ vinylX: Number(e.target.value) })} className="mt-1 w-full" />
              <label className="mt-3 block text-sm font-bold" htmlFor="vinyle-y-bas">Vinyle — haut / bas — {settings.framing.vinylY}%</label>
              <input id="vinyle-y-bas" type="range" min={0} max={100} value={settings.framing.vinylY} onChange={(e) => updateFraming({ vinylY: Number(e.target.value) })} className="mt-1 w-full" />
              <label className="mt-3 block text-sm font-bold" htmlFor="opacite-fond-bas">Opacité du fond — {settings.importedOpacity}%</label>
              <input id="opacite-fond-bas" type="range" min={0} max={100} value={settings.importedOpacity} onChange={(e) => update({ importedOpacity: Number(e.target.value) })} className="mt-1 w-full" />


              <p className="mt-5 font-display text-base">Poubelle — masquer / remettre</p>
              <p className="mt-1 text-sm text-[#9A9A9A]">Masque un élément de l’aperçu sans le supprimer. Tout afficher le remet.</p>
              <div className="mt-3 flex flex-wrap gap-2">{([['TITLE', 'Titre'], ['ARTIST', 'Artiste'], ['VINYL', 'Vinyle'], ['BACKGROUND', 'Fond'], ['EQUALIZER', 'Équalizeur'], ['PARTICLES', 'Particules']] as Array<[TrashKind, string]>).map(([k, label]) => { const isHidden = k === 'TITLE' ? !settings.titleVisible : k === 'ARTIST' ? !settings.artistVisible : hidden(k); return (<button key={k} type="button" onClick={() => toggleHidden(k)} aria-pressed={!isHidden} className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-3 text-xs font-bold ${isHidden ? 'border-[#ffd400] bg-[#ffd400] text-black' : 'border-white/15 bg-black/40'}`}><Trash2 size={14} /> {isHidden ? `Remettre ${label}` : `Masquer ${label}`}</button>); })}</div>
            </div>
          </section>
        </main>
        <section aria-label="Générer le clip visuel" className="metal-panel mt-6 rounded-[24px] border-2 border-[#ffd400] bg-black/60 p-5 backdrop-blur-sm">
          <div className="flex flex-col gap-4">
            <div><h2 className="font-display text-xl">{settings.title || 'EASY'} — {settings.artist || 'DJ SIMBAX'}</h2><p className="mt-1 text-sm text-[#9A9A9A]">Clip visuel • {settings.format} • {DESIGNS[settings.style].label}</p>{rendering && <p className="mt-2 text-sm font-bold text-[#ffd400]">Génération en cours… {progress}%</p>}</div>
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-sm font-black" htmlFor="volume-export">VOLUME DU CLIP — {volume} %</label>
                <span className="text-xs font-bold text-[#9A9A9A]">S’applique à l’aperçu et à l’export</span>
              </div>
              <input id="volume-export" type="range" min={0} max={100} value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="mt-2 w-full" aria-label="Volume du clip, aperçu et export" />
              <p className="mt-1 text-xs text-[#9A9A9A]">0 % = muet, 100 % = volume maximum du MP3.</p>
              {!mp3Url
                ? <p role="status" className="mt-3 rounded-xl bg-[#ffd400]/10 px-3 py-2 text-sm font-bold text-[#ffd400]">Ajoutez votre MP3 pour avoir du son dans le clip</p>
                : <p role="status" className="mt-3 rounded-xl bg-white/5 px-3 py-2 text-sm font-bold">Son inclus : {mp3Name} • Volume {volume} %</p>}
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
              <p className="text-sm font-black">DURÉE DE L’EXPORT</p>
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Durée de l'export">
                {([['FULL', 'Toute la chanson'], ['15', '15s'], ['30', '30s'], ['60', '60s']] as Array<['FULL' | '15' | '30' | '60', string]>).map(([value, label]) => (
                  <button key={value} type="button" onClick={() => setExportDurationChoice(value)} aria-pressed={exportDurationChoice === value} className={`min-h-[48px] rounded-full border px-4 py-2 text-sm font-bold ${exportDurationChoice === value ? 'border-[#ffd400] bg-[#ffd400] text-black' : 'border-white/20 bg-black/50 text-white'}`}>{label}</button>
                ))}
              </div>
              <p className="mt-3 text-sm font-bold [overflow-wrap:anywhere]" role="status">
                Durée du MP3 chargé : {mp3Duration && Number.isFinite(mp3Duration) ? formatPreviewTime(Math.round(mp3Duration)) : 'aucun MP3 chargé'}
                {' — '}
                Durée qui va être exportée : {formatPreviewTime(exportDurationChoice === 'FULL' ? (mp3Duration && Number.isFinite(mp3Duration) && mp3Duration > 0 ? Math.ceil(mp3Duration) : 30) : Number(exportDurationChoice))}
              </p>
              <p className="mt-1 text-xs text-[#9A9A9A]">{exportDurationChoice === 'FULL' ? (mp3Duration ? 'La vidéo durera toute la chanson, du début à la fin.' : 'Sans MP3, l’export durera 30 secondes. Charge un MP3 pour exporter toute la chanson.') : 'La vidéo et le son s’arrêteront à la durée choisie.'}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" onClick={() => void renderClip('MP4')} disabled={rendering} aria-pressed={exportFormat === 'MP4'} className="inline-flex min-h-[56px] flex-1 items-center justify-center gap-2 rounded-2xl bg-[#ffd400] px-4 py-3 font-display text-base font-black text-black disabled:opacity-60 sm:flex-none">{rendering && exportFormat === 'MP4' ? `⏳ ${progress}%` : 'TÉLÉCHARGER EN MP4'}</button>
              <button type="button" onClick={() => void renderClip('WEBM')} disabled={rendering} aria-pressed={exportFormat === 'WEBM'} className="inline-flex min-h-[56px] flex-1 items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 font-display text-base font-black text-black disabled:opacity-60 sm:flex-none">{rendering && exportFormat === 'WEBM' ? `⏳ ${progress}%` : 'TÉLÉCHARGER EN WEBM'}</button>
              {videoUrl && !rendering && <a href={videoUrl} download={`clip-easy.${exportExt}`} className="inline-flex min-h-[56px] items-center gap-1.5 rounded-2xl border border-[#ffd400] px-4 py-3 text-sm font-black text-[#ffd400]"><Download size={17} /> Télécharger le fichier {exportFormat}</a>}
            </div>
            <p className="text-xs text-[#9A9A9A]">Choisis MP4 ou WEBM : le clip est généré avec le son de ton MP3, au volume choisi. Si ton navigateur ne permet pas le MP4 avec son, tu recevras automatiquement le WEBM avec son.</p>
            {exportMessage && <p role="status" className="rounded-xl bg-white/5 px-3 py-2 text-sm font-bold text-[#ffd400] [overflow-wrap:anywhere]">{exportMessage}</p>}
          </div>
          {rendering && <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10"><div className="h-full bg-[#ffd400] transition-all" style={{ width: `${progress}%` }} /></div>}
        </section>
        <div className="mt-6 rounded-[24px] border border-white/10 bg-black/45 p-5 backdrop-blur-sm flex flex-col sm:flex-row items-center justify-between gap-4"><p className="text-center text-sm text-[#9A9A9A] sm:text-left">Changer de visuel ? Remonte en un clic.</p><button type="button" onClick={() => { setToolTab('FICHIER'); window.setTimeout(() => document.getElementById('fichier-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50); }} className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-black"><Upload size={18} /> Changer le visuel</button></div>
        <footer className="mt-8 border-t border-[#333] pt-5 pb-2 text-center text-sm text-[#9A9A9A] [overflow-wrap:anywhere]">Comme SoundVisualizer : rendu image par image. Ton clip visuel, du début à la fin. DT-CRÉATION.</footer>
      </div>
      {false && (<div className="fixed inset-0 z-[90] overflow-y-auto bg-black/80 backdrop-blur-sm pt-[max(1rem,var(--safe-area-inset-top))] pb-6 px-3" role="dialog" aria-modal="true" aria-label="Panneau VIP"><div className="min-h-full flex items-center justify-center"><div className="w-full max-w-[560px] rounded-[24px] border border-[#ffd400]/50 bg-[#12121A]/90 p-5 backdrop-blur-sm sm:p-6 shadow-2xl"><div className="flex items-start justify-between gap-3"><div><h2 className="font-display text-2xl text-white">👑 VIP DT-CRÉATION</h2><p className="mt-1 text-sm text-[#9A9A9A]">Designs, polices, particules, fond animé, Intro / Outro et presets.</p></div><button type="button" onClick={() => setVipOpen(false)} aria-label="Fermer le panneau VIP" className="min-h-[40px] min-w-[40px] rounded-full border border-white/15 bg-black/50 px-3 text-lg font-bold">✕</button></div>{isCreatorVip ? (<div className="mt-5 rounded-2xl border border-[#ffd400] bg-[#ffd400]/10 p-4"><p className="font-bold text-[#ffd400]">👑 VIP CRÉATEUR - Accès total</p><p className="mt-1 text-sm text-[#9A9A9A]">Tous les services VIP débloqués pour toi, pour toujours.</p><button type="button" onClick={() => setVipOpen(false)} className="mt-3 min-h-[48px] w-full rounded-xl bg-[#ffd400] px-4 py-3 text-sm font-bold text-black">Continuer avec mon VIP créateur</button></div>) : (<button type="button" onClick={() => void unlockCreatorVip()} className="mt-5 flex min-h-[64px] w-full items-center justify-center gap-2 rounded-2xl px-4 py-4 text-center font-display text-base sm:text-lg text-black" style={{ background: 'linear-gradient(135deg,#ffd400,#ff7a00)' }}>{creatorUnlocking ? 'Déblocage…' : '👑 Je suis le créateur DT-CRÉATION - Débloquer mon VIP'}</button>)} {!isCreatorVip && <p className="mt-2 text-center text-xs text-[#9A9A9A]">Créateur : gratuit, sans code, débloqué pour toujours et gardé après rechargement.</p>}<div className="mt-5 border-t border-white/10 pt-4"><p className="text-sm font-bold">Clients VIP — code reçu après paiement</p><div className="mt-2 flex flex-wrap gap-2"><button type="button" onClick={() => setVipPlan('MOIS')} aria-pressed={vipPlan === 'MOIS'} className={`rounded-full px-4 py-2 text-sm font-bold ${vipPlan === 'MOIS' ? 'bg-white text-black' : 'border border-white/15 bg-black/40'}`}>VIP Mois</button><button type="button" onClick={() => setVipPlan('ANNEE')} aria-pressed={vipPlan === 'ANNEE'} className={`rounded-full px-4 py-2 text-sm font-bold ${vipPlan === 'ANNEE' ? 'bg-white text-black' : 'border border-white/15 bg-black/40'}`}>VIP Année</button></div><label className="mt-3 block text-sm font-bold" htmlFor="vip-code-input">Code VIP</label><input id="vip-code-input" type="text" value={vipCode} onChange={(e) => setVipCode(e.target.value)} placeholder="DT-VIP-2026" autoComplete="off" /><button type="button" onClick={() => void unlockVip()} className="mt-3 min-h-[48px] w-full rounded-xl bg-white px-4 py-3 text-sm font-bold text-black">Débloquer avec mon code</button>{vipMessage && <p role="status" className="mt-3 rounded-xl bg-white/10 px-3 py-2 text-sm [overflow-wrap:anywhere]">{vipMessage}</p>}</div><p className="mt-4 text-xs text-[#9A9A9A]">Le code DT-VIP-2026 reste valable pour les clients qui paient.</p></div></div></div>)}
              <a href="#studio-mixage" style={{ position: 'fixed', left: 14, bottom: 14, zIndex: 60, background: '#facc15', color: '#000', fontWeight: 900, padding: '14px 18px', borderRadius: 999, textDecoration: 'none', boxShadow: '0 8px 30px rgba(0,0,0,.45)' }}>🎧 Studio Mixage</a>
           <div id="studio-mixage" style={{ maxWidth: 1240, margin: '24px auto', padding: '0 12px' }}><a href="#" style={{ display: 'inline-block', background: '#dc2626', color: '#fff', fontWeight: 900, padding: '12px 18px', borderRadius: 999, textDecoration: 'none', marginBottom: 14 }}>✕ Fermer le studio</a><Mixer /></div>
    </div>
  );
}
