# ClinixAI Repository Audit

**Audit baseline:** `5eda596` on `main`
**Audit date:** 2026-12-30
**Scope:** Current committed worktree plus the preserved `stash@{0}`. No files were moved or deleted during this audit.

## Current Architecture

- React 19 and Vite 6 application, written in JavaScript/JSX.
- `src/main.jsx` bootstraps React, `BrowserRouter`, and global CSS.
- `src/App.jsx` owns route definitions and the shared `AppShell`.
- Application pages are in `src/pages`; domain UI is grouped under `src/components/{alerts,audit,copilot,dashboard,layout,patient,timeline,visualization}`.
- Local fixture/demo data is in `src/data`.
- Tailwind CSS v4 is configured through the Vite plugin. `src/styles/global.css` owns theme tokens; Smart Hospital has a page stylesheet.
- React Three Fiber, Drei, and Three.js power anatomy and hospital views. Recharts powers admission analytics.
- Static runtime assets are served from `public`; the 3D model and graph JSON remain in `3d_navigation`.
- Vite has a custom bundle hook that copies both original navigation assets to `dist/3d_navigation`.
- No backend/API client, reusable service layer, app context/provider layer, or environment variables are currently used.

## Current Directory Tree

Generated `dist/`, installed `node_modules/`, and `.git/` are omitted.

```text
.
├── 3d_navigation/
│   ├── clinixai-medical-center.glb
│   └── clinixai-navigation.json
├── ai_clinical_copilot_clinixai/
│   ├── code.html
│   ├── screen.png
│   └── images/
├── audit_evaluation_clinixai/
│   ├── code.html
│   ├── screen.png
│   └── images/
├── clinical_alerts_clinixai/
│   ├── code.html
│   ├── screen.png
│   └── images/
├── clinical_timeline_clinixai/
│   ├── code.html
│   ├── screen.png
│   └── images/
├── hospital_overview_clinixai/
│   ├── code.html
│   ├── screen.png
│   └── images/
├── patient_directory_clinixai/
│   ├── code.html
│   ├── screen.png
│   └── images/
├── patient_profile_clinixai/
│   ├── code.html
│   ├── screen.png
│   └── images/
├── public/
│   ├── clinixai-walk.html
│   └── images/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── components/
│   │   ├── alerts/
│   │   ├── audit/
│   │   ├── copilot/
│   │   ├── dashboard/
│   │   ├── layout/
│   │   ├── patient/
│   │   ├── timeline/
│   │   └── visualization/
│   ├── data/
│   ├── pages/
│   └── styles/
├── .gitignore
├── clinixai_design_system.md
├── index.html
├── package-lock.json
├── package.json
└── vite.config.js
```

`src/components` contains 56 JSX modules: alerts (5), audit (7), copilot (9), dashboard (10), layout (3), patient (11), timeline (8), and visualization (6). `src/pages` contains eight routed pages plus `PlaceholderPage`; `src/data` contains seven modules. An additional `clinixai-3d-experiment/` prototype and local dashboard edits are preserved in `stash@{0}`, not present in the checked-out tree.

## Routes and Entry Points

- `/` redirects to `/dashboard`.
- Implemented pages: `/dashboard`, `/patients`, `/patients/:id`, `/copilot` and `/copilot/:id`, `/timeline` and `/timeline/:id`, `/alerts` and `/alerts/:id`, `/audit`, and lazy-loaded `/smart-hospital`.
- `/doctors`, `/appointments`, `/departments`, and `/settings` intentionally render `PlaceholderPage`; they are not dead routes.
- Unknown paths redirect to `/dashboard`.
- `public/clinixai-walk.html` is loaded at runtime by Smart Hospital walk mode, not through React Router.

## Problems Discovered

