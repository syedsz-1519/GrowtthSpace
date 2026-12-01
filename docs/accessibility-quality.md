# Accessibility and quality plan

## Accessibility target

Target WCAG 2.2 AA for the learner-facing application. This is a goal, not a statement of conformance; conformance requires systematic testing and remediation.

### Required interaction behavior

- All navigation, cards that act as controls, lesson actions, dialogs, and forms work by keyboard.
- Focus is visible, follows a logical order, and returns appropriately after dialogs close.
- Headings and landmarks describe page structure; controls have programmatic names and useful states.
- Text and interactive-state contrast meet the target; color is not the only signal for progress or status.
- Layout works with zoom and narrow viewports without clipped essential content.
- Motion can be paused or avoided where it is nonessential; respect reduced-motion preferences.
- External links and error/empty states are understandable without relying on icons alone.

## Validation strategy

For each release, combine automated checks (where configured) with manual keyboard, screen-reader, zoom/reflow, and contrast review. Test both the root React experience and the standalone static companion; one surface passing does not prove the other passes.

## Functional regression checks

- Open overview, roadmap, resource, and lesson destinations from their visible CTAs.
- Confirm EWM lesson content and SAP Help references are available.
- Confirm the community roadmap is labeled as non-official.
- Confirm the visual explainer loads from the deployed subpath.
- Verify local progress behavior and explain its storage/synchronization limits.
- Confirm non-EWM areas remain brief orientation rather than expanded curricula.

## Current test tooling

The current root package exposes a TypeScript check and Vite production build. No dedicated unit or browser-test command is established in the package scripts at the time of writing. Add a test runner only with an agreed scope and maintainable coverage plan.
