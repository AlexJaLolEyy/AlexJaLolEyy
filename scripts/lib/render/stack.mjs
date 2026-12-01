import { STACK_ROWS } from '../../content.mjs';
import { LAYOUT, TYPE } from '../../tokens.mjs';
import { cardShell, esc, iconDefs, iconUse, labelText, textWidth } from '../svg.mjs';

const MAX_X = LAYOUT.w - LAYOUT.pad;

/**
 * @param {import('../../tokens.mjs').Theme} theme
 * @param {'dark'|'light'} mode
 */
export function renderStack(theme, mode) {
  const id = `stack-${mode}`;
  const pad = LAYOUT.pad;
  const labelCol = 200;
  let y = pad + 8;
  const rowGap = 16;
  const rows = [];

  for (const row of STACK_ROWS) {
    const iconColor = row.tier === 'muted' ? theme.muted : theme.text;
    let cx = pad + labelCol;
    let cy = y;
    const chips = [];

    const withIcons = row.tier === 'daily';

    for (const item of row.items) {
      const chipPad = 12;
      const iconSize = 20;
      const textW = textWidth(item.name.length, 15);
      const chipW = (withIcons ? chipPad + iconSize + 8 : chipPad) + textW + chipPad;
      const chipH = 40;
      if (cx + chipW > MAX_X) {
        cx = pad + labelCol;
        cy += chipH + 8;
      }
      const underline =
        row.tier === 'daily'
          ? `<line x1="${cx + 8}" y1="${cy + chipH + 2}" x2="${cx + chipW - 8}" y2="${cy + chipH + 2}" stroke="${theme.accent}" stroke-width="2"/>`
          : '';
      const textX = withIcons ? cx + chipPad + iconSize + 8 : cx + chipPad;
      chips.push(`
<rect x="${cx}" y="${cy}" width="${chipW}" height="${chipH}" rx="10" fill="${theme.surface2}" stroke="${theme.border}"/>
${withIcons ? iconUse(item.id, cx + chipPad, cy + 10, iconSize, iconColor) : ''}
<text x="${textX}" y="${cy + 26}" font-family="${TYPE.sans}" font-size="15" font-weight="500" fill="${iconColor}">${esc(item.name)}</text>
${underline}`);
      cx += chipW + 8;
    }

    const rowBottom = cy + 40;
    let rowSvg = `${labelText(row.label, pad, y + 26, theme)}${chips.join('')}`;
    if (row.caption) {
      rowSvg += `<text x="${pad}" y="${rowBottom + 18}" font-family="${TYPE.sans}" font-size="13" fill="${theme.muted}">${esc(row.caption)}</text>`;
    }
    rows.push(rowSvg);
    y = rowBottom + rowGap + (row.caption ? 20 : 0);
  }

  const h = Math.max(400, y + pad);
  const iconIds = STACK_ROWS.filter((r) => r.tier === 'daily').flatMap((r) => r.items.map((i) => i.id));

  return {
    svg: cardShell({
      id,
      title: 'Stack',
      desc:
        'Technology stack: daily TypeScript, React, Next.js, Tailwind, Figma; backend Rust, Tauri, Supabase; infra AWS, Docker, Kubernetes, Vercel; exploring Unity and C#.',
      w: LAYOUT.w,
      h,
      theme,
      extraDefs: iconDefs(iconIds),
      body: rows.join(''),
    }),
    h,
  };
}