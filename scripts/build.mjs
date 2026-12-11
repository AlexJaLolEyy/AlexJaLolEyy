import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  unlinkSync,
  writeFileSync,
  existsSync,
} from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { PROJECTS } from './content.mjs';
import { fetchActivity, fetchViews } from './lib/github.mjs';
import { assertThemeContrast } from './lib/contrast.mjs';
import { renderAbout } from './lib/render/about.mjs';
import { renderActivity } from './lib/render/activity.mjs';
import { renderAllConnect } from './lib/render/connect.mjs';
import { renderGame, renderProject } from './lib/render/project.mjs';
import { renderHeader } from './lib/render/header.mjs';
import { renderStack } from './lib/render/stack.mjs';
import { renderViews } from './lib/render/views.mjs';
import { DEFAULT_PALETTE, PALETTES } from './tokens.mjs';

const PREVIEW_PALETTE_ORDER = ['marine', 'ice', 'cream'];

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ASSETS = join(ROOT, 'assets');
const STATS_PATH = join(ROOT, 'scripts', 'data', 'stats.json');

const args = new Set(process.argv.slice(2));
const paletteArg = process.argv.find((a) => a.startsWith('--palette='));
/** @type {keyof typeof PALETTES} */
const paletteId = paletteArg
  ? paletteArg.split('=')[1]
  : process.env.PROFILE_PALETTE || DEFAULT_PALETTE;
const staticOnly = args.has('--static');
const previewMode = args.has('--preview-all');

/** @type {import('./lib/render/activity.mjs').ActivityData} */
export const MOCK_ACTIVITY = (() => {
  let s = 2166136261;
  const rnd = () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
  const weeks = Array.from({ length: 52 }, () => Math.floor(rnd() * 40));
  return {
    commits90: 214,
    contributions12: 1180,
    activeRepos30: 6,
    weeks,
    languages: [
      { name: 'TypeScript', pct: 58, color: '#3178c6' },
      { name: 'Rust', pct: 21, color: '#dea584' },
      { name: 'C#', pct: 9, color: '#178600' },
      { name: 'JavaScript', pct: 7, color: '#f1e05a' },
      { name: 'Dockerfile', pct: 5, color: '#384d54' },
    ],
    updated: new Date().toISOString().slice(0, 10),
  };
})();

const MOCK_STATS = {
  views: 1262,
  profile: { followers: 24, publicRepos: 12, stars: 31, createdYear: 2021 },
  updated: new Date().toISOString().slice(0, 10),
};

/** @type {Array<{ file: string; svg: string; maxKb?: number }>} */
const outputs = [];

function queue(file, svg, maxKb = 40) {
  outputs.push({ file: join(ASSETS, file), svg, maxKb });
}

function readStats() {
  if (!existsSync(STATS_PATH)) {
    return { activity: null, profile: null, views: null, updated: new Date().toISOString().slice(0, 10) };
  }
  return JSON.parse(readFileSync(STATS_PATH, 'utf8'));
}

