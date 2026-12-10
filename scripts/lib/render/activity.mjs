import { LAYOUT } from '../../tokens.mjs';
import { cardShell, divider, labelText, measure, text } from '../svg.mjs';

const H = 344;

/**
 * @typedef {{ commits90: number; contributions12: number; activeRepos30: number; weeks: number[]; languages: { name: string; pct: number; color: string }[]; updated: string }} ActivityData
 */

/**
 * @param {import('../../tokens.mjs').Theme} theme
 * @param {'dark'|'light'} mode
 * @param {ActivityData|null} data
 */
export function renderActivity(theme, mode, data) {
  const id = `activity-${mode}`;

  if (!data) {
    const inner = `${labelText('ACTIVITY', 40, 64, theme, 'accent')}${divider(40, 80, 960, theme)}${text('Activity data unavailable', { x: 40, y: 140, size: 19, fill: theme.secondary })}`;
    return cardShell({
      id,
      title: 'Activity',
      desc: 'GitHub activity statistics.',
      w: LAYOUT.w,
      h: H,
      theme,
      body: inner,
    });
  }

  const stats = [
    { n: data.commits90, label: 'Commits · 90 days', y: 140 },
    { n: data.contributions12, label: 'Contributions · 12 months', y: 212 },
    { n: data.activeRepos30, label: 'Active repos · 30 days', y: 284 },
  ];

  const statBlocks = stats
    .map(
      (s) =>
        `${text(String(s.n), { x: 40, y: s.y, size: 36, weight: 600, fill: theme.text })}${text(s.label, { x: 40, y: s.y + 20, size: 14, fill: theme.muted })}`,
    )
    .join('');

  const chartX = 360;
  const chartY = 104;
  const chartW = 600;
  const barW = (600 - 51 * 3) / 52;
  const gap = 3;
  const maxW = Math.max(1, ...data.weeks);
  const bars = data.weeks
    .map((v, i) => {
      const bh = Math.max(2, (v / maxW) * 120);
      const x = chartX + i * (barW + gap);
      const y = 224 - bh;
      const fill = v === 0 ? theme.border : theme.accent;
      const op = v === 0 ? '1' : (0.35 + 0.65 * (v / maxW)).toFixed(2);
      return `<rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="2" fill="${fill}"${v === 0 ? '' : ` fill-opacity="${op}"`}/>`;
    })
    .join('');

  const clipId = `${id}-lang`;
  let offset = 0;
  const segments = data.languages
    .map((l) => {
      const segW = (l.pct / 100) * chartW;
      const seg = `<rect x="${chartX + offset}" y="256" width="${segW}" height="8" fill="${l.color}"/>`;
      offset += segW;
      return seg;
    })
    .join('');

  let lx = chartX;
  const legends = data.languages
    .map((l) => {
      const label = `${l.name} ${l.pct}%`;
      const block = `<circle cx="${lx + 4}" cy="284" r="4" fill="${l.color}"/>${text(label, { x: lx + 12, y: 288, size: 14, fill: theme.muted })}`;
      lx += measure(label, 14) + 28;
      return block;
    })
    .join('');

  const inner = `${labelText('ACTIVITY', 40, 64, theme, 'accent')}${divider(40, 80, 960, theme)}${statBlocks}${bars}<rect x="${chartX}" y="224" width="${chartW}" height="1" fill="${theme.border}"/><defs><clipPath id="${clipId}"><rect x="${chartX}" y="256" width="${chartW}" height="8" rx="4"/></clipPath></defs><g clip-path="url(#${clipId})">${segments}</g>${legends}${text(`Updated ${data.updated}`, { x: 960, y: 320, anchor: 'end', size: 14, fill: theme.muted })}`;

  const desc = `GitHub activity: ${data.commits90} commits in 90 days, ${data.contributions12} contributions in 12 months, ${data.activeRepos30} active repos in 30 days.`;

  return cardShell({
    id,
    title: 'Activity',
    desc,
    w: LAYOUT.w,
    h: H,
    theme,
    body: inner,
  });
}