1. **Feature boundaries are incomplete.** Components are grouped by domain, but pages and data are global siblings. A feature-oriented migration can colocate each domain’s page, components, and data.
2. **Route setup is mixed into `src/App.jsx`.** The route list and exclusions for placeholder routes are maintained separately, making the intent less obvious. Route definitions should be explicit and colocated under `app/`.
3. **No project README or architecture docs exist.** The root design-system document is useful but its component section refers to `components/*.html` sticker sheets that are absent from this repository.
4. **There are no lint, unit-test, or browser-test scripts/configurations.** Available scripts are only `dev`, `build`, and `preview`.
5. **The standalone walk page is a large inline HTML/JavaScript module.** It loads Three.js `0.128.0` and examples from jsDelivr at runtime, while the React app uses Three.js `0.182.0`. Walk mode therefore depends on network/CDN availability and runs a separate Three.js version.
6. **The main Three.js vendor chunk is large.** The latest production build reports an approximately 915 kB minified OrbitControls chunk. This is a warning, not a build failure; 3D code is lazy-loaded.
7. **Static design exports live at repository root.** Seven `*_clinixai` directories contain standalone HTML, screenshots, and image references. No application import, route, build script, or runtime asset URL points to them. They appear to be design/reference artifacts, not deployed app modules.
8. **A visualization candidate is unreachable in the application graph.** `src/components/visualization/HospitalCampus3D.jsx` has no inbound source import. The dashboard now lazy-loads `SmartHospital3D`; the component’s own imports do not make it reachable. It is a deletion candidate, but should remain until the final migration verifies the stashed dashboard state and no external/manual consumer requirement.
9. **Source and page naming is consistent PascalCase but not explicit about page role.** Names such as `HospitalOverview.jsx` and `SmartHospital.jsx` are ambiguous outside their folder; `*Page.jsx` names would improve discoverability.
10. **Tailwind source discovery needs a controlled scope.** `global.css` excludes the large `3d_navigation` directory. Static reference HTML and the public walk page are also not application JSX and should not become implicit styling inputs.
11. **No environment variables are read by application or Vite configuration.** An `.env.example` with no entries would add no value.

## Duplicate and Unused File Candidates

| Candidate | Evidence | Decision |
|---|---|---|
| `src/components/visualization/HospitalCampus3D.jsx` | Static and dynamic import graph has no incoming application import; dashboard uses `SmartHospital3D`. | Candidate for removal after checking restored stash and completing route/build verification. |
| `*_clinixai/code.html`, `screen.png`, and `images/` folders | No runtime/import/build references found; filenames and contents indicate standalone design exports. | Keep as reference material. Consider grouping under `design-reference/` only if preserving links/provenance is confirmed. |
| `clinixai-3d-experiment/` in `stash@{0}` | Separate Vite application with its own package manifest, port, dependency tree, and experimental UI. | Preserve in stash; do not merge into the production app or delete without explicit confirmation. |
| `smart-hospital.patch` in `stash@{0}` | Patch was applied as commit `1a1d989`; its changes are already in history. | Keep preserved with the stash; do not reapply. |
| `dist/` | Generated and ignored by `.gitignore`. | Keep ignored; do not migrate into source. |

No duplicate stylesheet or duplicate data module was confirmed from import/runtime references. `ModelErrorBoundary`, `ModelFailureFallback`, and `SceneCameraControls` are shared; they are not safe deletion candidates.

## Dependency Audit

Top-level installed versions were checked with `npm ls --depth=0`.

| Dependency | Use found |
|---|---|
| `react`, `react-dom` | Application runtime and root rendering |
| `react-router-dom` | Browser router, route elements, links, params |
| `lucide-react` | UI icons |
| `@react-three/fiber`, `@react-three/drei`, `three` | Hospital and anatomy 3D rendering/controls |
| `recharts` | Admission chart |
| `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`, `tailwindcss` | Build/dev server, JSX, and CSS pipeline |

No declared top-level dependency was identified as unused. Do not remove Three.js-related packages: Smart Hospital and patient anatomy use them. The separate stashed experiment declares additional packages, but those are not dependencies of the production app.

## Assets and Configuration

- `3d_navigation/clinixai-medical-center.glb` is about 19 MB and is served at `/3d_navigation/clinixai-medical-center.glb`.
- `3d_navigation/clinixai-navigation.json` is about 146 KB and provides floors, graph nodes/edges, and destinations.
- The GLB and JSON are copied to production output by `vite.config.js`; preserve this behavior and filenames.
- Four public PNGs are each about 1.1–1.5 MB. They are referenced by application components as fallbacks/visuals.
- `public/clinixai-walk.html` is required at `/clinixai-walk.html`.
- Google Fonts are imported from `global.css`; offline font fallback is present.
- `.gitignore` covers dependency/build output, local env files, and logs. No license, notice, env template, or test/linter configuration is present at root.

