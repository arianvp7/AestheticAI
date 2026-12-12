# Aesthetic AI — appearance-research app (UI prototype)

[![CI](https://github.com/arianvp7/AestheticAI/actions/workflows/ci.yml/badge.svg)](https://github.com/arianvp7/AestheticAI/actions/workflows/ci.yml)

A React Native / Expo **UI prototype** of a mobile app that helps people research appearance questions. The idea: ask a question ("why do I have dark circles?") and get a structured answer with terminology, possible causes, community suggestions, an **evidence check** (strong → risky) and sources, instead of scrolling forums.

> **Development status: pre-release UI prototype.** Every screen is built and navigable. **Sign-in and research results are mock data**, and there is no backend, no AI model and no real search yet. The app is not published on the App Store or Google Play.

## Features (what works today)

| Area | What you can do | Where |
|---|---|---|
| Onboarding | Intro flow shown on first launch (stored locally) | `app/onboarding.tsx` |
| Sign in / sign up / forgot password | Forms and navigation. Auth is **mocked**: a local profile is stored on the device | `app/(auth)/`, `hooks/useAuth.tsx` |
| Home | "Ask anything about appearance…" search, topics and popular questions | `app/(tabs)/index.tsx` |
| Research result | Sections: AI Overview, Terminology, Possible Causes, Community Suggestions, Evidence Check, Risks / Things to Know, Community Discussions, Other Sources, Related Questions — rendered from **mock** data | `app/research/result.tsx`, `lib/mockData.ts` |
| Scan | Take a photo with the camera or pick one from the library, with permission handling | `app/(tabs)/scan.tsx` (expo-image-picker) |
| Money | Same research flow for money questions (mock data) | `app/(tabs)/money.tsx` |
| Library | Search history and saved answers / discussion links, stored on the device | `app/(tabs)/library.tsx`, `lib/storage.ts` |
| Profile | Light / dark / system theme and account settings | `app/(tabs)/profile.tsx`, `hooks/useAppTheme.tsx` |

## Tech stack
TypeScript · React Native 0.81 · Expo SDK 54 · Expo Router (file-based navigation) · AsyncStorage (local persistence) · expo-image-picker · lucide icons · Jest (`jest-expo`) · ESLint (`eslint-config-expo`).

## Architecture

```
app/                    Expo Router screens: the folder structure is the navigation
  (auth)/               sign-in, sign-up, forgot-password (mock auth)
  (tabs)/               Home, Scan, Money, Library, Profile tabs
  research/, scan/      result screens
components/             presentational cards (Evidence, Risk, Source, Thread…) + loading/empty/error states
hooks/                  useAuth (mock), useResearch (returns mock results), useAppTheme, useHaptics
lib/
  types.ts              data model: ResearchAnswer, EvidenceRating, RiskItem, SourceResult…
  mockData.ts           the mock research results the UI renders
  validation.ts         runtime shape checks so the UI never renders malformed data
  storage.ts            AsyncStorage persistence: history (deduped, max 100), saved answers/threads, theme
  theme.ts              light/dark design tokens
constants/config.ts     feature flags (useMockData: true)
```

**Data flow (mock mode):** a question → `useResearch` → `generateMockResult()` → `isValidResearchResult()` → result screen → optionally saved to history/library through `lib/storage.ts`.

## Getting started

```bash
git clone https://github.com/arianvp7/AestheticAI.git
cd AestheticAI
npm ci
npm run dev            # Expo dev server — open in Expo Go (iOS/Android) or press "w" for web
npm run build:web      # static web export
```

## Quality checks

```bash
npm run typecheck      # TypeScript, strict mode
npx expo lint          # ESLint (0 errors; unused-import warnings remain, see Limitations)
npm test               # Jest unit tests for validation, storage and theme logic
```
CI (GitHub Actions) runs all three on every push.

**Test coverage:** the tests cover `lib/` (validation, local storage, mock data and theme), at about 84% of statements. Screen components are not unit-tested yet.

## Limitations
- **No backend.** Auth is a local mock profile, and research answers come from `lib/mockData.ts`, so every question returns variations of the same sample answer.
- No AI model, web search or image analysis is connected. Scan captures a photo but does not analyze it.
- Not published to app stores, and no real users.
- Started from the Bolt Expo template (`.bolt/`).
- 21 ESLint warnings (unused imports) remain.
- No component or end-to-end tests yet.

## Roadmap (not implemented)
1. Real authentication and storage backend.
2. Research API that returns `ResearchResult` objects (the types and validation are ready for it).
3. Component tests with React Native Testing Library, plus an end-to-end smoke test.
4. Clear the remaining lint warnings.

## License
MIT. See [LICENSE](LICENSE).
