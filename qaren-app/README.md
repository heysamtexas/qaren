# Qaren app

The Qaren mobile app, a satirical single-player simulation. The spec is `../SPEC.md`. This is milestone 0: the shell.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with the camera on an iPhone that has Expo Go installed, or press `i` for the iOS simulator.

## Check it

```bash
npm run typecheck
npm run lint
```

## Layout

- `src/app/` routes: `onboarding`, the five tabs in `(tabs)/`, and the `about` modal.
- `src/constants/theme.ts` design tokens for the modern theme and Classic Mode.
- `src/store/profile.ts` everything the app remembers, stored on the device only.
- `src/content/` copy. `sample-reports.ts` is a placeholder until milestone 1.
