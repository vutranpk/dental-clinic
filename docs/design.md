# 🎨 Design System & Architecture: Dental CLINIC (Nha Khoa Sơn)

## 1. Triết lý Thiết kế (Design Philosophy)
- **Phong cách:** Editorial Magazine (Tạp chí thời trang & nha khoa thẩm mỹ cao cấp), Tối giản, Hiện đại, Giàu giá trị thị giác.
- **Cảm giác mang lại:** Tinh tế, Sang trọng, Đáng tin cậy & Đậm chất nhân văn (Tập trung vào vẻ đẹp nụ cười tự nhiên của con người thay vì hình ảnh lâm sàng y tế thô cứng).
- **Hệ breakpoint chuẩn (GEMINI Mobile-First):**
  - **Group 1: Mobile & Tablet Portrait (< 1024px):** Layout xếp chồng (1 cột), navigation thanh mỏng kèm Drawer Off-canvas, touch-target >= 44x44px, padding dọc tiêu chuẩn `py-16 md:py-24`.
  - **Group 2: Desktop (>= 1024px):** Layout đa cột (2-4 cột), Full Header navigation, hiệu ứng hover/scale tinh tế, padding dọc mở rộng `lg:py-32` / `lg:py-40`.

---

## 2. Bảng Màu & Design Tokens (Color Palette & Tokens)

### 2.1. Core Color Tokens
Bảng màu quy chuẩn được cấu hình đồng bộ trong cả `css/tokens.css` và cấu hình Tailwind CDN:
- **Primary Brand Navy:** `brand-blue` / `#1D314E` — Sang trọng, chiều sâu, thể hiện đẳng cấp quốc tế. Dùng cho Hero, Booking Section, và Brand Logo.
- **Text Main / Charcoal:** `dark-gray` / `#313131` — Mềm mại hơn màu đen tuyền, tối ưu độ đọc trên màn hình di động.
- **Muted Gray / Subtitle:** `med-gray` / `#8F8F8F` — Dùng cho nhãn phụ, thông số kỹ thuật, đường phân cách.
- **Pure White:** `pure-white` / `#FFFFFF` — Nền chính của About, Team, Testimonials, Pricing.
- **Off White / Secondary Surface:** `off-white` / `#F9FAFB` (`#F5F5F5`) — Nền phụ phân tách khối dịch vụ.

### 2.2. Tailwind CSS Integration Configuration
Trang web tích hợp Tailwind CSS Play CDN với theme extension chuẩn hóa:
```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        'brand-blue': '#1D314E',
        'dark-gray': '#313131',
        'med-gray': '#8F8F8F',
        'pure-white': '#FFFFFF',
        'off-white': '#F9FAFB',
      },
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        display: ['Inter', 'sans-serif'],
        condensed: ['Roboto Condensed', 'sans-serif'],
      }
    }
  }
}
```

---

## 3. Hệ Thống Typography & Visual Hierarchy

### 3.1. Font Families & Roles
1. **`Roboto Condensed` (Condensed Display Font):**
   - Dùng cho: Tiêu đề Display lớn, Tiêu đề section (`.editorial-section-header__title`), Brand Logo, Thanh điều hướng (Nav links), Nút bấm (Buttons) và Bộ chuyển đổi ngôn ngữ (`.lang-switcher`).
   - Đặc điểm: Tạo cảm giác hiện đại, cô đọng, chuẩn mực tạp chí cao cấp.
2. **`Inter` (Body & Paragraph Font):**
   - Dùng cho: Đoạn văn mô tả, Quote trích dẫn, Form inputs, Chi tiết dịch vụ.
   - Đặc điểm: Rõ ràng, thoáng mắt, hiển thị tiếng Việt hoàn hảo không lỗi font.

### 3.2. Keyword Highlighting (`<strong>` Contrast Scale)
- Tiêu đề Section (`.editorial-section-header__title`): Base weight là `font-weight: 300` (Light), các từ khóa đặt trong `<strong>` sử dụng `font-weight: 500` (Medium).
- Mô tả Section (`.editorial-section-header__desc`): Base weight `font-weight: 400` (Regular), các từ khóa đặt trong `<strong>` có `font-weight: 500/600` và màu `#313131` / `#1D314E` tương phản rõ nét.
- Trích dẫn Testimonial (`.testimonial-card__text`): Base font nghiêng (Italic), từ khóa đặt trong `<strong>` giữ font thẳng (Normal) + `font-weight: 600` để làm nổi bật tác động tích cực.

---

## 4. Đa Ngôn Ngữ Dual-Language i18n Architecture Specifications

Hệ thống đa ngôn ngữ (`js/i18n.js`) hoạt động theo mô hình Client-side Dynamic Binding dựa trên các `data-*` attributes trong HTML:

| Attribute | Phạm vi áp dụng | Hành vi xử lý trong `js/i18n.js` | Ví dụ sử dụng |
|-----------|-----------------|-----------------------------------|---------------|
| `data-i18n` | Văn bản thuần túy (Plain Text) | Sử dụng `elem.textContent = t(key)` (loại bỏ tag HTML) | `<span data-i18n="header.nav.about">Về Chúng Tôi</span>` |
| `data-i18n-html` | Văn bản chứa định dạng (`<strong>`, `<br>`) | Sử dụng `elem.innerHTML = t(key)` (giữ nguyên tag `<strong>`) | `<h2 data-i18n-html="about.title">Hơn 12 năm <strong>kinh nghiệm</strong></h2>` |
| `data-i18n-placeholder` | Ô nhập liệu Form Inputs | Sử dụng `elem.placeholder = t(key)` | `<input data-i18n-placeholder="booking.form.name_placeholder">` |
| `data-i18n-alt` | Thẻ ảnh `<img>` | Sử dụng `elem.alt = t(key)` | `<img data-i18n-alt="about.img1_alt">` |
| `data-i18n-aria` | Thuộc tính accessibility | Sử dụng `elem.setAttribute('aria-label', t(key))` | `<button data-i18n-aria="header.mobile_menu_aria">` |
| `[data-lang]` | Nút chuyển ngôn ngữ (`VN` / `EN`) | Bắt sự kiện Click, gọi `setLanguage(lang)`, toggle class `.active` và `aria-current` | `<button data-lang="vi">VN</button>` |

### Quy trình lưu trữ & Fallback:
1. Lưu lựa chọn ngôn ngữ người dùng vào `localStorage.setItem('preferred_language', lang)`.
2. Mặc định tự động kiểm tra `localStorage`, fallback về `'vi'` nếu chưa có dữ liệu.
3. Đồng bộ thuộc tính `document.documentElement.lang = lang` và cập nhật `document.title` + `<meta name="description">`.

---

## 5. Mobile-First Spacing & Component Polishing Guidelines
- **Khoảng cách dọc (Vertical Padding Scale):**
  - Mobile (< 768px): `py-16` (64px) cho toàn bộ các section.
  - Tablet (768px - 1023px): `md:py-24` (96px).
  - Desktop (>= 1024px): `lg:py-32` (128px) đến `lg:py-40` (160px).
- **Thẻ Testimonial Editorial (`.testimonial-card`):**
  - Hiển thị ảnh so sánh Trước/Sau với nhãn "Trước" / "Sau" nổi bật.
  - Hiệu ứng Hover: Ảnh chuyển từ Đen trắng (`grayscale(100%)`) sang Màu tự nhiên (`grayscale(0%)`) kèm hiệu ứng phóng to nhẹ (`scale(1.05)`).
  - Khung Slider hỗ trợ cuộn mượt bằng thao tác vuốt di động (`scroll-snap-type: x mandatory`).
