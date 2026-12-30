# ClinixAI Architecture

## Runtime Flow

1. `index.html` loads `src/main.jsx`.
2. `main.jsx` mounts React Strict Mode, BrowserRouter, `app/App.jsx`, and the
   global stylesheet.
3. `app/App.jsx` defines application routes and mounts the shared application
   shell.
4. The shell renders persistent navigation and the route outlet. Feature pages
   compose their own components and demo data.

## Application Boundaries

- `app/` owns route composition. Route URLs are kept stable independently from
  source file locations.
- `components/layout/` contains the shell, sidebar, and topbar.
- `components/shared/` contains cross-feature UI (including shared citation
  chips and model failure handling).
- `components/ui/` contains reusable Base UI-backed primitives used by Human
  Atlas.
- `features/` owns domain-specific pages, components, data, and styles.
- `data/` contains local demonstration records shared across multiple features,
  such as patients and Copilot clinical evidence.
- `lib/` contains small shared utilities used by UI primitives.
- `styles/` contains app-wide tokens and resets. Feature-specific styles stay
  inside their feature.
- `public/` serves static URLs, including images and the walk-through page.
- `public/models/` serves the Human Atlas catalogue and model chunks.
- `3d_navigation/` contains the original model and navigation graph; Vite's
  custom build plugin copies them unchanged to the production output.

## Feature Responsibilities

- `dashboard/`: overview page, charts, demo metrics, and the Smart Hospital
  model preview.
- `patients/`: directory/profile views, patient details, and illustrative
  anatomy visualization.
- `clinical-copilot/`: clinical question/summary UI and source evidence.
- `clinical-timeline/`: timeline presentation and filters.
- `clinical-alerts/`: alert list, filters, metrics, and details.
- `audit-evaluation/`: event log, evidence review, and evaluation UI.
- `smart-hospital/`: hospital navigation page and its React Three Fiber model.
- `human-atlas/`: separately licensed BodyParts3D educational reference,
  lazy-loaded at `/human-atlas`; its React/TypeScript scene and interaction
  logic are validated with a feature-scoped TypeScript config.

Cross-feature imports are limited to shared demo data, shared UI, and explicit
feature usage such as the dashboard's Smart Hospital preview.

## Data and Integrations

The main frontend has no configured API client or backend integration. Data
modules provide local demo fixtures and in-memory interactions. Smart Hospital
fetches its navigation graph from `/3d_navigation/clinixai-navigation.json`.
Walk-through mode is a standalone static page at `/clinixai-walk.html` and
loads Three.js examples from jsDelivr. Human Atlas fetches
`/models/atlas.json`, then loads the catalogued model chunks from
`/models/body-*.bin` or their gzip variants.

No environment variables are used. Add a service or environment configuration
only when an actual integration requires it.

## Styling

Tailwind CSS v4 is configured via `@tailwindcss/vite`; `tw-animate-css`
provides shared animation utilities. Global theme tokens and base styles live
in `src/styles/global.css`; component styles and feature styles are colocated
with their domain. Tailwind source discovery is explicitly limited to `src/`
and `index.html`, so model assets and design-reference HTML are not scanned as
application content.

## Build and Static Assets

Vite uses the React and Tailwind plugins. `vite.config.js` includes a focused
plugin that copies the original GLB and JSON to `dist/3d_navigation/`. Static
hosts must serve these assets and provide SPA fallback for BrowserRouter.

`scripts/` contains the Human Atlas data preparation and validation tools.
`tsconfig.atlas.json` type-checks only the Atlas and its UI primitives without
converting the rest of the JavaScript app to TypeScript. The separate project
under `experiments/` has its own Vite configuration and package manifest and
is deliberately not imported by the production app.
