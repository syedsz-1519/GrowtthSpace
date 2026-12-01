# Privacy and security

## Current boundary

The GitHub repository is **public**. Treat every committed file as visible to anyone. The application is primarily client-side; this repository does not establish a production identity provider, backend learner database, or institution-level access controls. The companion's demo sign-in stores an email/name-shaped session value in browser `localStorage`; it is a UI convenience, not authentication or authorization. Browser-local progress is not confidential storage, server backup, or cross-device synchronization.

The Schedule page can request browser location to calculate salah times. When device location is selected, coordinates are sent to the AlAdhan prayer-times API for calculation and are not persisted by the prayer-timetable feature. City mode sends the chosen city and country instead. Browser notification reminders require explicit permission and run only while the page is open; this static client does not schedule background notifications.

Do not commit passwords, API keys, access tokens, private learner notes, exported user data, local databases, personal schedules, or the user's local SAP PDF. Keep `.env` files out of source control; use `.env.example` only for documented, non-secret variable names. Rotate any credential that is accidentally published; deleting a file in a later commit does not erase it from Git history.

## Data minimization

The current study flow should work without requiring legal name, email, precise location, or other sensitive personal data. Any future account-based feature must define purpose, data fields, lawful basis/consent where applicable, retention, export, correction, and deletion before implementation.

## Requirements for a private hosted service

- Use a supported identity provider and enforce server-side authorization; never treat hidden UI as access control.
- Require HTTPS, secure cookie/session settings, CSRF protections where applicable, and rate limiting on authentication and write endpoints.
- Validate inputs and encode outputs; apply dependency updates and secret scanning.
- Encrypt sensitive data in transit and at rest; restrict staff access and audit privileged actions.
- Define backups, restore tests, retention/deletion schedules, incident response, and breach-notification ownership.
- Review legal requirements for the actual learner population and jurisdictions before launch; do not claim FERPA, GDPR, COPPA, or other compliance without qualified review and evidence.

## AI and third-party services

Before sending learner text or progress to an AI or analytics provider, document exactly what is transmitted, retention/training settings, regional processing, consent, and a non-AI alternative. Never expose a server API key in browser code. Do not send SAP-copyrighted materials to a third party without rights to do so.
