# Project: Dental CLINIC (Nha Khoa Sơn) Landing Page

## Architecture
- **Tech Stack**: Vanilla HTML5, Tailwind CSS Play CDN (Custom Theme Extension), Custom CSS3 (`css/tokens.css`, `css/components.css`, `css/main.css`), Vanilla ES6 JavaScript (`js/i18n.js`, `js/scroll-sequence.js`, `js/main.js`).
- **Design Paradigm**: Editorial / Beauty Style (Warm Neutrals, High Whitespace, Roboto Condensed & Inter typography, Pill Buttons, Glassmorphism Overlays, High-Contrast Navy/White/Dark Gray elements).
- **Dual-Language i18n System**: Dynamic Client-side translation engine in `js/i18n.js` handling Vietnamese and English dictionaries with data attributes (`data-i18n`, `data-i18n-html`, `data-i18n-placeholder`, `data-i18n-alt`, `data-i18n-aria`, `[data-lang]`).
- **Component Architecture**: Strict Component-Driven Development per `GEMINI.md` and `docs/components.md`.

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| 1 | M1_Component_System_&_Tailwind | Design tokens, Tailwind CSS integration, base components (Buttons, Cards, Forms, Overlays) in CSS/HTML | none | DONE |
| 2 | M2_UI_&_Visual_Enhancements | Keyword `<strong>` highlighting across titles/desc/footer, `data-i18n-html` conversion, 6 rich `.testimonial-card` slides with patient avatars & Before/After smile photos, mobile-first spacing (`py-16 md:py-24`) | M1 | DONE |
| 3 | M3_Design_System_Documentation | Comprehensive documentation update across `docs/design.md`, `docs/components.md`, `docs/project.md`, and `PROJECT.md` | M1, M2 | DONE |
| 4 | M4_E2E_Validation | Responsive polish (Mobile-First <1024px vs >=1024px), client-side booking validation, i18n language toggle testing, accessibility & cross-browser verification | M1, M2, M3 | DONE |

## Code Layout
```
dental-clinic/
├── index.html               # Main HTML entry point with data-i18n & data-i18n-html attributes
├── css/
│   ├── main.css             # Main aggregated stylesheet
│   ├── tokens.css           # Design tokens (colors, typography, spacing variables)
│   └── components.css       # Reusable UI component styles (.testimonial-card, .editorial-service-card)
├── js/
│   ├── i18n.js              # Dual-language translation engine (VI & EN dictionaries)
│   ├── scroll-sequence.js   # Canvas hero scroll sequence controller
│   └── main.js              # Interactivity: form validation, mobile nav drawer, smooth scroll
├── assets/
│   └── images/              # Hero canvas sequence, Doctor avatars, Client photos, Icons
└── docs/                    # Design specs and project documentation
    ├── design.md            # Design system, tokens, typography scales & i18n data-attributes
    ├── components.md        # Comprehensive component library specifications & i18n architecture
    └── project.md           # Project goals, sitemap breakdown, tech stack & milestone tracker
```

## Interface Contracts & Component Specs
- `.btn-pill-black`: Pill-shaped CTA (`border-radius: 9999px`), background `#000000`, text `#FFFFFF`, icon support, smooth scale hover.
- `.btn-pill-secondary`: Pill-shaped header button (`border-radius: 9999px`), translucent border/background.
- `.lang-switcher`: Language selector with `[data-lang]` buttons (`VN` / `EN`) synced with `localStorage` and `aria-current`.
- `.glass-overlay` / `.glass-card-dark`: Translucent glassmorphism floating cards on Hero canvas.
- `.editorial-section-header`: Unified section header with `font-weight: 300` titles and `font-weight: 500` `<strong>` keyword bolds.
- `.testimonial-card`: Rich editorial patient case card with Before/After smile comparison, "Trước"/"Sau" labels, quote, patient avatar, name, and service tag.
- `#booking-form`: Form with input validation (`input-field`), custom error banners for Name and Phone.
