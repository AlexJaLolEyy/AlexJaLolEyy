import { GAME, PROJECTS } from '../../content.mjs';
import { LAYOUT, TYPE } from '../../tokens.mjs';
import { cardShell, esc, iconDefs, iconUse, labelText, lines, pill } from '../svg.mjs';

/**
 * @param {import('../../tokens.mjs').Theme} theme
 * @param {'dark'|'light'} mode
 * @param {(typeof PROJECTS)[number]} project
 */
export function renderProject(theme, mode, project) {
  const id = `project-${project.id}-${mode}`;
  const pad = LAYOUT.pad;
  const status = pill(project.status, {
    x: LAYOUT.w - pad - Math.ceil(project.status.length * 15 * 0.56) - 28,
    y: pad + 16,
    theme,
    tone: 'accent',
  });

  let ix = pad;
  const iconRow = project.stack
    .map((iconId) => {
      const g = iconUse(iconId, ix, pad + 156, 20, theme.muted);
      ix += 28;
      return g;
    })
    .join('');

  const inner = `
${labelText('PROJECT', pad, pad + 20, theme)}
${status.svg}
<text x="${pad}" y="${pad + 56}" font-family="${TYPE.sans}" font-size="${TYPE.title.size}" font-weight="${TYPE.title.weight}" fill="${theme.text}">${esc(project.name)}</text>
${lines(project.lines, { x: pad, y: pad + 92, theme })}
${iconRow}`;

  return cardShell({
    id,
    title: project.name,
    desc: project.alt,
    w: LAYOUT.w,
    h: LAYOUT.projectH,
    theme,
    extraDefs: iconDefs(project.stack),
    body: inner,
  });
}

/**
 * @param {import('../../tokens.mjs').Theme} theme
 * @param {'dark'|'light'} mode
 */
export function renderGame(theme, mode) {
  const id = `project-game-${mode}`;
  const pad = LAYOUT.pad;
  const inner = `
<rect x="1" y="1" width="${LAYOUT.w - 2}" height="${LAYOUT.gameH - 2}" rx="15" fill="none" stroke="${theme.border}" stroke-dasharray="6 6"/>
${labelText(GAME.label, pad, pad + 20, theme)}
<text x="${pad}" y="${pad + 56}" font-family="${TYPE.sans}" font-size="${TYPE.title.size}" font-weight="${TYPE.title.weight}" fill="${theme.text}">${esc(GAME.title)}</text>
<text x="${pad}" y="${pad + 88}" font-family="${TYPE.sans}" font-size="${TYPE.body.size}" fill="${theme.muted}">${esc(GAME.line)}</text>
<text x="${pad}" y="${pad + 116}" font-family="${TYPE.mono}" font-size="${TYPE.monoText.size}" font-weight="${TYPE.monoText.weight}" fill="${theme.accent}">${esc(GAME.mono)}</text>`;

  return cardShell({
    id,
    title: GAME.title,
    desc: GAME.alt,
    w: LAYOUT.w,
    h: LAYOUT.gameH,
    theme,
    body: inner,
  });
}

export { PROJECTS };