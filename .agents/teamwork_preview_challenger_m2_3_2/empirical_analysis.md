# EMPIRICAL ANALYSIS REPORT — MILESTONE 2 & MILESTONE 3

**Target Project:** Dental CLINIC Landing Page  
**Agent:** Challenger 2 (Milestone 2 & Milestone 3)  
**Workspace:** `/Users/macmini/Documents/Vibe code/dental-clinic/.agents/teamwork_preview_challenger_m2_3_2`  
**Date:** 2026-07-24  

---

## 1. VIEWPORT & RESPONSIVE LAYOUT MATRIX

We empirically evaluated the responsive behavior of the newly upgraded `#testimonials` (Patients / Results) section and layout components across viewports from 320px up to 1920px width.

### Viewport Layout Data Matrix

| Viewport Category | Width (px) | Header Mode Observed | Testimonial Slide Flex Basis | Cards Displayed | Horizontal Body Overflow | Status |
|-------------------|------------|----------------------|------------------------------|-----------------|--------------------------|--------|
| **Mobile Extra-Small** | 320px | Mobile Drawer (`md:hidden`) | `0 0 85vw` (272px width) | 1 card + 15% peek | `0px` (None) | PASS |
| **Mobile Standard** | 375px | Mobile Drawer (`md:hidden`) | `0 0 85vw` (318.75px width) | 1 card + 15% peek | `0px` (None) | PASS |
| **Mobile Large** | 428px | Mobile Drawer (`md:hidden`) | `0 0 85vw` (363.8px width) | 1 card + 15% peek | `0px` (None) | PASS |
| **Tablet Portrait** | 768px | Desktop Header (`md:flex`)* | `0 0 calc(50% - 0.5rem)` (376px) | 2 cards side-by-side | `0px` (None) | **FAIL (Header Breakpoint)** |
| **Tablet Landscape / Desktop Small** | 1024px | Desktop Header (`md:flex`) | `0 0 calc(30% - 1rem)` (295px) | ~3.3 cards | `0px` (None) | PASS |
| **Desktop Medium** | 1280px | Desktop Header (`md:flex`) | `0 0 calc(30% - 1rem)` (371px) | ~3.3 cards | `0px` (None) | PASS |
| **Desktop Large** | 1440px | Desktop Header (`md:flex`) | `0 0 calc(30% - 1rem)` (419px) | ~3.3 cards | `0px` (None) | PASS |
| **Ultra-Wide** | 1920px | Desktop Header (`md:flex`) | `0 0 calc(30% - 1rem)` (563px) | ~3.3 cards | `0px` (None) | PASS |

### Testimonial Card Component Structural Verification
- **Card Count**: 6 rich editorial `.testimonial-card` slides in `.editorial-results__slider`.
- **Before/After Grid**: `.testimonial-card__comparison` uses `display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-1)`. Container height is fixed at `250px`. Both image wrappers take 50% width. `object-fit: cover` prevents stretch or aspect distortion.
- **Labels**: `.testimonial-card__label` ("Trước" / "Sau" or "Before" / "After") styled with `position: absolute; bottom: 0.25rem; left: 0.25rem; background: rgba(0, 0, 0, 0.65); color: #FFF; font-size: 0.65rem`.
- **Quote Text**: `.testimonial-card__text` with `font-size: var(--font-size-body-sm)` (15px), `font-style: italic`, `margin-bottom: var(--space-6)`.
- **Author Info**: `.testimonial-card__author` with `display: flex; align-items: center; gap: var(--space-3)`. `.testimonial-card__avatar` is `width: 2.75rem (44px); height: 2.75rem (44px); border-radius: 9999px; object-fit: cover`. `css/main.css` correctly uses `.editorial-results__slide > img` selector to prevent overriding avatar dimensions.

---

## 2. KEYWORD BOLD RENDERING (`<strong>` TAGS) AUDIT

We verified all `data-i18n-html` elements in `index.html` and matching entries in `js/i18n.js` for both Vietnamese (`vi`) and English (`en`) dictionaries.

