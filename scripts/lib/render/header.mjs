import { HEADER } from '../../content.mjs';
import { LAYOUT, TYPE } from '../../tokens.mjs';
import { calcAge } from '../age.mjs';
import { cardShell, esc, labelText, pill, statusPill } from '../svg.mjs';

/**
 * @param {import('../../tokens.mjs').Theme} theme
 * @param {'dark'|'light'} mode
 */
export function renderHeader(theme, mode) {
  const age = calcAge();
  const id = `header-${mode}`;
  const pad = LAYOUT.pad;
  const ageLabel = `${age} y/o`;
  const sy = pad + 108;

  const pills = [];
  let x = pad;
  const st = statusPill(HEADER.status, x, sy, theme);
  pills.push(st.svg);
  x = st.nextX;
  for (const t of [HEADER.location, ageLabel, HEADER.langs]) {
    const p = pill(t, { x, y: sy, theme, tone: 'neutral' });
    pills.push(p.svg);
    x = p.nextX;
  }

  const avatarX = LAYOUT.w - pad - 120;
  const avatarY = pad + 32;
  const gradient = `<linearGradient id="${id}-av" x1="0" y1="0" x2="120" y2="120"><stop offset="0%" stop-color="${theme.accent}" stop-opacity="0.25"/><stop offset="100%" stop-color="${theme.accent2}" stop-opacity="0.08"/></linearGradient>`;
  const headerGrad = `<linearGradient id="${id}-bg" x1="0" y1="0" x2="1000" y2="280"><stop offset="0%" stop-color="${theme.surface}"/><stop offset="100%" stop-color="${theme.surface2}"/></linearGradient>`;

  const inner = `
<rect width="${LAYOUT.w}" height="${LAYOUT.headerH}" rx="16" fill="url(#${id}-bg)"/>
${labelText(HEADER.label, pad, pad + 20, theme)}
<text x="${pad}" y="${pad + 72}" font-family="${TYPE.sans}" font-size="${TYPE.display.size}" font-weight="${TYPE.display.weight}" letter-spacing="${TYPE.display.ls}" fill="${theme.text}">${esc(HEADER.name)}</text>
<text x="${pad}" y="${pad + 104}" font-family="${TYPE.sans}" font-size="${TYPE.title.size}" font-weight="${TYPE.title.weight}" fill="${theme.muted}">${esc(HEADER.role)}</text>
${pills.join('')}
<rect x="${avatarX}" y="${avatarY}" width="120" height="120" rx="24" fill="${theme.surface2}" stroke="${theme.border}"/>
<rect x="${avatarX}" y="${avatarY}" width="120" height="120" rx="24" fill="url(#${id}-av)"/>
<text x="${avatarX + 60}" y="${avatarY + 72}" text-anchor="middle" font-family="${TYPE.sans}" font-size="40" font-weight="700" fill="${theme.accent}">AB</text>`;

  return cardShell({
    id,
    title: HEADER.name,
    desc: HEADER.alt(age),
    w: LAYOUT.w,
    h: LAYOUT.headerH,
    theme,
    extraDefs: gradient + headerGrad,
    body: inner,
  });
}