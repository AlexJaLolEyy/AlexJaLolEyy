function parseHex(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function luminance({ r, g, b }) {
  const srgb = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
}

export function contrastRatio(fg, bg) {
  const L1 = luminance(parseHex(fg));
  const L2 = luminance(parseHex(bg));
  const lighter = Math.max(L1, L2);
  const darker = Math.min(L1, L2);
  return (lighter + 0.05) / (darker + 0.05);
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
    ['accent', 'surface', 3],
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