# Sticker Smash

A small Expo app: pick a photo, put an emoji sticker on it, drag the sticker around, double-tap it
to make it bigger, then save the picture to your photos (or download it on the web).

Built in 2025 while following the official [Expo tutorial](https://docs.expo.dev/tutorial/introduction/).
Optimized for desktop web.

**Live:** https://sticker-smash-reactnative.vercel.app

## Design

Choosing a photo, picking a sticker and editing, on each screen size.

<p align="center">
  <img src="docs/screenshots/responsive.jpg" alt="Sticker Smash on desktop, tablet and phone" width="100%">
</p>

### Desktop

<p align="center">
  <img src="docs/screenshots/desktop-1.jpg" alt="Sticker Smash, desktop: Choosing a photo" width="32%">
  <img src="docs/screenshots/desktop-2.jpg" alt="Sticker Smash, desktop: Sticker picker" width="32%">
  <img src="docs/screenshots/desktop-3.jpg" alt="Sticker Smash, desktop: Editing" width="32%">
</p>

### Tablet

<p align="center">
  <img src="docs/screenshots/tablet-1.jpg" alt="Sticker Smash, tablet: Choosing a photo" width="24%">
  <img src="docs/screenshots/tablet-2.jpg" alt="Sticker Smash, tablet: Sticker picker" width="24%">
  <img src="docs/screenshots/tablet-3.jpg" alt="Sticker Smash, tablet: Editing" width="24%">
</p>

### Mobile

<p align="center">
  <img src="docs/screenshots/mobile-1.jpg" alt="Sticker Smash, mobile: Choosing a photo" width="19%">
  <img src="docs/screenshots/mobile-2.jpg" alt="Sticker Smash, mobile: Sticker picker" width="19%">
  <img src="docs/screenshots/mobile-3.jpg" alt="Sticker Smash, mobile: Editing" width="19%">
</p>

## Stack

Expo SDK 58, React Native 0.88, Expo Router (tabs), Reanimated 4 and Gesture Handler for the
sticker, `react-native-view-shot` + `expo-media-library` to save on phones, `dom-to-image` on the web.

## Run it

Node 22.13 or newer.

```bash
npm install
npx expo start          # press w for the web, or scan the QR code with a development build
npm test                # Jest + React Native Testing Library
npm run lint
npm run typecheck
npm run build:web       # static web export in dist/ (what Vercel serves)
```

## Project layout

```
app/                 screens (Expo Router): (tabs)/index, (tabs)/about, +not-found
components/          buttons, image viewer, sticker picker, draggable sticker
constants/           colors, photo size, sticker list
lib/saveImage.ts     save on iOS/Android (capture + media library)
lib/saveImage.web.ts save on the web (render to JPEG + download)
__tests__/           tests
```

## Changelog

### 2026-12-15: upgrade, clean-up, bug fixes and tests

**Upgrade**
- Expo SDK 53 → 58 (React Native 0.79 → 0.88, React 19.3, Reanimated 3 → 4, Gesture Handler 3,
  Expo Router 58). `saveToLibraryAsync` now throws in SDK 58, so saving uses `Asset.create`.

**Bug fixes**
- Double-tapping the sticker did nothing: a fixed width/height after the animated style overrode it.
- The sticker was placed with a hard-coded `top: -350`, which put it off the photo on some screens;
  it now starts in the photo's top-left corner.
- The screen asked for the photo library permission on every render, on every platform. Permission is
  now asked only when saving, and "no permission" shows a message instead of failing silently.
- "Use this photo" did nothing; it now lets you add stickers to the default photo.
- Saving showed nothing when it failed; it now says so. Alerts use `Alert` on phones
  (`alert()` doesn't exist there).
- The not-found screen used an invalid `name` prop, and `GestureHandlerRootView` wrapped only one
  screen instead of the app.
- The About tab only said "About screen"; it now explains the app. Inactive tab labels were almost
  invisible on the dark background.

**Clean-up and refactor**
- Removed the Expo template leftovers: unused packages (`expo-blur`, `expo-haptics`, `expo-symbols`,
  `expo-web-browser`, `react-native-webview`, `expo-dev-client`, direct React Navigation packages),
  the React logos, the SpaceMono font and the `reset-project` script that no longer existed.
- Saving is split into `lib/saveImage.ts` and `lib/saveImage.web.ts` (Expo picks the right file per
  platform) instead of a `Platform.OS` branch with casts.
- Shared colors and sizes in `constants/`, sticker list as a constant instead of state, typed refs,
  accessibility labels on every button.

**Tests**
- 8 Jest tests: choosing a photo, cancelling, "Use this photo", adding and resetting a sticker,
  saving (success, no permission, error) and the native save helper.
