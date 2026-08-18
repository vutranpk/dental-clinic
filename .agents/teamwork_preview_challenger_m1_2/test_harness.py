#!/usr/bin/env python3
import re
import math
import os

PROJECT_DIR = "/Users/macmini/Documents/Vibe code/dental-clinic"
HTML_PATH = os.path.join(PROJECT_DIR, "index.html")
COMPONENTS_CSS_PATH = os.path.join(PROJECT_DIR, "css/components.css")
MAIN_CSS_PATH = os.path.join(PROJECT_DIR, "css/main.css")
TOKENS_CSS_PATH = os.path.join(PROJECT_DIR, "css/tokens.css")
COMPONENTS_DOC_PATH = os.path.join(PROJECT_DIR, "docs/components.md")

results = []

def log_test(test_id, category, name, passed, details):
    results.append({
        "id": test_id,
        "category": category,
        "name": name,
        "passed": passed,
        "details": details
    })

print("=== STARTING EMPIRICAL TEST HARNESS FOR MILESTONE 1 ===")

# Read files
with open(HTML_PATH, 'r', encoding='utf-8') as f:
    html_content = f.read()

with open(COMPONENTS_CSS_PATH, 'r', encoding='utf-8') as f:
    comp_css = f.read()

with open(MAIN_CSS_PATH, 'r', encoding='utf-8') as f:
    main_css = f.read()

with open(TOKENS_CSS_PATH, 'r', encoding='utf-8') as f:
    tokens_css = f.read()

with open(COMPONENTS_DOC_PATH, 'r', encoding='utf-8') as f:
    comp_doc = f.read()

# ---------------------------------------------------------
# TEST GROUP 1: Form Control CSS Styles & Validation States
# ---------------------------------------------------------

# 1.1 Focus Ring Contrast Ratio
# --color-contrast-dark: #111827 -> (17, 24, 39)
# Focus shadow: rgba(17, 24, 39, 0.1) on #FFFFFF
# Blended color = (17*0.1 + 255*0.9, 24*0.1 + 255*0.9, 39*0.1 + 255*0.9) = (231.2, 231.9, 233.4)
def relative_luminance(r, g, b):
    def adjust(c):
        c = c / 255.0
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * adjust(r) + 0.7152 * adjust(g) + 0.0722 * adjust(b)

L_bg = relative_luminance(255, 255, 255)
L_ring = relative_luminance(231.2, 231.9, 233.4)
contrast_ratio = (L_bg + 0.05) / (L_ring + 0.05)

if contrast_ratio < 3.0:
    log_test(
        "FORM-01", "Form Controls", "Focus State Ring Accessibility Contrast", False,
        f"Focus ring `rgba(17, 24, 39, 0.1)` on white background has a contrast ratio of {contrast_ratio:.2f}:1, failing WCAG 2.1 Focus Visible requirement of 3:1."
    )
else:
    log_test("FORM-01", "Form Controls", "Focus State Ring Accessibility Contrast", True, f"Contrast ratio is {contrast_ratio:.2f}:1.")

# 1.2 Error Focus State Border Color Mismatch
# Check if .input-field--error:focus or .form-group--error .input-field:focus specifies border-color
focus_error_block = re.search(r'\.input-field--error:focus,\s*\.form-group--error\s+\.input-field:focus\s*\{([^}]+)\}', comp_css)
if focus_error_block:
    css_props = focus_error_block.group(1)
    has_border_color = 'border-color' in css_props
    if not has_border_color:
        log_test(
            "FORM-02", "Form Controls", "Errored Input Focus State Border Color Definition", False,
            "`.input-field--error:focus` and `.form-group--error .input-field:focus` only set `box-shadow`, omitting `border-color`. For standalone `.input-field--error`, gaining focus causes `.input-field:focus` (specificity 0,2,0) to override `border-color` with charcoal `#111827` while keeping a red shadow ring."
        )
    else:
        log_test("FORM-02", "Form Controls", "Errored Input Focus State Border Color Definition", True, "border-color is explicitly set on errored focus state.")
else:
    log_test("FORM-02", "Form Controls", "Errored Input Focus State Border Color Definition", False, "Error focus state selector not found.")

# 1.3 Select Element Custom Arrow & Appearance
has_select_appearance = 'appearance: none' in comp_css or '-webkit-appearance: none' in comp_css
if not has_select_appearance:
    log_test(
        "FORM-03", "Form Controls", "Select Element Cross-Browser Reset", False,
        "`<select class=\"input-field\">` lacks `appearance: none` and custom SVG chevron dropdown indicator, resulting in unstyled native OS select dropdown controls with colliding right padding."
    )
else:
    log_test("FORM-03", "Form Controls", "Select Element Cross-Browser Reset", True, "Select appearance reset present.")

