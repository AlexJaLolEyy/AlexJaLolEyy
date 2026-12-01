import { CONNECT } from '../../content.mjs';
import { LAYOUT, TYPE } from '../../tokens.mjs';
import { cardShell, esc, iconAt } from '../svg.mjs';

/** @type {const} */
const KEYS = ['email', 'linkedin', 'discord', 'portfolio'];

const ICON = {
  email: 'gmail',
  linkedin: 'linkedin',
  discord: 'discord',
  portfolio: 'vercel',
};

/**
 * @param {import('../../tokens.mjs').Theme} theme
 * @param {'dark'|'light'} mode
 * @param {(typeof KEYS)[number]} key
 */
export function renderConnectButton(theme, mode, key) {
  const c = CONNECT[key];
  const id = `btn-${key}-${mode}`;
  const w = LAYOUT.btnW;
  const h = LAYOUT.btnH;
  const pad = 16;
  const muted = key === 'portfolio' || !c.href;
  const subFill = muted ? theme.muted : theme.text;

  const inner = `
<rect width="${w}" height="${h}" rx="12" fill="${theme.surface2}" stroke="${theme.border}"/>
${iconAt(ICON[key], pad, 18, 20, theme.accent)}
<text x="${pad + 32}" y="24" font-family="${TYPE.sans}" font-size="14" font-weight="600" fill="${theme.muted}">${esc(c.label.toUpperCase())}</text>
<text x="${pad + 32}" y="${h - 16}" font-family="${TYPE.sans}" font-size="15" font-weight="500" fill="${subFill}">${esc(c.handle)}</text>`;

  return cardShell({
    id,
    title: c.label,
    desc: `${c.label}: ${c.handle}`,
    w,
    h,
    theme,
    body: inner,
  });
}

/**
 * @param {import('../../tokens.mjs').Theme} theme
 * @param {'dark'|'light'} mode
 */
export function renderAllConnect(theme, mode) {
  return KEYS.map((k) => renderConnectButton(theme, mode, k));
}