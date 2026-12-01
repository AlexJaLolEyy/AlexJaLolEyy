import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { TYPE } from '../tokens.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
/** @type {Record<string, string>} */
const ICON_PATHS = JSON.parse(readFileSync(join(__dirname, 'icon-paths.json'), 'utf8'));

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
 * @param {{ id: string; title: string; desc: string; w: number; h: number; theme: import('../tokens.mjs').Theme; body: string; extraDefs?: string }} p
 */
export function cardShell(p) {
  const gid = `${p.id}-surface`;
  return minify(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${p.w} ${p.h}" role="img" aria-labelledby="${p.id}-title ${p.id}-desc">
<title id="${p.id}-title">${esc(p.title)}</title>
<desc id="${p.id}-desc">${esc(p.desc)}</desc>
<defs>${p.extraDefs ?? ''}</defs>
<rect width="${p.w}" height="${p.h}" rx="16" fill="${p.theme.surface}"/>
<rect x="0.5" y="0.5" width="${p.w - 1}" height="${p.h - 1}" rx="15.5" fill="none" stroke="${p.theme.border}" stroke-opacity="0.9"/>
${p.body}
</svg>`);
}

/**
 * @param {string[]} lines
 * @param {{ x: number; y: number; theme: import('../tokens.mjs').Theme; style?: keyof typeof TYPE; fill?: string }} o
 */
export function lines(lines, o) {
  const st = TYPE[o.style ?? 'body'];
  const fill = o.fill ?? o.theme.text;
  const family = o.style === 'monoText' ? TYPE.mono : TYPE.sans;
  return lines
    .map(
      (line, i) =>
        `<text x="${o.x}" y="${o.y + i * st.lh}" font-family="${family}" font-size="${st.size}" font-weight="${st.weight}" fill="${fill}">${esc(line)}</text>`,
    )
    .join('');
}

export function labelText(text, x, y, theme) {
  const st = TYPE.label;
  return `<text x="${x}" y="${y}" font-family="${TYPE.sans}" font-size="${st.size}" font-weight="${st.weight}" letter-spacing="${st.ls}" fill="${theme.muted}" text-transform="uppercase">${esc(text)}</text>`;
}

/**
 * @param {string} text
 * @param {{ x: number; y: number; theme: import('../tokens.mjs').Theme; tone?: 'accent' | 'neutral' }} o
 */
export function pill(text, o) {
  const padX = 14;
  const h = 32;
  const w = Math.ceil(text.length * 15 * 0.56) + padX * 2;
  const y = o.y;
  const x = o.x;
  const accent = o.tone === 'accent';
  const bg = accent ? o.theme.accentSoft : o.theme.surface2;
  const stroke = accent ? o.theme.accent : o.theme.border;
  const fill = accent ? o.theme.accent : o.theme.text;
  const strokeOp = accent ? '0.35' : '1';
  return {
    w,
    h,
    svg: `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${bg}" stroke="${stroke}" stroke-opacity="${strokeOp}"/><text x="${x + w / 2}" y="${y + 21}" text-anchor="middle" font-family="${TYPE.sans}" font-size="15" font-weight="600" fill="${fill}">${esc(text)}</text>`,
    nextX: x + w + 8,
  };
}

export function statusPill(text, x, y, theme) {
  const dot = 8;
  const padLeft = 14;
  const padRight = 14;
  const innerW = Math.ceil(text.length * 15 * 0.56);
  const w = padLeft + dot + 8 + innerW + padRight;
  const h = 32;
  const cx = x + padLeft + dot / 2;
  const cy = y + h / 2;
  return {
    w,
    svg: `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${theme.accentSoft}" stroke="${theme.accent}" stroke-opacity="0.35"/>
<circle cx="${cx}" cy="${cy}" r="${dot / 2}" fill="${theme.accent2}">
<style>@media(prefers-reduced-motion:no-preference){circle{animation:hdr-pulse 2.4s ease-in-out infinite}}@keyframes hdr-pulse{0%,100%{opacity:1}50%{opacity:.35}}</style>
</circle>
<text x="${x + padLeft + dot + 8 + innerW / 2}" y="${y + 21}" text-anchor="middle" font-family="${TYPE.sans}" font-size="15" font-weight="600" fill="${theme.accent}">${esc(text)}</text>`,
    nextX: x + w + 8,
  };
}

/**
 * @param {string} id
 * @param {number} x
 * @param {number} y
 * @param {number} size
 * @param {string} color
 */
export function iconDefs(ids) {
  const uniq = [...new Set(ids)].filter((id) => ICON_PATHS[id]);
  return uniq
    .map(
      (id) =>
        `<symbol id="ico-${id}" viewBox="0 0 24 24"><path fill="currentColor" d="${ICON_PATHS[id]}"/></symbol>`,
    )
    .join('');
}

export function iconUse(id, x, y, size, color) {
  if (!ICON_PATHS[id]) return '';
  return `<g fill="${color}"><use href="#ico-${id}" x="${x}" y="${y}" width="${size}" height="${size}"/></g>`;
}

export function iconAt(id, x, y, size, color) {
  const d = ICON_PATHS[id];
  if (!d) return '';
  const scale = size / 24;
  return `<g transform="translate(${x} ${y}) scale(${round1(scale)})" fill="${color}"><path d="${d}"/></g>`;
}

function round1(n) {
  return Math.round(n * 10) / 10;
}

export function textWidth(chars, size, mono = false) {
  return chars * size * (mono ? 0.6 : 0.56) + 16;
}