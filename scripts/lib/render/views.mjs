import { LAYOUT } from '../../tokens.mjs';
import { cardShell, labelText, measure, text } from '../svg.mjs';

const H = 72;

/**
 * @param {import('../../tokens.mjs').Theme} theme
 * @param {'dark'|'light'} mode
 * @param {{ views: number|null; profile: { followers: number|null; publicRepos: number|null; stars: number|null; createdYear: number|null }|null; updated: string|null }} stats
 */
export function renderViews(theme, mode, stats) {
  const id = `views-${mode}`;
  const p = stats.profile;
  /** @type {Array<{ value: string; label: string }>} */
  const items = [
    {
      value: stats.views != null ? stats.views.toLocaleString('en-US') : '—',
      label: 'Profile views',
    },
    { value: p?.followers != null ? String(p.followers) : '—', label: 'Followers' },
    { value: p?.publicRepos != null ? String(p.publicRepos) : '—', label: 'Public repos' },
    { value: p?.stars != null ? String(p.stars) : '—', label: 'Stars' },
    {
      value: p?.createdYear != null ? String(p.createdYear) : '—',
      label: 'Since',
    },
  ];

  let x = 160;
  const row = items
    .map((it) => {
      const vw = measure(it.value, 19, 600);
      const lw = measure(it.label, 14);
      const block = `${text(it.value, { x, y: 41, size: 19, weight: 600, fill: theme.text })}${text(it.label, { x: x + vw + 6, y: 41, size: 14, fill: theme.muted })}`;
      x += vw + 6 + lw + 32;
      return block;
    })
    .join('');

  const stamp = stats.updated ? `Snapshot ${stats.updated}` : 'Synced via Actions';
  const inner = `${labelText('PROFILE', 40, 41, theme)}${row}${text(stamp, { x: 960, y: 41, anchor: 'end', size: 13, fill: theme.muted })}`;

  return cardShell({
    id,
    title: 'Profile stats',
    desc: 'GitHub profile statistics updated daily.',
    w: LAYOUT.w,
    h: H,
    theme,
    body: inner,
  });
}