function writeStats(data) {
  mkdirSync(dirname(STATS_PATH), { recursive: true });
  writeFileSync(STATS_PATH, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

/**
 * @param {ReturnType<typeof readStats>} stats
 * @param {{ showViewsInHeader?: boolean; includeViewsRow?: boolean }} layout
 */
function renderAll(stats, layout) {
  const palette = PALETTES[paletteId];
  if (!palette) throw new Error(`Unknown palette ${paletteId}`);

  const headerOpts = {
    views: stats.views,
    showViews: layout.showViewsInHeader ?? false,
  };
  const viewsPayload = {
    views: stats.views,
    profile: stats.profile,
    updated: stats.updated,
  };

  for (const mode of /** @type {const} */ (['dark', 'light'])) {
    assertThemeContrast(palette[mode], `${paletteId}-${mode}`);
    const theme = palette[mode];
    queue(`header-${mode}.svg`, renderHeader(theme, mode, headerOpts), 120);
    if (layout.includeViewsRow !== false) {
      queue(`views-${mode}.svg`, renderViews(theme, mode, viewsPayload));
    }
    queue(`about-${mode}.svg`, renderAbout(theme, mode));
    for (const p of PROJECTS) {
      queue(`project-${p.id}-${mode}.svg`, renderProject(theme, mode, p));
    }
    queue(`project-game-${mode}.svg`, renderGame(theme, mode));
    const stack = renderStack(theme, mode);
    queue(`stack-${mode}.svg`, stack.svg, 44);
    queue(`activity-${mode}.svg`, renderActivity(theme, mode, stats.activity));
    const buttons = renderAllConnect(theme, mode);
    const keys = ['email', 'linkedin', 'discord', 'portfolio'];
    buttons.forEach((svg, i) => queue(`btn-${keys[i]}-${mode}.svg`, svg));
  }
}

function enforceSizeLimits() {
  let total = 0;
  for (const { file, svg, maxKb = 40 } of outputs) {
    const bytes = Buffer.byteLength(svg, 'utf8');
    if (bytes > maxKb * 1024) throw new Error(`Too large: ${file} (${bytes} bytes, max ${maxKb} KB)`);
    total += bytes;
  }
  const runTotal = outputs.reduce((s, o) => s + Buffer.byteLength(o.svg, 'utf8'), 0);
  console.log(`Wrote ${outputs.length} files, ${(runTotal / 1024).toFixed(1)} KB this run.`);
}

function enforceAssetsDirLimit() {
  if (!existsSync(ASSETS)) return;
  const total = readdirSync(ASSETS)
    .filter((f) => f.endsWith('.svg'))
    .reduce((s, f) => s + statSync(join(ASSETS, f)).size, 0);
  if (total > 400 * 1024) {
    throw new Error(`assets/ total ${total} bytes exceeds 400 KB budget`);
  }
  console.log(`assets/ total ${(total / 1024).toFixed(1)} KB`);
}

function writeOutputs(targetDir = ASSETS) {
  mkdirSync(targetDir, { recursive: true });
  for (const { file, svg } of outputs) {
    const dest = targetDir === ASSETS ? file : join(targetDir, file.replace(/.*[\\/]/, ''));
    writeFileSync(dest, svg, 'utf8');
  }
}

/** Remove root assets/*.svg not produced this run (e.g. retired layouts). */
function pruneStaleSvgs() {
  if (!existsSync(ASSETS)) return;
  const keep = new Set(outputs.map((o) => o.file.replace(/.*[\\/]/, '')));
  for (const name of readdirSync(ASSETS)) {
    if (!name.endsWith('.svg') || keep.has(name)) continue;
    unlinkSync(join(ASSETS, name));
  }
}

function renderPreviewPalette(pid, mode, dir, stats) {
  const pal = PALETTES[pid];
  assertThemeContrast(pal[mode], `${pid}-${mode}`);
  const theme = pal[mode];
  const viewsPayload = {
    views: stats.views,
    profile: stats.profile,
    updated: stats.updated,
  };
  const files = [
    [`header-${mode}.svg`, renderHeader(theme, mode, { views: stats.views, showViews: false })],
    [`views-${mode}.svg`, renderViews(theme, mode, viewsPayload)],
    [`about-${mode}.svg`, renderAbout(theme, mode)],
    ...PROJECTS.map((p) => [`project-${p.id}-${mode}.svg`, renderProject(theme, mode, p)]),
    [`project-game-${mode}.svg`, renderGame(theme, mode)],
    [`stack-${mode}.svg`, renderStack(theme, mode).svg],
    [`activity-${mode}.svg`, renderActivity(theme, mode, stats.activity)],
    ...renderAllConnect(theme, mode).map((svg, i) => {
      const keys = ['email', 'linkedin', 'discord', 'portfolio'];
      return [`btn-${keys[i]}-${mode}.svg`, svg];
    }),
  ];
  for (const [name, svg] of files) {
    writeFileSync(join(dir, name), svg, 'utf8');
  }
}

function projectRowMarkup(base, mode) {
  return `<a href="https://github.com/AlexJaLolEyy/space-analyzer"><img src="${base}/project-space-analyzer-${mode}.svg" width="36%" alt=""/></a><a href="https://github.com/AlexJaLolEyy/Regenbogenbande"><img src="${base}/project-regenbogenbande-${mode}.svg" width="36%" alt=""/></a><img src="${base}/project-game-${mode}.svg" width="28%" alt=""/>`;
}

function connectRowMarkup(base, mode) {
  return `<a href="mailto:alexanderbenski@gmail.com"><img src="${base}/btn-email-${mode}.svg" width="51%" alt=""/></a><a href="https://www.linkedin.com/in/alexander-benski"><img src="${base}/btn-linkedin-${mode}.svg" width="49%" alt=""/></a><br /><img src="${base}/btn-discord-${mode}.svg" width="51%" alt=""/><img src="${base}/btn-portfolio-${mode}.svg" width="49%" alt=""/>`;
}

function compareStrip() {
  const blocks = [];
  blocks.push(
    `<section style="max-width:850px;margin:0 auto 48px;padding:24px;border:1px solid #30363d;border-radius:12px">
<h2 style="font-family:system-ui;color:#eee;margin-top:0">Accent compare (header + projects)</h2>`,
  );
  for (const pid of PREVIEW_PALETTE_ORDER) {
    if (!PALETTES[pid]) continue;
    const base = `./preview/${pid}`;
    for (const mode of ['dark', 'light']) {
      const pageBg = mode === 'dark' ? '#0d1117' : '#ffffff';
      const fg = mode === 'dark' ? '#eee' : '#111';
      blocks.push(
        `<div style="background:${pageBg};padding:16px;margin:0 0 16px;border:1px solid #30363d;border-radius:8px">
<h3 style="font-family:system-ui;color:${fg};margin:0 0 12px">${pid} · ${mode}</h3>
<img src="${base}/header-${mode}.svg" width="100%" alt=""/>
<br /><br />
${projectRowMarkup(base, mode)}
</div>`,
      );
    }
  }
  blocks.push('</section>');
  return blocks.join('');
}

function previewSection(pid, mode) {
  const pageBg = mode === 'dark' ? '#0d1117' : '#ffffff';
  const fg = mode === 'dark' ? '#eee' : '#111';
  const base = `./preview/${pid}`;
  const br = '<br />';
  return `<section style="max-width:850px;margin:0 auto 48px;padding:24px;background:${pageBg};border-radius:12px">
<h2 style="font-family:system-ui;color:${fg}">${pid} · ${mode}</h2>
<img src="${base}/header-${mode}.svg" width="100%" alt=""/>
${br}
<img src="${base}/views-${mode}.svg" width="100%" alt=""/>
${br}
<img src="${base}/about-${mode}.svg" width="100%" alt=""/>
${br}
${projectRowMarkup(base, mode)}
${br}
<img src="${base}/stack-${mode}.svg" width="100%" alt=""/>
${br}
<img src="${base}/activity-${mode}.svg" width="100%" alt=""/>
${br}
${connectRowMarkup(base, mode)}
</section>`;
}

function writePreviewHtml() {
  const blocks = [compareStrip()];
  for (const pid of PREVIEW_PALETTE_ORDER) {
    if (!PALETTES[pid]) continue;
    blocks.push(previewSection(pid, 'dark'));
    blocks.push(previewSection(pid, 'light'));
  }
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"/><title>Profile preview — marine, ice, cream</title>
<style>body{font-family:system-ui;margin:24px;background:#0d1117} img{vertical-align:top;border:0}</style></head>
<body>${blocks.join('')}</body></html>`;
  writeFileSync(join(ROOT, 'scripts', 'preview.html'), html, 'utf8');
}

async function runPreviewAll() {
  const stats = {
    activity: MOCK_ACTIVITY,
    profile: MOCK_STATS.profile,
    views: MOCK_STATS.views,
    updated: MOCK_STATS.updated,
  };
  const obsolete = [
    'A',
    'B',
    'C',
    'plum',
    'plum-deep',
    'cream-deep',
    'sand',
    'ice-deep',
    'cream-modern',
    'rosso',
  ];
  const previewRoot = join(ROOT, 'scripts', 'preview');
  if (existsSync(previewRoot)) {
    for (const name of obsolete) {
      const p = join(previewRoot, name);
      if (existsSync(p)) {
        rmSync(p, { recursive: true, force: true });
      }
    }
  }
  for (const pid of PREVIEW_PALETTE_ORDER) {
    if (!PALETTES[pid]) continue;
    const dir = join(previewRoot, pid);
    mkdirSync(dir, { recursive: true });
    for (const mode of ['dark', 'light']) {
      renderPreviewPalette(pid, mode, dir, stats);
    }
  }
  writePreviewHtml();
  console.log('Preview written to scripts/preview/ and scripts/preview.html');
}

async function main() {
  if (previewMode) {
    await runPreviewAll();
    return;
  }

  let stored = readStats();

  if (!staticOnly) {
    try {
      stored.views = await fetchViews('AlexJaLolEyy');
    } catch (e) {
      console.warn('Views fetch failed:', e.message);
    }

    const token = process.env.PROFILE_TOKEN;
    if (token) {
      const fetched = await fetchActivity(token, 'AlexJaLolEyy');
      const { profile, ...activity } = fetched;
      stored.activity = activity;
      stored.profile = profile;
      stored.updated = activity.updated;
    } else {
      console.warn('PROFILE_TOKEN not set; using stored activity/profile.');
    }
    writeStats(stored);
  } else {
    console.warn('Static build: using scripts/data/stats.json only.');
  }

  outputs.length = 0;
  renderAll(stored, { showViewsInHeader: false, includeViewsRow: true });

  enforceSizeLimits();
  writeOutputs();
  pruneStaleSvgs();
  enforceAssetsDirLimit();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});