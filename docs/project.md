# 🎯 Thông tin & Kiến trúc Dự án: Dental CLINIC (Nha Khoa Sơn)

## 1. Mục tiêu Cốt lõi
- Xây dựng Landing Page tĩnh (Static Web) giới thiệu Viện Nha Khoa Thẩm Mỹ Dental CLINIC.
- Tối ưu hóa trải nghiệm người dùng (UI/UX) và định vị thương hiệu ở phân khúc cao cấp (Editorial Fashion & Beauty Style).
- Đạt tỷ lệ chuyển đổi tối đa khách hàng đăng ký tư vấn dịch vụ qua Form Đặt Lịch.

## 2. Cấu trúc Trang (Sitemap & Component Layout)
1. **Site Header:** Logo thương hiệu, Thanh điều hướng (Về chúng tôi, Dịch vụ, Đội ngũ bác sĩ, Bảng giá), Nút chuyển ngôn ngữ VN/EN, Nút CTA "Tư Vấn Ngay", Menu Drawer di động.
2. **Hero Section (`#hero`):** Canvas trình chiếu cuộn mượt, Headline Display lớn, Thẻ nổi 15+ năm kinh nghiệm & 99% hài lòng.
3. **Đối tác Marquee (`.partner-marquee`):** Dải logo thương hiệu đối tác lớn (Invisalign, Straumann, Nobel Biocare, 3M, Dentsply, Ivoclar).
4. **Giới thiệu (`#about`):** Khung tiêu đề magazine `data-i18n-html`, bộ 3 ảnh ghép editorial, mô tả sứ mệnh & nút CTA Đặt lịch.
5. **Đội ngũ Bác sĩ (`#team`):** Khung slider 6 chuyên gia nha khoa hàng đầu kèm chức danh và ảnh chuyển màu đen trắng khi hover.
6. **Dịch vụ Nổi bật (`#services`):** Slider 4 thẻ dịch vụ chính (Nha khoa điều trị, Vệ sinh chuyên nghiệp, Cấy ghép Implant, Nha khoa thẩm mỹ).
7. **Kết quả Khách hàng (`#testimonials`):** Gallery slider 6 thẻ `.testimonial-card` phong phú gồm ảnh so sánh nụ cười Trước/Sau (badge Trước/Sau), quote cảm nhận từ bệnh nhân, avatar và dịch vụ thực hiện.
8. **Bảng Giá Dịch Vụ (`#pricing`):** Danh sách bảng giá độc quyền trình bày dạng list phẳng tối giản sang trọng.
9. **Đăng ký Tư vấn (`#booking`):** Khung Navy Blue chứa Form đăng ký tư vấn riêng với Client-side Validation (Họ tên, SĐT di động Việt Nam, Ngày hẹn, Dịch vụ).
10. **Site Footer:** Thông tin thương hiệu, liên kết điều hướng, giờ làm việc, địa chỉ Dublin & mạng xã hội.

## 3. Tech Stack & Kiến trúc Kỹ thuật
- **HTML/CSS/JS Engine:** HTML5 Semantic, Tailwind CSS Play CDN (Custom Theme Configuration), CSS Custom Properties (`css/tokens.css`, `css/components.css`, `css/main.css`).
- **Đa Ngôn Ngữ (Dual-Language i18n):** `js/i18n.js` hỗ trợ Tiếng Việt & Tiếng Anh qua attributes `data-i18n`, `data-i18n-html`, `data-i18n-placeholder`, `data-i18n-alt`, `data-i18n-aria`, `[data-lang]`.
- **Responsive Strategy:** Standard 100% Mobile-First per `GEMINI.md` (< 1024px vs >= 1024px).

## 4. Tiến độ Milestone (Milestone Status)
- **Milestone 1 (M1 - UI Foundation & Tailwind Integration):** Hoàn thành tích hợp Tailwind CDN, hệ thống Design Tokens, và thư viện Component base.
- **Milestone 2 (M2 - UI & Visual Enhancements):** Hoàn thành thêm điểm nhấn `<strong>` cho 17 tiêu đề & mô tả, chuyển đổi `data-i18n-html` cho 4 khối desc chính, và nâng cấp slider `#testimonials` thành 6 thẻ `.testimonial-card` đầy đủ avatar, ảnh Trước/Sau, quote và tag dịch vụ.
- **Milestone 3 (M3 - Design System Documentation Update):** Hoàn thành cập nhật toàn bộ tài liệu `docs/design.md`, `docs/components.md`, `docs/project.md` và `PROJECT.md`.
