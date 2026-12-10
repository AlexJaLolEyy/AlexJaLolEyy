import { existsSync, readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { GAME, PROJECTS } from '../../content.mjs';
import { brandOn } from '../contrast.mjs';
import {
  arrowUpRight,
  cardShell,
  divider,
  icon,
  measure,
  pill,
  text,
  wrap,
  wrappedLines,
} from '../svg.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../../..');
const SRC = join(ROOT, 'assets', 'src');

const PROJ_W = 340;
const GAME_W = 280;
const CARD_H = 400;
const PAD = 32;
const GUTTER = 20;

function repoSlug(href) {
  return href.replace(/^https?:\/\/github\.com\//, '');
}

function projectIconTile(projectId, x, y, size, theme, monogram) {
  const svgPath = join(SRC, `project-${projectId}.svg`);
  const pngPath = join(SRC, `project-${projectId}.png`);
  if (existsSync(svgPath)) {
    const raw = readFileSync(svgPath, 'utf8');
    const inner = raw.replace(/<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
    return `<g transform="translate(${x} ${y})"><svg width="${size}" height="${size}" viewBox="0 0 24 24">${inner}</svg></g>`;
  }
  if (existsSync(pngPath)) {
    const buf = readFileSync(pngPath);
    const uri = `data:image/png;base64,${buf.toString('base64')}`;
    return `<image href="${uri}" x="${x}" y="${y}" width="${size}" height="${size}"/>`;
  }
  return `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="14" fill="${theme.accentSoft}" stroke="${theme.accent}" stroke-opacity="0.4"/>${text(monogram, { x: x + size / 2, y: y + size / 2 + 7, size: 20, weight: 700, fill: theme.accent, anchor: 'middle' })}`;
}

function gameIconTile(x, y, size, theme) {
  const cx = x + size / 2;
  const cy = y + size / 2;
  return `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="14" fill="${theme.accentSoft}" stroke="${theme.accent}" stroke-opacity="0.4"/><circle cx="${cx - 10}" cy="${cy}" r="3.5" fill="${theme.accent}"/><circle cx="${cx}" cy="${cy}" r="3.5" fill="${theme.accent}"/><circle cx="${cx + 10}" cy="${cy}" r="3.5" fill="${theme.accent}"/>`;
}

function stackTiles(stack, x, y, theme, cardW) {
  const tile = 36;
  const gap = 8;
  const maxX = cardW - PAD;
  return stack
    .map((id, i) => {
      const tx = x + i * (tile + gap);
      if (tx + tile > maxX) return '';
      const brand = brandOn(id, theme);
      const ix = tx + (tile - 18) / 2;
      const iy = y + (tile - 18) / 2;
      return `<rect x="${tx}" y="${y}" width="${tile}" height="${tile}" rx="10" fill="${theme.surface2}" stroke="${brand}" stroke-opacity="0.35"/>${icon(id, ix, iy, 18, brand)}`;
    })
    .join('');
}

function statusPill(textLabel, cardW, theme) {
  const statusW = 14 + measure(textLabel, 13, 600) + 14;
  const statusX = cardW - PAD - statusW;
  return pill(textLabel, {
    x: statusX,
    y: 46,
    theme,
    tone: 'accent',
    h: 28,
    size: 13,
  });
}

function cardBody(theme, cardW, opts) {
  const descLines = wrap(opts.description, cardW - PAD * 2, 15);
  if (descLines.length > 5) {
    throw new Error(`${opts.idHint} description has ${descLines.length} lines (max 5)`);
  }
  const footerArrow =
    opts.showFooterArrow
      ? arrowUpRight(cardW - PAD - 16, 359, 16, theme.muted)
      : '';
  return `${opts.iconTile}
${opts.status.svg}
${text(opts.title, { x: PAD, y: 132, size: 24, weight: 600, fill: theme.text })}
${wrappedLines(descLines, { x: PAD, y: 166, size: 15, fill: theme.secondary, lh: 23 })}
${stackTiles(opts.stack, PAD, 284, theme, cardW)}
${divider(PAD, 344, cardW - PAD, theme)}
${text(opts.footer, { x: PAD, y: 372, size: 13, fill: theme.muted })}
${footerArrow}`;
}

export function renderProject(theme, mode, project) {
  const id = `project-${project.id}-${mode}`;
  const status = statusPill(project.status, PROJ_W, theme);
  const inner = cardBody(theme, PROJ_W, {
    idHint: `Project ${project.id}`,
    iconTile: projectIconTile(project.id, PAD, PAD, 56, theme, project.monogram),
    status,
    title: project.name,
    description: project.description,
    stack: project.stack,
    footer: repoSlug(project.href),
    showFooterArrow: true,
  });

  return cardShell({
    id,
    title: project.name,
    desc: project.alt,
    w: PROJ_W,
    h: CARD_H,
    theme,
    gutter: { right: GUTTER },
    body: inner,
  });
}

export function renderGame(theme, mode) {
  const id = `project-game-${mode}`;
  const status = statusPill(GAME.label, GAME_W, theme);
  const inner = cardBody(theme, GAME_W, {
    idHint: 'Game',
    iconTile: gameIconTile(PAD, PAD, 56, theme),
    status,
    title: GAME.title,
    description: GAME.line,
    stack: GAME.stack,
    footer: 'Not public yet',
    showFooterArrow: false,
  });

  return cardShell({
    id,
    title: GAME.title,
    desc: GAME.alt,
    w: GAME_W,
    h: CARD_H,
    theme,
    dashed: true,
    body: inner,
  });
}

export { PROJECTS };