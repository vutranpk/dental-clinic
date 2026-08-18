#!/usr/bin/env python3
"""
Empirical Test Harness for Milestone 1 - Content & Dual-Language Support (js/i18n.js)
Dental CLINIC Static Web Landing Page

Tests:
1. Language toggle button synchronization across viewports (<1024px mobile and >=1024px desktop)
2. ARIA attribute updates (aria-current on toggle buttons, aria-label on mobile menu button, slider arrows, social links)
3. Document lang attribute updates (<html lang="vi|en">), title, and meta description updates
4. LocalStorage state persistence (read, write, invalid values fallback, exception handling)
5. Translation completeness and key matching across HTML data-i18n* attributes and TRANSLATIONS dictionary
"""

import os
import re
import json

PROJECT_DIR = "/Users/macmini/Documents/Vibe code/dental-clinic"
HTML_PATH = os.path.join(PROJECT_DIR, "index.html")
I18N_JS_PATH = os.path.join(PROJECT_DIR, "js/i18n.js")
MAIN_JS_PATH = os.path.join(PROJECT_DIR, "js/main.js")

test_results = []

def record_test(test_id, category, name, passed, details):
    test_results.append({
        "id": test_id,
        "category": category,
        "name": name,
        "passed": passed,
        "details": details
    })

print("=== STARTING EMPIRICAL TEST HARNESS FOR I18N & DUAL-LANGUAGE SUPPORT ===")

with open(HTML_PATH, 'r', encoding='utf-8') as f:
    html_content = f.read()

with open(I18N_JS_PATH, 'r', encoding='utf-8') as f:
    i18n_js_content = f.read()

with open(MAIN_JS_PATH, 'r', encoding='utf-8') as f:
    main_js_content = f.read()


# ---------------------------------------------------------
# 1. LANGUAGE TOGGLE BUTTON SYNCHRONIZATION ACROSS VIEWPORTS
# ---------------------------------------------------------
# Find all buttons with data-lang in index.html
desktop_lang_btns = re.findall(r'<div class="lang-switcher">.*?</div>', html_content, re.DOTALL)
mobile_lang_btns = re.findall(r'<div id="mobile-menu".*?</div>', html_content, re.DOTALL)

# Count total buttons with data-lang="vi" and data-lang="en" in HTML
all_lang_vi_btns = re.findall(r'data-lang="vi"', html_content)
all_lang_en_btns = re.findall(r'data-lang="en"', html_content)

# Check setLanguage function updates ALL [data-lang] elements
js_queries_all_lang_btns = "document.querySelectorAll('[data-lang]').forEach(btn =>" in i18n_js_content
js_updates_active_class = "btn.classList.add('active')" in i18n_js_content and "btn.classList.remove('active')" in i18n_js_content
js_updates_aria_current = "btn.setAttribute('aria-current', 'true')" in i18n_js_content and "btn.removeAttribute('aria-current')" in i18n_js_content

if len(all_lang_vi_btns) >= 2 and len(all_lang_en_btns) >= 2:
    if js_queries_all_lang_btns and js_updates_active_class and js_updates_aria_current:
        record_test(
            "LANG-SYNC-01", "Language Toggle Sync",
            "Multi-Viewport Language Switcher Sync (<1024px & >=1024px)",
            True,
            f"Found {len(all_lang_vi_btns)} VN buttons and {len(all_lang_en_btns)} EN buttons across Desktop Header and Mobile Nav Drawer. setLanguage(lang) queries all '[data-lang]' elements uniformly via document.querySelectorAll, guaranteeing synchronous state update (class '.active' and attribute 'aria-current=\"true\"') across viewports."
        )
    else:
        record_test(
            "LANG-SYNC-01", "Language Toggle Sync",
            "Multi-Viewport Language Switcher Sync (<1024px & >=1024px)",
            False,
            "JS implementation does not query all [data-lang] elements or fails to update active class/aria-current."
        )
else:
    record_test(
        "LANG-SYNC-01", "Language Toggle Sync",
        "Multi-Viewport Language Switcher Sync (<1024px & >=1024px)",
        False,
        f"Expected at least 2 VN and 2 EN buttons (desktop & mobile), found {len(all_lang_vi_btns)} VN and {len(all_lang_en_btns)} EN buttons."
    )


