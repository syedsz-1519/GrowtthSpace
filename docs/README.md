# Learning Hub documentation

This documentation describes the current repository and the intended direction of a private, SAP EWM-focused learning platform. It distinguishes implemented behavior from recommendations and future work; it does not represent proposed capabilities as already available.

## Product and learning

- [Product requirements (PRD)](./prd.md) — audience, goals, scope, requirements, and success measures.
- [Learning Hub experience](./learning-hub.md) — learner journeys, navigation, lessons, progress, and content model.
- [Learning roadmap](./roadmap.md) — the EWM-first 12-week study sequence and its source policy.
- [SAP source register](./sap-source-register.md) — official links, verification dates, and release cautions.

## Engineering and operations

- [Architecture](./architecture.md) — repository structure, runtime surfaces, and system boundaries.
- [Technical requirements (TRD)](./trd.md) — stack, quality attributes, constraints, and technical acceptance criteria.
- [Operations and deployment](./operations.md) — local development, build, deployment, and release checks.

## Trust and quality

- [Privacy and security](./privacy-security.md) — current data boundaries and requirements for a private deployment.
- [Content governance](./content-governance.md) — source authority, release accuracy, copyright, and review.
- [Accessibility and quality](./accessibility-quality.md) — accessibility target and validation plan.
- [Data and analytics](./data-analytics.md) — progress-data principles and optional future measurement.

## Current implementation boundary

The repository root is a Vite/React application. The EWM-focused vanilla HTML/CSS/JavaScript experience is included as a separately deployable companion under `public/ewm-learning-hub/`. The two front ends are not yet a shared component system and should not be assumed to share state. The repository also contains Stitch design exports under `design/`; those files are references, not production application routes.

The repository is public. Do not commit credentials, learner records, local database files, or the user's local copy of the SAP guide. See [privacy and security](./privacy-security.md).
