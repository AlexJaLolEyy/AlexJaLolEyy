import { ABOUT } from '../../content.mjs';
import { LAYOUT } from '../../tokens.mjs';
import { brandOn } from '../contrast.mjs';
import { flag } from '../flags.mjs';
import { cardShell, icon, iconPathExists, labelText, text, wrap, wrappedLines } from '../svg.mjs';

const H = 208;

const FERRARI_SHIELD = `<path d="M9 4.5H19V11.8C19 15.5 14 19.2 14 19.2C14 19.2 9 15.5 9 11.8V4.5Z" fill="#FF2800"/><path d="M10.2 5.7H17.8V11.6C17.8 14.5 14 17.6 14 17.6C14 17.6 10.2 14.5 10.2 11.6V5.7Z" fill="#FFF200"/><rect x="10.2" y="5.7" width="2.5" height="1.6" fill="#009246"/><rect x="12.7" y="5.7" width="2.6" height="1.6" fill="#FFFFFF"/><rect x="15.3" y="5.7" width="2.5" height="1.6" fill="#CE2B37"/><path d="M14.8 9.2C13.6 9.5 12.6 10.7 12.6 12.2C12.6 13.4 13.3 14.4 14 15.1C14.7 14.2 15.3 13 15.3 11.8C15.3 10.7 15.2 9.8 14.8 9.2Z" fill="#141414"/>`;

const T1_PATHS = `<path d="M7 7H17.5L16.2 9.6H13.1L10.9 17H8.1L10.3 9.6H6.2L7 7Z" fill="#E2012D"/><path d="M18.6 7H22.2L19 17H16.2L18.1 10.5L16.5 10.5L18.6 7Z" fill="#E2012D"/>`;

function interestMark(mark, x, y, theme) {
  const size = 24;
  if (mark === 'ferrari') {
    if (iconPathExists('ferrari')) {
      return icon('ferrari', x, y, size, brandOn('ferrari', theme));
    }
    return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24" transform="translate(0 2) scale(0.85)">${FERRARI_SHIELD}</svg>`;
  }
  if (mark === 't1') {
    return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="5 6 18 12">${T1_PATHS}</svg>`;
  }
  if (iconPathExists(mark)) {
    return icon(mark, x, y, size, brandOn(mark, theme));
  }
  return '';
}

/**
 * @param {import('../../tokens.mjs').Theme} theme
 * @param {'dark'|'light'} mode
 */
export function renderAbout(theme, mode) {
  const id = `about-${mode}`;
  const lines = wrap(ABOUT.body, 560, 17);
  if (lines.length > 4) throw new Error(`About body wraps to ${lines.length} lines (max 4)`);

  const rows = ABOUT.interests
    .map((row, i) => {
      const top = 84 + i * 48;
      return `${interestMark(row.mark, 664, top + 6, theme)}${text(row.title, { x: 700, y: top + 22, size: 15, weight: 600, fill: theme.text })}${text(row.sub, { x: 700, y: top + 40, size: 14, fill: theme.muted })}`;
    })
    .join('');

  const inner = `${labelText('ABOUT', 40, 64, theme, 'accent')}${wrappedLines(lines, { x: 40, y: 104, size: 17, fill: theme.secondary, lh: 26 })}<rect x="632" y="40" width="1" height="128" fill="${theme.border}"/>${labelText('OFF THE CLOCK', 664, 64, theme, 'accent')}${rows}`;

  return cardShell({
    id,
    title: 'About',
    desc: ABOUT.alt,
    w: LAYOUT.w,
    h: H,
    theme,
    body: inner,
  });
}