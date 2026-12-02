/*
 * One-off generator for the favicon and PWA install icons from our own Wheel
 * mark (src/pwa/mark.ts). Run `npm run generate-icons` after changing the
 * mark and commit what it writes to public/. Not part of the build.
 */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { runnerImport } from 'vite';

type Mark = typeof import('../src/pwa/mark');
type Manifest = typeof import('../src/pwa/manifest');

const root = fileURLToPath(new URL('..', import.meta.url));
const publicDir = `${root}public/`;
const load = async <T>(id: string) =>
  (await runnerImport<T>(id, { root, configFile: false, logLevel: 'silent' })).module;

const { wheelMarkSvg } = await load<Mark>('/src/pwa/mark.ts');
const { ICONS } = await load<Manifest>('/src/pwa/manifest.ts');

const png = (svg: string, size: number) =>
  sharp(Buffer.from(svg), { density: (72 * size) / 224 * 2 })
    .resize(size, size)
    .png()
    .toBuffer();

// Maskable and Apple icons are cut by the launcher: full-bleed ground, Wheel
// inside the 80% safe-zone circle.
const fullBleed = { tileRadius: 0, scale: 0.72 };

const files: Record<string, Promise<Buffer> | string> = {
  [ICONS.any192]: png(wheelMarkSvg(), 192),
  [ICONS.any512]: png(wheelMarkSvg(), 512),
  [ICONS.maskable512]: png(wheelMarkSvg(fullBleed), 512),
  [ICONS.appleTouch]: png(wheelMarkSvg(fullBleed), 180),
  [ICONS.favicon]: `${wheelMarkSvg({ tile: false, scale: 0.98 })}\n`,
};

for (const [name, content] of Object.entries(files)) {
  await writeFile(`${publicDir}${name}`, await content);
}
console.log(`icons written to ${publicDir}`);
