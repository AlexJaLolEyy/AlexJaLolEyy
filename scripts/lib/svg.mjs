import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { TYPE } from '../tokens.mjs';
import { brandOn } from './contrast.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
/** @type {Record<string, string>} */
const ICON_PATHS = JSON.parse(readFileSync(join(__dirname, 'icon-paths.json'), 'utf8'));

const W = {
  ' ': 278,
  '!': 278,
  '"': 355,
  '#': 556,
  '%': 889,
  '&': 667,
  "'": 191,
  '(': 333,
  ')': 333,
  '+': 584,
  ',': 278,
  '-': 333,
  '.': 278,
  '/': 278,
  ':': 278,
  ';': 278,
  '?': 556,
  '@': 1015,
  '·': 278,
  '→': 1000,
  '0': 556,
  '1': 556,
  '2': 556,
  '3': 556,
  '4': 556,
  '5': 556,
  '6': 556,
  '7': 556,
  '8': 556,
  '9': 556,
  a: 556,
  b: 556,
  c: 500,
  d: 556,
  e: 556,
  f: 278,
  g: 556,
  h: 556,
  i: 222,
  j: 222,
  k: 500,
  l: 222,
  m: 833,
  n: 556,
  o: 556,
  p: 556,
  q: 556,
  r: 333,
  s: 500,
  t: 278,
  u: 556,
  v: 500,
  w: 722,
  x: 500,
  y: 500,
  z: 500,
  A: 667,
  B: 667,
  C: 722,
  D: 722,
  E: 667,
  F: 611,
  G: 778,
  H: 722,
  I: 278,
  J: 500,
  K: 667,
  L: 556,
  M: 833,
  N: 722,
  O: 778,
  P: 667,
  Q: 778,
  R: 722,
  S: 667,
  T: 611,
  U: 722,
  V: 667,
  W: 944,
  X: 667,
  Y: 667,
  Z: 611,
};

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function minify(svg) {
  return svg.replace(/>\s+</g, '><').replace(/\s{2,}/g, ' ').trim();
}

/**
 * @param {string} str
 * @param {number} size
 * @param {number} [weight]
 * @param {number} [letterSpacing]
 */
export function measure(str, size, weight = 400, letterSpacing = 0) {
  const factor = weight >= 600 ? 1.06 : 1;
  let sum = 0;
  for (const ch of str) sum += W[ch] ?? 556;
  const w = (sum * size * factor) / 1000 + letterSpacing * Math.max(0, str.length - 1);
  return Math.round(w * 10) / 10;
}

/**
 * @param {string} str
 * @param {number} maxWidth
 * @param {number} size
 * @param {number} [weight]
 */
