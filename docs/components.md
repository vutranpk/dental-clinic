# 🧩 Thư viện Component (Component Library)

Tài liệu này ghi nhận danh sách các component tái sử dụng trong dự án Dental CLINIC (Nha Khoa Sơn).
**QUY TẮC GEMINI:** Mọi thành phần UI lặp lại BẮT BUỘC phải được tạo thành component (CSS class riêng biệt trong `css/components.css` hoặc Tailwind utility set) và cập nhật đầy đủ vào đây.

---

## 1. Nút Bấm & Bộ Chuyển Đổi Ngôn Ngữ (Buttons & Language Switcher)

### `.btn-pill-black` / `.btn-primary`
- **Mô tả**: Nút CTA chính màu đen tuyền (`#000000`), dáng hình viên thuốc (`border-radius: 9999px`), chữ trắng, tích hợp icon mũi tên có hiệu ứng trượt nhẹ khi hover.
- **Cấu trúc HTML**:
```html
<a href="#booking" class="btn-pill-black">
  <span>Đặt Lịch Khám</span>
  <svg class="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
  </svg>
</a>
```

### `.btn-pill-secondary` / `.btn-secondary`
- **Mô tả**: Nút pill phụ với nền kính mờ (`backdrop-filter: blur(8px)`), viền mỏng tinh tế, dùng cho Header hoặc các hành động phụ trên nền ảnh editorial.
- **Cấu trúc HTML**:
```html
<a href="#services" class="btn-pill-secondary">
  <span>Khám Phá Dịch Vụ</span>
</a>
```

### Bộ Chuyển Đổi Ngôn Ngữ (`.lang-switcher`, `.lang-btn`, `[data-lang]`)
- **Mô tả**: Component chuyển đổi ngôn ngữ Việt - Anh dạng nút phẳng tối giản. Nút active hiển thị màu sáng/đậm kèm thuộc tính `aria-current="true"`.
- **Cấu trúc HTML**:
```html
<div class="lang-switcher">
  <button type="button" class="lang-btn active" data-lang="vi" data-i18n="header.lang.vn" aria-current="true">VN</button>
  <span class="lang-divider">|</span>
  <button type="button" class="lang-btn" data-lang="en" data-i18n="header.lang.en">EN</button>
</div>
```

---

## 2. Glassmorphism & Overlays

### `.glass-overlay` / `.glass-card-dark` / `.glass-card-light`
- **Mô tả**: Khung overlay kính mờ cao cấp (`rgba(255,255,255,0.75)` + `backdrop-filter: blur(16px)`), viền mỏng mờ, tạo cảm giác sang trọng fashion-editorial trên Hero banner.
- **Cấu trúc HTML**:
```html
<div class="hero-floating-card hero-floating-card--dark glass-card-dark">
  <p class="hero-floating-card__subtitle" data-i18n-html="hero.card1_subtitle">
    Năm kinh nghiệm <strong>chuyên môn</strong><br>trong chăm sóc bệnh nhân
  </p>
  <h3 class="hero-floating-card__number">15+</h3>
</div>
```

### `.tooltip-tooth`
- **Mô tả**: Badge overlay chỉ vào chi tiết nụ cười/răng sứ trên ảnh Hero, có hiệu ứng nảy (floating pulse) và chấm xanh lá mạ glowing (`.tooltip-tooth__dot`).
- **Cấu trúc HTML**:
```html
<div class="tooltip-tooth" style="top: 35%; left: 15%;">
  <span class="tooltip-tooth__dot"></span>
  <span class="tooltip-tooth__text">Smile Design 3D - Tỷ lệ vàng</span>
  <div class="tooltip-tooth__line"></div>
</div>
```

---

## 3. Thẻ Thông Tin (Cards)

### `.editorial-service-card`
- **Mô tả**: Thẻ dịch vụ phong cách Editorial tối giản với số thứ tự lớn (`01`, `02`), tiêu đề 2 dòng và mô tả dịch vụ.
- **Cấu trúc HTML**:
```html
<div class="editorial-service-card">
  <div>
    <h3 class="editorial-service-card__title" data-i18n-html="services.card1.title">Nha Khoa<br>Điều Trị</h3>
    <p class="editorial-service-card__desc" data-i18n-html="services.card1.desc">Điều trị sâu răng,<br>viêm tủy và phục hồi<br>răng hư tổn</p>
  </div>
  <div class="editorial-service-card__num">01</div>
</div>
```

### `.editorial-team__member` / `.doctor-card`
- **Mô tả**: Thẻ thông tin bác sĩ chuyên gia với chân dung đen trắng (`grayscale`), chuyển màu tự nhiên khi hover, tiêu đề tên bác sĩ và chức danh.
- **Cấu trúc HTML**:
```html
<div class="editorial-team__member">
  <div class="editorial-team__img-wrapper">
    <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600" alt="BS. Lucas Moreau" class="grayscale" data-i18n-alt="team.doc1.name">
  </div>
  <h3 class="editorial-team__name" data-i18n="team.doc1.name">BS. Lucas Moreau</h3>
  <p class="editorial-team__role" data-i18n="team.doc1.role">Chuyên Gia Phục Hình Răng</p>
</div>
```