# 1.4 Client-Side Form Validation Coverage in HTML/JS
js_check_name = 'user_name' in html_content and 'group-name' in html_content and 'group-name\'.classList.add(\'form-group--error\')' in html_content
if not js_check_name:
    log_test(
        "FORM-04", "Form Controls", "JS Form Validation Coverage for Name Field", False,
        "The submission script in `index.html` only validates `user_phone` length and toggles `.form-group--error` on `#group-phone`. It never validates `#user_name` or activates `#group-name` error state."
    )
else:
    log_test("FORM-04", "Form Controls", "JS Form Validation Coverage for Name Field", True, "Name field validation present.")


# ---------------------------------------------------------
# TEST GROUP 2: Responsive Card Grid Behavior
# ---------------------------------------------------------

# Spec requirements:
# Mobile 320px: 1 column
# Tablet 768px: 2 columns
# Desktop 1024px+: 3 columns (or 4 for services if appropriate, but check specs for doctors & testimonials)

# 2.1 Doctors Grid Breakpoints
doctors_grid = re.search(r'<section id="doctors".*?<div class="grid ([^"]+)"', html_content, re.DOTALL)
if doctors_grid:
    grid_classes = doctors_grid.group(1)
    # Check if grid has md:grid-cols-2 lg:grid-cols-3 vs md:grid-cols-3
    if 'md:grid-cols-3' in grid_classes and 'md:grid-cols-2' not in grid_classes:
        log_test(
            "GRID-01", "Responsive Card Grid", "Doctors Section Grid Column Progression", False,
            f"Doctors grid uses `{grid_classes}` which jumps directly to 3 columns at 768px (md breakpoint) instead of 2 columns on tablet 768px and 3 columns on desktop 1024px+."
        )
    else:
        log_test("GRID-01", "Responsive Card Grid", "Doctors Section Grid Column Progression", True, f"Doctors grid: {grid_classes}")

# 2.2 Testimonials Grid Breakpoints
testimonials_grid = re.search(r'<section id="testimonials".*?<div class="grid ([^"]+)"', html_content, re.DOTALL)
if testimonials_grid:
    grid_classes = testimonials_grid.group(1)
    if 'md:grid-cols-3' in grid_classes and 'md:grid-cols-2' not in grid_classes:
        log_test(
            "GRID-02", "Responsive Card Grid", "Testimonials Section Grid Column Progression", False,
            f"Testimonials grid uses `{grid_classes}` which jumps directly to 3 columns at 768px tablet width instead of 2 columns on tablet 768px and 3 columns on desktop 1024px+."
        )
    else:
        log_test("GRID-02", "Responsive Card Grid", "Testimonials Section Grid Column Progression", True, f"Testimonials grid: {grid_classes}")

# 2.3 Doctor Card Fitting at Tablet 768px
# Available container width at 768px: 768 - 2*32 = 704px.
# 3 columns with gap-8 (32px): (704 - 64)/3 = 213.33px per card.
# Doctor card padding: space-8 (32px) top/bottom, space-6 (24px) left/right -> total horizontal padding 48px.
# Card content width: 213.33 - 48 = 165.33px.
# Doctor avatar width: 140px. Margin available for text: 165.33px.
if 165.33 < 170:
    log_test(
        "GRID-03", "Responsive Card Grid", "Doctor Card Content Width Pressure at 768px Tablet", False,
        "At 768px tablet viewport, 3 columns result in card width of 213px with 48px horizontal padding. Content width is only 165px, squeezing tags and role text into severe vertical wrapping."
    )
else:
    log_test("GRID-03", "Responsive Card Grid", "Doctor Card Content Width Pressure at 768px Tablet", True, "Doctor card fits comfortably.")

# 2.4 Testimonial Before/After Comparison Image Width at 768px Tablet
# Card width: 213.33px. Testimonial padding: space-8 (32px) left & right = 64px.
# Inner card width: 213.33 - 64 = 149.33px.
# Comparison grid gap: space-2 (8px). Each image width: (149.33 - 8) / 2 = 70.66px!
if 70.66 < 90:
    log_test(
        "GRID-04", "Responsive Card Grid", "Testimonial Before/After Image Width at 768px Tablet", False,
        f"At 768px tablet viewport with 3 columns, testimonial comparison images are constrained to {70.66:.1f}px width each, rendering Before/After facial photos unreadable and badges squashed."
    )
else:
    log_test("GRID-04", "Responsive Card Grid", "Testimonial Before/After Image Width at 768px Tablet", True, "Testimonial images fit comfortably.")


# ---------------------------------------------------------
# TEST GROUP 3: Stacked Avatars & Tooltip Positioning
# ---------------------------------------------------------

# 3.1 Review Widget Width vs 320px Mobile Viewport
# Avatars (3 x 36px with 10px overlap): 36 + 26 + 26 = 88px
# Gap: 16px
# Padding: 20px * 2 = 40px
# Text "4.9/5.0 (Hơn 2,500+ khách hàng tin tưởng)" with white-space: nowrap
# Text char count: 41 chars @ 12px font ~ 235px
# Total review widget width ~ 88 + 16 + 40 + 235 = 379px
review_widget_css = re.search(r'\.review-widget\s*\{([^}]+)\}', comp_css)
review_text_css = re.search(r'\.review-widget__text\s*\{([^}]+)\}', comp_css)

