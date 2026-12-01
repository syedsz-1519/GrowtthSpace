# Operations and deployment

## Local development

From the repository root:

```powershell
npm ci
npm run dev
```

The Vite application is the root experience. The EWM companion is served as a static public path at `/ewm-learning-hub/` during development. Do not open it via a machine-specific absolute `file:///` URL when validating deploy behavior.

## Build and verification

```powershell
npm run lint
npm run build
```

Inspect the generated output to confirm both the root app and `dist/ewm-learning-hub/` (including its explainer asset) are present. Preview the build with `npm run preview`; test at the actual deployment base path because GitHub project pages can be hosted below the domain root.

## Release checklist

- Confirm working tree and reviewed diff contain only intended application, documentation, and design-export files.
- Confirm no secrets, local learner data, or copyrighted local PDFs are staged.
- Run lint and build; verify root and companion pages, lessons, roadmap links, and explainer paths.
- Check desktop and mobile layouts and keyboard navigation.
- Confirm SAP links resolve and their release labels are accurate.
- Publish through the repository's approved hosting workflow; use HTTPS and document the deployment URL and rollback commit.

## Operational limits

There is no production backend or server-side monitoring contract documented yet. Static hosting does not provide account security, learner-data backup, progress synchronization, or support operations. Those require separate designs and an owner before a multi-user private launch.
