import { BIRTH, TIMEZONE } from '../content.mjs';

export function calcAge(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
    .format(now)
    .split('-')
    .map(Number);
  const [y, m, d] = parts;
  let age = y - BIRTH.year;
  if (m < BIRTH.month || (m === BIRTH.month && d < BIRTH.day)) age -= 1;
  return age;
}