### Thẻ Đánh Giá Khách Hàng Thực Tế (`.testimonial-card`)
- **Mô tả**: Thẻ kết quả điều trị khách hàng phong cách tạp chí thời trang, bao gồm:
  - Khung ảnh so sánh Nụ cười Trước/Sau (`.testimonial-card__comparison`) kèm nhãn "Trước" / "Sau" (`.testimonial-card__label`).
  - Lời phát biểu / Quote cảm nhận (`.testimonial-card__text`) hỗ trợ định dạng `<strong>` qua `data-i18n-html`.
  - Thông tin bệnh nhân: Avatar tròn (`.testimonial-card__avatar`), Họ tên (`.testimonial-card__name`) và Dịch vụ đã thực hiện (`.testimonial-card__service`).
- **Cấu trúc HTML**:
```html
<div class="testimonial-card">
  <div class="testimonial-card__comparison">
    <div class="testimonial-card__img-wrapper">
      <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600" alt="Minh Anh - Trước điều trị" data-i18n-alt="testimonials.card1.before_alt">
      <span class="testimonial-card__label" data-i18n="testimonials.label_before">Trước</span>
    </div>
    <div class="testimonial-card__img-wrapper">
      <img src="https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?auto=format&fit=crop&q=80&w=600" alt="Minh Anh - Sau điều trị" data-i18n-alt="testimonials.card1.after_alt">
      <span class="testimonial-card__label" data-i18n="testimonials.label_after">Sau</span>
    </div>
  </div>
  <p class="testimonial-card__text" data-i18n-html="testimonials.card1.quote">
    "Nụ cười mới giúp tôi hoàn toàn <strong>tự tin khi giao tiếp</strong> và mở ra nhiều cơ hội sự nghiệp."
  </p>
  <div class="testimonial-card__author">
    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300" alt="Chị Minh Anh" class="testimonial-card__avatar" data-i18n-alt="testimonials.card1.name">
    <div class="testimonial-card__info">
      <span class="testimonial-card__name" data-i18n="testimonials.card1.name">Chị Minh Anh</span>
      <span class="testimonial-card__service" data-i18n="testimonials.card1.service">Dán Răng Sứ Veneer</span>
    </div>
  </div>
</div>
```

---

## 4. Section Header Wrappers (`.editorial-section-header`)

### `.editorial-section-header`
- **Mô tả**: Khung tiêu đề section thống nhất hai cột (cột trái chứa tiêu đề `font-weight: 300` kèm `<strong>` highlight; cột phải chứa mô tả `data-i18n-html` và nút điều hướng slider).
- **Cấu trúc HTML**:
```html
<div class="editorial-section-header">
  <div class="editorial-section-header__left">
    <h2 class="editorial-section-header__title" data-i18n-html="about.title">
      Hơn 12 năm <strong>kinh nghiệm</strong><br>
      chăm sóc chuyên sâu<br>
      <strong>cho nụ cười của bạn</strong>
    </h2>
  </div>
  <div class="editorial-section-header__right">
    <p class="editorial-section-header__desc" data-i18n-html="about.desc_main">
      Tại phòng khám của chúng tôi, <strong>sự thoải mái và sức khỏe răng miệng của bạn</strong> là ưu tiên hàng đầu...
    </p>
  </div>
</div>
```

---

## 5. Kiến Trúc Component Đa Ngôn Ngữ (`js/i18n.js`)

### Các Hàm Cốt Lõi (Core Functions):
1. **`t(key, params)`**:
   - Truy vấn giá trị dịch từ từ điển `TRANSLATIONS[currentLang]` theo dạng dot-notation (ví dụ: `testimonials.card1.name`).
   - Tự động fallback về từ điển tiếng Việt (`TRANSLATIONS.vi`) nếu key thiếu ở tiếng Anh.
   - Hỗ trợ nội suy tham số truyền vào: `t('booking.success_alert', { name: customerName })`.

2. **`setLanguage(lang)`**:
   - Thay đổi ngôn ngữ hiện tại (`'vi'` hoặc `'en'`).
   - Cập nhật thuộc tính `document.documentElement.lang`.
   - Cập nhật `document.title` và `<meta name="description">`.
   - Quét DOM và cập nhật đồng loạt:
     - `[data-i18n]`: Gán `elem.textContent`
     - `[data-i18n-html]`: Gán `elem.innerHTML` (giữ nguyên tag `<strong>`)
     - `[data-i18n-placeholder]`: Gán `elem.placeholder`
     - `[data-i18n-alt]`: Gán `elem.alt`
     - `[data-i18n-aria]`: Gán `elem.setAttribute('aria-label', ...)`
     - `[data-lang]`: Cập nhật trạng thái active & `aria-current`.
   - Lưu trạng thái vào `localStorage.setItem('preferred_language', lang)`.

3. **`initI18n()`**:
   - Khởi tạo tự động khi trang tải xong (`DOMContentLoaded`).
   - Đọc ngôn ngữ lưu trữ từ `localStorage`, gắn listener click cho tất cả nút `[data-lang]`.