## Naming Convention Issues

- Existing React component and hook-like component filenames are PascalCase; CSS uses kebab-case.
- Domain folders are lowercase but underscore-free; they can be normalized to kebab-case during feature migration (`clinical-copilot`, `clinical-timeline`, `smart-hospital`).
- Pages should consistently use the `*Page.jsx` suffix.
- `App.jsx` is a route orchestrator but does not signal its role from its filename/location.
- Data filenames are mostly descriptive camelCase and should retain that convention when moved into features.
- Avoid creating empty `services`, `hooks`, `utils`, or `constants` directories; no current code justifies them.

## Proposed Final Architecture

```text
src/
├── app/
│   ├── App.jsx
│   └── routes.jsx
├── assets/                       # Imported shared assets only, if needed
├── components/
│   ├── layout/                   # AppShell, Sidebar, Topbar
│   ├── shared/                   # Proven domain-independent UI
│   └── ui/                       # Only reusable primitives actually present
├── features/
│   ├── audit-evaluation/
│   │   ├── components/
│   │   ├── data/
│   │   └── pages/
│   ├── clinical-alerts/
│   ├── clinical-copilot/
│   ├── clinical-timeline/
│   ├── dashboard/
│   ├── patients/
│   └── smart-hospital/
│       ├── components/           # SmartHospital3D and walk controls
│       ├── pages/
│       └── styles/
├── styles/                       # Global tokens and reset only
└── main.jsx                      # Stable Vite HTML entry
```

Keep `public/images/`, `public/clinixai-walk.html`, and the root `3d_navigation/` asset paths stable unless every runtime reference and the Vite copy hook are updated together. `services`, `hooks`, `utils`, and `constants` should be added only when shared behavior warrants them.

## File Migration Plan

1. Restore or otherwise inspect the preserved dashboard changes without dropping the stash. Keep the stash intact as a recovery point.
2. Add `README.md`, `docs/ARCHITECTURE.md`, and `docs/PROJECT_STRUCTURE.md`; this report records the pre-migration baseline.
3. Move route composition into `src/app/` while keeping `src/main.jsx` as the Vite entry; update `index.html` only if the entry path changes.
4. Move domain pages, components, and data into matching `src/features/<feature>/` directories. Rename pages with the `Page.jsx` suffix and update imports, lazy imports, and route paths in the same migration.
5. Keep shared shell/layout components in `src/components/layout`. Move only verified domain-independent components into `shared` or `ui`.
6. Move Smart Hospital page, 3D component, and page CSS together; preserve public walk-mode URL and both original 3D asset names/content.
7. Review `HospitalCampus3D.jsx` again after migration and remove only if the full source/runtime reference check remains clear.
8. Preserve standalone design exports as reference artifacts; defer any root grouping move unless the repository’s provenance links and intended use are confirmed.
9. Add a minimal validation script only if the existing build/import checks do not sufficiently cover path and route integrity. Do not remove dependencies absent evidence.
10. Update the design-system document’s stale component reference after verifying whether the missing sticker sheets were intended external references.

## Risk Assessment

| Change | Risk | Mitigation |
|---|---|---|
| Feature-directory moves and import updates | High: broad path changes can break lazy routes, styles, and page dependencies. | Move one feature at a time; run build and verify routes after each batch. |
| Smart Hospital 3D asset relocation | High: public URLs and Vite copy hook are coupled. | Do not move or alter model assets; explicitly test both URLs and output sizes. |
| Restoring `stash@{0}` | Medium: stale edits may overlap files changed after the stash. | Preserve the stash; inspect/apply without dropping it; resolve conflicts deliberately. |
| Deleting old visualization/reference files | Medium: external or manually used assets may not appear in source imports. | Keep design exports; delete only the verified unreachable app component after final graph check. |
| Consolidating global CSS or changing Tailwind source inputs | Medium: classes may be generated from non-JSX inputs or the stashed dashboard stylesheet. | Scope Tailwind sources after restoring and inspecting all active files; compare production build output. |
| Renaming routes/pages | Medium: bookmarks, direct URLs, or external links may depend on current paths. | Preserve all route URLs; rename files only and verify direct route responses. |
| CDN-based walk mode | Medium: external scripts can fail offline and use a separate Three.js runtime. | Keep behavior unchanged during structure refactor; document dependency and handle failures before considering a runtime migration. |

