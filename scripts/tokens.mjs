/** @typedef {'marine'|'ice'|'cream'} PaletteId */

export const DEFAULT_PALETTE = /** @type {PaletteId} */ ('cream');

const baseDark = {
  surface: '#14171C',
  surfaceEnd: '#111318',
  surface2: '#1B1F26',
  border: '#2A2F38',
  text: '#F2F2F3',
  secondary: '#C9CACE',
  muted: '#9A9CA3',
  glowOpacity: 0.18,
  highlightOpacity: 0.07,
};

const baseLight = {
  surface: '#F6F7F9',
  surfaceEnd: '#F1F2F5',
  surface2: '#EDEFF2',
  border: '#D5D9DF',
  text: '#18181B',
  secondary: '#3F3F46',
  muted: '#575A62',
  glowOpacity: 0.1,
  highlightOpacity: 0,
};

/** @typedef {typeof baseDark & { accent: string; accent2: string; accentSoft: string; glow: string }} Theme */

/** @type {Record<PaletteId, { dark: Theme; light: Theme }>} */
export const PALETTES = {
  marine: {
    dark: {
      ...baseDark,
      accent: '#8EB1D9',
      accent2: '#C5D8EE',
      accentSoft: '#8EB1D924',
      glow: '#8EB1D9',
    },
    light: {
      ...baseLight,
      accent: '#1F4E79',
      accent2: '#3D6F9E',
      accentSoft: '#1F4E7918',
      glow: '#1F4E79',
    },
  },
  ice: {
    dark: {
      ...baseDark,
      accent: '#A9C7DE',
      accent2: '#DCE9F2',
      accentSoft: '#A9C7DE24',
      glow: '#A9C7DE',
    },
    light: {
      ...baseLight,
      accent: '#2F5F82',
      accent2: '#5E88A8',
      accentSoft: '#2F5F8218',
      glow: '#2F5F82',
    },
  },
  cream: {
    dark: {
      ...baseDark,
      accent: '#D4C8B0',
      accent2: '#E8DFCF',
      accentSoft: '#D4C8B024',
      glow: '#D4C8B0',
    },
    light: {
      ...baseLight,
      accent: '#6A5C48',
      accent2: '#8A7960',
      accentSoft: '#6A5C4818',
      glow: '#6A5C48',
    },
  },
};

/** Palettes shipped in production builds (preview may use {@link PALETTES} all keys). */
export const PRODUCTION_PALETTES = ['marine', 'ice', 'cream'];

export const TYPE = {
  sans:
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif",
  mono: "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace",
};

export const LAYOUT = { w: 1000, pad: 40, radius: 20 };