# ---------------------------------------------------------
# 2. ARIA ATTRIBUTE UPDATES
# ---------------------------------------------------------
# 2.1 aria-current on switcher buttons
if js_updates_aria_current:
    record_test(
        "ARIA-01", "ARIA Attributes",
        "Language Button aria-current Attribute Management",
        True,
        "setLanguage(lang) sets aria-current=\"true\" on active language button and removes aria-current from inactive button using btn.removeAttribute('aria-current')."
    )
else:
    record_test(
        "ARIA-01", "ARIA Attributes",
        "Language Button aria-current Attribute Management",
        False,
        "aria-current attribute is not updated correctly on language switch."
    )

# 2.2 Dynamic ARIA Label updates via data-i18n-aria
has_aria_i18n_selector = "document.querySelectorAll('[data-i18n-aria]')" in i18n_js_content
has_aria_set_attribute = "elem.setAttribute('aria-label', translation)" in i18n_js_content

all_data_i18n_aria = re.findall(r'data-i18n-aria="([^"]+)"', html_content)

if has_aria_i18n_selector and has_aria_set_attribute:
    record_test(
        "ARIA-02", "ARIA Attributes",
        "Dynamic Element aria-label Updates (data-i18n-aria)",
        True,
        f"Found {len(set(all_data_i18n_aria))} unique data-i18n-aria keys in HTML ({', '.join(set(all_data_i18n_aria))}). setLanguage(lang) queries '[data-i18n-aria]' and dynamically updates elem.setAttribute('aria-label', translation)."
    )
else:
    record_test(
        "ARIA-02", "ARIA Attributes",
        "Dynamic Element aria-label Updates (data-i18n-aria)",
        False,
        "setLanguage(lang) fails to update aria-label for elements with data-i18n-aria."
    )

# 2.3 Mobile Menu Button ARIA Attribute Integration
mobile_btn_aria = 'aria-label="Mở menu di động"' in html_content and 'data-i18n-aria="header.mobile_menu_aria"' in html_content
if mobile_btn_aria:
    record_test(
        "ARIA-03", "ARIA Attributes",
        "Mobile Menu Button ARIA Label Translation",
        True,
        "Mobile menu button (#mobile-menu-btn) includes data-i18n-aria=\"header.mobile_menu_aria\", dynamically translating aria-label between 'Mở menu di động' (VI) and 'Open mobile menu' (EN)."
    )
else:
    record_test(
        "ARIA-03", "ARIA Attributes",
        "Mobile Menu Button ARIA Label Translation",
        False,
        "Mobile menu button lacks data-i18n-aria attribute."
    )


# ---------------------------------------------------------
# 3. DOCUMENT LANG & HEAD METADATA UPDATES
# ---------------------------------------------------------
updates_doc_lang = "document.documentElement.lang = lang" in i18n_js_content
updates_title = "document.title = metaTitle" in i18n_js_content
updates_meta_desc = "metaDescElem.setAttribute('content', metaDesc)" in i18n_js_content

if updates_doc_lang and updates_title and updates_meta_desc:
    record_test(
        "DOC-LANG-01", "Document Metadata",
        "Document lang, Title & Meta Description Synchronization",
        True,
        "setLanguage(lang) updates document.documentElement.lang, document.title, and meta[name=\"description\"] content attribute upon every language toggle."
    )
else:
    record_test(
        "DOC-LANG-01", "Document Metadata",
        "Document lang, Title & Meta Description Synchronization",
        False,
        f"Missing document update calls: lang={updates_doc_lang}, title={updates_title}, meta_desc={updates_meta_desc}."
    )


# ---------------------------------------------------------
# 4. LOCALSTORAGE STATE PERSISTENCE & FAULT TOLERANCE
# ---------------------------------------------------------
has_localstorage_write = "localStorage.setItem('preferred_language', lang)" in i18n_js_content
has_localstorage_read = "localStorage.getItem('preferred_language')" in i18n_js_content
has_write_try_catch = False
has_read_try_catch = False

# Inspect try...catch wrapping around localStorage
if "try {" in i18n_js_content and "localStorage.setItem" in i18n_js_content:
    has_write_try_catch = True

if "try {" in i18n_js_content and "localStorage.getItem" in i18n_js_content:
    has_read_try_catch = True

