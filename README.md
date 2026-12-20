# LifeLink

LifeLink is a Vite + React blood donor discovery and request coordination demo.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The repository is configured for Vercel deployment. Connect the GitHub repository to Vercel and use the default Vite settings (build command `npm run build`, output directory `dist`).

## Recent UI update

- Refined the interface with a professional multi-shade red palette and Google Sans / Inter typography.
- Added smooth route-entry transitions, refined button feedback and responsive layouts.
- Added a moderator dashboard with a fanned moderator avatar group, focus-stage overview metrics, depth-styled community carousel, resolve-action toast notifications and sample report/request records.
- Moderator sample records are fictional demonstration data, not live or verified cases. Use the dashboard reset action to restore the sample set.

## Important demo note

The current frontend store uses browser `localStorage` so the demo can run without a backend. The moderator page is not an authenticated production admin panel. Add server-side authentication, authorization and verified data sources before deploying for real blood donation coordination.
