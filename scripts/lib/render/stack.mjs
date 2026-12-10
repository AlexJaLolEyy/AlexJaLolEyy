import { STACK_ROWS } from '../../content.mjs';
import { LAYOUT } from '../../tokens.mjs';
import { cardShell, chipRow, divider, labelText, text } from '../svg.mjs';

const MAX_X = 960;

/**
 * @param {import('../../tokens.mjs').Theme} theme
 * @param {'dark'|'light'} mode
 */
export function renderStack(theme, mode) {
  const id = `stack-${mode}`;
  let top = 104;
  const rows = [];

  for (const row of STACK_ROWS) {
    const cr = chipRow(row.items, { x: 240, y: top, maxX: MAX_X, theme, h: 40 });
    rows.push(
      `${labelText(row.label, 40, top + 25, theme)}${cr.svg}`,
    );
    top = cr.bottom + 16;
  }

  const h = top + 40 - 16;
  const inner = `${labelText('STACK', 40, 64, theme, 'accent')}${text('Highlights — not every tool', { x: 960, y: 64, anchor: 'end', size: 14, fill: theme.muted })}${divider(40, 80, 960, theme)}${rows.join('')}`;

  return {
    svg: cardShell({
      id,
      title: 'Stack',
      desc:
        'Technology stack across frontend and design, backend and data, infrastructure and tooling, plus Unity and C#.',
      w: LAYOUT.w,
      h,
      theme,
      body: inner,
    }),
    h,
  };
}