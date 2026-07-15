# website

SignalMatrix AI marketing site. Static HTML/CSS/JS, no build step.

## Structure

- `assets/css/foundations.css` — design tokens (color, type ramp, spacing, radii, motion). Source of truth for all styling; use `var(--...)` only.
- `assets/css/components.css` — shared components: nav, footer, buttons, cards, hero, pricing, FAQ, forms, etc.
- `assets/css/legal-doc.css` — long-form legal document styling (TOC rail, doc typography). Used by Privacy Policy and Terms.
- `assets/js/site.js` — nav dropdown toggle, TOC scroll-spy, FAQ accordion.
- `assets/img/logo.png` — SignalMatrix AI wordmark.
- Each route is a directory with `index.html` (e.g. `privacy-policy/index.html` → `/privacy-policy/`), matching the absolute-path links used throughout the site (assumes the site is served from the domain root).

Fonts (Inter, Manrope) load from Google Fonts; icons from the Lucide CDN, pinned to v0.453.0 to match the exported design.

## Page status

- `privacy-policy/` — fully implemented from the exported Claude Design HTML.
- `index.html` (home), `about/`, `pricing/`, `contact/`, `healthcare/`, `education/`, `service/`, `product/`, `aeo-llm-visibility/`, `ai-agents/`, `ai-crm/`, `terms/` — built on the shared design system as placeholder/stub pages (no design source was provided for these yet). Replace with real designs as they're exported.
