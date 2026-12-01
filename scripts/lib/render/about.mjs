import { ABOUT } from '../../content.mjs';
import { LAYOUT, TYPE } from '../../tokens.mjs';
import { cardShell, esc, labelText, lines } from '../svg.mjs';

/**
 * @param {import('../../tokens.mjs').Theme} theme
 * @param {'dark'|'light'} mode
 */
export function renderAbout(theme, mode) {
  const id = `about-${mode}`;
  const pad = LAYOUT.pad;
  const inner = `
${labelText('ABOUT', pad, pad + 20, theme)}
${lines(ABOUT.lines, { x: pad, y: pad + 56, theme })}
<text x="${pad}" y="${pad + 168}" font-family="${TYPE.sans}" font-size="15" font-weight="500" fill="${theme.muted}">${esc(ABOUT.footer)}</text>`;

  return cardShell({
    id,
    title: 'About',
    desc: ABOUT.alt,
    w: LAYOUT.w,
    h: LAYOUT.aboutH,
    theme,
    body: inner,
  });
}