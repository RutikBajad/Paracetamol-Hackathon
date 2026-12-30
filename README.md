# ClinixAI

ClinixAI is a React and Vite frontend prototype for hospital operations,
clinical intelligence, and interactive anatomy. It includes a hospital
dashboard, patient directory and profiles, clinical copilot, timeline, alerts,
audit views, 3D Smart Hospital navigation, and the Human Atlas reference viewer.
Current records and metrics are local demonstration data; no clinical backend
is configured.

## Requirements

- Node.js and npm compatible with the versions in the lockfile.

## Setup and Development

```sh
npm ci
npm run dev
```

Vite prints the local development URL after startup.

## Build and Preview

```sh
npm run build
npm run preview
```

The production output is written to `dist/`. Deployments using
`BrowserRouter` must provide SPA fallback to `index.html`. The Vite build also
copies `3d_navigation/clinixai-medical-center.glb` and
`3d_navigation/clinixai-navigation.json` to `dist/3d_navigation/`; keep their
names and copy behavior intact.

## Application Areas

- Hospital overview and operational metrics.
- Patient directory, patient profiles, and illustrative anatomy viewer.
- Clinical Copilot, timeline, alerts, and audit/evaluation.
- Smart Hospital 3D viewer and walk-through navigation.
- Human Atlas educational anatomy viewer at `/human-atlas`.

The navigation graph and GLB are the authoritative Smart Hospital assets.
Walk-through mode loads Three.js `0.128.0` and its examples from jsDelivr at
runtime; that mode requires access to the CDN. The application font stylesheet
also requests Google Fonts, with system font fallbacks.

Human Atlas uses the BodyParts3D male reference dataset. Its model chunks,
catalogue, source attribution, and license are retained in `public/models/` and
`src/features/human-atlas/`. The viewer is an educational reference, not a
diagnostic tool.

## Routes

Implemented routes include `/dashboard`, `/human-atlas`, `/patients`, `/patients/:id`,
`/copilot` (including `:id`), `/timeline` (including `:id`), `/alerts`
(including `:id`), `/audit`, and `/smart-hospital`. `/doctors`,
`/appointments`, `/departments`, and `/settings` are intentional placeholders.
Unknown paths redirect to `/dashboard`.

## Repository Guides

- [Architecture](docs/ARCHITECTURE.md)
- [Project structure and naming](docs/PROJECT_STRUCTURE.md)
- [Repository audit and cleanup decisions](docs/REPOSITORY_AUDIT.md)
- [Design system](docs/DESIGN_SYSTEM.md)

`design-reference/` contains preserved standalone design exports and is not
part of the application bundle. `experiments/clinixai-3d-experiment/` is an
isolated Vite prototype with its own package manifest; it is not integrated
into the main application.

## Validation

The main project configures `dev`, `build`, and `preview`, plus Human Atlas
data, interaction, isolation, and TypeScript validation scripts. Run:

```sh
npm run build
npm run typecheck:atlas
npm run validate:atlas
npm run validate:atlas-interactions
npm run validate:atlas-isolation
```

There is no configured linter or general application unit/browser test suite.

No environment variables are currently read by the application, so an
`.env.example` is not required.
