# Technical Remediation Blueprint — Milestone 1 (M1_Component_System)

## 1. Executive Summary & Remediation Objectives

This document provides the exact, production-grade technical remediation blueprint for Milestone 1 of the Nha Khoa Sơn Landing Page project. Following the Forensic Audit Report (`.agents/teamwork_preview_auditor_m1/audit_report.md`), this blueprint addresses all integrity violations:
1. **CSS Syntax Defects**: Correct invalid CSS property declarations in `css/main.css`.
2. **DRY & Component Rule Compliance**: Eliminate all 33 inline `style="..."` instances in `index.html` by abstracting recurring and layout-specific inline styles into modular CSS components in `css/components.css`.
3. **Documentation Alignment**: Update `docs/components.md` to document `.btn-pill-secondary--light` and all newly created UI component classes.

---

## 2. Technical Remediation Specifications

### Phase 1: CSS Syntax Defect Repairs (`css/main.css`)

#### Defect 1: Header Glassmorphism Border Syntax (`css/main.css:167`)
- **Current Code**:
  ```css
  border-b: 1px solid var(--glass-border-dark);
  ```
- **Remediation**:
  ```css
  border-bottom: 1px solid var(--glass-border-dark);
  ```
- **Rationale**: `border-b` is an invalid CSS property name (Tailwind utility typo). Replacing it with standard CSS `border-bottom` restores header bottom border rendering.

#### Defect 2: Hero Section Minimum Height Syntax (`css/main.css:212`)
- **Current Code**:
  ```css
  .hero-section {
    min-h: 100vh;
    padding-top: calc(80px + var(--space-8));
    padding-bottom: var(--space-16);
    background-color: var(--color-bg-main);
    position: relative;
  }
  ```
- **Remediation**:
  ```css
  .hero-section {
    min-height: 100vh;
    padding-top: calc(80px + var(--space-8));
    padding-bottom: var(--space-16);
    background-color: var(--color-bg-main);
    position: relative;
  }
  ```
- **Rationale**: `min-h` is an invalid CSS property name. Correcting to `min-height: 100vh;` ensures hero section maintains full viewport height on desktop displays.

---

### Phase 2: CSS Component Library Abstractions (`css/components.css`)

Add the following new component sections and classes to `css/components.css`:

