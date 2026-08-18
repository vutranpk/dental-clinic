# Dual-Language Switching Architecture Proposal & Implementation Blueprint

**Project**: Landing Page Dental CLINIC (Nha Khoa Sơn)  
**Author**: Explorer 2 (Milestone 1 - Content & Dual-Language Support)  
**Date**: 2026-07-24  
**Target Files**: `index.html`, `js/main.js`, `js/i18n.js` (new file)

---

## 1. Executive Summary & Architecture Overview

To provide seamless, instant dual-language switching (Vietnamese `vi` and English `en`) without external dependencies or full-page reloads, we propose a lightweight, zero-dependency **Vanilla JavaScript i18n Engine**.

### Key Architectural Pillars:
1. **Declarative Data Attributes**: Standardize HTML tagging using `data-i18n` for plain text, `data-i18n-html` for rich HTML formatting (`<strong>`, `<br>`), `data-i18n-placeholder` for inputs, and `data-i18n-aria` for accessibility labels.
2. **Centralized Translation Dictionary (`js/i18n.js`)**: A structured JavaScript translation object containing key-value mappings for both `vi` and `en` languages.
3. **Synchronized Switcher Buttons**: Binding events to `.lang-btn` elements across both Desktop Header and Mobile Navigation Drawer, maintaining UI active state (`.active`, `aria-current="true"`).
4. **State Persistence & Resilience**: Storing user preference in `localStorage.getItem('preferred_language')` with fallback to `vi`, safely wrapped in `try...catch` blocks to support incognito modes.
5. **Dynamic Form & Script Integration**: Providing a utility helper `t(key, params)` for runtime translations, such as dynamic form validation error banners and alert popups.

---

## 2. Declarative HTML Data-Attribute Specification

Rather than manipulating elements individually by ID or class in JavaScript, elements in `index.html` will be tagged with specialized `data-*` attributes.

| Attribute | Purpose | JavaScript Setter | Example Usage |
|---|---|---|---|
| `data-i18n="key"` | Plain text content | `element.textContent = val` | `<a href="#about" data-i18n="nav.about">Về Chúng Tôi</a>` |
| `data-i18n-html="key"` | Content containing HTML tags (`<strong>`, `<br>`) | `element.innerHTML = val` | `<h2 data-i18n-html="hero.title">Healthy<br>Smiles...</h2>` |
| `data-i18n-placeholder="key"` | Form input placeholders | `element.placeholder = val` | `<input data-i18n-placeholder="booking.name_ph">` |
| `data-i18n-title="key"` | Tooltip or title attributes | `element.title = val` | `<button data-i18n-title="common.close">` |
| `data-i18n-aria="key"` | Accessible screen-reader labels | `element.setAttribute('aria-label', val)` | `<button data-i18n-aria="nav.menu_aria">` |
| `data-lang="lang_code"` | Language switcher toggle trigger | Event Listener trigger | `<button class="lang-btn" data-lang="en">EN</button>` |

---

## 3. Header & Mobile Drawer Language Switcher Specification

Currently in `index.html`, language toggle buttons exist in two locations:
1. **Desktop Header** (lines 63–67):
   ```html
   <div class="lang-switcher">
     <button type="button" class="lang-btn active" data-lang="vi" aria-label="Chuyển sang Tiếng Việt">VN</button>
     <span class="lang-divider">|</span>
     <button type="button" class="lang-btn" data-lang="en" aria-label="Switch to English">EN</button>
   </div>
   ```
2. **Mobile Navigation Drawer** (lines 89–93):
   ```html
   <div class="flex items-center gap-4 py-2" style="color: #111;">
     <button type="button" class="lang-btn active" data-lang="vi" aria-label="Chuyển sang Tiếng Việt">VN</button>
     <span class="lang-divider">|</span>
     <button type="button" class="lang-btn" data-lang="en" aria-label="Switch to English">EN</button>
   </div>
   ```

### Active State & ARIA Synchronization Logic:
Whenever `setLanguage(lang)` is called, all buttons with `[data-lang]` across both locations will be queried and updated in sync:

