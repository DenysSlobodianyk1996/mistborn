# React, although the sibling apps use Vue

The owner's other Capacitor apps (teach-clock, dot-line) are Vue 3 + Pinia + vue-i18n. This one is **React + Vite + TypeScript**, by the owner's choice. The siblings are a model for the *approach*: one build for web/PWA and Android, signing via environment variables, helper scripts, Vitest + Playwright, and per-Locale content. Their code is not copied. Where React has a better-fitting tool, use it: Motion for the Wheel animations, react-i18next or a small typed dictionary for Locale strings, and Zustand or React context for settings.

## Consequences

- Configs and scripts get rewritten for React rather than copied, so check every borrowed idea against the React ecosystem.
