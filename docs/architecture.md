# Architecture

**Status:** describes the repository at the time of this documentation; future-state items are labeled as such.

## System context

The product is an EWM-centered learning experience. The current repository contains two browser front ends:

1. **Primary Vite application:** React 19 and TypeScript, bootstrapped by `index.html` and `src/main.tsx`. `src/App.tsx` composes page, navigation, modal, and footer components. Learning state is provided through `src/context/`; page-level screens live in `src/pages/`; reusable UI is in `src/components/`; curated course content belongs in `src/data/`.
2. **EWM static companion:** `public/ewm-learning-hub/` contains the standalone EWM-focused app (`index.html`, `app.js`, and `styles.css`) plus its self-contained visual explainer in `assets/`. It is copied into Vite's output as a static public asset and can be served independently of the React component tree.

Supporting material is separated by purpose: `design/` holds existing design references; `design/source-exports/` holds the organized Stitch HTML/PNG exports; `docs/` holds product and engineering documentation; `public/assets/` holds static assets used by the root application.

## Runtime and data flow

Both front ends run in the learner's browser. The React app uses React context for in-app state; the static companion uses browser JavaScript and browser storage where implemented. There is no documented production API, identity provider, database, or server-side learner record service in this repository. Do not treat local browser state as a backup or as synchronized between the two experiences.

External links provide access to SAP Help and SAP Learning. The community roadmap is a planning reference, not a source of official product truth. The local companion is not allowed to depend on a workstation-specific file path.

## Boundaries and future state

The React and static apps are intentionally kept separate in this delivery to preserve the established root application. Course data and UI changes can diverge until a future consolidation decision is made. A private multi-user service would require a separately designed backend, identity/access model, data lifecycle, operational controls, and privacy review; these are not implied by the current static deployment.

## Dependency direction

- Pages depend on shared components and learning context, not on design-export HTML.
- Curated learning material should be data-driven and linked to its source/release.
- Static companion assets should use relative paths so a repository subpath deployment remains functional.
- Design exports are reference-only and must not become runtime dependencies.
