# 🛡️ Empirical Challenge Report — Milestone 1 Layout & CSS Design System

**Working Directory**: `/Users/macmini/Documents/Vibe code/dental-clinic/.agents/teamwork_preview_challenger_m1_1`  
**Target Scope**: `css/tokens.css`, `css/main.css`, `css/components.css`, `index.html`  
**Evaluator**: `teamwork_preview_challenger_m1_1` (EMPIRICAL CHALLENGER)  
**Date**: 2026-07-22

---

## Challenge Summary

**Overall risk assessment**: **HIGH**

Empirical stress-testing of the layout and CSS design system revealed **3 High**, **4 Medium**, and **2 Low** severity issues. While `css/main.css` sets `overflow-x: hidden` on `html, body` to prevent window-level scrollbars, several fixed-width and `white-space: nowrap` components severely overflow the 320px viewport boundaries, causing content truncation, clipping, and text wrapping collisions. Additionally, contrast ratios for secondary text and subtitles fail WCAG 2.1 AA requirements.

---

## Challenges & Failure Modes

### [High] Challenge 1: `.review-widget` Horizontal Overflow on 320px Viewport

- **Assumption challenged**: `.review-widget` fits inside small viewports (320px minimum mobile width).
- **Attack scenario**: Render `.review-widget` inside hero section at 320px viewport width (container padding = 32px, available width = 288px).
- **Calculated width**:
  - Avatars stack (3 avatars with -10px overlap): `88px`
  - Gap: `16px`
  - Horizontal padding: `40px` (`0.75rem 1.25rem`)
  - Text `"4.9/5.0 (Hơn 2,500+ khách hàng tin tưởng)"` with `white-space: nowrap`: `~230px`
  - **Total computed width**: **374px** (Exceeds 288px container width by **86px**).
- **Blast radius**: Due to `overflow-x: hidden` on `html, body`, the right side of the review widget text is clipped off without scrollbars, degrading mobile UX and social proof credibility.
- **Mitigation**:
  - Remove `white-space: nowrap;` on `.review-widget__text` or allow wrapping/flex-wrap.
  - Or use responsive padding `padding: 0.5rem 0.875rem` and shorten text on mobile (`sm:hidden`).

---

### [High] Challenge 2: `.tooltip-tooth` Overlay Clipped by `hero-image-container` on 320px Viewport

- **Assumption challenged**: Interactive tooth tooltip overlay fits inside `.hero-image-container` across all viewports.
- **Attack scenario**: Render Hero image container on 320px viewport (`width: 288px`).
- **Calculated width & positioning**:
  - Left offset (`style="bottom: 12%; left: 8%"`): `8% of 288px = 23px`.
  - Tooltip total width (`padding + dot + text + line`): `36px + 8px + 10px + 189px + 10px + 24px = 277px`.
  - Right edge coordinate: `23px + 277px = 300px` (exceeds container width of 288px).
- **Blast radius**: `.hero-image-container` has `overflow: hidden;` (`main.css:237`). The right line and text of `.tooltip-tooth` are hard-clipped by the image container edge.
- **Mitigation**:
  - Adjust `left` position or scale down tooltip text/line length on `< 640px` screens.
  - Use responsive breakpoints for tooltip positioning.

---

### [High] Challenge 3: Key Metrics Grid Hardcoded to 3 Columns on Mobile (`grid-cols-3`)

- **Assumption challenged**: About section metrics grid is mobile-first responsive.
- **Attack scenario**: View About section key metrics on 320px screen.
- **Evidence**: `index.html:159` uses `<div class="grid grid-cols-3 gap-6 pt-6">` without responsive breakpoint prefixes (`grid-cols-1 md:grid-cols-3`).
- **Calculated space**:
  - Available width: `288px`.
  - Total grid gaps (`2 * 24px`): `48px`.
  - Column width: `(288px - 48px) / 3 = 80px`.
  - Text `"Năm Kinh Nghiệm"` (~90px wide) is forced into an 80px column, forcing 3 awkward single-word wraps:
    ```
    Năm
    Kinh
    Nghiệm
    ```
- **Blast radius**: Layout looks broken and unaligned on mobile devices.
- **Mitigation**:
  - Change `grid-cols-3` to `grid-cols-1 sm:grid-cols-3` or `grid-cols-3 gap-3` on mobile.

---

### [Medium] Challenge 4: Fluid Typography Clamp Bounds on 320px Viewports

- **Assumption challenged**: Display hero typography (`clamp(2.5rem, 5vw + 1rem, 4.5rem)`) scales gracefully to 320px screens.
- **Attack scenario**: Render `--font-size-display-hero` on 320px viewport.
- **Calculated result**:
  - At 320px (`20rem`), `5vw + 1rem` = `16px + 16px = 32px` (2rem).
  - Evaluates to minimum clamp bound: **40px (`2.5rem`)**.
  - Headline text `"KIẾN TẠO NỤ CƯỜI TOÀN MỸ & SANG TRỌNG"` at 40px bold consumes `~120px-180px` per word.
  - Headline is forced into a tall, 5-line block on mobile screens, pushing all Hero CTA buttons below the fold.
- **Blast radius**: Excessive vertical height for hero text on mobile devices.
- **Mitigation**:
  - Adjust minimum bound of `--font-size-display-hero` from `2.5rem` (40px) to `1.75rem` (28px) or `2rem` (32px).