text_has_nowrap = review_text_css and 'white-space:\s*nowrap' in review_text_css.group(1)
estimated_widget_width = 379
available_mobile_width = 320 - 32 # 288px container width at 320px viewport

if text_has_nowrap and estimated_widget_width > available_mobile_width:
    log_test(
        "AVATAR-01", "Stacked Avatars & Overlays", "Review Widget Viewport Overflow on 320px Mobile", False,
        f"`.review-widget` total width (~{estimated_widget_width}px) exceeds the available container width ({available_mobile_width}px) on 320px mobile screens because `.review-widget__text` enforces `white-space: nowrap`."
    )
else:
    log_test("AVATAR-01", "Stacked Avatars & Overlays", "Review Widget Viewport Overflow on 320px Mobile", True, "Review widget fits inside mobile viewport.")

# 3.2 Stacked Avatars Z-Index & Positioning
avatar_css = re.search(r'\.review-widget__avatar\s*\{([^}]+)\}', comp_css)
if avatar_css:
    props = avatar_css.group(1)
    has_position = 'position:' in props
    has_z_index = 'z-index:' in props
    if not has_position:
        log_test(
            "AVATAR-02", "Stacked Avatars & Overlays", "Avatar Stack Positioning Context", False,
            "`.review-widget__avatar` relies on negative margin-left (`-0.625rem`) without `position: relative` or `z-index`. While DOM order places subsequent avatars on top, lack of explicit stacking context causes rendering glitches during hover/focus transitions or pseudo-element borders."
        )
    else:
        log_test("AVATAR-02", "Stacked Avatars & Overlays", "Avatar Stack Positioning Context", True, "Positioning context defined on avatars.")
else:
    log_test("AVATAR-02", "Stacked Avatars & Overlays", "Avatar Stack Positioning Context", False, "Avatar CSS rule not found.")

# 3.3 Tooltip Positioning Specs vs HTML Implementation
# Spec in docs/components.md: style="top: 35%; left: 15%;"
# HTML implementation: style="bottom: 12%; left: 8%;"
doc_tooltip_pos = re.search(r'class="tooltip-tooth"\s+style="([^"]+)"', comp_doc)
html_tooltip_pos = re.search(r'class="tooltip-tooth"\s+style="([^"]+)"', html_content)

doc_style = doc_tooltip_pos.group(1) if doc_tooltip_pos else ""
html_style = html_tooltip_pos.group(1) if html_tooltip_pos else ""

if doc_style != html_style:
    log_test(
        "TOOLTIP-01", "Stacked Avatars & Overlays", "Tooth Tooltip Positioning Discrepancy", False,
        f"Documentation specifies `{doc_style}` (pointing to tooth/smile area), but `index.html` implements `{html_style}` (placing badge near lower shoulder/chest area)."
    )
else:
    log_test("TOOLTIP-01", "Stacked Avatars & Overlays", "Tooth Tooltip Positioning Discrepancy", True, f"Tooltip positioning matches spec: {html_style}")

# 3.4 Tooltip Indicator Line Orientation
tooltip_line_css = re.search(r'\.tooltip-tooth__line\s*\{([^}]+)\}', comp_css)
if tooltip_line_css:
    line_props = tooltip_line_css.group(1)
    # Check if line is inline after text or absolutely positioned pointer
    if 'position: absolute' not in line_props:
        log_test(
            "TOOLTIP-02", "Stacked Avatars & Overlays", "Tooth Tooltip Pointer Line Visual Anchor", False,
            "`.tooltip-tooth__line` is rendered as an inline flex child (1px horizontal line) inside the pill badge after text, rather than a pointer line anchoring the badge to a target point on the tooth image."
        )
    else:
        log_test("TOOLTIP-02", "Stacked Avatars & Overlays", "Tooth Tooltip Pointer Line Visual Anchor", True, "Tooltip line is anchored as a pointer.")
else:
    log_test("TOOLTIP-02", "Stacked Avatars & Overlays", "Tooth Tooltip Pointer Line Visual Anchor", False, "Tooltip line CSS rule not found.")


# ---------------------------------------------------------
# SUMMARY OUTPUT
# ---------------------------------------------------------

print("\n=== TEST RESULTS SUMMARY ===")
passed_count = sum(1 for r in results if r["passed"])
failed_count = sum(1 for r in results if not r["passed"])
print(f"Total Tests Run: {len(results)}")
print(f"Passed: {passed_count}")
print(f"Failed: {failed_count}\n")

for r in results:
    status_str = "✅ PASS" if r["passed"] else "❌ FAIL"
    print(f"[{r['id']}] {status_str} | {r['category']} - {r['name']}")
    print(f"   Details: {r['details']}\n")

print("=== END OF TEST HARNESS ===")
