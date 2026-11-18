# SAKINA — videos (Remotion)

A standalone [Remotion](https://www.remotion.dev) project for promo and store videos.
It has its own `package.json` and is **not** part of the Expo app bundle: Remotion
renders in Node and Chromium, not in React Native.

```bash
cd video
npm install
npm run studio   # open Remotion Studio to preview and edit
npm run render   # render out/sakina-promo.mp4
npm run still    # render one frame to out/sakina-promo.png
```

- Compositions are registered in `src/Root.tsx`.
- Brand colours live in `src/theme.ts` (from the master brief).
- Arabic text uses Amiri via `@remotion/google-fonts` (see ADR 0004).
- In the cloud container, pass `--browser-executable=/opt/pw-browsers/chromium`.