```javascript
function updateLanguageButtons(currentLang) {
  const langButtons = document.querySelectorAll('[data-lang]');
  langButtons.forEach(btn => {
    const isTarget = btn.dataset.lang === currentLang;
    if (isTarget) {
      btn.classList.add('active');
      btn.setAttribute('aria-current', 'true');
    } else {
      btn.classList.remove('active');
      btn.removeAttribute('aria-current');
    }
  });
}
```

---

## 4. Complete Translation Dictionary Blueprint (`js/i18n.js`)

Below is the complete dictionary schema mapping all existing content in `index.html` into structured `vi` and `en` properties:

```javascript
/**
 * js/i18n.js - Dual Language Translation Dictionary & Manager
 * Supports Vietnamese (vi) and English (en)
 */

const TRANSLATIONS = {
  vi: {
    meta: {
      title: "Dental CLINIC | Nụ Cười Tỏa Sáng - Đẳng Cấp Thẩm Mỹ",
      description: "Dental CLINIC - Viện Nha Khoa Thẩm Mỹ & Kiến Tạo Nụ Cười Editorial Cao Cấp. Bọc răng sứ Veneer, Niềng răng Invisalign, Trồng răng Implant."
    },
    nav: {
      about: "Về Chúng Tôi",
      services: "Dịch Vụ",
      doctors: "Đội Ngũ Bác Sĩ",
      pricing: "Bảng Giá",
      cta: "Tư Vấn Ngay",
      mobile_aria: "Mở menu di động"
    },
    hero: {
      est: "THÀNH LẬP 2009 &bull; DUBLIN, IRELAND",
      title: "Nụ Cười<br>Khỏe Đẹp Bắt Đầu<br>Từ Đây :)",
      exp_years_title: "15+",
      exp_years_desc: "Năm Kinh Nghiệm Chuyên Nguồn<br>Trong Chăm Sóc Bệnh Nhân",
      satisfaction_title: "99%",
      satisfaction_desc: "Tỷ Lệ Hài Lòng Của Bệnh Nhân<br>Thông Qua Dịch Vụ Chất Lượng"
    },
    about: {
      title: "Hơn 12 năm <strong>kinh nghiệm</strong><br>Chăm sóc chuyên sâu<br><strong>nụ cười của bạn</strong>",
      desc_1: "Tại nha khoa chúng tôi, <strong>sự thoải mái và sức khỏe răng miệng của bạn</strong> là ưu tiên hàng đầu. Với hơn 12 năm kinh nghiệm, chúng tôi kết hợp <strong>công nghệ hiện đại</strong> với sự chăm sóc tận tâm.",
      desc_2: "Đội ngũ của chúng tôi cam kết <strong>kiến tạo nụ cười</strong> khỏe mạnh, tự tin cho mọi lứa tuổi.",
      cta: "Đặt Lịch<br>Tư Vấn"
    },
    team: {
      title: "Đội Ngũ Bác Sĩ Tận Tâm<br><strong>Luôn Tận Tụy Vì</strong><br><strong>Sự Thoải Mái Của Bạn</strong>",
      desc: "<strong>Mỗi chuyên gia</strong> tại phòng khám đều hội tụ kinh nghiệm, sự chính xác và <strong>sự tôn trọng chân thành</strong> dành cho bệnh nhân.",
      roles: {
        prosthodontist: "Bác Sĩ Phục Hình Răng",
        surgeon: "Bác Sĩ Phẫu Thuật Hàm Mặt",
        pediatric: "Bác Sĩ Nha Khoa Trẻ Em",
        orthodontist: "Bác Sĩ Chỉnh Nha / Niềng Răng",
        periodontist: "Bác Sĩ Nha Chu",
        endodontist: "Bác Sĩ Nội Nha"
      }
    },
    services: {
      title: "Giải Pháp Chăm Sóc Toàn Diện <strong>Cho Nụ Cười</strong> <strong>Khỏe Đẹp</strong> <strong>Rạng Rỡ</strong>",
      desc: "Chúng tôi cung cấp các dịch vụ nha khoa toàn diện giúp nụ cười luôn chắc khỏe và thẩm mỹ. Đội ngũ kết hợp <strong>công nghệ tiên tiến</strong> cùng liệu trình cá nhân hóa.",
      card1_title: "Nha Khoa<br>Điều Trị",
      card1_desc: "Điều trị sâu răng,<br>viêm tủy và phục hồi<br>chức năng ăn nhai",
      card2_title: "Vệ Sinh<br>Chuyên Nghiệp",
      card2_desc: "Lấy cao răng,<br>phòng ngừa và chăm sóc<br>nướu khỏe mạnh",
      card3_title: "Implant &<br>Phẫu Thuật",
      card3_desc: "Giải pháp phục hồi<br>răng mất an toàn,<br>bền vững",
      card4_title: "Nha Khoa<br>Thẩm Mỹ",
      card4_desc: "Dán sứ Veneer,<br>tẩy trắng răng và<br>thiết kế nụ cười"
    },
    testimonials: {
      title: "Bệnh Nhân Tin Tưởng - <strong>Và</strong><br><strong>Kết Quả Tự Nói Lên</strong><br><strong>Tất Cả</strong>",
      desc: "Mỗi nụ cười tại đây là một câu chuyện về sự tận tâm và thay đổi tích cực. Chúng tôi tập trung mang lại kết quả thực tế giúp bệnh nhân tự tin mỗi ngày."
    },
    pricing: {
      title: "Dịch Vụ<br><strong>Nổi Bật</strong>",
      desc: "Các gói dịch vụ cao cấp được thiết kế dành cho những ai tìm kiếm tiêu chuẩn nha khoa chất lượng hàng đầu.",
      from: "Từ",
      unit_vnd: "VND",
      unit_tooth: "VND/Răng",
      unit_implant: "VND/Trụ",
      item1_title: "Nha Khoa Tổng Quát",
      item1_desc: "Khám tổng quát, chụp X-quang 3D, cạo vôi răng và tẩy trắng laser.",
      item2_title: "Dán Sứ Veneer Thẩm Mỹ",
      item2_desc: "Sứ Emax siêu mỏng 0.2mm, thiết kế nụ cười 3D, bảo hành 15 năm.",
      item3_title: "Trồng Răng Implant Hoàng Gia",
      item3_desc: "Trụ Straumann Thụy Sĩ, phẫu thuật vô trùng, bảo hành trọn đời."
    },
    booking: {
      title: "Đăng Ký<br><strong class=\"font-medium\">Tư Vấn Chuyên Sâu</strong>",
      desc: "Trải nghiệm dịch vụ nha khoa tiêu chuẩn quốc tế. Để lại thông tin bên dưới và đội ngũ hỗ trợ sẽ liên hệ xếp lịch.",
      ph_name: "Họ và Tên",
      ph_phone: "Số Điện Thoại",
      ph_date: "Ngày Khám Mong Muốn",
      select_default: "Chọn Dịch Vụ",
      opt_veneer: "Dán Sứ Veneer",
      opt_invisalign: "Niềng Răng Invisalign",
      opt_implant: "Trồng Răng Implant",
      opt_other: "Nha Khoa Tổng Quát / Khác",
      submit: "Gửi Yêu Cầu",
      alert_success: "Cảm ơn {name} đã đăng ký tư vấn!\nDental CLINIC đã nhận được thông tin và sẽ liên hệ trong thời gian sớm nhất."
    },
    footer: {
      desc: "Chúng tôi cung cấp các dịch vụ nha khoa toàn diện giúp nụ cười của bạn luôn chắc khỏe và rạng rỡ. Công nghệ hiện đại kết hợp chăm sóc tận tâm.",
      explore: "Khám Phá",
      hours_title: "Giờ Làm Việc",
      hours_weekdays: "Thứ 2 - Thứ 6: 09:00 - 19:00",
      hours_sat: "Thứ 7: 10:00 - 16:00",
      hours_sun: "Chủ Nhật: Nghỉ",
      contact_title: "Liên Hệ",
      address: "123 Đường Main,<br>Dublin, Ireland",
      copyright: "&copy; 2024 Dental CLINIC. Tất cả quyền được bảo lưu."
    }
  },
  en: {
    meta: {
      title: "Dental CLINIC | Radiant Smiles - Premium Aesthetics",
      description: "Dental CLINIC - High-end Editorial Dental & Smile Design Institute. Veneer Porcelain, Invisalign, Implant Placement."
    },
    nav: {
      about: "About Us",
      services: "Services",
      doctors: "Our Doctors",
      pricing: "Pricing",
      cta: "Book Now",
      mobile_aria: "Open mobile menu"
    },
    hero: {
      est: "EST. 2009 &bull; DUBLIN, IRELAND",
      title: "Healthy<br>Smiles Start<br>Here :)",
      exp_years_title: "15+",
      exp_years_desc: "Years of Professional<br>Experience in Patient Care",
      satisfaction_title: "99%",
      satisfaction_desc: "Patient Satisfaction Rate<br>Through Quality Care"
    },
    about: {
      title: "Over 12 years <strong>of</strong><br>Expertise in Caring<br><strong>for Your Smile</strong>",
      desc_1: "At our clinic, <strong>your comfort and oral health</strong> are our top priorities. With over 12 years of experience, we combine <strong>modern technology</strong> with gentle care.",
      desc_2: "Our team is dedicated to <strong>creating healthy</strong>, confident smiles for patients of all ages.",
      cta: "Book a<br>Consultation"
    },
    team: {
      title: "Our Experienced Team<br><strong>Focused on Your</strong><br><strong>Comfort and Care</strong>",
      desc: "<strong>Every specialist</strong> in our clinic combines experience, precision, and <strong>genuine respect</strong> for each patient.",
      roles: {
        prosthodontist: "Prosthodontist",
        surgeon: "Oral Surgeon",
        pediatric: "Pediatric Dentist",
        orthodontist: "Orthodontist",
        periodontist: "Periodontist",
        endodontist: "Endodontist"
      }
    },
    services: {
      title: "Complete Care Solutions <strong>for Healthy</strong> <strong>and Beautiful</strong> <strong>Smiles</strong>",
      desc: "We offer comprehensive dental services to keep your smile healthy, strong, and beautiful. Our team combines <strong>modern technology</strong> with personalized care.",
      card1_title: "Therapeutic<br>Dentistry",
      card1_desc: "Treatment of<br>cavities, pulpitis, and<br>tooth restoration",
      card2_title: "Professional<br>Hygiene",
      card2_desc: "Cleaning,<br>prevention, and<br>gum health",
      card3_title: "Implants &<br>Surgery",
      card3_desc: "Reliable solutions<br>for tooth<br>replacement",
      card4_title: "Cosmetic<br>Dentistry",
      card4_desc: "Veneers, teeth<br>whitening, and<br>smile design"
    },
    testimonials: {
      title: "Patient Trust Us - <strong>and</strong><br><strong>the Result Speaks</strong><br><strong>for Themselves</strong>",
      desc: "Every smile you see here tells a story of care, precision, and transformation. We focus on real results that make our patients feel confident every single day."
    },
    pricing: {
      title: "Signature<br><strong>Treatments</strong>",
      desc: "Exclusive service packages designed for those who seek the highest standards of dental care, utilizing state-of-the-art technology.",
      from: "From",
      unit_vnd: "VND",
      unit_tooth: "VND/Tooth",
      unit_implant: "VND/Implant",
      item1_title: "General Dentistry",
      item1_desc: "Comprehensive exam, 3D X-ray, scaling, and laser whitening.",
      item2_title: "Smile Design Veneer",
      item2_desc: "Ultra-thin 0.2mm Emax porcelain, 3D customized design, 15-year warranty.",
      item3_title: "Imperial Implant",
      item3_desc: "Swiss Straumann implant, sterile surgery, lifetime warranty."
    },
    booking: {
      title: "Request a<br><strong class=\"font-medium\">Private Consultation</strong>",
      desc: "Experience world-class dental care. Leave your details below and our concierge team will reach out to arrange your visit.",
      ph_name: "Full Name",
      ph_phone: "Phone Number",
      ph_date: "Preferred Date",
      select_default: "Select Service",
      opt_veneer: "Smile Design Veneer",
      opt_invisalign: "Invisalign",
      opt_implant: "Imperial Implant",
      opt_other: "General / Other",
      submit: "Submit Request",
      alert_success: "Thank you {name} for booking a consultation!\nDental CLINIC has received your details and will contact you shortly."
    },
    footer: {
      desc: "We offer comprehensive dental services to keep your smile healthy, strong, and beautiful. Modern technology combined with personalized care to ensure the best results.",
      explore: "Explore",
      hours_title: "Working Hours",
      hours_weekdays: "Mon - Fri: 9:00 AM - 7:00 PM",
      hours_sat: "Sat: 10:00 AM - 4:00 PM",
      hours_sun: "Sun: Closed",
      contact_title: "Contact",
      address: "123 Main Street,<br>Dublin, Ireland",
      copyright: "&copy; 2024 Dental CLINIC. All rights reserved."
    }
  }
};
```

