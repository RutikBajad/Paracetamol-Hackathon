# Project Structure and Naming

## Source Tree

```text
src/
├── app/
│   └── App.jsx
├── components/
│   ├── layout/
│   │   ├── AppShell.jsx
│   │   ├── Sidebar.jsx
│   │   └── Topbar.jsx
│   ├── shared/
│       ├── CitationChip.jsx
│       ├── ModelErrorBoundary.jsx
│       ├── ModelFailureFallback.jsx
│       └── PlaceholderPage.jsx
│   ├── ui/                       # Base UI primitives used by Human Atlas
│       ├── badge.tsx
│       ├── button.tsx
│       ├── combobox.tsx
│       ├── input-group.tsx
│       ├── input.tsx
│       ├── sheet.tsx
│       ├── slider.tsx
│       ├── switch.tsx
│       └── textarea.tsx
├── data/
│   ├── copilot.js
│   └── patients.js
├── features/
│   ├── audit-evaluation/
│   │   ├── components/
│   │   ├── data/audit.js
│   │   └── pages/AuditEvaluationPage.jsx
│   ├── clinical-alerts/
│   │   ├── components/
│   │   ├── data/alerts.js
│   │   └── pages/ClinicalAlertsPage.jsx
│   ├── clinical-copilot/
│   │   ├── components/
│   │   └── pages/AiClinicalCopilotPage.jsx
│   ├── clinical-timeline/
│   │   ├── components/
│   │   ├── data/timeline.js
│   │   └── pages/ClinicalTimelinePage.jsx
│   ├── dashboard/
│   │   ├── components/
│   │   ├── data/overview.js
│   │   ├── pages/HospitalOverviewPage.jsx
│   │   └── styles/spatial-dashboard.css
│   ├── patients/
│   │   ├── components/
│   │   │   ├── AnatomyModel3D.jsx
│   │   │   └── SceneCameraControls.jsx
│   │   ├── data/patientDetails.js
│   │   └── pages/
│   │       ├── PatientDirectoryPage.jsx
│   │       └── PatientProfilePage.jsx
│   ├── smart-hospital/
│       ├── components/SmartHospital3D.jsx
│       ├── pages/SmartHospitalPage.jsx
│       └── styles/smart-hospital.css
│   └── human-atlas/
│       ├── HumanAtlasPage.jsx
│       ├── HumanAtlasExplorer.tsx
│       ├── AnatomyScene.tsx
│       ├── anatomy.ts
│       ├── agent-tools.ts
│       ├── explosion-layout.ts
│       ├── isolation-geometry.ts
│       ├── model-download.ts
│       ├── pointer-tap.ts
│       └── LICENSE, ATTRIBUTION.md
├── lib/
│   └── utils.ts
├── main.jsx
└── styles/
    └── global.css
```

`3d_navigation/` and `public/` remain at repository root because their public
URLs and production asset-copy behavior are part of the application contract.
`public/models/` contains the Human Atlas catalogue and compressed/uncompressed
model chunks; preserve its source attribution and license in the feature.
`design-reference/` preserves standalone screens and source exports;
`experiments/clinixai-3d-experiment/` is an isolated app experiment.

## Naming Rules

- React components and contexts: PascalCase (`PatientTable.jsx`,
  `AuthContext.jsx`).
- Pages: PascalCase with a `Page` suffix (`PatientProfilePage.jsx`).
- Hooks: `use` prefix and camelCase (`usePatientRecords.js`).
- Services and utilities: descriptive camelCase (`patientService.js`,
  `formatDate.js`).
- Constants: UPPER_SNAKE_CASE when a shared constant module is actually needed.
- CSS: kebab-case (`smart-hospital.css`).
- Feature folders: kebab-case (`clinical-timeline/`).
- Data modules: descriptive camelCase (`patientDetails.js`).
- Base UI primitive files retain the lowercase naming convention used by the
  upstream component set.
- Preserve upstream `.ts`/`.tsx` in the scoped Human Atlas module; the main
  application remains JavaScript/JSX.

Do not create empty `hooks/`, `services/`, `utils/`, or `constants/` folders.
Add a boundary only when the feature has real code for it.
