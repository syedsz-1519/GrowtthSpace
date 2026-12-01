# Stitch source exports

These are preserved visual/source references, not runtime dependencies of either application. HTML pages are stored as `index.html`; paired screenshots are stored as `preview.png`. Where an export is byte-identical to an application runtime asset, the runtime copy is canonical and the export's preview is retained here to avoid storing duplicate source.

- `desktop/` contains desktop and general screen concepts.
- `mobile/` contains mobile-specific concepts.
- `brand/` contains identity assets.

The source directory name is retained as the containing folder name (normalized to lowercase kebab case) so an export can be traced back to the original workspace. Some early concepts may not match the current EWM-first product scope; use the current application and product documentation as the source of truth.

The SAP EWM motion explainer's canonical HTML is `public/ewm-learning-hub/assets/ewm-visual-overview.html`; its design preview remains under `desktop/sap-ewm-level-1-responsive-motion-explainer-video/`.
