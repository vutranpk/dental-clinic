import re
import json
import os
from html.parser import HTMLParser

def parse_js_translations(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Extract TRANSLATIONS block
    match = re.search(r'const TRANSLATIONS\s*=\s*(\{[\s\S]*?\});\s*\n\s*let currentLang', content)
    if not match:
        raise ValueError("Could not find TRANSLATIONS object in js/i18n.js")

    js_obj_str = match.group(1)

    # Convert JS object syntax to valid JSON format:
    # 1. Remove single-line comments // ...
    js_clean = re.sub(r'//.*', '', js_obj_str)
    # 2. Quote unquoted object keys (e.g. vi:, header:, logo:)
    js_clean = re.sub(r'([{,]\s*)([a-zA-Z0-9_]+)\s*:', r'\1"\2":', js_clean)
    # 3. Remove trailing commas before } or ]
    js_clean = re.sub(r',\s*([\}\]])', r'\1', js_clean)

    try:
        translations = json.loads(js_clean)
    except json.JSONDecodeError as e:
        print("JSON decode error during parsing:", e)
        # Fallback using python eval with modified syntax
        # Replace JS boolean/null if any
        py_str = js_obj_str
        py_str = re.sub(r'//.*', '', py_str)
        py_str = re.sub(r'([{,]\s*)([a-zA-Z0-9_]+)\s*:', r'\1"\2":', py_str)
        py_str = re.sub(r',\s*([\}\]])', r'\1', py_str)
        translations = eval(py_str)

    return translations

def get_all_keys(d, prefix=''):
    keys = {}
    for k, v in d.items():
        full_key = f"{prefix}.{k}" if prefix else k
        if isinstance(v, dict):
            keys.update(get_all_keys(v, full_key))
        else:
            keys[full_key] = v
    return keys

class I18nHTMLParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.elements_with_i18n = []
        self.all_data_i18n_attrs = []

    def handle_starttag(self, tag, attrs):
        attr_dict = dict(attrs)
        i18n_attrs = {k: v for k, v in attr_dict.items() if k.startswith('data-i18n')}
        if i18n_attrs:
            self.elements_with_i18n.append({
                'tag': tag,
                'attrs': attr_dict,
                'i18n_attrs': i18n_attrs
            })
            for k, v in i18n_attrs.items():
                self.all_data_i18n_attrs.append((tag, k, v))

def run_tests():
    project_dir = "/Users/macmini/Documents/Vibe code/dental-clinic"
    i18n_path = os.path.join(project_dir, "js/i18n.js")
    html_path = os.path.join(project_dir, "index.html")

    print("=== EMPIRICAL TEST SUITE: i18n Verification ===")
    
    # 1. Parse Translations
    translations = parse_js_translations(i18n_path)
    vi_keys = get_all_keys(translations.get('vi', {}))
    en_keys = get_all_keys(translations.get('en', {}))

    print(f"\n[SUMMARY] Total VI keys: {len(vi_keys)}, Total EN keys: {len(en_keys)}")

    failures = []
    warnings = []

    # Verification 1: Dictionary Symmetry
    print("\n--- Test 1: Key Symmetry (VI vs EN) ---")
    missing_in_en = [k for k in vi_keys if k not in en_keys]
    missing_in_vi = [k for k in en_keys if k not in vi_keys]

    if missing_in_en:
        print(f"FAIL: {len(missing_in_en)} keys in 'vi' missing from 'en':")
        for k in missing_in_en:
            print(f"  - {k}")
            failures.append(f"Key in vi missing in en: {k}")
    else:
        print("PASS: Every key in 'vi' exists in 'en'.")

    if missing_in_vi:
        print(f"FAIL: {len(missing_in_vi)} keys in 'en' missing from 'vi':")
        for k in missing_in_vi:
            print(f"  - {k}")
            failures.append(f"Key in en missing in vi: {k}")
    else:
        print("PASS: Every key in 'en' exists in 'vi'.")

    # Check value types matching
    for k in vi_keys:
        if k in en_keys:
            vi_val = vi_keys[k]
            en_val = en_keys[k]
            if type(vi_val) != type(en_val):
                failures.append(f"Type mismatch for key '{k}': vi is {type(vi_val)}, en is {type(en_val)}")

    # Verification 2: index.html data-i18n* attributes
    print("\n--- Test 2: HTML Attribute Validation (index.html) ---")
    with open(html_path, 'r', encoding='utf-8') as f:
        html_content = f.read()

    parser = I18nHTMLParser()
    parser.feed(html_content)

    print(f"Found {len(parser.all_data_i18n_attrs)} data-i18n* attribute usages across {len(parser.elements_with_i18n)} elements.")

    invalid_html_keys = []
    for tag, attr_name, key_val in parser.all_data_i18n_attrs:
        if not key_val or not key_val.strip():
            failures.append(f"Empty {attr_name} attribute on <{tag}>")
            continue

        in_vi = key_val in vi_keys
        in_en = key_val in en_keys

        if not in_vi or not in_en:
            invalid_html_keys.append((tag, attr_name, key_val, in_vi, in_en))
            failures.append(f"Attribute {attr_name}='{key_val}' on <{tag}> is invalid (in_vi={in_vi}, in_en={in_en})")
        else:
            print(f"  OK: <{tag} {attr_name}=\"{key_val}\"> -> VI: \"{vi_keys[key_val][:30]}...\" | EN: \"{en_keys[key_val][:30]}...\"")

    if not invalid_html_keys:
        print("PASS: Every data-i18n* attribute in index.html references a valid key in TRANSLATIONS.vi and TRANSLATIONS.en.")

    # Verification 3: JS Code & Unparsed/Missing Text Keys
    print("\n--- Test 3: JS Code & Unparsed / Missing Text Keys ---")
    # Scan JS files for t('...') calls
    js_files = [os.path.join(project_dir, 'js', f) for f in os.listdir(os.path.join(project_dir, 'js')) if f.endswith('.js')]
    t_calls = []
    for js_file in js_files:
        with open(js_file, 'r', encoding='utf-8') as f:
            js_code = f.read()
        matches = re.findall(r"\bt\(['\"]([^'\"]+)['\"]", js_code)
        for m in matches:
            t_calls.append((os.path.basename(js_file), m))

    print(f"Found {len(t_calls)} t(...) calls in JavaScript files:")
    for js_name, key in t_calls:
        in_vi = key in vi_keys
        in_en = key in en_keys
        if not in_vi or not in_en:
            failures.append(f"t('{key}') in {js_name} is missing from translations (in_vi={in_vi}, in_en={in_en})")
            print(f"  FAIL: t('{key}') in {js_name} missing!")
        else:
            print(f"  OK: t('{key}') in {js_name}")

    # Check for placeholder variables in translations, e.g., {name}
    for k, v in vi_keys.items():
        if isinstance(v, str):
            vi_placeholders = set(re.findall(r'\{([a-zA-Z0-9_]+)\}', v))
            en_val = en_keys.get(k, '')
            en_placeholders = set(re.findall(r'\{([a-zA-Z0-9_]+)\}', en_val)) if isinstance(en_val, str) else set()
            if vi_placeholders != en_placeholders:
                warnings.append(f"Placeholder mismatch in '{k}': vi={vi_placeholders}, en={en_placeholders}")

    print("\n=== FINAL TEST RESULTS ===")
    print(f"Total Failures: {len(failures)}")
    print(f"Total Warnings: {len(warnings)}")

    if failures:
        print("\nFAILURES DETECTED:")
        for f in failures:
            print(f" - {f}")
        print("\nVERDICT: FAIL")
        return False
    else:
        print("\nALL VERIFICATION CHECKS PASSED SUCCESSFULLY!")
        print("VERDICT: PASS")
        return True

if __name__ == '__main__':
    run_tests()
