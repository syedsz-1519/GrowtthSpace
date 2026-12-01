# Technical requirements document (TRD)

**Status:** current implementation plus engineering requirements for the next private-platform stages.

## Current stack

- Root front end: Vite, React 19, TypeScript, Tailwind CSS 4 integration, and Lucide icons.
- Companion EWM experience: dependency-free browser HTML, CSS, and JavaScript.
- Build and checks are defined in the root `package.json`: `npm run build` and `npm run lint` (TypeScript no-emit check).
- Vite copies `public/` content to the production output. The companion must remain self-contained and use relative asset links.
- No production backend, API contract, database schema, authentication provider, or automated test runner is currently established by the repository configuration.

## Functional requirements

1. Present a clearly EWM-first learner journey: overview, lessons, roadmap, practice/review resources, and progress affordances.
2. Keep non-EWM SAP topics as short orientation only; do not turn them into competing detailed curricula.
3. Keep the primary React app and standalone companion separately addressable until a migration is planned and tested.
4. Link current product claims to release-appropriate SAP documentation and identify community-created materials as such.
5. Avoid workstation-specific paths and keep static routes working when hosted below a repository or application base path.

## Quality attributes

- **Compatibility:** current evergreen desktop and mobile browsers; verify actual support targets before a public launch.
- **Responsive behavior:** content remains usable at narrow phone widths through desktop sizes.
- **Accessibility:** target WCAG 2.2 AA; see the accessibility plan.
- **Security:** no secrets in source control; use HTTPS in hosted environments; minimize stored learner data.
- **Reliability:** build must complete without errors; lesson, roadmap, resource, and explainer links must be checked before release.
- **Maintainability:** course facts, versions, sources, and review dates should be easy to locate and update.

## Constraints and acceptance

The current app is a client-side learning aid, not a secure student-information system. Browser storage is device/browser-local and can be cleared or modified by the learner. No sensitive personal information should be required for the EWM study flow.

A release is acceptable when the root build and type check pass, the companion's JavaScript parses, its relative explainer link resolves, and the key learner journeys are manually verified at desktop and mobile sizes. Add automated browser tests when a test runner is adopted; do not claim a test suite exists before it is configured.

## Future backend decision

Before introducing accounts, cloud sync, learner/instructor roles, or AI-assisted content, write and review API/data contracts, authentication and authorization boundaries, retention/deletion rules, threat model, and hosting requirements. Do not add a backend solely to make local progress appear persistent across devices.
