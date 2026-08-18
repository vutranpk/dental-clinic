# Worker Task: Zero Inline Styles Remediation

## Objective
Extract all 22 inline `style="..."` attributes out of `index.html` into Tailwind utility classes or custom CSS classes in `css/main.css` / `css/components.css`. Ensure `index.html` contains ZERO `style="..."` attributes.

## Instructions
1. Inspect `index.html` for all `style="..."` occurrences.
2. The Victory Audit Report flagged 22 inline `style="..."` attributes in `index.html` (Lines 85, 86, 87, 88, 89, 103, 104, 107, 109, 116, 117, 162, 194, 219, 224, 248, 274, 335, 360, 419, 445, 611).
3. Replace all inline style attributes with clean Tailwind utility classes or custom CSS classes in `css/main.css` or `css/components.css`.
4. Verify that `grep -n "style=" index.html` returns 0 results for inline style attributes (make sure not to match `<style>` tags or JS property names if any, but specifically HTML `style="..."` attributes).
5. Ensure visual layout, typography, colors, sticky behavior, grayscale filter, and responsive behavior remain 100% intact and pixel-perfect.
6. Record all changes and verification in `.agents/teamwork_preview_worker_zero_inline_styles/handoff.md`.