## Cleanup Decisions and Technical Debt

- No application file was deleted, moved, or renamed during the audit.
- No dependency was removed.
- Current committed routes and public asset URLs are accounted for.
- At the audit baseline there were no lint or automated test scripts; the production build was the only configured project check.
- Remaining debt includes the monolithic inline walk page, the old unused campus renderer candidate, repeated page/component naming that lacks feature context, missing automated tests, large static assets/vendor output, and stale design-system component references.
- The original recovery stash was preserved. After the later upstream pull, `stash@{0}` is the pre-pull cleanup checkpoint and `stash@{1}` is the older `pre smart-hospital patch` stash; neither was dropped.

## Post-Migration Results

The incremental cleanup is complete. Route URLs and the original hospital asset names and contents remain unchanged.

### Files Moved and Renamed

| Before | After |
|---|---|
| `src/App.jsx` | `src/app/App.jsx` |
| `src/pages/AuditEvaluation.jsx` | `src/features/audit-evaluation/pages/AuditEvaluationPage.jsx` |
| `src/pages/ClinicalAlerts.jsx` | `src/features/clinical-alerts/pages/ClinicalAlertsPage.jsx` |
| `src/pages/AiClinicalCopilot.jsx` | `src/features/clinical-copilot/pages/AiClinicalCopilotPage.jsx` |
| `src/pages/ClinicalTimeline.jsx` | `src/features/clinical-timeline/pages/ClinicalTimelinePage.jsx` |
| `src/pages/HospitalOverview.jsx` | `src/features/dashboard/pages/HospitalOverviewPage.jsx` |
| `src/pages/PatientDirectory.jsx`, `PatientProfile.jsx` | `src/features/patients/pages/PatientDirectoryPage.jsx`, `PatientProfilePage.jsx` |
| `src/pages/SmartHospital.jsx` | `src/features/smart-hospital/pages/SmartHospitalPage.jsx` |
| Domain component and fixture folders under `src/components/`, `src/data/`, and `src/pages/` | Matching `src/features/{audit-evaluation,clinical-alerts,clinical-copilot,clinical-timeline,dashboard,patients,smart-hospital}/{components,data,pages}/` feature boundaries |
| Shared citation/model-failure components and `PlaceholderPage` | `src/components/shared/` |
| Patient anatomy model, viewer, and camera controls | `src/features/patients/components/` |
| Smart Hospital model and stylesheet | `src/features/smart-hospital/{components,styles}/` |
| `src/components/layout/*` | Kept in place; dashboard-specific shell, topbar, and navigation styling/labels were retained |
| `clinixai_design_system.md` | `docs/DESIGN_SYSTEM.md` |
| Root design-export directories | `design-reference/` |
| Preserved standalone 3D experiment | `experiments/clinixai-3d-experiment/` |
| Preserved applied patch | `docs/archive/smart-hospital.patch` |

`src/main.jsx` remains the Vite entry point and now imports `src/app/App.jsx`. Feature page filenames now use the `Page.jsx` suffix. Imports, CSS imports, lazy loading, and route elements were updated with the moves.

### Deletions and Dependency Changes

- Deleted `src/components/visualization/HospitalCampus3D.jsx` after checking the source import graph and confirming the dashboard uses the Smart Hospital model instead. No route, runtime URL, or build script referenced the removed renderer.
- No dependencies were added or removed. `npm ls --depth=0` reports all declared top-level dependencies installed.
- No `.env.example` was added because the app and Vite configuration do not read environment variables.
- The GLB and navigation JSON were not moved, renamed, or edited. Vite's production copy hook remains intact.

### Verification Executed

