# Learning Hub experience

## Learner journey

1. **Orient:** understand the EWM-first purpose, current sources, and how the learning plan is paced.
2. **Choose:** enter through the EWM overview, roadmap, or current lesson.
3. **Study:** read a concise concept summary, inspect the visual explainer where relevant, and open the cited SAP reference.
4. **Practice:** answer a short review prompt or reason through a warehouse scenario.
5. **Reflect:** mark/revisit topics and review locally available progress.

## Information architecture

- **Home:** resume or choose the next EWM learning action.
- **SAP learning overview:** brief functional/technical SAP context only.
- **SAP EWM:** capabilities, official references, and a clearly labeled community roadmap.
- **Roadmap:** the 12-week EWM plan and lesson links.
- **Lessons:** EWM foundations, organization/master data, inbound, outbound, warehouse execution, inventory, and monitoring.
- **Practice and progress:** self-check activities and learner-visible completion indicators.
- **Resources:** curated EWM references with source and release labels.

The root React app remains the primary application. The independently addressable static companion is in `public/ewm-learning-hub/`; it provides the separately maintained EWM-focused experience and visual overview. Until the experiences are consolidated, don't imply they share progress or settings.

## Lesson design

Each lesson should state its learning objective, explain a manageable set of concepts in original wording, connect the concept to a warehouse scenario, and link to a source that matches the described SAP product/release. Distinguish conceptual orientation from system-specific setup steps. Do not publish universal transaction-code or configuration instructions without release and system-context validation.

## Interaction expectations

- Every primary CTA has a meaningful destination and works with keyboard as well as pointer.
- External SAP/community links identify their destination and open safely.
- Lesson completion is a learning aid, not proof of competency.
- If progress is stored only in the browser, tell the learner it does not automatically sync across browsers or devices.
- Empty states and unavailable resources should offer a useful next action, not silently fail.
