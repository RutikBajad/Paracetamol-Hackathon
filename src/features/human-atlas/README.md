# Human Atlas integration

The Human Atlas is available at `/human-atlas` within the ClinixAI application shell. Its BodyParts3D 4.0 mesh buffers and manifest are served from `public/models`; raw and gzip buffers are both retained for browser and static-host compatibility.

Run `npm run validate:atlas`, `npm run validate:atlas-interactions`, and `npm run validate:atlas-isolation` to verify model data and interaction contracts. `npm run typecheck:atlas` checks the integrated TypeScript feature.

The attribution and dataset license are in [ATTRIBUTION.md](./ATTRIBUTION.md). The optional rebuild pipeline is in the repository `scripts` directory and requires the official source geometry and metadata described by that attribution.
