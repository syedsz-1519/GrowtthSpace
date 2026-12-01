# Learning Hub for Syed

An EWM-first learning hub for studying SAP Extended Warehouse Management. The repository keeps the existing Vite/React application at the root and includes the updated standalone EWM experience as a companion static app.

## Get started

```powershell
npm ci
npm run dev
```

- Root application: the Vite development server.
- Standalone EWM companion: `/ewm-learning-hub/`.
- Production build: `npm run build`.
- TypeScript check: `npm run lint`.

## Project layout

- `src/` — primary React application.
- `public/ewm-learning-hub/` — self-contained EWM companion and visual explainer.
- `design/` — existing Stitch design references.
- `design/source-exports/` — organized HTML/PNG screen exports.
- `docs/` — product, architecture, technical, content, privacy, and operations documents.

Start with the [documentation index](./docs/README.md). SAP Help is the authority for release-specific product behavior; the roadmap.sh reference is community-created and is not official SAP guidance.

## Public repository notice

This repository is public. Do not commit credentials, private learner data, local databases, personal schedules, or copyrighted SAP PDFs. See [privacy and security](./docs/privacy-security.md).
