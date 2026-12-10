import { BRAND } from './brand-colors.mjs';

export function parseHex(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

export function luminance({ r, g, b }) {
  const srgb = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
}

function toHex({ r, g, b }) {
  const c = (n) => Math.round(Math.max(0, Math.min(255, n)));
  return `#${[c(r), c(g), c(b)].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

export function mix(hexA, hexB, t) {
  const a = parseHex(hexA);
  const b = parseHex(hexB);
  return toHex({
    r: a.r + (b.r - a.r) * t,
    g: a.g + (b.g - a.g) * t,
    b: a.b + (b.b - a.b) * t,
  });
}

export function contrastRatio(fg, bg) {
  const L1 = luminance(parseHex(fg));
  const L2 = luminance(parseHex(bg));
  const lighter = Math.max(L1, L2);
  const darker = Math.min(L1, L2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * @param {string} id
 * @param {Record<string, string>} theme
 */
export function brandOn(id, theme) {
  const raw = BRAND[id] ?? theme.accent;
  if (contrastRatio(raw, theme.surface2) < 1.6) return theme.text;
  const dark = luminance(parseHex(theme.surface)) < 0.2;
  const target = dark ? '#FFFFFF' : '#000000';
  let cur = raw;
  for (let t = 0.1; t <= 1.0001; t += 0.1) {
    cur = mix(raw, target, t);
    if (contrastRatio(cur, theme.surface2) >= 3) return cur;
  }
  return cur;
}

/**
 * @param {Record<string, string>} theme
 * @param {string} paletteName
 */
export function assertThemeContrast(theme, paletteName) {
  const pairs = [
    ['text', 'surface', 4.5],
    ['text', 'surface2', 4.5],
    ['muted', 'surface', 4.5],
    ['muted', 'surface2', 4.5],
    ['secondary', 'surface2', 4.5],
    ['accent', 'surface', 3],
    ['accent', 'surface2', 3],
  ];
  for (const [fg, bg, min] of pairs) {
    const ratio = contrastRatio(theme[fg], theme[bg]);
    if (ratio < min) {
      throw new Error(
        `Contrast fail (${paletteName}): ${fg} on ${bg} = ${ratio.toFixed(2)} (need ${min})`,
      );
    }
  }
}