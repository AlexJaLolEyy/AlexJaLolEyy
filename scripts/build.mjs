import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { PROJECTS } from './content.mjs';
import { fetchActivity } from './lib/github.mjs';
import { assertThemeContrast } from './lib/contrast.mjs';
import { renderAbout } from './lib/render/about.mjs';
import { renderActivity } from './lib/render/activity.mjs';
import { renderAllConnect } from './lib/render/connect.mjs';
import { renderGame, renderProject } from './lib/render/project.mjs';
import { renderHeader } from './lib/render/header.mjs';
import { renderStack } from './lib/render/stack.mjs';
import { DEFAULT_PALETTE, PALETTES } from './tokens.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ASSETS = join(ROOT, 'assets');

const args = new Set(process.argv.slice(2));
const paletteArg = process.argv.find((a) => a.startsWith('--palette='));
const paletteId = /** @type {'A'|'B'|'C'} */ (
  paletteArg ? paletteArg.split('=')[1] : process.env.PROFILE_PALETTE || DEFAULT_PALETTE
);
const staticOnly = args.has('--static');
const activityOnly = args.has('--activity');
const previewMode = args.has('--preview-all');

/** @type {Array<{ file: string; svg: string }>} */
const outputs = [];

function queue(file, svg) {
  outputs.push({ file: join(ASSETS, file), svg });
}

function buildThemes() {
  const palette = PALETTES[paletteId];
  if (!palette) throw new Error(`Unknown palette ${paletteId}`);
  for (const mode of /** @type {const} */ (['dark', 'light'])) {
    assertThemeContrast(palette[mode], `${paletteId}-${mode}`);
    const theme = palette[mode];
    queue(`header-${mode}.svg`, renderHeader(theme, mode));
    queue(`about-${mode}.svg`, renderAbout(theme, mode));
    for (const p of PROJECTS) {
      queue(`project-${p.id}-${mode}.svg`, renderProject(theme, mode, p));
    }
    queue(`project-game-${mode}.svg`, renderGame(theme, mode));
    const stack = renderStack(theme, mode);
    queue(`stack-${mode}.svg`, stack.svg);
    const buttons = renderAllConnect(theme, mode);
    const keys = ['email', 'linkedin', 'discord', 'portfolio'];
    buttons.forEach((svg, i) => queue(`btn-${keys[i]}-${mode}.svg`, svg));
  }
}

async function buildActivity() {
  const token = process.env.PROFILE_TOKEN;
  const palette = PALETTES[paletteId];
  /** @type {import('./lib/render/activity.mjs').ActivityData | null} */
  let data = null;
  if (token) {
    try {
      data = await fetchActivity(token, 'AlexJaLolEyy');
    } catch (e) {
      console.warn('Activity fetch failed:', e.message);
    }
  } else {
    console.warn('PROFILE_TOKEN not set; skipping activity fetch.');
  }

  for (const mode of /** @type {const} */ (['dark', 'light'])) {
    const path = join(ASSETS, `activity-${mode}.svg`);
    if (!data && existsSync(path)) continue;
    queue(`activity-${mode}.svg`, renderActivity(palette[mode], mode, data));
  }
}

function enforceSizeLimits() {
  let total = 0;
  for (const { file, svg } of outputs) {
    const bytes = Buffer.byteLength(svg, 'utf8');
    if (bytes > 40 * 1024) throw new Error(`Too large: ${file} (${bytes} bytes)`);
    total += bytes;
  }
  if (total > 200 * 1024) throw new Error(`Total assets batch too large: ${total} bytes (this run)`);
  const runTotal = outputs.reduce((s, o) => s + Buffer.byteLength(o.svg, 'utf8'), 0);
  console.log(`Wrote ${outputs.length} files, ${(runTotal / 1024).toFixed(1)} KB this run.`);
}

function enforceAssetsDirLimit() {
  if (!existsSync(ASSETS)) return;
  const total = readdirSync(ASSETS)
    .filter((f) => f.endsWith('.svg'))
    .reduce((s, f) => s + statSync(join(ASSETS, f)).size, 0);
  if (total > 200 * 1024) {
    throw new Error(`assets/ total ${total} bytes exceeds 200 KB budget`);
  }
  console.log(`assets/ total ${(total / 1024).toFixed(1)} KB`);
}

function writeOutputs() {
  mkdirSync(ASSETS, { recursive: true });
  for (const { file, svg } of outputs) {
    writeFileSync(file, svg, 'utf8');
  }
}

async function main() {
  if (previewMode) {
    for (const pid of ['A', 'B', 'C', 'D', 'E', 'F', 'G']) {
      outputs.length = 0;
      const pal = PALETTES[pid];
      for (const mode of ['dark', 'light']) {
        assertThemeContrast(pal[mode], `${pid}-${mode}`);
        const dir = join(ROOT, 'scripts', 'preview', pid);
        mkdirSync(dir, { recursive: true });
        const header = renderHeader(pal[mode], mode);
        const project = renderProject(pal[mode], mode, PROJECTS[0]);
        writeFileSync(join(dir, `header-${mode}.svg`), header);
        writeFileSync(join(dir, `project-space-analyzer-${mode}.svg`), project);
      }
    }
    writePreviewHtml();
    console.log('Preview written to scripts/preview/ and scripts/preview.html');
    return;
  }

  if (!activityOnly) buildThemes();
  if (!staticOnly) await buildActivity();
  else if (activityOnly) await buildActivity();

  enforceSizeLimits();
  writeOutputs();
  enforceAssetsDirLimit();
  writePreviewHtml();
}

function writePreviewHtml() {
  const palettes = previewMode ? ['A', 'B', 'C', 'D', 'E', 'F', 'G'] : [paletteId];
  const sections = [];
  for (const pid of palettes) {
    for (const bg of [
      { name: 'dark', color: '#0d1117' },
      { name: 'light', color: '#ffffff' },
    ]) {
      for (const width of [1000, 390]) {
        const src =
          pid === paletteId && !previewMode
            ? `../assets/header-${bg.name === 'dark' ? 'dark' : 'light'}.svg`
            : `./preview/${pid}/header-${bg.name}.svg`;
        sections.push(
          `<div class="frame" style="background:${bg.color};width:${width}px"><img src="${src}" width="100%" alt="Palette ${pid} ${bg.name} ${width}px"/></div>`,
        );
      }
    }
  }
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"/><title>Profile preview</title>
<style>body{font-family:system-ui;margin:24px;background:#111;color:#eee}.grid{display:flex;flex-wrap:wrap;gap:16px}.frame{padding:16px;border-radius:12px;border:1px solid #333}</style></head>
<body><h1>Palette checkpoint — header (current: ${paletteId})</h1><p>Also open scripts/preview/A|B|C for full trio comparison after <code>node scripts/build.mjs --preview-all</code>.</p>
<div class="grid">${sections.join('')}</div></body></html>`;
  writeFileSync(join(ROOT, 'scripts', 'preview.html'), html, 'utf8');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});