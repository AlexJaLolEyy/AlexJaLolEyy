import { writeFileSync } from 'fs';

const icons = [
  'typescript',
  'react',
  'nextdotjs',
  'tailwindcss',
  'figma',
  'nodedotjs',
  'rust',
  'tauri',
  'supabase',
  'amazonaws',
  'docker',
  'kubernetes',
  'vercel',
  'jest',
  'git',
  'unity',
  'csharp',
  'angular',
  'openjdk',
  'spring',
  'javascript',
  'vite',
  'prisma',
  'ferrari',
  'linkedin',
  'discord',
  'gmail',
];

const out = {};
for (const id of icons) {
  const r = await fetch(`https://cdn.jsdelivr.net/npm/simple-icons@11/icons/${id}.svg`);
  const t = await r.text();
  const m = t.match(/\sd="([^"]+)"/);
  if (!m) throw new Error(`No path for ${id}`);
  out[id] = m[1];
}
writeFileSync('scripts/lib/icon-paths.json', JSON.stringify(out));
console.log('Wrote icon-paths.json', Object.keys(out).length);