---

## 5. Core i18n Engine & State Persistence (`js/i18n.js`)

Below is the complete implementation code for the i18n manager:

```javascript
/**
 * i18n Engine Core Manager
 */

let currentLang = 'vi'; // Default language

/**
 * Safely get nested value from object by dot-notation key (e.g. 'booking.alert_success')
 */
function getNestedTranslation(obj, path) {
  return path.split('.').reduce((prev, curr) => (prev && prev[curr] !== undefined) ? prev[curr] : null, obj);
}

/**
 * Retrieve translation string with optional parameter interpolation
 * Example: t('booking.alert_success', { name: 'John' })
 */
function t(key, params = {}) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS['vi'];
  let str = getNestedTranslation(dict, key);
  
  if (!str) {
    // Fallback to Vietnamese if missing in target language
    str = getNestedTranslation(TRANSLATIONS['vi'], key) || key;
  }

  // Replace {param} placeholders
  Object.keys(params).forEach(paramKey => {
    str = str.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), params[paramKey]);
  });

  return str;
}

/**
 * Set current application language and refresh UI
 * @param {string} lang - Language code ('vi' or 'en')
 */
function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;

  // 1. Update HTML document lang attribute
  document.documentElement.lang = lang;

  // 2. Persist to localStorage safely
  try {
    localStorage.setItem('preferred_language', lang);
  } catch (e) {
    console.warn('localStorage is unavailable for saving language preference:', e);
  }

  // 3. Update Document Title & Meta Description if keys exist
  const metaTitle = t('meta.title');
  if (metaTitle) document.title = metaTitle;

  const metaDescElem = document.querySelector('meta[name="description"]');
  const metaDesc = t('meta.description');
  if (metaDescElem && metaDesc) {
    metaDescElem.setAttribute('content', metaDesc);
  }

  // 4. Update data-i18n (textContent)
  document.querySelectorAll('[data-i18n]').forEach(elem => {
    const key = elem.dataset.i18n;
    const translation = t(key);
    if (translation) elem.textContent = translation;
  });

  // 5. Update data-i18n-html (innerHTML)
  document.querySelectorAll('[data-i18n-html]').forEach(elem => {
    const key = elem.dataset.i18nHtml;
    const translation = t(key);
    if (translation) elem.innerHTML = translation;
  });

  // 6. Update data-i18n-placeholder
  document.querySelectorAll('[data-i18n-placeholder]').forEach(elem => {
    const key = elem.dataset.i18nPlaceholder;
    const translation = t(key);
    if (translation) elem.placeholder = translation;
  });

  // 7. Update data-i18n-aria
  document.querySelectorAll('[data-i18n-aria]').forEach(elem => {
    const key = elem.dataset.i18nAria;
    const translation = t(key);
    if (translation) elem.setAttribute('aria-label', translation);
  });

  // 8. Synchronize Language Buttons (.active & aria-current)
  document.querySelectorAll('[data-lang]').forEach(btn => {
    const isCurrent = btn.dataset.lang === lang;
    if (isCurrent) {
      btn.classList.add('active');
      btn.setAttribute('aria-current', 'true');
    } else {
      btn.classList.remove('active');
      btn.removeAttribute('aria-current');
    }
  });
}

/**
 * Initialize Language on Page Load
 */
function initI18n() {
  let savedLang = 'vi';
  try {
    savedLang = localStorage.getItem('preferred_language');
  } catch (e) {
    console.warn('localStorage is unavailable:', e);
  }

  // Fallback check
  if (!savedLang || !TRANSLATIONS[savedLang]) {
    savedLang = 'vi'; // Default fallback
  }

  // Bind click event listeners to all [data-lang] buttons
  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetLang = btn.dataset.lang;
      setLanguage(targetLang);
    });
  });

  // Apply initial language
  setLanguage(savedLang);
}
```

