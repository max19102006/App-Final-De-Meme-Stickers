// textStyles.ts
// Utilitaire de styles typographiques pour l'éditeur de mèmes
// Membre 7 — Édition de Texte & Typographie

import { TextStyle } from 'react-native';

export type FontWeight = 'normal' | 'bold' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900';
export type TextAlign = 'left' | 'center' | 'right' | 'justify';

export interface TextStyleConfig {
  id: string;
  name: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: FontWeight;
  fontStyle?: 'normal' | 'italic';
  color: string;
  textAlign: TextAlign;
  shadowColor?: string;
  shadowOffsetX?: number;
  shadowOffsetY?: number;
  shadowBlur?: number;
  strokeColor?: string;
  strokeWidth?: number;
  letterSpacing?: number;
  lineHeight?: number;
  uppercase?: boolean;
  backgroundColor?: string;
  backgroundPadding?: number;
  backgroundRadius?: number;
}

export interface TextElementData {
  id: string;
  text: string;
  style: TextStyleConfig;
  x: number;
  y: number;
  width: number;
  rotation: number;
  zIndex: number;
}

// ─── Polices disponibles ──────────────────────────────────────────────────────
export const AVAILABLE_FONTS = [
  { label: 'Impact',        value: 'Impact' },
  { label: 'Arial',         value: 'Arial' },
  { label: 'Helvetica',     value: 'Helvetica' },
  { label: 'Times New Roman', value: 'Times New Roman' },
  { label: 'Courier New',   value: 'Courier New' },
  { label: 'Georgia',       value: 'Georgia' },
  { label: 'Comic Sans',    value: 'Comic Sans MS' },
  { label: 'Oswald',        value: 'Oswald-Bold' },
  { label: 'Montserrat',    value: 'Montserrat-Bold' },
  { label: 'Bebas Neue',    value: 'BebasNeue-Regular' },
];

// ─── Palette de couleurs rapides ─────────────────────────────────────────────
export const QUICK_COLORS = [
  '#FFFFFF', '#000000', '#FF0000', '#FF6B00',
  '#FFD700', '#00FF00', '#00BFFF', '#8B00FF',
  '#FF69B4', '#A0522D', '#C0C0C0', '#FF4500',
];

// ─── 5 Presets de style mème prêts à l'emploi ────────────────────────────────

export const TEXT_PRESETS: TextStyleConfig[] = [
  // 1. Style "Mème Classique" — Impact blanc + contour noir
  {
    id: 'preset_classic_meme',
    name: '🔥 Mème Classique',
    fontFamily: 'Impact',
    fontSize: 42,
    fontWeight: 'bold',
    fontStyle: 'normal',
    color: '#FFFFFF',
    textAlign: 'center',
    shadowColor: '#000000',
    shadowOffsetX: 2,
    shadowOffsetY: 2,
    shadowBlur: 4,
    strokeColor: '#000000',
    strokeWidth: 3,
    letterSpacing: 1,
    uppercase: true,
  },

  // 2. Style "Neon" — texte cyan fluo sur fond sombre
  {
    id: 'preset_neon',
    name: '⚡ Neon Glow',
    fontFamily: 'Helvetica',
    fontSize: 36,
    fontWeight: '800',
    fontStyle: 'normal',
    color: '#00FFFF',
    textAlign: 'center',
    shadowColor: '#00FFFF',
    shadowOffsetX: 0,
    shadowOffsetY: 0,
    shadowBlur: 12,
    strokeColor: '#0088FF',
    strokeWidth: 1,
    letterSpacing: 3,
    uppercase: true,
  },

  // 3. Style "Bulle BD" — fond blanc arrondi, texte noir, police Comics
  {
    id: 'preset_comic',
    name: '💬 Bulle BD',
    fontFamily: 'Comic Sans MS',
    fontSize: 28,
    fontWeight: 'bold',
    fontStyle: 'normal',
    color: '#000000',
    textAlign: 'center',
    strokeColor: '#000000',
    strokeWidth: 0,
    backgroundColor: '#FFFFFF',
    backgroundPadding: 10,
    backgroundRadius: 16,
    letterSpacing: 0.5,
    uppercase: false,
  },

  // 4. Style "Motivational" — or sur noir, majuscules, espacé
  {
    id: 'preset_motivational',
    name: '✨ Motivational',
    fontFamily: 'Georgia',
    fontSize: 32,
    fontWeight: 'bold',
    fontStyle: 'italic',
    color: '#FFD700',
    textAlign: 'center',
    shadowColor: '#8B6914',
    shadowOffsetX: 2,
    shadowOffsetY: 2,
    shadowBlur: 6,
    letterSpacing: 2,
    lineHeight: 1.4,
    uppercase: true,
  },

  // 5. Style "Drôle / Cursive" — rose vif, léger, sans contour
  {
    id: 'preset_fun',
    name: '😂 Fun Vibes',
    fontFamily: 'Arial',
    fontSize: 30,
    fontWeight: '600',
    fontStyle: 'italic',
    color: '#FF1493',
    textAlign: 'left',
    shadowColor: '#880054',
    shadowOffsetX: 3,
    shadowOffsetY: 3,
    shadowBlur: 0,
    strokeColor: '#FFFFFF',
    strokeWidth: 1,
    letterSpacing: 0,
    uppercase: false,
    backgroundColor: 'rgba(255,255,255,0.15)',
    backgroundPadding: 6,
    backgroundRadius: 8,
  },
];

// ─── Helper : trouver un preset par ID ───────────────────────────────────────
export const getPresetById = (id: string): TextStyleConfig | undefined =>
  TEXT_PRESETS.find(p => p.id === id);

// ─── Helper : style par défaut pour un nouveau bloc de texte ─────────────────
export const getDefaultTextStyle = (): TextStyleConfig => ({
  ...TEXT_PRESETS[0], // Impact classique par défaut
  id: 'custom',
  name: 'Personnalisé',
});

// ─── Convertir TextStyleConfig → TextStyle React Native ──────────────────────
export const toRNTextStyle = (cfg: TextStyleConfig): TextStyle => ({
  fontFamily: cfg.fontFamily,
  fontSize: cfg.fontSize,
  fontWeight: cfg.fontWeight,
  fontStyle: cfg.fontStyle ?? 'normal',
  color: cfg.color,
  textAlign: cfg.textAlign,
  letterSpacing: cfg.letterSpacing ?? 0,
  lineHeight: cfg.lineHeight ? cfg.fontSize * cfg.lineHeight : undefined,
  textTransform: cfg.uppercase ? 'uppercase' : 'none',
  textShadowColor: cfg.shadowColor,
  textShadowOffset:
    cfg.shadowOffsetX !== undefined
      ? { width: cfg.shadowOffsetX, height: cfg.shadowOffsetY ?? 0 }
      : undefined,
  textShadowRadius: cfg.shadowBlur ?? 0,
});

// ─── Générer le style de conteneur pour le fond du texte ─────────────────────
export const toContainerStyle = (cfg: TextStyleConfig) =>
  cfg.backgroundColor
    ? {
        backgroundColor: cfg.backgroundColor,
        paddingHorizontal: cfg.backgroundPadding ?? 8,
        paddingVertical: (cfg.backgroundPadding ?? 8) / 2,
        borderRadius: cfg.backgroundRadius ?? 0,
      }
    : {};