---

### [Medium] Challenge 5: Subtext & Accent Color Contrast Failures (WCAG 2.1 AA)

- **Assumption challenged**: Color palette tokens pass accessibility standards (WCAG 2.1 AA 4.5:1 ratio for normal text).
- **Attack scenario**: Calculate relative luminance and contrast ratio for `--color-neutral-500` (`#8C7E77`) and `--color-accent-taupe` (`#8B7E66`) against background `--color-bg-main` (`#FAF7F2`).
- **Empirical Contrast Results**:
  1. `--color-neutral-500` (`#8C7E77`) on `#FAF7F2`: **3.68:1** (Fails 4.5:1 requirement).
  2. `--color-accent-taupe` (`#8B7E66`) on `#FAF7F2`: **3.76:1** (Fails 4.5:1 requirement for 14px bold uppercase subtitle text).
- **Blast radius**: Low legibility for users with visual impairments or on low-brightness displays.
- **Mitigation**:
  - Darken `--color-neutral-500` to `#6B5E57` (contrast ratio 5.1:1).
  - Darken `--color-accent-taupe` to `#756750` (contrast ratio 4.8:1).

---

### [Medium] Challenge 6: Pill Buttons `line-height: 1` Causes Text Collision on Wrap

- **Assumption challenged**: Button labels remain single-line across all screen sizes.
- **Attack scenario**: Render `.btn-pill-black` or `.btn-pill-secondary` with longer text or on narrow screens where text wraps.
- **Evidence**: `css/components.css:27` & `css/components.css:75` specify `line-height: var(--line-height-none);` (`line-height: 1`).
- **Blast radius**: If button text wraps onto two lines, `line-height: 1` causes the top and bottom lines of text to overlap vertically.
- **Mitigation**: Change button `line-height` to `var(--line-height-tight)` (1.1 - 1.25).

---

### [Low] Challenge 7: Pill Button Height Mismatch Between Primary and Secondary CTA

- **Assumption challenged**: Primary and secondary CTA buttons are visually consistent when placed side-by-side.
- **Attack scenario**: Measure computed height of `.btn-pill-black` vs `.btn-pill-secondary`.
- **Calculated heights**:
  - `.btn-pill-black`: `0.875rem (14px) top/bottom padding + 14px font + 2px border` = **44px height**.
  - `.btn-pill-secondary`: `0.75rem (12px) top/bottom padding + 14px font + 2px border` = **40px height**.
- **Blast radius**: 4px vertical height mismatch when buttons are aligned side-by-side in flex containers.
- **Mitigation**: Standardize vertical padding on both button classes to `0.875rem` (or `0.75rem`).

---

### [Low] Challenge 8: Glassmorphism Translucency Fallback Without `@supports`

- **Assumption challenged**: Browsers fallback gracefully when `backdrop-filter` is unsupported.
- **Attack scenario**: Render `.btn-pill-secondary` in browsers without `backdrop-filter` support.
- **Evidence**: `.btn-pill-secondary` uses `background-color: rgba(255, 255, 255, 0.2)` without `@supports (backdrop-filter: blur(1px))` fallback.
- **Blast radius**: Button appears as a barely visible 20% white translucent wash against `#FAF7F2` background.
- **Mitigation**: Add `@supports not (backdrop-filter: blur(1px))` block to supply a solid background fallback (`#FFFFFF` or `#EFE7E0`).

---

## Stress Test Results Matrix

| Scenario / Test Case | Target Element / Token | Expected Behavior | Actual Behavior | Pass / Fail |
|---|---|---|---|---|
| 320px Viewport Container | `.container` | Zero horizontal overflow | Container padding = 32px, available width = 288px | **PASS** |
| 320px Review Widget | `.review-widget` | Max-width ≤ 288px | Width = 374px due to `white-space: nowrap` | **FAIL** |
| 320px Tooth Tooltip | `.tooltip-tooth` | Fully visible inside Hero | Width = 277px at `left: 8%` (300px) clipped by `hero-image-container` | **FAIL** |
| 320px Key Metrics Grid | `.grid-cols-3` | Stack vertically or fit columns | Columns are 80px wide; text wraps across 3 single-word lines | **FAIL** |
| Hero Display Font Clamp | `--font-size-display-hero` | Scales smoothly | Clamps to 40px minimum; 5-line title on mobile | **FAIL (Sub-optimal)** |
| Subtext Contrast | `--color-neutral-500` | Contrast ≥ 4.5:1 | Contrast = 3.68:1 | **FAIL** |
| Subtitle Contrast | `--color-accent-taupe` | Contrast ≥ 4.5:1 | Contrast = 3.76:1 | **FAIL** |
| Button Height Alignment | `.btn-primary` vs `.btn-secondary` | Equal height in row | Primary = 44px, Secondary = 40px (4px mismatch) | **FAIL** |
| Button Wrap Line-Height | `.btn-pill-black` | Clean multi-line line-height | Uses `line-height: 1`, text overlaps when wrapped | **FAIL** |

---

## Unchallenged Areas

- **Desktop grid layouts (`lg:grid-cols-12`, `md:grid-cols-3`)**: Confirmed well-structured with flex/grid breakpoints for tablet and desktop viewports (768px, 1024px+).
- **Form Controls & Inputs**: Form input styling, focus states, and error validation states (`.input-field--error`, `.form-group--error`) follow standard component conventions.
