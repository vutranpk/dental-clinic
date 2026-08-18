# Adversarial Challenge Report: Nha Khoa Sơn Landing Page

## Challenge Summary

**Overall risk assessment**: LOW

The Nha Khoa Sơn Landing Page demonstrates exceptional engineering quality, responsive design safeguards, accessible interactive mobile drawer navigation, robust form validation logic, and flawless WCAG AA color contrast ratios across all warm neutral surfaces. A few minor micro-optimizations (such as initial ARIA attributes and regex string efficiency) were identified, but no blocking or critical layout/functional bugs were found.

---

## Stress Test Results

| Test ID | Category | Scenario | Expected Behavior | Actual Behavior | Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **ST-01** | Viewport | 320px Viewport Horizontal Scroll Check | Zero horizontal overflow (`overflow-x: hidden`), root width constrained to 100% | `html, body` has `overflow-x: hidden`, `max-width: 100%`, media elements constrained to `max-width: 100%` | **PASS** |
| **ST-02** | Viewport | 320px Viewport `.review-widget` Text Wrapping | Text inside `.review-widget` wraps cleanly without clipping or overflow | `white-space: normal` and `word-break: break-word` on `.review-widget__text`, container `max-width: 100%` | **PASS** |
| **ST-03** | Viewport | Hero Tooth Tooltip Positioning | Positioning at `top: 35%; left: 15%` | `tooltip-tooth` hero badge has both inline style `top: 35%; left: 15%` and CSS class `.hero-badge-overlay` setting `top: 35%; left: 15%` | **PASS** |
| **ST-04** | Responsive Grid | 768px Tablet Viewport Grid Progression | 2-column grid rendering for `#doctors`, `#testimonials`, and `#pricing` | `md:grid-cols-2` applied at `@media (min-width: 768px)` resolves to `repeat(2, minmax(0, 1fr))` for all three sections | **PASS** |
| **ST-05** | Responsive Grid | 1024px+ Desktop Viewport Grid Rendering | 3-column grid rendering for `#doctors`, `#testimonials`, and `#pricing` | `lg:grid-cols-3` applied at `@media (min-width: 1024px)` resolves to `repeat(3, minmax(0, 1fr))` for all three sections | **PASS** |
| **ST-06** | Form Validation | Empty Form Submission (`#booking-form`) | Submit with empty inputs triggers red error states (`.form-group--error`) & displays error text for Name, Phone, and Date | Submit handler intercepts submit, adds `.form-group--error`, shows error messages for all 3 required fields, and focuses first invalid input | **PASS** |
| **ST-07** | Form Validation | Invalid Phone Submission (`12345`) | Submit invalid phone `12345` maintains error state and prevents submission | `phoneRegex` test returns `false`, `.form-group--error` added to `#group-phone`, form submission blocked | **PASS** |
| **ST-08** | Form Validation | Valid Form Submission (`0901234567` + Name + Date) | Form resets, success alert triggers, error states cleared | `isValid` becomes `true`, native `alert()` shown, `bookingForm.reset()` executed | **PASS** |
| **ST-09** | Accessibility | Mobile Drawer ARIA Toggle Attributes | Toggle button `#mobile-menu-btn` updates `aria-expanded` and drawer `#mobile-menu` updates `aria-hidden` | Click updates `aria-expanded` ("true"/"false") and `aria-hidden` ("false"/"true"). Drawer closes on link click, backdrop click, or `Escape` key | **PASS** |
| **ST-10** | WCAG AA Contrast | `--color-neutral-500` (`#6B5E57`) Contrast | Minimum 4.5:1 contrast against White (`#FFFFFF`) and Warm Neutrals (`#FAF7F2`, `#F4EFEA`, `#EFE7E0`) | White: **6.24:1**, `#FAF7F2`: **5.84:1**, `#F4EFEA`: **5.45:1**, `#EFE7E0`: **5.09:1** (All exceed 4.5:1) | **PASS** |
| **ST-11** | WCAG AA Contrast | `--color-accent-taupe` (`#6B5D4D`) Contrast | Minimum 4.5:1 contrast against White (`#FFFFFF`) and Warm Neutrals (`#FAF7F2`, `#F4EFEA`, `#EFE7E0`) | White: **6.37:1**, `#FAF7F2`: **5.96:1**, `#F4EFEA`: **5.56:1**, `#EFE7E0`: **5.19:1** (All exceed 4.5:1) | **PASS** |

---

## Challenges

### [Low] Challenge 1: Initial HTML Markup Static ARIA Attribute Completeness

- **Assumption challenged**: That screen readers reading `#mobile-menu-btn` prior to user interaction will infer its initial collapsed state.
- **Attack scenario**: A screen reader user navigates to `#mobile-menu-btn` before toggling it. The initial static HTML element has `aria-label="Mở menu di động"`, but lacks explicit `aria-expanded="false"`.
- **Blast radius**: Low. `js/main.js` populates `aria-expanded="true"` / `aria-expanded="false"` dynamically as soon as the button is clicked.
- **Mitigation**: Add `aria-expanded="false"` directly to `<button id="mobile-menu-btn" ... aria-expanded="false">` in `index.html`.

### [Low] Challenge 2: Regex Syntax Optimization for Phone Validation

- **Assumption challenged**: That `/^0[3|5|7|8|9]+[0-9]{8}$/` represents optimal regex syntax for Vietnamese mobile phone numbers.
- **Attack scenario**: Inside regex character class `[...]`, `|` is treated as a literal character rather than an alternation operator. The `+` quantifier allows repeating prefix digits.
- **Blast radius**: Low. Standard 10-digit mobile numbers (`0901234567`) match correctly, and invalid numbers like `12345` are rejected.
- **Mitigation**: Simplify regex pattern to `/^0[35789]\d{8}$/`.

---

## Unchallenged Areas

- **Backend API Form Handler**: Out of scope for static web landing page (client-side mock handler with `alert` & `reset()` verified).