```css
/* ------------------------------------------------------------------------
   6. SECTION HEADERS & LAYOUT WRAPPERS (.section-header-center)
   ------------------------------------------------------------------------ */

.section-header-center {
  max-width: 42rem;
  margin-left: auto;
  margin-right: auto;
  text-align: center;
}

/* ------------------------------------------------------------------------
   7. METRIC STAT COUNTERS (.stats-grid-border, .stat-card, .stat-number, .stat-label)
   ------------------------------------------------------------------------ */

.stats-grid-border {
  border-top: 1px solid var(--color-neutral-300);
}

.stat-card {
  display: flex;
  flex-direction: column;
}

.stat-number {
  font-size: 2.25rem;
  font-weight: 800;
  font-family: var(--font-family-display);
  color: var(--color-contrast-black);
  line-height: var(--line-height-tight);
}

.stat-label {
  font-size: 0.8125rem;
  color: var(--color-neutral-500);
  margin-top: 0.25rem;
}

/* ------------------------------------------------------------------------
   8. CONTACT INFO & BADGES (.contact-icon-badge, .contact-item-title, .contact-item-text)
   ------------------------------------------------------------------------ */

.contact-icon-badge {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-full);
  background-color: var(--color-bg-alt);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  flex-shrink: 0;
}

.contact-item-title {
  font-size: 0.9375rem;
  font-weight: var(--font-weight-bold);
  color: var(--color-neutral-900);
  margin-bottom: 0.125rem;
}

.contact-item-text {
  font-size: 0.8125rem;
  color: var(--color-neutral-500);
  margin: 0;
}

/* ------------------------------------------------------------------------
   9. FOOTER COMPONENTS (.footer-brand-desc, .footer-title, .footer-nav-list, .footer-hours-text, .footer-copyright)
   ------------------------------------------------------------------------ */

.footer-brand-desc {
  font-size: 0.8125rem;
  color: var(--color-neutral-400);
  line-height: var(--line-height-body);
}

.footer-title {
  font-size: 0.875rem;
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--space-4);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-contrast-white);
}

.footer-nav-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 0.8125rem;
}

.footer-hours-text {
  font-size: 0.8125rem;
  color: var(--color-neutral-400);
  margin-bottom: 0.25rem;
}

.footer-hours-text:last-child {
  margin-bottom: 0;
}

.footer-copyright {
  border-top: 1px solid var(--color-neutral-800);
  font-size: 0.75rem;
  color: var(--color-neutral-500);
  padding-top: var(--space-8);
  text-align: center;
}

/* ------------------------------------------------------------------------
   10. MEDIA & HERO LAYOUT COMPONENT HELPERS
   ------------------------------------------------------------------------ */

.icon-md {
  width: 24px;
  height: 24px;
}

.hero-lead {
  font-size: 1.125rem;
  max-width: 34rem;
}

.hero-img {
  width: 100%;
  height: 520px;
  object-fit: cover;
}

.tooltip-tooth--hero {
  bottom: 12%;
  left: 8%;
}

.about-image-wrapper {
  border-radius: var(--radius-2xl);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

.about-image {
  width: 100%;
  height: 420px;
  object-fit: cover;
}

.booking-form-card {
  border-radius: var(--radius-2xl);
  border: 1px solid var(--color-neutral-300);
}

.booking-form-title {
  font-size: 1.25rem;
  font-weight: var(--font-weight-bold);
  margin-bottom: 1.5rem;
  text-align: center;
}
```

---

### Phase 3: `index.html` Refactoring Map

Exact replacement mapping for all 33 occurrences of inline `style="..."` in `index.html`:

| Line | Original HTML Element / Code | Refactored Component HTML Code |
|:---:|---|---|
| **49** | `<svg style="width: 24px; height: 24px;" ...>` | `<svg class="icon-md" ...>` |
| **85** | `<p class="text-muted" style="font-size: 1.125rem; max-width: 34rem;">` | `<p class="text-muted hero-lead">` |
| **121** | `<img ... style="width: 100%; height: 520px; object-fit: cover;">` | `<img ... class="hero-img">` |
| **124** | `<div class="tooltip-tooth" style="bottom: 12%; left: 8%;">` | `<div class="tooltip-tooth tooltip-tooth--hero">` |
| **140** | `<div style="border-radius: var(--radius-2xl); overflow: hidden; box-shadow: var(--shadow-lg);">` | `<div class="about-image-wrapper">` |
| **141** | `<img ... style="width: 100%; height: 420px; object-fit: cover;">` | `<img ... class="about-image">` |
| **159** | `<div class="grid grid-cols-3 gap-6 pt-6" style="border-top: 1px solid var(--color-neutral-300);">` | `<div class="grid grid-cols-3 gap-6 pt-6 stats-grid-border">` |
| **161** | `<div style="font-size: 2.25rem; font-weight: 800; font-family: var(--font-family-display);">10+</div>` | `<div class="stat-number">10+</div>` |
| **162** | `<div style="font-size: 0.8125rem; color: var(--color-neutral-500); margin-top: 0.25rem;">Năm Kinh Nghiệm</div>` | `<div class="stat-label">Năm Kinh Nghiệm</div>` |
| **165** | `<div style="font-size: 2.25rem; font-weight: 800; font-family: var(--font-family-display);">5,000+</div>` | `<div class="stat-number">5,000+</div>` |
| **166** | `<div style="font-size: 0.8125rem; color: var(--color-neutral-500); margin-top: 0.25rem;">Nụ Cười Tỏa Sáng</div>` | `<div class="stat-label">Nụ Cười Tỏa Sáng</div>` |
| **169** | `<div style="font-size: 2.25rem; font-weight: 800; font-family: var(--font-family-display);">100%</div>` | `<div class="stat-number">100%</div>` |
| **170** | `<div style="font-size: 0.8125rem; color: var(--color-neutral-500); margin-top: 0.25rem;">Bác Sĩ Chuyên Khoa</div>` | `<div class="stat-label">Bác Sĩ Chuyên Khoa</div>` |
| **180** | `<div class="text-center" style="max-width: 42rem; margin-left: auto; margin-right: auto;">` | `<div class="section-header-center">` |
| **259** | `<div class="text-center" style="max-width: 42rem; margin-left: auto; margin-right: auto;">` | `<div class="section-header-center">` |
| **307** | `<div class="text-center" style="max-width: 42rem; margin-left: auto; margin-right: auto;">` | `<div class="section-header-center">` |
| **398** | `<div style="width: 44px; height: 44px; border-radius: 50%; ... font-size: 1.25rem;">📍</div>` | `<div class="contact-icon-badge">📍</div>` |
| **400** | `<h4 style="font-size: 0.9375rem; font-weight: 700;">Địa Chỉ Phòng Khám</h4>` | `<h4 class="contact-item-title">Địa Chỉ Phòng Khám</h4>` |
| **401** | `<p style="font-size: 0.8125rem; color: var(--color-neutral-500); margin: 0;">123 Nguyễn Huệ...</p>` | `<p class="contact-item-text">123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh</p>` |
| **405** | `<div style="width: 44px; height: 44px; border-radius: 50%; ... font-size: 1.25rem;">📞</div>` | `<div class="contact-icon-badge">📞</div>` |
| **407** | `<h4 style="font-size: 0.9375rem; font-weight: 700;">Hotline Tư Vấn 24/7</h4>` | `<h4 class="contact-item-title">Hotline Tư Vấn 24/7</h4>` |
| **408** | `<p style="font-size: 0.8125rem; color: var(--color-neutral-500); margin: 0;">1900 888 999...</p>` | `<p class="contact-item-text">1900 888 999 - 0909 123 456</p>` |
| **416** | `<form id="booking-form" class="bg-warm-alt p-8" style="border-radius: var(--radius-2xl); border: 1px solid var(--color-neutral-300);">` | `<form id="booking-form" class="bg-warm-alt p-8 booking-form-card">` |
| **417** | `<h3 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 1.5rem; text-align: center;">` | `<h3 class="booking-form-title">Đăng Ký Tư Vấn Trực Tiếp</h3>` |
| **464** | `<p style="font-size: 0.8125rem; color: var(--color-neutral-400);">...` | `<p class="footer-brand-desc">...` |
| **468** | `<h4 style="font-size: 0.875rem; font-weight: 700; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 0.05em;">Dịch Vụ</h4>` | `<h4 class="footer-title">Dịch Vụ</h4>` |
| **469** | `<ul style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.8125rem;">` | `<ul class="footer-nav-list">` |
| **478** | `<h4 style="font-size: 0.875rem; font-weight: 700; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 0.05em;">Về Chúng Tôi</h4>` | `<h4 class="footer-title">Về Chúng Tôi</h4>` |
| **479** | `<ul style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.8125rem;">` | `<ul class="footer-nav-list">` |
| **488** | `<h4 style="font-size: 0.875rem; font-weight: 700; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 0.05em;">Giờ Làm Việc</h4>` | `<h4 class="footer-title">Giờ Làm Việc</h4>` |
| **489** | `<p style="font-size: 0.8125rem; color: var(--color-neutral-400); margin-bottom: 0.25rem;">Thứ 2 - Thứ 7: 08:30 - 20:00</p>` | `<p class="footer-hours-text">Thứ 2 - Thứ 7: 08:30 - 20:00</p>` |
| **490** | `<p style="font-size: 0.8125rem; color: var(--color-neutral-400);">Chủ Nhật: 08:30 - 17:00</p>` | `<p class="footer-hours-text">Chủ Nhật: 08:30 - 17:00</p>` |
| **494** | `<div class="container text-center pt-8" style="border-top: 1px solid var(--color-neutral-800); font-size: 0.75rem; color: var(--color-neutral-500);">` | `<div class="container footer-copyright">` |