export function wrap(str, maxWidth, size, weight = 400) {
  const words = str.split(/\s+/).filter(Boolean);
  /** @type {string[]} */
  const lines = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (measure(candidate, size, weight) <= maxWidth) {
      line = candidate;
    } else {
      if (line) lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * @param {string} str
 * @param {{ x: number; y: number; size: number; weight?: number; fill: string; ls?: number; anchor?: string; family?: string; opacity?: number }} o
 */
export function text(str, o) {
  const weight = o.weight ?? 400;
  const ls = o.ls ?? 0;
  const family = o.family ?? TYPE.sans;
  const tl = measure(str, o.size, weight, ls);
  const lsAttr = ls !== 0 ? ` letter-spacing="${ls}"` : '';
  const anchor = o.anchor && o.anchor !== 'start' ? ` text-anchor="${o.anchor}"` : '';
  const op = o.opacity != null ? ` opacity="${o.opacity}"` : '';
  return `<text x="${o.x}" y="${o.y}" font-family="${family}" font-size="${o.size}" font-weight="${weight}" fill="${o.fill}" textLength="${tl}" lengthAdjust="spacing"${lsAttr}${anchor}${op}>${esc(str)}</text>`;
}

/**
 * @param {string} id
 * @param {number} x
 * @param {number} y
 * @param {number} size
 * @param {string} color
 */
export function icon(id, x, y, size, color) {
  const d = ICON_PATHS[id];
  if (!d) throw new Error(`Unknown icon ${id}`);
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24"><path fill="${color}" d="${d}"/></svg>`;
}

export function iconPathExists(id) {
  return Boolean(ICON_PATHS[id]);
}

/**
 * @param {string} str
 * @param {{ x: number; y: number; theme: import('../tokens.mjs').Theme; tone?: 'accent' | 'neutral'; dot?: boolean; h?: number; size?: number }} o
 */
export function pill(str, o) {
  const h = o.h ?? 32;
  const size = o.size ?? 14;
  const dot = o.dot ?? false;
  const padX = 14;
  const dotW = dot ? 16 : 0;
  const innerW = measure(str, size, 600);
  const w = padX + dotW + innerW + padX;
  const x = o.x;
  const y = o.y;
  const accent = o.tone === 'accent';
  const bg = accent ? o.theme.accentSoft : o.theme.surface2;
  const stroke = accent ? o.theme.accent : o.theme.border;
  const fill = accent ? o.theme.accent : o.theme.secondary;
  const strokeOp = accent ? '0.4' : '1';
  const textFill = accent ? o.theme.accent : o.theme.secondary;
  const baseline = y + h / 2 + size * 0.35;
  let dotSvg = '';
  if (dot) {
    const cx = x + padX + 4;
    const cy = y + h / 2;
    dotSvg = `<circle cx="${cx}" cy="${cy}" r="4" fill="${o.theme.accent2}"><style>@media(prefers-reduced-motion:no-preference){circle{animation:pill-pulse 2.4s ease-in-out infinite}}@keyframes pill-pulse{0%,100%{opacity:1}50%{opacity:.35}}</style></circle>`;
  }
  const tx = dot ? x + padX + 16 : x + padX;
  return {
    w,
    h,
    svg: `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${bg}" stroke="${stroke}" stroke-opacity="${strokeOp}"/>${dotSvg}${text(str, { x: tx, y: baseline, size, weight: 600, fill: textFill })}`,
    nextX: x + w + 8,
  };
}

/**
 * @param {{ id: string; name: string }} item
 * @param {{ x: number; y: number; theme: import('../tokens.mjs').Theme; h?: number; iconSize?: number; fontSize?: number }} o
 */
export function chip(item, o) {
  const h = o.h ?? 40;
  const iconSize = o.iconSize ?? 18;
  const fontSize = o.fontSize ?? 15;
  const padLeft = 14;
  const gap = 10;
  const nameW = measure(item.name, fontSize);
  const w = padLeft + iconSize + gap + nameW + padLeft;
  const x = o.x;
  const y = o.y;
  const brand = brandOn(item.id, o.theme);
  const ix = x + padLeft;
  const iy = y + (h - iconSize) / 2;
  const baseline = y + h / 2 + fontSize * 0.35;
  return {
    w,
    svg: `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${o.theme.surface2}" stroke="${brand}" stroke-opacity="0.35"/>${icon(item.id, ix, iy, iconSize, brand)}${text(item.name, { x: x + padLeft + iconSize + gap, y: baseline, size: fontSize, fill: o.theme.secondary })}`,
  };
}

/**
 * @param {Array<{ id: string; name: string }>} items
 * @param {{ x: number; y: number; maxX: number; theme: import('../tokens.mjs').Theme; gap?: number; rowGap?: number; h?: number; iconSize?: number; fontSize?: number }} o
 */
export function chipRow(items, o) {
  const gap = o.gap ?? 8;
  const rowGap = o.rowGap ?? 8;
  const h = o.h ?? 40;
  let x = o.x;
  let y = o.y;
  const parts = [];
  for (const item of items) {
    const c = chip(item, { x, y, theme: o.theme, h, iconSize: o.iconSize, fontSize: o.fontSize });
    if (x + c.w > o.maxX && x > o.x) {
      y += h + rowGap;
      x = o.x;
      const c2 = chip(item, { x, y, theme: o.theme, h, iconSize: o.iconSize, fontSize: o.fontSize });
      parts.push(c2.svg);
      x += c2.w + gap;
    } else {
      parts.push(c.svg);
      x += c.w + gap;
    }
  }
  return { svg: parts.join(''), bottom: y + h };
}

export function labelText(str, x, y, theme, tone = 'muted') {
  const fill = tone === 'accent' ? theme.accent : theme.muted;
  return text(str.toUpperCase(), { x, y, size: 13, weight: 600, ls: 1.2, fill });
}

export function arrowUpRight(x, y, size, color) {
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 16 16" fill="none" stroke="${color}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 11L11 5M6 5H11V10"/></svg>`;
}

export function divider(x1, y, x2, theme) {
  const w = x2 - x1;
  return `<rect x="${x1}" y="${y}" width="${w}" height="1" fill="${theme.border}"/>`;
}

/**
 * @param {{ id: string; title: string; desc: string; w: number; h: number; theme: import('../tokens.mjs').Theme; body: string; extraDefs?: string; dashed?: boolean; gutter?: { left?: number; right?: number } }} p
 */
export function cardShell(p) {
  const dash = p.dashed ? ' stroke-dasharray="6 6"' : '';
  const clipId = `${p.id}-clip`;
  const gLeft = p.gutter?.left ?? 0;
  const gRight = p.gutter?.right ?? 0;
  const viewW = gLeft + p.w + gRight;
  const theme = p.theme;
  const highlight =
    theme.highlightOpacity > 0
      ? `<rect x="20" y="1" width="${p.w - 40}" height="1" fill="#FFFFFF" fill-opacity="${theme.highlightOpacity}"/>`
      : '';
  return minify(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewW} ${p.h}" role="img" aria-labelledby="${p.id}-title ${p.id}-desc">
<title id="${p.id}-title">${esc(p.title)}</title>
<desc id="${p.id}-desc">${esc(p.desc)}</desc>
<defs>${p.extraDefs ?? ''}<linearGradient id="${p.id}-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${theme.surface}"/><stop offset="1" stop-color="${theme.surfaceEnd}"/></linearGradient><clipPath id="${clipId}"><rect width="${p.w}" height="${p.h}" rx="20"/></clipPath></defs>
<g transform="translate(${gLeft} 0)">
<rect width="${p.w}" height="${p.h}" rx="20" fill="url(#${p.id}-bg)"/>
<rect x="0.5" y="0.5" width="${p.w - 1}" height="${p.h - 1}" rx="19.5" fill="none" stroke="${theme.border}"${dash}/>
${highlight}
<g clip-path="url(#${clipId})">${p.body}</g>
</g>
</svg>`);
}

/**
 * @param {string[]} lines
 * @param {{ x: number; y: number; size: number; weight?: number; fill: string; lh?: number }} o
 */
export function wrappedLines(lines, o) {
  const lh = o.lh ?? Math.round(o.size * 1.55);
  return lines
    .map((line, i) => text(line, { x: o.x, y: o.y + i * lh, size: o.size, weight: o.weight, fill: o.fill }))
    .join('');
}