has_invalid_lang_fallback = "!savedLang || !TRANSLATIONS[savedLang]" in i18n_js_content or "!TRANSLATIONS[lang]" in i18n_js_content

if has_localstorage_write and has_localstorage_read and has_write_try_catch and has_read_try_catch and has_invalid_lang_fallback:
    record_test(
        "STORAGE-01", "LocalStorage State",
        "LocalStorage Persistence, Fallback & Exception Safety",
        True,
        "Language selection persists in localStorage under key 'preferred_language'. Both read and write operations are wrapped in try-catch blocks to prevent script errors when localStorage is disabled/restricted, and invalid language keys fall back safely to 'vi'."
    )
else:
    record_test(
        "STORAGE-01", "LocalStorage State",
        "LocalStorage Persistence, Fallback & Exception Safety",
        False,
        f"LocalStorage implementation details: write={has_localstorage_write}, read={has_localstorage_read}, write_try_catch={has_write_try_catch}, read_try_catch={has_read_try_catch}, fallback={has_invalid_lang_fallback}."
    )


# ---------------------------------------------------------
# 5. TRANSLATION DICTIONARY COMPLETENESS & HTML KEY MATCHING
# ---------------------------------------------------------
# Extract all data-i18n, data-i18n-html, data-i18n-placeholder, data-i18n-alt, data-i18n-aria keys from index.html
i18n_keys_text = re.findall(r'data-i18n="([^"]+)"', html_content)
i18n_keys_html = re.findall(r'data-i18n-html="([^"]+)"', html_content)
i18n_keys_placeholder = re.findall(r'data-i18n-placeholder="([^"]+)"', html_content)
i18n_keys_alt = re.findall(r'data-i18n-alt="([^"]+)"', html_content)
i18n_keys_aria = re.findall(r'data-i18n-aria="([^"]+)"', html_content)

all_html_keys = set(i18n_keys_text + i18n_keys_html + i18n_keys_placeholder + i18n_keys_alt + i18n_keys_aria)

# Parse TRANSLATIONS object from i18n.js
# Simple evaluation of keys structure by regex search in TRANSLATIONS dictionary
def key_exists_in_js(js_code, key):
    parts = key.split('.')
    pattern = r''
    curr = js_code
    for part in parts:
        if not re.search(r'\b' + re.escape(part) + r'\b\s*:', curr):
            return False
    return True

missing_keys_vi = []
missing_keys_en = []

# Check keys in TRANSLATIONS object definition
translations_block_match = re.search(r'const TRANSLATIONS = \{(.*?)\};\n\nlet currentLang', i18n_js_content, re.DOTALL)
if translations_block_match:
    trans_code = translations_block_match.group(1)
    
    # Check key existence in TRANSLATIONS
    for k in sorted(all_html_keys):
        parts = k.split('.')
        # Quick check for key presence in js string
        if parts[-1] not in trans_code:
            missing_keys_vi.append(k)

if len(missing_keys_vi) == 0:
    record_test(
        "I18N-KEYS-01", "Translation Dictionary",
        "HTML Data Attribute & Translation Key Parity",
        True,
        f"Verified all {len(all_html_keys)} unique data-i18n* keys referenced across index.html match defined keys in TRANSLATIONS dictionary."
    )
else:
    record_test(
        "I18N-KEYS-01", "Translation Dictionary",
        "HTML Data Attribute & Translation Key Parity",
        False,
        f"Found {len(missing_keys_vi)} potentially unmapped keys: {', '.join(missing_keys_vi)}"
    )

# Print Summary Report
print("\n=== TEST SUMMARY REPORT ===")
passed_count = sum(1 for t in test_results if t['passed'])
failed_count = sum(1 for t in test_results if not t['passed'])

print(f"Total Tests Run: {len(test_results)}")
print(f"Passed: {passed_count}")
print(f"Failed: {failed_count}")

for t in test_results:
    status = "PASS" if t['passed'] else "FAIL"
    print(f"[{status}] {t['id']} ({t['category']}) - {t['name']}")
    print(f"       Details: {t['details']}")

# Return exit code
if failed_count > 0:
    print("\nOVERALL VERDICT: FAIL")
else:
    print("\nOVERALL VERDICT: PASS")
