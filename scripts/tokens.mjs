/** @typedef {'A'|'B'|'C'|'D'|'E'|'F'|'G'} PaletteId */

export const DEFAULT_PALETTE = /** @type {PaletteId} */ ('A');

/** @type {Record<PaletteId, { dark: Theme; light: Theme }>} */
export const PALETTES = {
  /** Dusk steel — evolved A without generic lavender AI purple */
  A: {
    dark: {
      surface: '#121316',
      surface2: '#1A1D22',
      border: '#2C3139',
      text: '#ECEEF2',
      muted: '#9399A6',
      accent: '#7B8FA8',
      accent2: '#C4A882',
      accentSoft: '#7B8FA826',
    },
    light: {
      surface: '#FAFAF8',
      surface2: '#F0F1EE',
      border: '#D8DBD6',
      text: '#1A1D21',
      muted: '#5C6168',
      accent: '#4D6280',
      accent2: '#8B6914',
      accentSoft: '#4D628018',
    },
  },
  B: {
    dark: {
      surface: '#121011',
      surface2: '#1A1718',
      border: '#2E2729',
      text: '#F2EEEE',
      muted: '#A39A9C',
      accent: '#E5484D',
      accent2: '#E8B547',
      accentSoft: '#E5484D24',
    },
    light: {
      surface: '#FFFFFF',
      surface2: '#F8F6F6',
      border: '#ECE4E5',
      text: '#1A1416',
      muted: '#6B6063',
      accent: '#C4262E',
      accent2: '#9A6B00',
      accentSoft: '#C4262E1F',
    },
  },
  C: {
    dark: {
      surface: '#0E1316',
      surface2: '#151C20',
      border: '#23313A',
      text: '#E7EFF2',
      muted: '#8EA2AC',
      accent: '#2DD4BF',
      accent2: '#7DD3FC',
      accentSoft: '#2DD4BF26',
    },
    light: {
      surface: '#FFFFFF',
      surface2: '#F4F8F9',
      border: '#DFE8EB',
      text: '#0F1A1F',
      muted: '#55707C',
      accent: '#0E7C70',
      accent2: '#0369A1',
      accentSoft: '#0E7C701C',
    },
  },
  /** Deep sea */
  D: {
    dark: {
      surface: '#0A121C',
      surface2: '#101C2A',
      border: '#1F3347',
      text: '#E4EEF5',
      muted: '#85A0B3',
      accent: '#3D8B9E',
      accent2: '#6BB5C9',
      accentSoft: '#3D8B9E28',
    },
    light: {
      surface: '#F5F9FB',
      surface2: '#E8F0F4',
      border: '#C5D4DE',
      text: '#0E1A24',
      muted: '#4A6272',
      accent: '#1D6B7E',
      accent2: '#3A8FA3',
      accentSoft: '#1D6B7E1A',
    },
  },
  /** Forest */
  E: {
    dark: {
      surface: '#0F1410',
      surface2: '#161C17',
      border: '#2A352C',
      text: '#E8EEE9',
      muted: '#93A396',
      accent: '#5C8F65',
      accent2: '#A3B88A',
      accentSoft: '#5C8F6524',
    },
    light: {
      surface: '#F8FAF7',
      surface2: '#EEF2EB',
      border: '#D0D9CC',
      text: '#141A15',
      muted: '#556257',
      accent: '#3D6B47',
      accent2: '#6B8254',
      accentSoft: '#3D6B4718',
    },
  },
  /** Wine */
  F: {
    dark: {
      surface: '#161012',
      surface2: '#1E1619',
      border: '#35282C',
      text: '#F0E8EA',
      muted: '#A89499',
      accent: '#9E4A56',
      accent2: '#C48B5C',
      accentSoft: '#9E4A5626',
    },
    light: {
      surface: '#FBF7F6',
      surface2: '#F3EBEA',
      border: '#E0D2D4',
      text: '#1F1417',
      muted: '#6F5C60',
      accent: '#7A3340',
      accent2: '#9A5C3A',
      accentSoft: '#7A334016',
    },
  },
  /** Frosted vanilla glass (bright, editorial) */
  G: {
    dark: {
      surface: '#1C1F24',
      surface2: '#252A31',
      border: '#3A424C',
      text: '#F2F4F6',
      muted: '#A3ABB4',
      accent: '#D4C4A8',
      accent2: '#8FA3B8',
      accentSoft: '#D4C4A822',
    },
    light: {
      surface: '#FFFDF8',
      surface2: '#F7F2E8',
      border: '#E8E0D2',
      text: '#23211D',
      muted: '#6E665C',
      accent: '#3D4A5C',
      accent2: '#B8956A',
      accentSoft: '#3D4A5C12',
    },
  },
};

/** @typedef {typeof PALETTES.A.dark} Theme */

export const TYPE = {
  sans:
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif",
  mono: "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace",
  display: { size: 48, weight: 700, lh: 56, ls: -1 },
  title: { size: 24, weight: 600, lh: 32, ls: 0 },
  body: { size: 17, weight: 400, lh: 26, ls: 0 },
  label: { size: 14, weight: 600, lh: 20, ls: 1.2 },
  monoText: { size: 15, weight: 500, lh: 22, ls: 0 },
  stat: { size: 40, weight: 700, lh: 48, ls: 0 },
};

export const LAYOUT = {
  pad: 32,
  w: 1000,
  headerH: 280,
  aboutH: 200,
  projectH: 200,
  gameH: 132,
  activityH: 320,
  btnW: 240,
  btnH: 56,
};