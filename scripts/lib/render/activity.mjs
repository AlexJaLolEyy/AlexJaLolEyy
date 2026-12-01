import { LAYOUT, TYPE } from '../../tokens.mjs';
import { cardShell, esc, labelText, iconAt } from '../svg.mjs';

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
  const pad = LAYOUT.pad;
  const w = LAYOUT.w;
  const h = LAYOUT.activityH;

  if (!data) {
    const inner = `
${labelText('ACTIVITY', pad, pad + 24, theme)}
<text x="${pad}" y="${pad + 80}" font-family="${TYPE.sans}" font-size="${TYPE.title.size}" fill="${theme.text}">Activity data unavailable</text>
<text x="${pad}" y="${pad + 116}" font-family="${TYPE.sans}" font-size="${TYPE.body.size}" fill="${theme.muted}">Set PROFILE_TOKEN and run the profile workflow to refresh stats.</text>`;
    return cardShell({
      id,
      title: 'Activity',
      desc: 'GitHub activity statistics.',
      w,
      h,
      theme,
      body: inner,
    });
  }

  const stats = [
    { n: data.commits90, label: 'Commits · last 90 days · all branches' },
    { n: data.contributions12, label: 'Contributions · last 12 months' },
    { n: data.activeRepos30, label: 'Active repos · last 30 days' },
  ];

  let sy = pad + 40;
  const statBlocks = stats
    .map((s) => {
      const block = `
<text x="${pad}" y="${sy}" font-family="${TYPE.sans}" font-size="${TYPE.stat.size}" font-weight="${TYPE.stat.weight}" fill="${theme.text}">${esc(String(s.n))}</text>
<text x="${pad}" y="${sy + 36}" font-family="${TYPE.sans}" font-size="14" fill="${theme.muted}">${esc(s.label)}</text>`;
      sy += 88;
      return block;
    })
    .join('');

  const chartX = 380;
  const chartY = pad + 32;
  const chartW = w - chartX - pad;
  const barW = Math.floor(chartW / 52) - 2;
  const maxW = Math.max(1, ...data.weeks);
  const bars = data.weeks
    .map((v, i) => {
      const bh = Math.round((v / maxW) * 120);
      const x = chartX + i * (barW + 2);
      const y = chartY + 120 - bh;
      const op = 0.35 + (v / maxW) * 0.65;
      return `<rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="2" fill="${theme.accent}" fill-opacity="${op.toFixed(2)}"/>`;
    })
    .join('');

  let lx = chartX;
  const ly = chartY + 140;
  const langBarW = chartW;
  let offset = 0;
  const segments = data.languages
    .map((l) => {
      const segW = (l.pct / 100) * langBarW;
      const seg = `<rect x="${chartX + offset}" y="${ly}" width="${segW}" height="8" fill="${l.color}" fill-opacity="0.7"/>`;
      offset += segW;
      return seg;
    })
    .join('');

  const legends = data.languages
    .map((l, i) => {
      const x = chartX + i * 110;
      return `<text x="${x}" y="${ly + 28}" font-family="${TYPE.sans}" font-size="13" fill="${theme.muted}">${esc(l.name)} ${l.pct}%</text>`;
    })
    .join('');

  const inner = `
${labelText('ACTIVITY', pad, pad + 24, theme)}
${statBlocks}
${bars}
${segments}
${legends}
<text x="${pad}" y="${h - 20}" font-family="${TYPE.sans}" font-size="13" fill="${theme.muted}">Updated ${esc(data.updated)}</text>`;

  const desc = `GitHub activity: ${data.commits90} commits in 90 days across branches, ${data.contributions12} contributions in 12 months, ${data.activeRepos30} active repos in 30 days.`;

  return cardShell({
    id,
    title: 'Activity',
    desc,
    w,
    h,
    theme,
    body: inner,
  });
}