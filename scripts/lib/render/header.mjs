import { HEADER } from '../../content.mjs';
import { LAYOUT } from '../../tokens.mjs';
import { calcAge } from '../age.mjs';
import { loadAvatarDataUri } from '../avatar.mjs';
import { flag } from '../flags.mjs';
import {
  cardShell,
  chipRow,
  divider,
  labelText,
  measure,
  pill,
  text,
} from '../svg.mjs';

const H = 400;

/** @type {Record<string, string>} */
const META_GLYPH = {
  location:
    '<path d="M6 1.5a2.5 2.5 0 0 0-2.5 2.5c0 2.1 2.5 5.4 2.5 5.4s2.5-3.3 2.5-5.4A2.5 2.5 0 0 0 6 1.5Zm0 3.4a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z"/>',
  age: '<path d="M2.5 3h7v1H2.5V3Zm0 2h7v6H2.5V5Zm1.2-2.8h1v1h-1v-1Zm3.4 0h1v1h-1v-1Z"/>',
};

function metaGlyph(key, x, y, color, size = 12) {
  const d = META_GLYPH[key];
  if (!d) return '';
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 12 12" fill="${color}">${d}</svg>`;
}

function auroraDefsAndBody(id, theme, mode) {
  const primaryOp = mode === 'light' ? Math.min(0.38, theme.glowOpacity * 3.4) : theme.glowOpacity;
  const cx = 900;
  const cy = mode === 'light' ? 102 : 88;
  const rx = mode === 'light' ? 190 : 240;
  const ry = mode === 'light' ? 125 : 150;
  const blurDef = `<filter id="${id}-blur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${mode === 'light' ? 48 : 60}"/></filter>`;
  const body = `<g filter="url(#${id}-blur)"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${theme.glow}" fill-opacity="${primaryOp}"/>${
    mode === 'light'
      ? `<ellipse cx="${cx}" cy="${cy + 8}" rx="110" ry="72" fill="${theme.accent2}" fill-opacity="0.22"/>`
      : ''
  }</g>`;
  return { blurDef, body };
}

function languagePill(metaX, metaY, metaH, theme) {
  let inner = 14;
  const bits = [];
  HEADER.langs.forEach((L, i) => {
    if (i > 0) inner += 14;
    const fx = metaX + inner;
    const fy = metaY + (metaH - 14) / 2;
    bits.push(`<g transform="translate(${fx} ${fy})">${flag(L.flag === 'de' ? 'de' : 'gb', 20, 14)}</g>`);
    inner += 20 + 8;
    bits.push(
      text(L.label, {
        x: metaX + inner,
        y: metaY + metaH / 2 + 4.9,
        size: 14,
        fill: theme.secondary,
      }),
    );
    inner += measure(L.label, 14);
  });
  const w = inner + 14;
  return {
    w,
    svg: `<rect x="${metaX}" y="${metaY}" width="${w}" height="${metaH}" rx="${metaH / 2}" fill="${theme.surface2}" stroke="${theme.border}"/>${bits.join('')}`,
    nextX: metaX + w + 8,
  };
}

function metaPillGlyph(label, x, y, h, theme, glyph) {
  const size = 14;
  const pad = 14;
  const glyphSize = 14;
  const gap = 6;
  const innerW = measure(label, size, 600);
  const w = pad + glyphSize + gap + innerW + pad;
  const baseline = y + h / 2 + size * 0.35;
  const gy = y + (h - glyphSize) / 2;
  const gx = x + pad;
  const tx = gx + glyphSize + gap;
  return {
    w,
    svg: `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${theme.surface2}" stroke="${theme.border}"/>${metaGlyph(glyph, gx, gy, theme.muted, glyphSize)}${text(label, { x: tx, y: baseline, size, weight: 600, fill: theme.secondary })}`,
    nextX: x + w + 8,
  };
}

function nameUnderline(id, theme, nameW, animated) {
  if (!animated) {
    return `<rect x="40" y="148" width="${nameW}" height="3" rx="1.5" fill="${theme.accent}"/>`;
  }
  const cls = `${id.replace(/[^a-z0-9-]/gi, '')}-ul`;
  return `<g transform="translate(40,148.5)"><rect class="${cls}" width="${nameW}" height="3" rx="1.5" fill="${theme.accent}"/><style>@media(prefers-reduced-motion:no-preference){.${cls}{animation:${cls}-grow 1.05s cubic-bezier(.22,1,.36,1) forwards;transform-origin:left center}}@keyframes ${cls}-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}</style></g>`;
}

