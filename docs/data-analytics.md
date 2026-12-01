# Data and analytics

## Current data posture

The platform is a client-side learning aid. Some progress or preferences may be stored in browser storage by the applications, but there is no documented central learner database or analytics pipeline. Browser storage can be cleared, altered, or exposed to anyone with access to that browser profile; it is not suitable for sensitive records.

Do not add tracking pixels, session replay, or third-party analytics without an explicit product decision, privacy notice, data inventory, and review of provider retention and sharing.

## Product measurement

Prefer aggregate, low-risk measures that answer a defined product question, such as whether learners can open lessons or complete a roadmap section. Avoid collecting raw notes or detailed behavior by default. Progress completion is not a reliable measure of mastery; use formative assessments and learner feedback when evaluating educational outcomes.

## Future data contract

Before cloud sync or instructor reporting, define:

- Data owner and purpose for each field/event.
- Minimum event schema and retention window.
- Learner access, export, correction, and deletion behavior.
- Role-based access and audit requirements.
- Consent and opt-out behavior where applicable.
- Aggregation/de-identification rules and small-cohort disclosure risks.
- Backup, restore, incident response, and vendor processing.

Any analytics implementation must be opt-in where required, documented, and independently testable. Never store credentials or API keys in learner progress records.
