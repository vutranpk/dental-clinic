# Original User Request

## 2026-07-22T10:36:35Z

Xây dựng trang Landing Page tĩnh (Static Web) chuyên nghiệp cho **Nha Khoa Sơn**, một phòng khám định vị ở phân khúc trung - cao cấp. 
Thiết kế phải mang phong cách **"Editorial / Beauty"** (giống các tạp chí làm đẹp cao cấp), lấy cảm hứng từ hình ảnh Hero section mẫu, tập trung vào tính thẩm mỹ cao, màu sắc ấm áp thay vì y tế truyền thống.

Working directory: /Users/macmini/Documents/Vibe code/dental-clinic
Integrity mode: development

## Requirements

### R1. Xây dựng Hero Section bám sát mẫu thiết kế
Hero Section sử dụng hình nền cận cảnh nụ cười chất lượng cao toàn màn hình. 
Bao gồm:
- Header trong suốt (Logo bên trái, Menu ở giữa, Nút dạng Pill góc phải).
- Typography cực lớn, font Sans-serif hiện đại, dày dặn (như Inter/Poppins) màu trắng.
- Các UI overlays nổi trên nền ảnh:
  - Tooltip/Line chỉ vào răng (ví dụ: "Veneer Installation System").
  - Widget hiển thị số sao đánh giá (Reviews) với các ảnh avatar nhỏ xếp chồng lên nhau.
- Nút Call-to-action màu đen bo tròn hoàn toàn (Pill shape) kèm icon.

### R2. Phát triển các Section còn lại đồng bộ phong cách
Xây dựng tiếp các section: Về Chúng Tôi, Dịch Vụ Cốt Lõi, Đội Ngũ Bác Sĩ, Khách Hàng Thực Tế, Bảng Giá, Form Đặt Lịch. 
Tất cả phải kế thừa phong cách từ Hero Section: 
- Dùng nhiều khoảng trắng (whitespace).
- Hình ảnh to, tràn viền.
- Bảng màu: Nền màu ấm (Warm Neutrals/Beige/Skin tone) phối cùng chữ Trắng/Đen tương phản mạnh.
- Nút bấm bo tròn (Pill-shaped) đồng bộ.

### R3. Thiết kế Component-Driven & Mobile-First
Tuân thủ nguyên tắc Mobile-First và tư duy Component-Driven. Đảm bảo mã nguồn gọn gàng, tái sử dụng các class UI (Buttons, Glassmorphism Cards) bằng Vanilla CSS. Mọi quyết định style đều phải tham chiếu tới tài liệu docs/design.md.

## Acceptance Criteria

### Giao diện và Trải nghiệm
- [ ] Hero Section được code bằng HTML/CSS tái hiện đúng layout của hình ảnh tham chiếu (có header, text lớn, UI overlay đánh giá 5 sao, button bo tròn).
- [ ] Trang web responsive 100%, không xuất hiện thanh cuộn ngang trên thiết bị di động (320px - 480px).
- [ ] Bảng màu sử dụng đúng các tone trung tính ấm, trắng và đen; không dùng các màu y tế cổ điển như xanh dương y tế hay xanh lá.

### Chức năng kiểm chứng
- [ ] Nút CTA và Form đặt lịch có hiệu ứng hover tương tác mượt mà.
- [ ] Form đặt hẹn có cơ chế báo lỗi hiển thị rõ ràng khi bỏ trống các trường bắt buộc (Họ tên, SĐT).

## 2026-07-24T04:56:20Z

Refine the UI and content of a modern Dental Clinic website. The goal is to ensure content consistency, implement dual-language support (Vietnamese default + English), enhance visual appeal with images and keyword highlighting, and update design documentation for future reusability.

Working directory: /Users/macmini/Documents/Vibe code/dental-clinic
Integrity mode: development

## Requirements

### R1. Content & Dual-Language Support
Review all website content for authenticity and consistency. Write and implement content for two languages (Vietnamese as default, and English). The team has full autonomy to decide the best technical implementation for the language toggle (e.g., JS with JSON, data-attributes, or separate files).

### R2. UI & Visual Enhancements
Enhance the "Testimonials" section by adding more patient images. Add `<strong>` tags to captivating keywords across all section titles, subtitles, the footer description, and the Hero title to create strong visual highlights. Perform a general UI review to ensure high aesthetic quality.

### R3. Design System Documentation
Update `docs/design.md` and any related system design documents to accurately reflect the current design tokens, components, and layout rules (e.g., Tailwind migration, Typography scales) so they are perfectly standard and reusable.

## Acceptance Criteria

### Content & Localization
- [ ] Content is available in both Vietnamese and English.
- [ ] Language toggle or structure allows switching/viewing both languages seamlessly.
- [ ] The tone is professional, authentic, and consistent throughout the site.

### UI & Aesthetics
- [ ] The Testimonials section contains multiple patient images seamlessly integrated into the design.
- [ ] `<strong>` tags are programmatically or manually applied to key action words or impactful terms in the Hero title, section titles, subtitles, and footer description, changing their font-weight as per the design system.
- [ ] UI is reviewed and visually polished, with no broken layouts on desktop or mobile.

### Documentation
- [ ] `docs/design.md` is fully updated with the latest styling methodologies (e.g., the transition to Tailwind in specific sections, correct font families like Inter/Roboto Condensed, and updated color tokens).

