/*
 * Local Android builds (ADR-0004: no store, no CI). See docs/android-build.md.
 *
 *   node scripts/android.ts debug [--install]   debug APK (app id + .debug), optionally installed over adb
 *   node scripts/android.ts release-apk         release APK, signed from ANDROID_KEYSTORE_* or unsigned
 *   node scripts/android.ts release-aab         release AAB, signed from ANDROID_KEYSTORE_* or unsigned
 *
 * Each builds the Capacitor-mode web bundle, syncs it into android/, then runs Gradle.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { releaseSigning } from './android-signing.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const androidDir = join(root, 'android');

const TASKS = {
  debug: { gradle: 'assembleDebug', outputs: 'app/build/outputs/apk/debug' },
  'release-apk': { gradle: 'assembleRelease', outputs: 'app/build/outputs/apk/release' },
  'release-aab': { gradle: 'bundleRelease', outputs: 'app/build/outputs/bundle/release' },
} as const;

function fail(message: string): never {
  console.error(`\n${message}`);
  process.exit(1);
}

function run(command: string, args: string[], cwd = root): void {
  // On Windows npm, npx and gradlew.bat are .cmd/.bat scripts: they need a shell.
  const shell = process.platform === 'win32';
  const { status } = spawnSync(command, args, { cwd, stdio: 'inherit', env: process.env, shell });
  if (status !== 0) fail(`${command} ${args.join(' ')} failed.`);
}

function findAndroidSdk(): string {
  const candidates = [
    process.env.ANDROID_HOME,
    process.env.ANDROID_SDK_ROOT,
    join(homedir(), 'Library/Android/sdk'),
    join(homedir(), 'Android/Sdk'),
  ];
  const sdk = candidates.find((dir) => dir && existsSync(dir));
  if (!sdk) fail('Android SDK not found: install it (docs/android-build.md) or set ANDROID_HOME.');
  return sdk;
}

const [target, flag] = process.argv.slice(2);
if (!target || !(target in TASKS)) {
  fail(`Usage: node scripts/android.ts <${Object.keys(TASKS).join('|')}> [--install]`);
}
const task = TASKS[target as keyof typeof TASKS];

if (target !== 'debug') {
  // Check signing before the slow part, so a half-set environment fails fast.
  try {
    const signing = releaseSigning(process.env);
    if (signing.signed) console.log(`Signing with key "${signing.alias}" from ${signing.keystore}`);
    else console.warn(`\nWARNING: ${signing.warning}\n`);
  } catch (error) {
    fail((error as Error).message);
  }
}

process.env.ANDROID_HOME = findAndroidSdk();

run('npm', ['run', 'build:android']);
run('npx', ['cap', 'sync', 'android']);
run(process.platform === 'win32' ? 'gradlew.bat' : './gradlew', [task.gradle], androidDir);

const outputDir = join(androidDir, task.outputs);
const built = readdirSync(outputDir).filter((name) => /\.(apk|aab)$/.test(name));
for (const name of built) console.log(`Built: ${join('android', task.outputs, name)}`);

if (flag === '--install') {
  const apk = built.find((name) => name.endsWith('.apk'));
  if (!apk) fail('No APK to install.');
  run(join(process.env.ANDROID_HOME, 'platform-tools', 'adb'), ['install', '-r', join(outputDir, apk)]);
}