---

## 6. Integration with `js/main.js` & Form Validation

### Modification in `js/main.js`:
In `js/main.js`, update `DOMContentLoaded` listener to initialize i18n first:

```javascript
document.addEventListener('DOMContentLoaded', () => {
  if (typeof initI18n === 'function') {
    initI18n();
  }
  initStickyHeader();
  initMobileMenu();
  initFormValidation();
  initSmoothScroll();
  initTeamShowcase();
  initServicesSlider();
  initTeamSlider();
  initResultsSlider();
});
```

### Form Validation Alert Update (lines 278-280 in `js/main.js`):
Replace hardcoded alert string with dynamic translation lookup:

```javascript
// BEFORE:
// alert(`Cảm ơn ${customerName} đã đăng ký tư vấn!\nDental CLINIC đã nhận được thông tin và sẽ liên hệ trong thời gian sớm nhất.`);

// AFTER:
if (typeof t === 'function') {
  alert(t('booking.alert_success', { name: customerName }));
} else {
  alert(`Cảm ơn ${customerName} đã đăng ký tư vấn!`);
}
```

---

## 7. HTML Element Tagging Reference (`index.html`)

Below is the concrete blueprint for tagging elements in `index.html`:

| HTML Location | Original Markup Snippet | Tagged Markup Blueprint |
|---|---|---|
| Nav Link 1 | `<a href="#about" class="nav-link">Về Chúng Tôi</a>` | `<a href="#about" class="nav-link" data-i18n="nav.about">Về Chúng Tôi</a>` |
| Lang Switcher VN | `<a href="#" class="lang-btn active">VN</a>` | `<button type="button" class="lang-btn active" data-lang="vi" aria-label="Tiếng Việt">VN</button>` |
| Lang Switcher EN | `<a href="#" class="lang-btn">EN</a>` | `<button type="button" class="lang-btn" data-lang="en" aria-label="English">EN</button>` |
| Hero Title | `<h1 class="hero-title-new">Healthy<br>Smiles Start<br>Here :)</h1>` | `<h1 class="hero-title-new" data-i18n-html="hero.title">Healthy<br>Smiles Start<br>Here :)</h1>` |
| About Title | `<h2 class="editorial-section-header__title">Over 12 years...</h2>` | `<h2 class="editorial-section-header__title" data-i18n-html="about.title">Over 12 years...</h2>` |
| Input Name | `<input type="text" id="user_name" placeholder="Full Name"...>` | `<input type="text" id="user_name" data-i18n-placeholder="booking.ph_name" placeholder="Full Name"...>` |
| Select Default Option | `<option value="" disabled selected hidden class="text-dark-gray">Select Service</option>` | `<option value="" disabled selected hidden class="text-dark-gray" data-i18n="booking.select_default">Select Service</option>` |

---

## 8. Architectural Benefits & Technical Checklist

1. **Performance**: Zero external API calls, instant execution (< 5ms DOM updates).
2. **SEO & Accessibility**: Dynamically updates `<html lang>`, `<title>`, `<meta description>`, and `aria-current="true"`.
3. **Robustness**: Handles missing keys gracefully with fallback to Vietnamese (`vi`).
4. **DRY & Sync**: Desktop and Mobile drawer language buttons are synced effortlessly via DOM queries on `[data-lang]`.
