import { CONNECT } from '../../content.mjs';
import { brandOn } from '../contrast.mjs';
import { arrowUpRight, cardShell, icon, measure, pill, text } from '../svg.mjs';

/** @type {const} */
const KEYS = ['email', 'linkedin', 'discord', 'portfolio'];

const ICON = {
  email: 'gmail',
  linkedin: 'linkedin',
  discord: 'discord',
  portfolio: 'vercel',
};

const W = 490;
const H = 80;

const LEFT_COL = new Set(['email', 'discord']);

/**
 * @param {import('../../tokens.mjs').Theme} theme
 * @param {'dark'|'light'} mode
 * @param {(typeof KEYS)[number]} key
 */
export function renderConnectButton(theme, mode, key) {
  const c = CONNECT[key];
  const id = `btn-${key}-${mode}`;
  const iconId = ICON[key];
  const iconColor = key === 'portfolio' ? theme.muted : brandOn(iconId, theme);
  const handleFill = key === 'portfolio' ? theme.muted : theme.text;

  let extras = '';
  if (key === 'email' || key === 'linkedin') {
    extras = arrowUpRight(W - 24 - 16, 32, 16, theme.muted);
  } else if (key === 'portfolio') {
    const pillW = 28 + measure('Soon', 13, 600);
    const soon = pill('Soon', { x: W - 24 - pillW, y: 26, h: 28, size: 13, theme });
    extras = soon.svg;
  }

  const inner = `${icon(iconId, 24, 28, 24, iconColor)}${text(c.label.toUpperCase(), { x: 64, y: 34, size: 13, weight: 600, ls: 1.2, fill: theme.muted })}${text(c.handle, { x: 64, y: 58, size: 16, weight: 500, fill: handleFill })}${extras}`;

  return cardShell({
    id,
    title: c.label,
    desc: `${c.label}: ${c.handle}`,
    w: W,
    h: H,
    theme,
    gutter: LEFT_COL.has(key) ? { right: 20 } : undefined,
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