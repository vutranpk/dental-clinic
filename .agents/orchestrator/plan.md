# Master Orchestration Plan: Nha Khoa Sơn UI & Content Refinement (Iteration 2)

## Strategic Objective
Refine the UI, content, and design documentation for Nha Khoa Sơn Landing Page with 100% adherence to GEMINI.md user rules, design specs in docs/, and acceptance criteria in ORIGINAL_REQUEST.md.

## Execution Topology
We follow the **Project Orchestration Pattern**:

1. **Milestone 1: Content & Dual-Language Support (R1)**
   - Objective: Full dual-language support (Vietnamese default + English). Language toggle allows seamless switching. Professional, authentic content across all sections.
   - Implementation: JS-based dictionary/i18n translation system (or data-i18n attributes with language switcher state management).
   - Explorer: Analyze existing text nodes in `index.html` and design optimal dual-language architecture.
   - Worker: Implement dual-language dictionary in JS/JSON, data-i18n bindings in `index.html`, and language switcher toggle behavior in `js/main.js`.
   - Reviewer: Verify complete translation coverage (no missing keys, authentic professional tone in both VN and EN).
   - Challenger: Test switching toggles on desktop & mobile navigation, state persistence, layout reflow.
   - Auditor: Verify integrity of implementation (no hardcoded pseudo-translations, clean code structure).

2. **Milestone 2: UI & Visual Enhancements (R2)**
   - Objective: Enhance Testimonials section with more patient images (Before/After & patient avatars). Add `<strong>` tags to captivating keywords across Hero title, section titles, subtitles, and footer description. Conduct visual polish review for high aesthetic quality.
   - Explorer: Identify all section titles, subtitles, footer description, and Hero title text for keyword highlighting (`<strong>` tags). Map out patient image integration in Testimonials section.
   - Worker: Implement `<strong>` tags on key impactful terms across titles/subtitles/footer/hero, add additional high quality patient images to Testimonials section, and polish visual styling.
   - Reviewer: Verify mobile & desktop rendering, font-weight styling for `<strong>` elements, image loading & responsiveness, high aesthetic quality.
   - Challenger: Check layout integrity, touch targets, and visual rhythm across breakpoints (<1024px mobile and >=1024px desktop).
   - Auditor: Audit code integrity.

3. **Milestone 3: Design System Documentation Update (R3)**
   - Objective: Fully update `docs/design.md`, `docs/components.md`, and `docs/project.md` to accurately reflect design tokens, components, Tailwind migration, typography scales, dual-language attributes, and layout rules.
   - Explorer: Review current codebase styling (Tailwind CSS CDN + custom components CSS), typography scales (Roboto Condensed & Inter), color tokens (`#1D314E`, `#313131`, `#8F8F8F`, `#FFFFFF`, `#F9FAFB`), and document discrepancies.
   - Worker: Update `docs/design.md`, `docs/components.md`, and `docs/project.md` to perfectly match the updated codebase.
   - Reviewer: Check documentation clarity, completeness, and alignment with actual codebase implementation.
   - Challenger: Verify all documented code snippets match actual HTML/CSS/JS usage.
   - Auditor: Audit documentation integrity.

4. **Milestone 4: End-to-End Verification & Victory Audit**
   - Objective: Comprehensive E2E testing of language toggling, responsive layouts, form validation, visual aesthetics, and documentation consistency.
   - Reviewer & Challenger: Conduct full system checks.
   - Forensic Auditor: Perform final Victory Audit.

## Integrity & Quality Gating
Every milestone MUST pass:
1. Syntax & functionality verification.
2. Reviewer approval (2 independent reviewers).
3. Challenger empirical verification (2 independent challengers).
4. Forensic Auditor CLEAN verdict (1 auditor - BINARY VETO).
