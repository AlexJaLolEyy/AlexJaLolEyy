import { existsSync, readFileSync } from 'fs';
import { join, dirname, extname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const SRC = join(ROOT, 'assets', 'src');

export function loadAvatarDataUri() {
  for (const ext of ['.png', '.jpg', '.jpeg']) {
    const path = join(SRC, `avatar${ext}`);
    if (!existsSync(path)) continue;
    const buf = readFileSync(path);
    const mime = ext === '.png' ? 'image/png' : 'image/jpeg';
    return `data:${mime};base64,${buf.toString('base64')}`;
  }
  return null;
}