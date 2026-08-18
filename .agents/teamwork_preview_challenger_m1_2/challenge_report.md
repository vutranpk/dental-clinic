# Adversarial Challenge Report — Milestone 1 Component Integrity & Form Controls

**Agent**: `teamwork_preview_challenger_m1_2`  
**Date**: 2026-07-22  
**Target Project**: Landing Page Nha Khoa Sơn (`/Users/macmini/Documents/Vibe code/dental-clinic`)  

---

## Challenge Summary

**Overall risk assessment**: **HIGH**

Empirical stress-testing of Milestone 1 components revealed **8 confirmed bugs and failure modes** spanning form control states, responsive layout grid breakpoints, and overlay widget rendering. These flaws compromise accessibility standards (WCAG 2.1 Focus Visible failure), cause mobile viewport horizontal overflow on 320px screens, squeeze tablet grid contents at 768px, and result in visual feedback misalignments on form interaction.

---

## Challenges

### [High] Challenge 1: Errored Form Input Focus State Border Color Overridden by Selector Specificity

- **Assumption challenged**: Focus states on errored input fields (`.input-field--error`) maintain red error borders when focused.
- **Attack scenario**: User focuses an input element that has class `.input-field--error`.
- **Empirical observation**:
  - `css/components.css` line 515: `.input-field:focus` has CSS specificity `(0, 2, 0)`. It sets `border-color: var(--color-neutral-900)` (`#111827`).
  - `css/components.css` line 520: `.input-field--error` has CSS specificity `(0, 1, 0)`.
  - `css/components.css` line 526: `.input-field--error:focus` sets `box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.15)` but **omits** `border-color`.
  - Because specificity `(0, 2, 0)` > `(0, 1, 0)`, when `.input-field--error` is focused, `border-color` turns **dark charcoal (#111827)** while the shadow ring remains a faint red tint (`rgba(220,38,38,0.15)`).
- **Blast radius**: Visual confusion for users correcting form input errors; field appears valid (dark border) despite error state.
- **Mitigation**: Add `border-color: var(--color-error);` explicitly inside `.input-field--error:focus, .form-group--error .input-field:focus`.

---

### [High] Challenge 2: Focus State Ring Fails WCAG 2.1 Minimum Contrast Ratio (3:1)

- **Assumption challenged**: The custom focus ring `box-shadow: 0 0 0 3px rgba(17, 24, 39, 0.1)` on `.input-field:focus` provides sufficient visual indicator for focused controls.
- **Attack scenario**: User navigates the form using keyboard `Tab` key or visual inspection on standard or low-contrast displays.
- **Empirical observation**:
  - `css/components.css` line 508 sets `outline: none;`.
  - `css/components.css` line 517 sets `box-shadow: 0 0 0 3px rgba(17, 24, 39, 0.1);`.
  - Blending 10% opacity `#111827` over pure white `#FFFFFF` yields `#E7E7E9`.
  - Relative luminance calculation: $L_{\text{bg}} = 1.0$, $L_{\text{ring}} = 0.806$.
  - Contrast ratio: $(1.0 + 0.05) / (0.806 + 0.05) = \mathbf{1.22:1}$.
  - WCAG 2.1 SC 2.4.11 / 1.4.11 requires a minimum contrast ratio of **3:1**.
- **Blast radius**: Complete focus invisibility for keyboard navigators and low-vision users.
- **Mitigation**: Increase focus ring shadow opacity to `rgba(17, 24, 39, 0.35)` or higher, or retain a styled outline `2px solid var(--color-contrast-black)` with `outline-offset: 2px`.

---

### [Medium] Challenge 3: `<select>` Control Missing Cross-Browser Reset & Custom Arrow Styling

- **Assumption challenged**: `<select class="input-field">` displays consistently across browsers alongside text inputs.
- **Attack scenario**: Viewing the booking form dropdown on macOS Safari / Chrome.
- **Empirical observation**:
  - `css/components.css` line 498 applies `padding: 0.875rem 1.125rem` to `.input-field`.
  - `components.css` does NOT include `appearance: none;` or `-webkit-appearance: none;`.
  - No custom dropdown SVG indicator is provided.
  - Native OS select controls render OS native arrows over the right padding area, causing option text like `"Tẩy Trắng Răng Concierge"` to collide directly with the native arrow.
- **Blast radius**: Text overlap and inconsistent visual hierarchy in form controls.
- **Mitigation**: Add `appearance: none; -webkit-appearance: none;` to `.input-field` for `select` elements and provide a custom SVG background arrow with right padding.

---

### [Medium] Challenge 4: Client-Side JS Form Validation Excludes Name Field Error State

- **Assumption challenged**: Submitting an incomplete form highlights invalid fields with `.form-group--error`.
- **Attack scenario**: User submits the booking form with empty inputs or invalid entries.
- **Empirical observation**:
  - `index.html` lines 521–538: JS submit handler only checks `user_phone` and toggles `.form-group--error` on `#group-phone`.
  - `#group-name` (`user_name`) is never validated in JS.
  - As a result, `.form-error` ("Vui lòng nhập họ và tên của bạn.") inside `#group-name` is unreachable via JS validation.
  - HTML5 native `required` attribute triggers default browser tooltips rather than design-system error styling (`.form-group--error`).
- **Blast radius**: Inconsistent form validation UI; custom error messages fail to display for name input.
- **Mitigation**: Add JS validation for `user_name` in submit handler and add `novalidate` to `<form>` if custom validation UI is desired.

---

### [High] Challenge 5: Responsive Card Grid Skipping 2-Column Layout on Tablet (768px)

- **Assumption challenged**: Card grids adhere to design spec: 1 column on mobile 320px, 2 columns on tablet 768px, 3 columns on desktop 1024px+.
- **Attack scenario**: Viewing `#doctors` or `#testimonials` sections on tablet screens (768px–1023px, e.g. iPad portrait).
- **Empirical observation**:
  - `index.html` lines 264 & 312 use class `grid grid-cols-1 md:grid-cols-3 gap-8`.
  - Breakpoint `md:` in `css/main.css` line 133 triggers at `768px`.
  - At 768px, the layout jumps directly from **1 column to 3 columns**, completely skipping 2 columns.
- **Blast radius**: Layout violation of specification; severe content squeezing on tablet devices.
- **Mitigation**: Change grid classes to `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` for `#doctors` and `#testimonials`.

---

### [High] Challenge 6: Severe Card Content Squeezing & Image Distortion at 768px Tablet Viewport

- **Assumption challenged**: Card contents fit comfortably within 3-column layout at 768px.
- **Attack scenario**: View `#doctors` and `#testimonials` at 768px resolution.
- **Empirical calculation**:
  - Viewport: **768px**. Container padding: ~**61px** total. Container width: **706px**.
  - 3 columns with `gap-8` (32px): Card width = `(706 - 64) / 3 = \mathbf{214px}`.
  - Doctor card inner width (minus 48px padding): **166px**. Avatar width is 148px (including border), leaving only **9px** margin. Specialty tags stack awkwardly vertically.
  - Testimonial card inner width (minus 64px padding): **150px**. Comparison grid (2 columns, 8px gap) forces each Before/After image to **71px** width.
- **Blast radius**: Unreadable Before/After facial photos, overlapping badges, broken card height alignment.
- **Mitigation**: Enforce 2 columns (`md:grid-cols-2`) between 768px and 1023px.

---

### [High] Challenge 7: `.review-widget` Horizontally Overflows 320px Mobile Viewport

- **Assumption challenged**: `.review-widget` fits within small mobile viewports without causing overflow.
- **Attack scenario**: Load Hero section on 320px screen (iPhone SE / small mobile).
- **Empirical calculation**:
  - 320px viewport container width = **288px** (320px - 32px padding).
  - `.review-widget`:
    - Avatars (3 x 36px with 10px overlap): **88px**.
    - Gap: **16px**.
    - Info text (`white-space: nowrap`): `"4.9/5.0 (Hơn 2,500+ khách hàng tin tưởng)"` ~ **242px**.
    - Widget padding: **40px**.
    - **Total calculated width**: **386px**.
  - `386px > 288px`, causing **98px horizontal overflow** beyond the viewport boundary.
- **Blast radius**: Element clipping, broken hero alignment on mobile.
- **Mitigation**: Remove `white-space: nowrap` on `.review-widget__text` or allow wrap/stacking on mobile screens under 480px.

---

### [Low] Challenge 8: Tooth Tooltip Positioning & Pointer Line Disconnections

- **Assumption challenged**: `.tooltip-tooth` overlay badge is correctly positioned relative to the target smile image and pointer line points to tooth.
- **Attack scenario**: Comparing `docs/components.md` spec vs `index.html` implementation.
- **Empirical observation**:
  - Spec in `docs/components.md` line 48: `style="top: 35%; left: 15%;"`.
  - Implementation in `index.html` line 124: `style="bottom: 12%; left: 8%;"`.
  - At `bottom: 12%; left: 8%`, the badge sits near the lower chest/shoulder of the photo.
  - `.tooltip-tooth__line` is rendered as an inline 24px horizontal gradient line inside the badge container rather than an external pointing tail anchored to the smile area.
- **Blast radius**: Visual mismatch between annotation badge position and actual smile feature.
- **Mitigation**: Restore `top: 35%; left: 15%` inline style as documented, and position line as an absolute pointer anchor.

---

## Stress Test Results

| Scenario / Target | Expected Behavior | Actual Behavior | Pass/Fail |
|---|---|---|---|
| Focus Errored Input (`.input-field--error:focus`) | Red border (`#DC2626`) retained | Border turns charcoal (`#111827`), ring is faint red | ❌ **FAIL** |
| Keyboard Focus Visibility (`.input-field:focus`) | Focus ring contrast ratio $\ge 3.0:1$ | Contrast ratio is **1.22:1** (fails WCAG 2.1) | ❌ **FAIL** |
| Select Control Dropdown Padding | Custom arrow, clean text padding | OS native arrow overlaps text | ❌ **FAIL** |
| JS Validation (`#group-name`) | Displays `.form-error` on submit | Unchecked in JS; error text unreachable | ❌ **FAIL** |
| Doctors Grid on 768px Tablet | 2 columns (`md:grid-cols-2`) | 3 columns (`md:grid-cols-3`) | ❌ **FAIL** |
| Testimonials Grid on 768px Tablet | 2 columns (`md:grid-cols-2`) | 3 columns (`md:grid-cols-3`) | ❌ **FAIL** |
| Testimonial Image Width at 768px | Accessible image dimensions | Images squeezed to **71px** width | ❌ **FAIL** |
| `.review-widget` on 320px Mobile | Fits inside 288px container | Width **386px** (overflows by **98px**) | ❌ **FAIL** |
| Tooltip Position in Hero | Placed at `top: 35%; left: 15%` | Placed at `bottom: 12%; left: 8%` | ❌ **FAIL** |

---

## Unchallenged Areas

- **Backend API Form Handler**: Out of scope (Static HTML page).
- **CSS Grid support in Legacy Browsers (IE11)**: Out of scope (Targeting modern browsers).
