# Movie Explorer

A React Native (CLI + TypeScript) app for browsing popular movies from TMDB. It has mock login, English and Arabic with full RTL support, and a responsive layout on Android and iOS.

## Features

**Authentication (mock)**
- Email and password login, validated with clear error messages.
- A toggle to show or hide the password.
- The session is saved in the Keychain/Keystore, so you stay logged in after closing the app.
- Logout from Settings.
- Mock rule: any valid email with a password of 6+ characters logs in. `fail@example.com` always fails, so the error state can be shown.

**Movies list (Home)**
- TMDB popular movies in a responsive grid: poster, title and rating.
- Infinite scroll and pull-to-refresh.
- Loading, error and empty states, with retry. A failed next page shows its own retry button at the bottom of the list.

**Movie details**
- Image carousel built from the movie's backdrops, falling back to the poster. A missing image shows a placeholder, never a made-up picture.
- Title, tagline, rating, release date, genres and overview.

**Localization and RTL**
- English and Arabic. All user-facing text comes from `src/shared/i18n/locales/*.json`.
- The chosen language is saved. On first launch the app follows the phone's language if it is supported.
- Switching between LTR and RTL restarts the app once, because React Native only applies layout direction at startup.
- TMDB titles and overviews are requested in the current app language.

**Responsive**
- The grid's column count follows the screen width (2+ columns, more on tablets and in landscape).
- Font sizes and spacing scale with the screen. The app respects safe areas and handles the keyboard. Sizes are not hardcoded.

## Tech stack

| Library | Why |
|---|---|
| React Native 0.89 (CLI) + TypeScript | Required by the task; typed end to end. |
| React Navigation 7 (native-stack) | Native screen transitions and headers; typed route params. |
| TanStack Query 5 | Server state: caching, retries, pagination, refetch when the app returns to the foreground. |
| axios | One HTTP client with interceptors for the auth header, language and error mapping. |
| Zustand 5 | Small app state (auth) without a Provider or boilerplate. |
| react-native-mmkv 4 | Fast, synchronous storage for non-secret preferences such as the language. |
| react-native-keychain | Stores the session token encrypted by the OS (Keychain on iOS, Keystore on Android). |
| react-hook-form + zod | Form state with few re-renders; one schema gives validation and types. |
| i18next + react-i18next + react-native-localize | Translations, interpolation and device-language detection. |
| react-native-restart | Restarts the app after a change of text direction. |
| FlashList 2 | Recycling list, smoother than FlatList for long image grids. |
| react-native-config | Reads `.env` values into the native build; no secrets in source. |
| React Native `Image` (via `RemoteImage`) | Built-in image component wrapped with a placeholder for missing or failed images. No extra image library. |

## Getting started

Prerequisites:
- Node >= 22.11 (see `engines` in `package.json`).
- For iOS: Xcode and CocoaPods.
- For Android: Android Studio, an SDK and an emulator or device.
- See the [React Native environment setup](https://reactnative.dev/docs/set-up-your-environment).

```bash
npm install
cd ios && bundle install && bundle exec pod install && cd ..
cp .env.example .env
```

In `.env`, set `TMDB_ACCESS_TOKEN` to your TMDB **API Read Access Token**. This is the long `eyJ...` token from https://www.themoviedb.org/settings/api. `.env` is ignored by git; never commit it.

```bash
npm start          # Metro bundler
npm run android    # in a second terminal
npm run ios
```

After changing `.env`, rebuild the native app (`npm run android` / `npm run ios`). Reloading the JS bundle is not enough.

## Scripts

| Command | What it does |
|---|---|
| `npm test` | Jest unit tests (validation, auth store, API errors, pagination, dates) |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check |

## Project structure

```
src/
  app/
    App.tsx              root component
    navigation/          RootNavigator (switches Auth/App stacks), stacks, typed routes, theme
    providers/           app-wide providers (React Query, safe area)
  features/
    auth/                login screen, zod schema, mock auth service, Zustand store
    movies/              TMDB calls, React Query hooks, Home and Details screens, cards, carousel
    settings/            language switch and logout
  shared/
    api/                 axios client, ApiError, QueryClient config
    components/          AppText, Button, TextField, Screen, StateView, RemoteImage, RatingBadge
    config/              env values and TMDB image URL helpers
    i18n/                i18next setup, languages, RTL handling, locales (en, ar)
    storage/             MMKV (preferences) and Keychain (session)
    theme/               colors, spacing, typography, responsive scaling
    utils/               formatting helpers
```

## Architecture notes

- **Feature folders.** Each feature owns its screens, components, hooks and API calls. Shared building blocks live in `shared/`. A new screen means a new feature folder and one route in `navigation/`.
- **Two kinds of state.** Server data (movies, details) lives in TanStack Query, which handles caching, retries and pagination. App state (auth session) lives in a small Zustand store. Screens never store API data in their own state.
- **API layer.**
  - `moviesApi` is a set of plain functions with no React in them.
  - One axios client adds the bearer token and the current language to every request.
  - Every failure is mapped to an `ApiError` with a kind: network, timeout, unauthorized, notFound, rateLimited or server.
  - Screens show a translated message per kind.
  - Retries are skipped where they can't help (bad token, not found).
- **Auth flow.**
  - At startup, `RootNavigator` reads the session from the Keychain and shows a splash meanwhile.
  - It then shows either `AuthStack` or `AppStack`.
  - Because the two stacks are separate, logging out clears the history and there is no "back" into the app.
- **i18n and RTL.**
  - The language is resolved in this order: saved choice, then device language, then English.
  - When a change flips the text direction, `I18nManager.forceRTL` is applied and the app restarts once.
  - Layouts use `start`/`end` and `textAlign: 'auto'`, so they mirror without per-screen code.

## Debugging in VS Code

`.vscode/launch.json` has a **Debug RN (Hermes) with VS Code breakpoints** config. It uses VS Code's built-in JavaScript debugger.

Recent Metro versions reject debugger connections that send no `Origin` header, and VS Code's debugger sends none. So the config first starts a tiny local proxy on port 8082. The proxy adds the header and the correct `Host` header, then forwards to Metro on 8081.

To use it:
1. Start Metro and the app.
2. Close React Native DevTools.
3. Pick the config and press F5.

## Known limitations

- Authentication is mocked. There is no real backend or token refresh.
- The React Query cache is kept in memory only, so there is no offline mode after a restart.
- Changing between LTR and RTL languages restarts the app (a React Native limitation).
- TMDB rate limits apply. A rate-limited request shows a "try again" message.
- Only English and Arabic are included. Adding a language is a new JSON file plus one entry in `languages.ts`.

## Bonus features

Planned: search by title, favorites, cast members, tablet-specific layout.
