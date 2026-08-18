# Forensic Audit Report — Milestone 1 (M1_Component_System)

**Work Products Audited**: `css/tokens.css`, `css/components.css`, `css/main.css`, `index.html`, `docs/components.md`  
**Profile**: General Project / Strict Component-Driven Web  
**Date**: 2026-07-22  
**Auditor**: teamwork_preview_auditor_m1  
**Verdict**: 🔴 **INTEGRITY VIOLATION**

---

## 1. Executive Summary

A forensic integrity verification was conducted for Milestone 1 (Component System) of the Nha Khoa Sơn Landing Page project. The audit evaluated source files against project specifications (`GEMINI.md`, `docs/design.md`, `docs/project.md`, `docs/components.md`) and verified CSS/HTML technical validity, component modularity, and adherence to DRY principles.

While the primary design tokens in `css/tokens.css` and the fundamental UI components in `css/components.css` are genuine, visually aligned, and high-quality, the milestone **fails integrity verification** due to:
1. **Invalid CSS Syntax Defect**: Invalid property `min-h: 100vh;` in `css/main.css:212`.
2. **Systemic Non-Compliance with `GEMINI.md` DRY & Component Rules**: Over 30 occurrences of raw inline CSS (`style="..."`) in `index.html`, including 5 distinct sets of duplicated inline style patterns that circumvent component abstraction.
3. **Incomplete Component Library Documentation**: `docs/components.md` omits recurring UI elements present in `index.html` (e.g. Stat Metric counters, Contact Info badges, Section header constraint wrappers).

---

## 2. Forensic Phase Breakdown

### Phase 1 — Prohibited Patterns Check
| Check | Status | Observations |
|---|:---:|---|
| **Hardcoded Test Bypasses** | PASS | No fake test runners, pre-populated attestation files, or hardcoded PASS/FAIL assertions found. |
| **Dummy Facades / Empty Stubs** | PASS | CSS component classes in `css/components.css` contain real, functional styling rules. No empty `{}` rules. |
| **Pre-populated Artifacts** | PASS | Workspace contains no stale log or output artifacts. |

### Phase 2 — Specification & Standard Compliance
| Check | Status | Observations |
|---|:---:|---|
| **Design System Alignment (`docs/design.md`)** | PASS | Color tokens (Warm Neutrals, High Contrast Black `#000000`), Typography (`Syne`, `Poppins`, `Inter`), Pill-buttons (`radius-pill`), Glassmorphism properly declared in `css/tokens.css`. |
| **CSS Syntax & Standard Validity** | **FAIL** | Line 212 of `css/main.css` uses invalid CSS property `min-h: 100vh;` (Tailwind shorthand typo), which browser CSS parsers discard. |
| **Strict Component-Driven Architecture (`GEMINI.md`)** | **FAIL** | 32 inline `style="..."` tags in `index.html`. Multiple UI patterns duplicated inline instead of abstracted into `css/components.css`. |
| **Single Source of Truth (`docs/components.md`)** | **FAIL** | `docs/components.md` fails to document recurring UI components implemented inline in `index.html`. Undocumented modifier `.btn-pill-secondary--light` in CSS. |

---

## 3. Empirical Evidence Log

### Evidence Item 1: Invalid CSS Property Syntax in `css/main.css`
- **File**: `css/main.css`
- **Line**: 212
- **Verbatim Code**:
  ```css
  .hero-section {
    min-h: 100vh;
    padding-top: calc(80px + var(--space-8));
    padding-bottom: var(--space-16);
    background-color: var(--color-bg-main);
    position: relative;
  }
  ```
- **Analysis**: `min-h` is not a valid CSS property name. The browser ignores `min-h: 100vh;`, preventing the hero section from maintaining minimum full-height presentation on desktop viewports. Standard CSS requires `min-height: 100vh;`.

---

