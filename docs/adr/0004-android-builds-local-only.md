# Android builds are local only, with no store and no CI/CD

For now the app ships as a PWA and as Android **APK and AAB files built locally**. There's a debug APK, plus a release APK and AAB signed with a keystore read from environment variables, mirroring dot-line. There is no Google Play listing (a fan app for a copyrighted series is likely to fall foul of Play's IP policy), no Android CI/CD workflow, and no automatic web deployment yet. The base configuration (Capacitor project, build scripts, the Vite base path for GitHub Pages) exists, so any of these can be switched on later without restructuring.

## Consequences

- An AAB is produced even though no store uses it yet, so a later Play submission needs no build changes.
- Releases are manual: build locally, attach the files to a GitHub Release by hand if wanted.
