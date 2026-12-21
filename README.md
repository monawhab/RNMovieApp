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

**Search (bonus)**
- A search bar above the Home grid searches TMDB by title as you type.
- Typing is debounced (400 ms), so one request goes out when you pause, not one per key.
- Results use the same grid and infinite scroll; clearing the box returns to popular movies.

**Favorites (bonus)**
- Tap ♡ on any card or on the details screen to save a movie; the ♥ in the Home header opens the Favorites screen.
- Saved in a Zustand store with `persist`, written to MMKV, so favorites survive an app restart.
- Only the card fields are saved, so the Favorites screen needs no network call.

**Cast (bonus)**
- The details screen shows a horizontal row of actors with round photos, names and roles.
- The cast comes in the same details request (`append_to_response=images,credits`), so there is no extra call or loading state.

**Tablet layout (bonus)**
- On screens 600dp or wider (tablets, and phones in landscape), the details screen shows images and text side by side.
- The grid already fits more columns as the screen gets wider (5 on a 10" tablet in portrait, 8 in landscape).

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
| Zustand 5 | Small app state (auth, favorites) without a Provider or boilerplate; `persist` saves favorites. |
| react-native-mmkv 4 | Fast, synchronous storage for non-secret data: the language and favorites. |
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
| `npm test` | Jest unit tests, 27 in 10 suites (validation, auth store, API errors, pagination, search, details request, favorites store, tablet breakpoint, dates) |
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
    favorites/           favorites store (persisted), heart buttons, Favorites screen
    movies/              TMDB calls, React Query hooks, Home and Details screens, search, cards, carousel, cast
    settings/            language switch and logout
  shared/
    api/                 axios client, ApiError, QueryClient config
    components/          AppText, Button, TextField, Screen, StateView, RemoteImage, RatingBadge
    config/              env values and TMDB image URL helpers
    hooks/               useDebouncedValue, useGridColumns, useIsTablet
    i18n/                i18next setup, languages, RTL handling, locales (en, ar)
    storage/             MMKV (preferences) and Keychain (session)
    theme/               colors, spacing, typography, responsive scaling
    utils/               formatting helpers
```

## Architecture notes

- **Feature folders.** Each feature owns its screens, components, hooks and API calls. Shared building blocks live in `shared/`. A new screen means a new feature folder and one route in `navigation/`.
- **Two kinds of state.** Server data (movies, search, details) lives in TanStack Query, which handles caching, retries and pagination. App state (auth session, favorites) lives in small Zustand stores. Screens never store API data in their own state.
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
- Favorites keep the title in the language that was active when the movie was saved, because the store keeps a copy of the card.
- Android's built-in restart dialog orders its buttons by the phone's language, not the app's.
- Some TMDB data, such as cast roles, may stay in English even when the app is in Arabic.

## Bonus features

All four are done: search by title, favorites, cast members and a tablet layout (see Features above).