/**
 * @param {import('../../tokens.mjs').Theme} theme
 * @param {'dark'|'light'} mode
 * @param {{ views?: number|null; showViews?: boolean; variant?: 'default' | 'alt' }} [opts]
 */
export function renderHeader(theme, mode, opts = {}) {
  const age = calcAge();
  const variant = opts.variant ?? 'default';
  const id = variant === 'alt' ? `header-alt-${mode}` : `header-${mode}`;
  const avatarUri = loadAvatarDataUri();
  const showViews = opts.showViews ?? false;
  const views = opts.views;
  const nameW = measure(HEADER.name, 56, 600, -1.5);

  const { blurDef, body: aurora } = auroraDefsAndBody(id, theme, mode);

  let metaX = 40;
  const metaY = 240;
  const metaH = 32;
  const metaParts = [];

  const st = pill(HEADER.status, { x: metaX, y: metaY, theme, tone: 'accent', dot: true, h: metaH });
  metaParts.push(st.svg);
  metaX = st.nextX;

  if (variant === 'alt') {
    const loc = metaPillGlyph(HEADER.location, metaX, metaY, metaH, theme, 'location');
    metaParts.push(loc.svg);
    metaX = loc.nextX;
    const ageP = metaPillGlyph(`${age} y/o`, metaX, metaY, metaH, theme, 'age');
    metaParts.push(ageP.svg);
    metaX = ageP.nextX;
  } else {
    for (const t of [HEADER.location, `${age} y/o`]) {
      const p = pill(t, { x: metaX, y: metaY, theme, h: metaH });
      metaParts.push(p.svg);
      metaX = p.nextX;
    }
  }

  const lp = languagePill(metaX, metaY, metaH, theme);
  metaParts.push(lp.svg);
  metaX = lp.nextX;
  if (showViews && views != null) {
    const vp = pill(`${views.toLocaleString('en-US')} profile views`, { x: metaX, y: metaY, theme, h: metaH });
    metaParts.push(vp.svg);
  }

  const avX = 840;
  const avY = 40;
  const avClip = `${id}-av`;
  const extraDefs = blurDef + `<clipPath id="${avClip}"><rect x="${avX}" y="${avY}" width="120" height="120" rx="28"/></clipPath>`;

  let avatar = '';
  if (avatarUri) {
    avatar = `<image href="${avatarUri}" x="${avX}" y="${avY}" width="120" height="120" clip-path="url(#${avClip})" preserveAspectRatio="xMidYMid slice"/>`;
  } else {
    avatar = `<rect x="${avX}" y="${avY}" width="120" height="120" rx="28" fill="${theme.accentSoft}"/>${text('AB', { x: avX + 60, y: avY + 68, size: 40, weight: 700, fill: theme.accent, anchor: 'middle' })}`;
  }
  avatar += `<rect x="${avX}" y="${avY}" width="120" height="120" rx="28" fill="none" stroke="${theme.border}"/>`;

  const core = chipRow(HEADER.core, {
    x: 120,
    y: 328,
    maxX: 960,
    theme,
    h: 32,
    iconSize: 16,
    fontSize: 14,
  });

  const nameMark = nameUnderline(id, theme, nameW, variant === 'alt');

  const inner = `${aurora}
${labelText(HEADER.label, 40, 64, theme, 'accent')}
${nameMark}
${text(HEADER.name, { x: 40, y: 128, size: 56, weight: 600, ls: -1.5, fill: theme.text })}
${text(HEADER.role, { x: 40, y: 188, size: 24, weight: 500, fill: theme.secondary })}
${text(HEADER.tagline, { x: 40, y: 218, size: 17, fill: theme.muted })}
${metaParts.join('')}
${avatar}
${divider(40, 304, 960, theme)}
${labelText('CORE', 40, 349, theme)}
${core.svg}`;

  const desc =
    variant === 'alt'
      ? `${HEADER.alt(age, showViews ? views : null)} Header variant: full name underline, meta icons on location and age.`
      : HEADER.alt(age, showViews ? views : null);

  return cardShell({
    id,
    title: HEADER.name,
    desc,
    w: LAYOUT.w,
    h: H,
    theme,
    extraDefs,
    body: inner,
  });
}