---

### Phase 4: `docs/components.md` Update Blueprint

Add missing component documentation sections:

1. **Light Pill Secondary Button**: Document `.btn-pill-secondary--light`.
   ```markdown
   ### `.btn-pill-secondary--light`
   - **Mô tả**: Biến thể nút secondary dành cho nền tối (Dark mode / Dark overlay), chữ trắng, viền mờ sáng.
   - **Cấu trúc HTML**:
   ```html
   <a href="#services" class="btn-pill-secondary btn-pill-secondary--light">
     <span>Khám Phá Dịch Vụ</span>
   </a>
   ```

2. **Section Header Constraint Wrapper**: Document `.section-header-center`.
   ```markdown
   ## 6. Layout & Constraints

   ### `.section-header-center`
   - **Mô tả**: Khung căn giữa và giới hạn chiều rộng chuẩn (max-width: 42rem) cho các tiêu đề section.
   - **Cấu trúc HTML**:
   ```html
   <div class="section-header-center">
     <span class="subtitle">Dịch Vụ Nổi Bật</span>
     <h2 class="section-title">Giải Pháp Nha Khoa <span class="section-title__highlight">Thẩm Mỹ</span></h2>
   </div>
   ```

3. **Metric Stat Counters**: Document `.stat-card`, `.stat-number`, `.stat-label`, `.stats-grid-border`.
   ```markdown
   ## 7. Thống Kê & Chỉ Số (Metric Stats)

   ### `.stat-number` & `.stat-label`
   - **Mô tả**: Hiển thị các chỉ số ấn tượng (Kinh nghiệm, Số lượng khách hàng, Tỷ lệ bác sĩ) dùng font Syne/Poppins nổi bật.
   - **Cấu trúc HTML**:
   ```html
   <div class="stat-card">
     <div class="stat-number">10+</div>
     <div class="stat-label">Năm Kinh Nghiệm</div>
   </div>
   ```

4. **Contact Icon Badges & Info Items**: Document `.contact-icon-badge`, `.contact-item-title`, `.contact-item-text`.
   ```markdown
   ## 8. Liên Hệ & Thông Tin (Contact Components)

   ### `.contact-icon-badge`
   - **Mô tả**: Badge tròn 44px nền trung tính mờ chứa icon địa chỉ, điện thoại.
   - **Cấu trúc HTML**:
   ```html
   <div class="flex items-center gap-4">
     <div class="contact-icon-badge">📍</div>
     <div>
       <h4 class="contact-item-title">Địa Chỉ Phòng Khám</h4>
       <p class="contact-item-text">123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh</p>
     </div>
   </div>
   ```

5. **Footer Components**: Document `.footer-title`, `.footer-nav-list`, `.footer-brand-desc`, `.footer-hours-text`, `.footer-copyright`.
   ```markdown
   ## 9. Footer Components

   ### `.footer-title` & `.footer-nav-list`
   - **Mô tả**: Tiêu đề cột footer viết hoa kèm danh sách liên kết theo chiều dọc.
   - **Cấu trúc HTML**:
   ```html
   <div>
     <h4 class="footer-title">Dịch Vụ</h4>
     <ul class="footer-nav-list">
       <li><a href="#services" class="footer-link">Bọc Răng Sứ Veneer</a></li>
     </ul>
   </div>
   ```
