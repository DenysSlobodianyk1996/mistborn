/*
 * One-off generator for the favicon and PWA install icons from our own Wheel
 * mark (src/pwa/mark.ts), plus the Android icon and splash sources in assets/
 * (`npm run android:assets` turns those into android/ resources with
 * @capacitor/assets). Run it after changing the mark and commit what it writes.
 * Not part of the build.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { runnerImport } from 'vite';

type Mark = typeof import('../src/pwa/mark');
type Manifest = typeof import('../src/pwa/manifest');

const root = fileURLToPath(new URL('..', import.meta.url));
const publicDir = `${root}public/`;
const androidAssetsDir = `${root}assets/`;
const load = async <T>(id: string) =>
  (await runnerImport<T>(id, { root, configFile: false, logLevel: 'silent' })).module;

const { wheelMarkSvg } = await load<Mark>('/src/pwa/mark.ts');
const { ASH_GROUND, ICONS } = await load<Manifest>('/src/pwa/manifest.ts');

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

// Android (@capacitor/assets): adaptive icon layers keep the Wheel inside the
// launcher's 66% safe zone; the splash is the Wheel small on the ground.
const androidFiles: Record<string, Promise<Buffer>> = {
  'icon-only.png': png(wheelMarkSvg(fullBleed), 1024),
  'icon-foreground.png': png(wheelMarkSvg({ tile: false, scale: 0.6 }), 1024),
  'icon-background.png': sharp({
    create: { width: 1024, height: 1024, channels: 3, background: ASH_GROUND },
  })
    .png()
    .toBuffer(),
  'splash.png': png(wheelMarkSvg({ tileRadius: 0, scale: 0.24 }), 2732),
  'splash-dark.png': png(wheelMarkSvg({ tileRadius: 0, scale: 0.24 }), 2732),
};

for (const [name, content] of Object.entries(files)) {
  await writeFile(`${publicDir}${name}`, await content);
}
await mkdir(androidAssetsDir, { recursive: true });
for (const [name, content] of Object.entries(androidFiles)) {
  await writeFile(`${androidAssetsDir}${name}`, await content);
}
console.log(`icons written to ${publicDir} and ${androidAssetsDir}`);