### Evidence Item 2: Widespread Inline Style Duplication & Circumvention of Component Architecture
- **File**: `index.html`
- **Count**: 32 inline `style="..."` attributes detected via empirical search.
- **Rule Violated**: `GEMINI.md` Section 3:
  > "DRY (Don't Repeat Yourself) Tuyệt đối: KHÔNG BAO GIỜ viết lại một đoạn UI đã xuất hiện ở nơi khác. Nếu một nút bấm (Button), một ô nhập liệu (Input), hay một thẻ thông tin (Card) được dùng lại, BẮT BUỘC phải tạo nó thành một Component độc lập."

#### Duplicated Inline Patterns Identified:
1. **Section Header Constraint Wrapper** (Repeated 3 times):
   - Lines 180, 259, 307:
     ```html
     <div class="text-center" style="max-width: 42rem; margin-left: auto; margin-right: auto;">
     ```
   - *Should be componentized*: `.section-header-center` in `css/components.css`.

2. **Metric Stat Counters** (Repeated 3 times):
   - Lines 161, 165, 169:
     ```html
     <div style="font-size: 2.25rem; font-weight: 800; font-family: var(--font-family-display);">...</div>
     ```
   - Lines 162, 166, 170:
     ```html
     <div style="font-size: 0.8125rem; color: var(--color-neutral-500); margin-top: 0.25rem;">...</div>
     ```
   - *Should be componentized*: `.stat-item__number` and `.stat-item__label` in `css/components.css`.

3. **Contact Item Icon Badges** (Repeated 2 times):
   - Lines 398, 405:
     ```html
     <div style="width: 44px; height: 44px; border-radius: 50%; background-color: var(--color-bg-alt); display: flex; align-items: center; justify-content: center; font-size: 1.25rem;">
     ```
   - *Should be componentized*: `.contact-icon-badge` in `css/components.css`.

4. **Footer Section Column Titles** (Repeated 3 times):
   - Lines 468, 478, 488:
     ```html
     <h4 style="font-size: 0.875rem; font-weight: 700; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 0.05em;">
     ```
   - *Should be componentized*: `.footer-heading` in `css/components.css`.

5. **Footer Column Link Lists** (Repeated 2 times):
   - Lines 469, 479:
     ```html
     <ul style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.8125rem;">
     ```
   - *Should be componentized*: `.footer-nav-list` in `css/components.css`.

---

### Evidence Item 3: Component Documentation Divergence (`docs/components.md`)
- **File**: `docs/components.md`
- **Defects**:
  1. Undocumented modifier in `css/components.css:88`: `.btn-pill-secondary--light` exists in code but is missing from `docs/components.md`.
  2. Recurring UI elements implemented inline (stat numbers, contact items, section wrappers) are absent from `docs/components.md`.

---

## 4. Adversarial Stress-Test Findings

1. **Viewport Stress-Test (Hero height)**:
   - On 1440px+ displays, due to `min-h: 100vh;` in `.hero-section`, the hero section shrinks below 100vh if content height is less than viewport height.
2. **Maintenance / Refactoring Risk**:
   - Changing stat counter typography or footer list spacing requires manual editing across 30+ scattered inline attributes in `index.html` instead of a single class update in `components.css`.

---

## 5. Required Remediation Checklist

To achieve a **CLEAN** verdict, the implementer must:
- [ ] Fix `min-h: 100vh;` to `min-height: 100vh;` at `css/main.css:212`.
- [ ] Extract recurring inline styles from `index.html` into CSS components:
  - Add `.section-header-center` to `css/components.css` and use in `index.html`.
  - Add `.stat-card`, `.stat-number`, `.stat-label` to `css/components.css` and replace inline styles in `index.html`.
  - Add `.contact-icon-badge` to `css/components.css` and replace inline styles in `index.html`.
  - Add `.footer-title`, `.footer-list` to `css/components.css` and replace inline styles in `index.html`.
- [ ] Document `.btn-pill-secondary--light` and newly extracted components in `docs/components.md`.