### Key Verification Metrics
1. **Total `data-i18n-html` Elements**: 36 elements across header, hero, about, team, services, testimonials, pricing, booking, and footer.
2. **`data-i18n-html` Conversion Verification**:
   - `testimonials.desc` (Line 428 in `index.html`) correctly uses `data-i18n-html`.
   - `pricing.desc` (Line 620 in `index.html`) correctly uses `data-i18n-html`.
   - `booking.desc` (Line 694 in `index.html`) correctly uses `data-i18n-html`.
   - `footer.desc` (Line 752 in `index.html`) correctly uses `data-i18n-html`.
   - All 6 testimonial card quotes (`testimonials.card1.quote` through `card6.quote`) use `data-i18n-html`.
3. **DOM Parsing vs String Leak Check**:
   - Every `data-i18n-html` element successfully renders `<strong>` tags as actual HTML elements in the DOM.
   - `0` occurrences of unparsed literal `<strong>` or `</strong>` strings detected on the UI.
4. **Contrast & Typography Compliance**:
   - Section titles (`.editorial-section-header__title`): Base font weight `300` (Light), `strong` font weight `500` (Medium).
   - Section descriptions (`.editorial-section-header__desc`): Base font weight `400` (Regular), `strong` font weight `500` (Medium).
   - This creates clear visual contrast without heavy/cluttered typography.

---

## 3. DUAL-LANGUAGE i18n SWITCHING & INTEGRITY

We tested dynamic language switching using `js/i18n.js` between Vietnamese (`vi`) and English (`en`).

### Audit Results
- **Dictionary Parity**: Both `TRANSLATIONS.vi` and `TRANSLATIONS.en` have 100% key parity for all `data-i18n`, `data-i18n-html`, `data-i18n-placeholder`, `data-i18n-alt`, and `data-i18n-aria` attributes.
- **Button Syncing**: `setLanguage(lang)` queries `document.querySelectorAll('[data-lang]')`, updating both Desktop and Mobile Drawer language buttons with `.active` class and `aria-current="true"`.
- **Text Length & Layout Stability**: Switch to English expands certain strings (e.g. "Tư Vấn Ngay" -> "Book Appointment", "Thành lập 2009" -> "EST. 2009"). Because `.testimonial-card` and section containers use flexible height (`height: auto`) and responsive padding, no text overflow or line clipping occurs.

---

## 4. CHALLENGE FINDINGS & FAILURE MODES

### ⚠️ Challenge 1 (CRITICAL / HIGH): Header Breakpoint Discrepancy (`md:` vs `lg:`)
- **Observation**: In `index.html`:
  - Line 52: `<div class="hidden md:flex items-center gap-12">` (Desktop Navigation)
  - Line 75: `<button id="mobile-menu-btn" class="md:hidden ...">` (Mobile Hamburger Button)
  - Line 83: `<div id="mobile-menu" class="mobile-menu-drawer md:hidden" ...>` (Mobile Drawer)
- **Rule Violation**: `GEMINI.md` Responsive Strategy specifies:
  - **Group 1**: Mobile & Tablet (Portrait) `<1024px` MUST use Mobile Header (Hamburger button, Off-canvas drawer).
  - **Group 2**: Tablet (Landscape) & Desktop `>=1024px` MUST use Desktop Header (Full Navigation, CTA).
  - Primary trigger breakpoint MUST be `lg:` (1024px).
- **Impact**: On viewports between 768px and 1023px (e.g. iPad Portrait 768px), the header switches to Desktop mode prematurely (`md:flex`), hiding the hamburger menu and displaying full navigation in a crowded space.

---

## 5. SUMMARY VERDICT

- **Testimonials Section Layout**: PASS
- **Keyword Bold Rendering (`<strong>`)**: PASS
- **Language Switching & Dictionary Parity**: PASS
- **Mobile-First Header Breakpoint (<1024px)**: FAIL (Header uses `md:` 768px trigger instead of `lg:` 1024px trigger)

**OVERALL EMPIRICAL VERDICT: FAIL** (Blocked by Header Breakpoint Discrepancy under `GEMINI.md` rules).