- `npm run build` succeeds. Vite continues to report the known large 3D vendor chunk warning.
- `npm ls --depth=0` and `git diff --check` pass.
- A relative-import scan checked 79 source files with no missing relative imports.
- Direct browser navigation verified `/`, all implemented base and parameterized routes, all four placeholders, and unknown-route redirect; each rendered the application main region without page errors.
- In-browser Smart Hospital checks loaded the navigation data and destination list, changed floor/destination selection, entered walk-through mode, toggled full screen, and returned to the overview. The WebGL model remained out of its error fallback after returning from walk mode. No browser console or page errors were recorded during the final interaction check.
- Development endpoints for the original GLB, navigation JSON, and walk-through HTML returned HTTP 200. The production copies of the GLB and JSON match their source byte sizes (19,006,592 and 146,289 bytes respectively).
- All four `public/images/` PNG URLs returned HTTP 200. Google Fonts remain externally requested with the system fallbacks documented in the README.
- There is no configured linter or general application unit/browser test suite. A visual before/after screenshot comparison was not available.

### Remaining Technical Debt

- Walk-through mode still depends on Three.js `0.128.0` and its examples from jsDelivr; offline operation is not supported.
- Google Fonts and the large static/model assets remain external or unoptimized as described in the baseline audit. System font fallbacks are available.
- The 3D vendor chunk warning remains; 3D features are lazy-loaded.
- No general application unit/browser or lint suite is configured; the later Human Atlas integration adds dedicated validation and type-check scripts.
- The dashboard's spatial presentation and its shell/navigation overrides are retained from the user's saved dashboard work rather than redesigned as part of this cleanup.
- All cleanup changes are currently uncommitted. No commit or push was performed.

## Latest Upstream Pull and Cleanup

On 2026-12-30, `main` was fast-forwarded from `5eda596` to upstream commit `b629c89` (`Integrate Human Atlas and themed scrollbars`). The pre-pull cleanup was preserved in a new stash and reapplied; the original patch stash remains intact.

### Integration Decisions

- Kept the new `/human-atlas` route and sidebar link, moving route ownership into `src/app/App.jsx`. Removed the duplicate legacy `src/App.jsx` route table after transferring its Human Atlas route.
- Preserved the Atlas-specific full-height shell behavior alongside the dashboard shell class and the consolidated dashboard navigation labels.
- Retained the feature under `src/features/human-atlas/`, its source/license/attribution, reusable `src/components/ui/` primitives, and `src/lib/utils.ts`.
- Renamed the internal React component files `page.tsx` and `scene.tsx` to `HumanAtlasExplorer.tsx` and `AnatomyScene.tsx`; updated their imports and component name without changing the model interaction behavior.
- Kept all catalogue and model files in `public/models/`; the Atlas validator confirms 2,234 indexed meshes, 3,432 concept mappings, 2,288,268 triangles, and all binary buffers. The supplied gzip and uncompressed chunks are both retained.
- Kept `tsconfig.atlas.json` scoped to the Atlas and its UI primitives; the remainder of the application remains JavaScript/JSX.
- Kept all upstream scripts, including generation/optimization helpers and the data, interaction, and isolation validators. No script or model asset was removed.

### Dependencies and Checks

- The pulled commit adds dependencies for the Atlas primitives, utility classes, mesh processing, animation utilities, and scoped TypeScript validation. `npm ci` completed successfully and `npm ls --depth=0` reports a valid installed tree.
- `npm run build`, `npm run typecheck:atlas`, `npm run validate:atlas`, `npm run validate:atlas-interactions`, and `npm run validate:atlas-isolation` all pass.
- The build still reports large chunks (including the Three.js chunk); both 3D routes remain lazy-loaded.
- Browser verification exercised the `/human-atlas` route, loaded the dataset/model, searched and selected the heart, isolated/restored it, and changed camera view. Direct navigation to 18 implemented, placeholder, parameterized, root, and unknown paths rendered without page errors.
- Representative `/models/atlas.json` and binary/gzip chunk URLs returned HTTP 200; browser requests completed for all Atlas gzip chunks. The browser emitted non-fatal Three.js shader precision warnings, but no page errors.
- `npm ci` reported zero vulnerabilities. The dev server is running at `http://127.0.0.1:5173/`.
- No dependencies were removed. Both saved stashes remain available as recovery points.
