import { mkdirSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'src');
const outPath = join(outDir, 'avatar.png');

mkdirSync(outDir, { recursive: true });
const res = await fetch('https://github.com/AlexJaLolEyy.png?size=96', {
  redirect: 'follow',
  headers: { 'User-Agent': 'AlexJaLolEyy-profile-build' },
});
if (!res.ok) throw new Error(`Avatar HTTP ${res.status}`);
const buf = Buffer.from(await res.arrayBuffer());
writeFileSync(outPath, buf);
console.log(`Wrote avatar.png (${buf.length} bytes)`);