# Android build

The Android app is the web app wrapped with [Capacitor](https://capacitorjs.com/) (app id `app.allomancywheel`). Builds are **local only** ([ADR-0004](adr/0004-android-builds-local-only.md)): no store listing, no CI, no automatic deploy. Attach the files to a GitHub Release by hand if you want to share them.

The app's files ship inside the APK, so it works offline from the first launch. The Android build of the web bundle (`vite build --mode capacitor`) has no service worker: the app updates when a new APK is installed.

## Prerequisites (once per machine)

1. **Node 24+** and `npm install` in the repo.
2. **JDK 21.** macOS: `brew install openjdk@21`, then put it on `PATH` (or set `JAVA_HOME`). Check with `java -version`.
3. **Android SDK** with platform 37 (`compileSdk`), build-tools and platform-tools. The easy way is [Android Studio](https://developer.android.com/studio): open it once and accept the SDK setup and licences. Without Android Studio, install the command-line tools and run `sdkmanager "platforms;android-37" "build-tools;36.1.0" "platform-tools"` then `sdkmanager --licenses`.
4. The scripts find the SDK in `ANDROID_HOME`, `ANDROID_SDK_ROOT`, `~/Library/Android/sdk` (macOS) or `~/Android/Sdk` (Linux). Set `ANDROID_HOME` if yours is elsewhere. Don't commit `android/local.properties`; it's git-ignored.

## Commands

Each command builds the web bundle for Android, copies it into `android/` (`cap sync`) and runs Gradle.

| Command | Output |
|---|---|
| `npm run android:apk` | Debug APK: `android/app/build/outputs/apk/debug/app-debug.apk` |
| `npm run android:install` | The debug APK, then installs it on the phone or emulator `adb` sees (phone: USB debugging on) |
| `npm run android:release:apk` | Release APK: `android/app/build/outputs/apk/release/app-release.apk` (or `app-release-unsigned.apk`) |
| `npm run android:release:aab` | Release AAB: `android/app/build/outputs/bundle/release/app-release.aab` |
| `npm run android:sync` | Only the web bundle + `cap sync`, e.g. before opening Android Studio |
| `npm run android:open` | Opens `android/` in Android Studio |
| `npm run android:assets` | Regenerates the icon and splash sources (`assets/`) from the Wheel mark, then the Android resources from them |

The debug app id is `app.allomancywheel.debug` (name suffix `-debug`), so it installs next to a release copy.

## Release signing

Release builds are signed from environment variables. No keystore or password lives in the repo (`*.jks`, `*.keystore` and `.env.android` are git-ignored).

| Variable | |
|---|---|
| `ANDROID_KEYSTORE_FILE` | Absolute path to the keystore (`.jks`), kept outside the repo |
| `ANDROID_KEYSTORE_PASSWORD` | Keystore password |
| `ANDROID_KEYSTORE_ALIAS` | Key alias |
| `ANDROID_KEYSTORE_KEY_PASSWORD` | Key password; optional, defaults to the keystore password |

- **None set:** the release APK and AAB are built **unsigned**, with a warning. An unsigned APK does not install; use the debug APK to try the app.
- **All set:** both are signed with that key.
- **Some set:** the build stops and names what's missing, rather than guessing.

Create a keystore once and keep it (and a backup) safe; every later release must be signed with the same key:

```bash
mkdir -p ~/.android-keys
keytool -genkeypair -keystore ~/.android-keys/allomancy-wheel.jks -alias upload \
  -keyalg RSA -keysize 2048 -validity 10000
```

Then, for example from a local file you `source` and never commit:

```bash
export ANDROID_KEYSTORE_FILE=~/.android-keys/allomancy-wheel.jks
export ANDROID_KEYSTORE_PASSWORD='…'
export ANDROID_KEYSTORE_ALIAS=upload
npm run android:release:apk
npm run android:release:aab
```

Check a signed APK with `$ANDROID_HOME/build-tools/<version>/apksigner verify --print-certs <apk>`.

## How it fits together

- `capacitor.config.ts`: app id, name, `webDir: dist`.
- `android/`: the Capacitor Android project (committed; build outputs are ignored). Signing and the debug suffix are in `android/app/build.gradle`.
- `scripts/android.ts`: the build commands above; `scripts/android-signing.ts` checks the signing variables before Gradle runs.
- `src/native/AndroidBackButton.tsx`: the hardware back button closes the Metal detail (or any other screen) back to the Wheel, and leaves the app only from the Wheel.
- Icons and splash: drawn from the same Wheel mark as the PWA (`src/pwa/mark.ts`). `npm run generate-icons` writes `assets/`; `npm run android:assets` turns it into `android/app/src/main/res/`.
