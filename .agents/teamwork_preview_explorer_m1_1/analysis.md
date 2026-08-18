# Comprehensive Content Analysis & i18n Dictionary Proposal

## Executive Summary
This document provides a line-by-line audit of all user-visible text content within `index.html` of **Dental CLINIC**, categorizing each text element into a structured JSON schema for Vietnamese (default) and English dual-language support.

---

## 1. Line-by-Line Content Audit & Key Mapping

Below is the complete breakdown of every user-visible text item in `index.html`, including metadata, navigation, hero section, editorial sections, pricing, booking form, and footer.

| Line Range | Category / Element | Current Text in `index.html` | Proposed Key | Vietnamese (Default) | English (EN) |
|---|---|---|---|---|---|
| **Meta & Title** | | | | | |
| 6 | Meta Description | `Dental CLINIC - Viện Nha Khoa Thẩm Mỹ & Kiến Tạo Nụ Cười Editorial Cao Cấp. Bọc răng sứ Veneer, Niềng răng Invisalign, Trồng răng Implant.` | `meta.description` | `Dental CLINIC - Viện Nha Khoa Thẩm Mỹ & Kiến Tạo Nụ Cười Editorial Cao Cấp. Bọc răng sứ Veneer, Niềng răng Invisalign, Trồng răng Implant.` | `Dental CLINIC - Premium Editorial Aesthetic Dental Institute. Veneers, Invisalign Aligners, Dental Implants.` |
| 7 | Page Title | `Dental CLINIC \| Nụ Cười Tỏa Sáng - Đẳng Cấp Thẩm Mỹ` | `meta.title` | `Dental CLINIC \| Nụ Cười Tỏa Sáng - Đẳng Cấp Thẩm Mỹ` | `Dental CLINIC \| Radiant Smiles - High Aesthetic Excellence` |
| **Site Header & Nav** | | | | | |
| 47-49 | Brand Logo | `DENTAL<br>CLINIC` | `header.logo` | `DENTAL<br>CLINIC` | `DENTAL<br>CLINIC` |
| 55 | Desktop Nav Link | `Về Chúng Tôi` | `header.nav.about` | `Về Chúng Tôi` | `About Us` |
| 56 | Desktop Nav Link | `Dịch Vụ` | `header.nav.services` | `Dịch Vụ` | `Services` |
| 57 | Desktop Nav Link | `Đội Ngũ Bác Sĩ` | `header.nav.doctors` | `Đội Ngũ Bác Sĩ` | `Our Doctors` |
| 58 | Desktop Nav Link | `Bảng Giá` | `header.nav.pricing` | `Bảng Giá` | `Pricing` |
| 64, 90 | Lang VN Button | `VN` | `header.lang.vn` | `VN` | `VN` |
| 66, 92 | Lang EN Button | `EN` | `header.lang.en` | `EN` | `EN` |
| 69, 95 | Header CTA Button | `Tư Vấn Ngay` | `header.cta` | `Tư Vấn Ngay` | `Book Consultation` |
| 75 | Mobile Hamburger Aria | `Mở menu di động` | `header.mobile_menu_aria` | `Mở menu di động` | `Open mobile menu` |
| 85 | Mobile Nav Link | `Về Chúng Tôi` | `header.mobile_nav.about` | `Về Chúng Tôi` | `About Us` |
| 86 | Mobile Nav Link | `Dịch Vụ Nổi Bật` | `header.mobile_nav.services` | `Dịch Vụ Nổi Bật` | `Featured Services` |
| 87 | Mobile Nav Link | `Đội Ngũ Bác Sĩ` | `header.mobile_nav.doctors` | `Đội Ngũ Bác Sĩ` | `Our Doctors` |
| 88 | Mobile Nav Link | `Bảng Giá` | `header.mobile_nav.pricing` | `Bảng Giá` | `Pricing` |
| **Hero Section** | | | | | |
| 117-119 | Hero Badge | `EST. 2009 • DUBLIN, IRELAND` | `hero.badge` | `THÀNH LẬP 2009 • DUBLIN, IRELAND` | `EST. 2009 • DUBLIN, IRELAND` |
| 122-126 | Hero Main Title | `Healthy<br>Smiles Start<br>Here :)` | `hero.title` | `Nụ Cười Rạng Rỡ<br>Bắt Đầu Tại Đây :)` | `Healthy<br>Smiles Start<br>Here :)` |
| 134 | Floating Card 1 Subtitle | `Years of Professional<br>Experience in Patient Care` | `hero.card1_subtitle` | `Năm kinh nghiệm chuyên môn<br>trong chăm sóc bệnh nhân` | `Years of Professional<br>Experience in Patient Care` |
| 137 | Floating Card 1 Stat | `15+` | `hero.card1_stat` | `15+` | `15+` |
| 144 | Floating Card 2 Subtitle | `Patient Satisfaction Rate<br>Through Quality Care` | `hero.card2_subtitle` | `Tỷ lệ bệnh nhân hài lòng<br>với chất lượng dịch vụ` | `Patient Satisfaction Rate<br>Through Quality Care` |
| 147 | Floating Card 2 Stat | `99%` | `hero.card2_stat` | `99%` | `99%` |
| **Partner Marquee** | | | | | |
| 170-175 | Partner Logos | `Invisalign`, `Straumann`, `Nobel Biocare`, `3M Oral Care`, `Dentsply Sirona`, `Ivoclar` | `partners.list` | *(Trademarks preserved)* | *(Trademarks preserved)* |
| **About Us Section** | | | | | |
| 198-202 | About Title | `Over 12 years <strong>of</strong><br>Expertise in Caring<br><strong>for Your Smile</strong>` | `about.title` | `Hơn 12 năm <strong>kinh nghiệm</strong><br>chăm sóc chuyên sâu<br><strong>cho nụ cười của bạn</strong>` | `Over 12 years <strong>of</strong><br>Expertise in Caring<br><strong>for Your Smile</strong>` |
| 205-207 | About Main Description | `At our clinic, <strong>your comfort and oral health</strong> are our top priorities...` | `about.desc_main` | `Tại phòng khám của chúng tôi, <strong>sự thoải mái và sức khỏe răng miệng của bạn</strong> là ưu tiên hàng đầu. Với hơn 12 năm kinh nghiệm trong ngành nha khoa, chúng tôi kết hợp <strong>công nghệ hiện đại</strong> với sự chăm sóc tận tâm để đảm bảo mỗi lần khám đều nhẹ nhàng và hiệu quả.` | `At our clinic, <strong>your comfort and oral health</strong> are our top priorities. With over 12 years of experience in dentistry, we combine <strong>modern technology</strong> with gentle care to ensure every visit is stress-free and effective.` |
| 215 | Image 1 Alt Text | `Clinic Interior` | `about.img1_alt` | `Nội thất phòng khám` | `Clinic Interior` |
| 220 | Image 2 Alt Text | `Doctor Working` | `about.img2_alt` | `Bác sĩ đang điều trị` | `Doctor Working` |
| 225 | Image 3 Alt Text | `Reception` | `about.img3_alt` | `Khu vực lễ tân` | `Reception` |
| 229-233 | About Secondary Desc | `Our team is dedicated to <strong>creating healthy</strong>, confident smiles for patients of all ages.` | `about.desc_sec` | `Đội ngũ của chúng tôi luôn tận tâm <strong>kiến tạo nụ cười khỏe mạnh</strong>, tự tin cho khách hàng mọi lứa tuổi.` | `Our team is dedicated to <strong>creating healthy</strong>, confident smiles for patients of all ages.` |
| 238 | About CTA Button | `Book a<br>Consultation` | `about.cta` | `Đặt Lịch<br>Tư Vấn` | `Book a<br>Consultation` |
| **Team Section** | | | | | |
| 252-256 | Team Title | `Our Experienced Team<br><strong>Focused on Your</strong><br><strong>Comfort and Care</strong>` | `team.title` | `Đội Ngũ Chuyên Gia<br><strong>Tận Tâm Vì Sự Thoải Mái</strong><br><strong>Và Sức Khỏe Của Bạn</strong>` | `Our Experienced Team<br><strong>Focused on Your</strong><br><strong>Comfort and Care</strong>` |
| 259-261 | Team Description | `<strong>Every specialist</strong> in our clinic combines experience, precision, and <strong>genuine respect</strong> for each patient.` | `team.desc` | `<strong>Mỗi chuyên gia</strong> tại phòng khám chúng tôi đều kết hợp kinh nghiệm, sự chính xác và <strong>sự tôn trọng chân thành</strong> dành cho từng bệnh nhân.` | `<strong>Every specialist</strong> in our clinic combines experience, precision, and <strong>genuine respect</strong> for each patient.` |
| 264 | Prev Button Aria | `Previous` | `team.prev_aria` | `Trước` | `Previous` |
| 267 | Next Button Aria | `Next` | `team.next_aria` | `Sau` | `Next` |
| 282-285 | Doctor 1 | `Dr. Lucas Moreau` / `Prosthodontist` | `team.doc1.name`, `team.doc1.role` | `BS. Lucas Moreau` / `Chuyên Gia Phục Hình Răng` | `Dr. Lucas Moreau` / `Prosthodontist` |
| 290-293 | Doctor 2 | `Dr. Daniel Hughes` / `Oral Surgeon` | `team.doc2.name`, `team.doc2.role` | `BS. Daniel Hughes` / `Bác Sĩ Phẫu Thuật Hàm Mặt` | `Dr. Daniel Hughes` / `Oral Surgeon` |
| 298-301 | Doctor 3 | `Dr. Olivia Bennett` / `Pediatric Dentist` | `team.doc3.name`, `team.doc3.role` | `BS. Olivia Bennett` / `Bác Sĩ Nha Khoa Trẻ Em` | `Dr. Olivia Bennett` / `Pediatric Dentist` |
| 306-309 | Doctor 4 | `Dr. Marcus Johnson` / `Orthodontist` | `team.doc4.name`, `team.doc4.role` | `BS. Marcus Johnson` / `Chuyên Gia Chỉnh Nha` | `Dr. Marcus Johnson` / `Orthodontist` |
| 314-317 | Doctor 5 | `Dr. Elena Rostova` / `Periodontist` | `team.doc5.name`, `team.doc5.role` | `BS. Elena Rostova` / `Chuyên Gia Nha Chu` | `Dr. Elena Rostova` / `Periodontist` |
| 322-325 | Doctor 6 | `Dr. Carlos Mendes` / `Endodontist` | `team.doc6.name`, `team.doc6.role` | `BS. Carlos Mendes` / `Chuyên Gia Điều Trị Nội Nha` | `Dr. Carlos Mendes` / `Endodontist` |
| **Services Section** | | | | | |
| 339-341 | Services Title | `Complete Care Solutions <strong>for Healthy</strong><strong>and Beautiful</strong> <strong>Smiles</strong>` | `services.title` | `Giải Pháp Chăm Sóc Toàn Diện <strong>Cho Nụ Cười Khỏe</strong> <strong>Và Đẹp Rạng Rỡ</strong>` | `Complete Care Solutions <strong>for Healthy</strong><strong>and Beautiful</strong> <strong>Smiles</strong>` |
| 344-346 | Services Description | `We offer comprehensive dental services... combining <strong>modern technology</strong>... <strong>the best results.</strong>` | `services.desc` | `Chúng tôi cung cấp các dịch vụ nha khoa toàn diện giúp nụ cười của bạn luôn khỏe mạnh, vững chắc và đẹp rạng ngời. Đội ngũ kết hợp <strong>công nghệ hiện đại</strong> với sự chăm sóc cá nhân hóa để mang lại <strong>kết quả tối ưu.</strong>` | `We offer comprehensive dental services to keep your smile healthy, strong, and beautiful. Our team combines <strong>modern technology</strong> with personalized care to ensure <strong>the best results.</strong>` |
| 370-372 | Service Card 1 | `Therapeutic<br>Dentistry` / `Treatment of<br>cavities, pulpitis, and<br>tooth restoration` | `services.card1.title`, `services.card1.desc` | `Nha Khoa<br>Điều Trị` / `Điều trị sâu răng,<br>viêm tủy và phục hồi<br>răng hư tổn` | `Therapeutic<br>Dentistry` / `Treatment of<br>cavities, pulpitis, and<br>tooth restoration` |
| 380-382 | Service Card 2 | `Professional<br>Hygiene` / `Cleaning,<br>prevention, and<br>gum health` | `services.card2.title`, `services.card2.desc` | `Vệ Sinh<br>Chuyên Nghiệp` / `Làm sạch, phòng ngừa<br>bệnh nha khoa và<br>chăm sóc nướu` | `Professional<br>Hygiene` / `Cleaning,<br>prevention, and<br>gum health` |
| 390-392 | Service Card 3 | `Implants &<br>Surgery` / `Reliable solutions<br>for tooth<br>replacement` | `services.card3.title`, `services.card3.desc` | `Cấy Ghép Implant &<br>Phẫu Thuật` / `Giải pháp an toàn<br>và bền vững cho răng<br>đã mất` | `Implants &<br>Surgery` / `Reliable solutions<br>for tooth<br>replacement` |
| 403-405 | Service Card 4 | `Cosmetic<br>Dentistry` / `Veneers, teeth<br>whitening, and<br>smile design` | `services.card4.title`, `services.card4.desc` | `Nha Khoa<br>Thẩm Mỹ` / `Dán sứ Veneer, tẩy<br>trắng răng và thiết kế<br>nụ cười` | `Cosmetic<br>Dentistry` / `Veneers, teeth<br>whitening, and<br>smile design` |
| **Testimonials Section** | | | | | |
| 422-426 | Testimonials Title | `Patient Trust Us - <strong>and</strong><br><strong>the Result Speaks</strong><br><strong>for Themselves</strong>` | `testimonials.title` | `Khách Hàng Tin Tưởng Chúng Tôi - <strong>Và</strong><br><strong>Kết Quả Là Minh Chứng</strong><br><strong>Rõ Ràng Nhất</strong>` | `Patient Trust Us - <strong>and</strong><br><strong>the Result Speaks</strong><br><strong>for Themselves</strong>` |
| 429-431 | Testimonials Desc | `Every smile you see here tells a story of care, precision, and transformation...` | `testimonials.desc` | `Mỗi nụ cười bạn thấy ở đây đều là câu chuyện về sự chăm sóc, tính chính xác và sự thay đổi tích cực. Chúng tôi tập trung vào kết quả thực tế giúp bệnh nhân tự tin mỗi ngày.` | `Every smile you see here tells a story of care, precision, and transformation. We focus on real results that make our patients feel confident every single day.` |
| 448-457 | Gallery Alt Texts | `Happy Patient 1` ... `4` | `testimonials.img_alt_1` ... `4` | `Khách hàng hài lòng 1` ... `4` | `Happy Patient 1` ... `4` |
| **Pricing Section** | | | | | |
| 470-473 | Pricing Title | `Signature<br><strong>Treatments</strong>` | `pricing.title` | `Dịch Vụ<br><strong>Nổi Bật</strong>` | `Signature<br><strong>Treatments</strong>` |
| 476-478 | Pricing Description | `Exclusive service packages designed for those who seek the highest standards of dental care, utilizing state-of-the-art technology.` | `pricing.desc` | `Các gói dịch vụ cao cấp được thiết kế dành riêng cho những ai tìm kiếm tiêu chuẩn nha khoa vượt trội với công nghệ tiên tiến nhất.` | `Exclusive service packages designed for those who seek the highest standards of dental care, utilizing state-of-the-art technology.` |
| 492-498 | Item 1 | `General Dentistry` / `Comprehensive exam, 3D X-ray, scaling, and laser whitening.` / `From` / `1.5M VND` | `pricing.item1.title`, `pricing.item1.desc`, `pricing.from`, `pricing.item1.amount` | `Nha Khoa Tổng Quát` / `Khám tổng quát, chụp X-quang 3D, cạo vôi răng và tẩy trắng laser.` / `Từ` / `1.5 Tr` | `General Dentistry` / `Comprehensive exam, 3D X-ray, scaling, and laser whitening.` / `From` / `1.5M VND` |
| 506-513 | Item 2 | `Smile Design Veneer` / `Ultra-thin 0.2mm Emax porcelain, 3D customized design, 15-year warranty.` / `From` / `8.0M VND/Tooth` | `pricing.item2.title`, `pricing.item2.desc`, `pricing.item2.amount` | `Dán Sứ Veneer Smile Design` / `Sứ Emax siêu mỏng 0.2mm, thiết kế 3D cá nhân hóa, bảo hành 15 năm.` / `8.0 Tr/Răng` | `Smile Design Veneer` / `Ultra-thin 0.2mm Emax porcelain, 3D customized design, 15-year warranty.` / `8.0M VND/Tooth` |
| 520-528 | Item 3 | `Imperial Implant` / `Swiss Straumann implant, sterile surgery, lifetime warranty.` / `From` / `22.0M VND/Implant` | `pricing.item3.title`, `pricing.item3.desc`, `pricing.item3.amount` | `Trồng Răng Imperial Implant` / `Trụ Straumann Thụy Sĩ, phẫu thuật vô trùng, bảo hành trọn đời.` / `22.0 Tr/Trụ` | `Imperial Implant` / `Swiss Straumann implant, sterile surgery, lifetime warranty.` / `22.0M VND/Implant` |
| **Booking Form** | | | | | |
| 544-547 | Booking Title | `Request a<br><strong class="font-medium">Private Consultation</strong>` | `booking.title` | `Đăng Ký<br><strong class="font-medium">Tư Vấn Riêng</strong>` | `Request a<br><strong class="font-medium">Private Consultation</strong>` |
| 550-552 | Booking Description | `Experience world-class dental care. Leave your details below and our concierge team will reach out to arrange your visit.` | `booking.desc` | `Trải nghiệm dịch vụ nha khoa tiêu chuẩn quốc tế. Vui lòng để lại thông tin, đội ngũ chuyên viên sẽ liên hệ sắp xếp lịch hẹn cho bạn.` | `Experience world-class dental care. Leave your details below and our concierge team will reach out to arrange your visit.` |
| 563 | Name Placeholder | `Full Name` | `booking.form.name_placeholder` | `Họ và Tên` | `Full Name` |
| 567 | Phone Placeholder | `Phone Number` | `booking.form.phone_placeholder` | `Số Điện Thoại` | `Phone Number` |
| 571 | Date Placeholder | `Preferred Date` | `booking.form.date_placeholder` | `Ngày Dự Kiến Đặt Hẹn` | `Preferred Date` |
| 576 | Service Default Option | `Select Service` | `booking.form.select_default` | `Chọn Dịch Vụ` | `Select Service` |
| 577-580 | Service Options | `Smile Design Veneer`, `Invisalign`, `Imperial Implant`, `General / Other` | `booking.form.opt_veneer`, `opt_invisalign`, `opt_implant`, `opt_other` | `Dán Sứ Veneer Smile Design`, `Niềng Răng Invisalign`, `Trồng Răng Imperial Implant`, `Nha Khoa Tổng Quát / Khác` | `Smile Design Veneer`, `Invisalign Aligners`, `Imperial Implant`, `General / Other` |
| 586 | Submit Button | `Gửi Yêu Cầu` | `booking.form.submit_button` | `Gửi Yêu Cầu` | `Submit Request` |
| **Footer Section** | | | | | |
| 608-610 | Footer Desc | `We offer comprehensive dental services to keep your smile healthy, strong, and beautiful...` | `footer.desc` | `Chúng tôi cung cấp các dịch vụ nha khoa toàn diện giúp nụ cười của bạn luôn khỏe mạnh, vững chắc và đẹp rạng ngời. Công nghệ hiện đại kết hợp chăm sóc cá nhân hóa mang đến kết quả tối ưu.` | `We offer comprehensive dental services to keep your smile healthy, strong, and beautiful. Modern technology combined with personalized care to ensure the best results.` |
| 613, 616, 619 | Social Aria Labels | `TikTok`, `Instagram`, `Facebook` | `footer.social_tiktok_aria`, `social_instagram_aria`, `social_facebook_aria` | `TikTok`, `Instagram`, `Facebook` | `TikTok`, `Instagram`, `Facebook` |
| 629 | Column 1 Heading | `Explore` | `footer.col1_heading` | `Khám Phá` | `Explore` |
| 630-634 | Column 1 Links | `About Us`, `Services`, `Our Doctors`, `Patient Results`, `Pricing` | `footer.nav.about`, `services`, `doctors`, `results`, `pricing` | `Về Chúng Tôi`, `Dịch Vụ`, `Đội Ngũ Bác Sĩ`, `Kết Quả Khách Hàng`, `Bảng Giá` | `About Us`, `Services`, `Our Doctors`, `Patient Results`, `Pricing` |
| 638 | Column 2 Heading | `Working Hours` | `footer.col2_heading` | `Giờ Làm Việc` | `Working Hours` |
| 639-641 | Column 2 Hours | `Mon - Fri: 9:00 AM - 7:00 PM`, `Sat: 10:00 AM - 4:00 PM`, `Sun: Closed` | `footer.hours.weekdays`, `saturday`, `sunday` | `Thứ 2 - Thứ 6: 9:00 - 19:00`, `Thứ 7: 10:00 - 16:00`, `Chủ Nhật: Nghỉ` | `Mon - Fri: 9:00 AM - 7:00 PM`, `Sat: 10:00 AM - 4:00 PM`, `Sun: Closed` |
| 645 | Column 3 Heading | `Contact` | `footer.col3_heading` | `Liên Hệ` | `Contact` |
| 646, 647 | Column 3 Info | `123 Main Street,<br>Dublin, Ireland`, `+353-1234567<br>contact@dentalclinic.com` | `footer.address`, `footer.contact_details` | `123 Đường Main,<br>Dublin, Ireland`, `+353-1234567<br>contact@dentalclinic.com` | `123 Main Street,<br>Dublin, Ireland`, `+353-1234567<br>contact@dentalclinic.com` |
| 656 | Bottom Copyright | `© 2024 Dental CLINIC. All rights reserved.` | `footer.copyright` | `© 2024 Dental CLINIC. Tất cả quyền được bảo lưu.` | `© 2024 Dental CLINIC. All rights reserved.` |
| 657 | Bottom Design Credit | `Design by Hubcom` | `footer.credits` | `Thiết kế bởi Hubcom` | `Design by Hubcom` |

---

## 2. Proposed JSON Dictionary Structures

### 2.1 `assets/i18n/vi.json` (Default Language)

```json
{
  "meta": {
    "title": "Dental CLINIC | Nụ Cười Tỏa Sáng - Đẳng Cấp Thẩm Mỹ",
    "description": "Dental CLINIC - Viện Nha Khoa Thẩm Mỹ & Kiến Tạo Nụ Cười Editorial Cao Cấp. Bọc răng sứ Veneer, Niềng răng Invisalign, Trồng răng Implant."
  },
  "header": {
    "logo": "DENTAL<br>CLINIC",
    "nav": {
      "about": "Về Chúng Tôi",
      "services": "Dịch Vụ",
      "doctors": "Đội Ngũ Bác Sĩ",
      "pricing": "Bảng Giá"
    },
    "mobile_nav": {
      "about": "Về Chúng Tôi",
      "services": "Dịch Vụ Nổi Bật",
      "doctors": "Đội Ngũ Bác Sĩ",
      "pricing": "Bảng Giá"
    },
    "cta": "Tư Vấn Ngay",
    "mobile_menu_aria": "Mở menu di động"
  },
  "hero": {
    "badge": "THÀNH LẬP 2009 • DUBLIN, IRELAND",
    "title": "Nụ Cười Rạng Rỡ<br>Bắt Đầu Tại Đây :)",
    "card1_subtitle": "Năm kinh nghiệm chuyên môn<br>trong chăm sóc bệnh nhân",
    "card1_stat": "15+",
    "card2_subtitle": "Tỷ lệ bệnh nhân hài lòng<br>với chất lượng dịch vụ",
    "card2_stat": "99%"
  },
  "about": {
    "title": "Hơn 12 năm <strong>kinh nghiệm</strong><br>chăm sóc chuyên sâu<br><strong>cho nụ cười của bạn</strong>",
    "desc_main": "Tại phòng khám của chúng tôi, <strong>sự thoải mái và sức khỏe răng miệng của bạn</strong> là ưu tiên hàng đầu. Với hơn 12 năm kinh nghiệm trong ngành nha khoa, chúng tôi kết hợp <strong>công nghệ hiện đại</strong> với sự chăm sóc tận tâm để đảm bảo mỗi lần khám đều nhẹ nhàng và hiệu quả.",
    "desc_sec": "Đội ngũ của chúng tôi luôn tận tâm <strong>kiến tạo nụ cười khỏe mạnh</strong>, tự tin cho khách hàng mọi lứa tuổi.",
    "cta": "Đặt Lịch<br>Tư Vấn",
    "img1_alt": "Nội thất phòng khám",
    "img2_alt": "Bác sĩ đang điều trị",
    "img3_alt": "Khu vực lễ tân"
  },
  "team": {
    "title": "Đội Ngũ Chuyên Gia<br><strong>Tận Tâm Vì Sự Thoải Mái</strong><br><strong>Và Sức Khỏe Của Bạn</strong>",
    "desc": "<strong>Mỗi chuyên gia</strong> tại phòng khám chúng tôi đều kết hợp kinh nghiệm, sự chính xác và <strong>sự tôn trọng chân thành</strong> dành cho từng bệnh nhân.",
    "prev_aria": "Trước",
    "next_aria": "Sau",
    "doc1": {
      "name": "BS. Lucas Moreau",
      "role": "Chuyên Gia Phục Hình Răng"
    },
    "doc2": {
      "name": "BS. Daniel Hughes",
      "role": "Bác Sĩ Phẫu Thuật Hàm Mặt"
    },
    "doc3": {
      "name": "BS. Olivia Bennett",
      "role": "Bác Sĩ Nha Khoa Trẻ Em"
    },
    "doc4": {
      "name": "BS. Marcus Johnson",
      "role": "Chuyên Gia Chỉnh Nha"
    },
    "doc5": {
      "name": "BS. Elena Rostova",
      "role": "Chuyên Gia Nha Chu"
    },
    "doc6": {
      "name": "BS. Carlos Mendes",
      "role": "Chuyên Gia Điều Trị Nội Nha"
    }
  },
  "services": {
    "title": "Giải Pháp Chăm Sóc Toàn Diện <strong>Cho Nụ Cười Khỏe</strong> <strong>Và Đẹp Rạng Rỡ</strong>",
    "desc": "Chúng tôi cung cấp các dịch vụ nha khoa toàn diện giúp nụ cười của bạn luôn khỏe mạnh, vững chắc và đẹp rạng ngời. Đội ngũ kết hợp <strong>công nghệ hiện đại</strong> với sự chăm sóc cá nhân hóa để mang lại <strong>kết quả tối ưu.</strong>",
    "card1": {
      "title": "Nha Khoa<br>Điều Trị",
      "desc": "Điều trị sâu răng,<br>viêm tủy và phục hồi<br>răng hư tổn"
    },
    "card2": {
      "title": "Vệ Sinh<br>Chuyên Nghiệp",
      "desc": "Làm sạch, phòng ngừa<br>bệnh nha khoa và<br>chăm sóc nướu"
    },
    "card3": {
      "title": "Cấy Ghép Implant &<br>Phẫu Thuật",
      "desc": "Giải pháp an toàn<br>và bền vững cho răng<br>đã mất"
    },
    "card4": {
      "title": "Nha Khoa<br>Thẩm Mỹ",
      "desc": "Dán sứ Veneer, tẩy<br>trắng răng và thiết kế<br>nụ cười"
    }
  },
  "testimonials": {
    "title": "Khách Hàng Tin Tưởng Chúng Tôi - <strong>Và</strong><br><strong>Kết Quả Là Minh Chứng</strong><br><strong>Rõ Ràng Nhất</strong>",
    "desc": "Mỗi nụ cười bạn thấy ở đây đều là câu chuyện về sự chăm sóc, tính chính xác và sự thay đổi tích cực. Chúng tôi tập trung vào kết quả thực tế giúp bệnh nhân tự tin mỗi ngày.",
    "img_alt_1": "Khách hàng hài lòng 1",
    "img_alt_2": "Khách hàng hài lòng 2",
    "img_alt_3": "Khách hàng hài lòng 3",
    "img_alt_4": "Khách hàng hài lòng 4"
  },
  "pricing": {
    "title": "Dịch Vụ<br><strong>Nổi Bật</strong>",
    "desc": "Các gói dịch vụ cao cấp được thiết kế dành riêng cho những ai tìm kiếm tiêu chuẩn nha khoa vượt trội với công nghệ tiên tiến nhất.",
    "from": "Từ",
    "item1": {
      "title": "Nha Khoa Tổng Quát",
      "desc": "Khám tổng quát, chụp X-quang 3D, cạo vôi răng và tẩy trắng laser.",
      "amount": "1.5 Tr",
      "unit": "VNĐ"
    },
    "item2": {
      "title": "Dán Sứ Veneer Smile Design",
      "desc": "Sứ Emax siêu mỏng 0.2mm, thiết kế 3D cá nhân hóa, bảo hành 15 năm.",
      "amount": "8.0 Tr",
      "unit": "VNĐ/Răng"
    },
    "item3": {
      "title": "Trồng Răng Imperial Implant",
      "desc": "Trụ Straumann Thụy Sĩ, phẫu thuật vô trùng, bảo hành trọn đời.",
      "amount": "22.0 Tr",
      "unit": "VNĐ/Trụ"
    }
  },
  "booking": {
    "title": "Đăng Ký<br><strong class=\"font-medium\">Tư Vấn Riêng</strong>",
    "desc": "Trải nghiệm dịch vụ nha khoa tiêu chuẩn quốc tế. Vui lòng để lại thông tin, đội ngũ chuyên viên sẽ liên hệ sắp xếp lịch hẹn cho bạn.",
    "form": {
      "name_placeholder": "Họ và Tên",
      "phone_placeholder": "Số Điện Thoại",
      "date_placeholder": "Ngày Dự Kiến Đặt Hẹn",
      "select_default": "Chọn Dịch Vụ",
      "opt_veneer": "Dán Sứ Veneer Smile Design",
      "opt_invisalign": "Niềng Răng Invisalign",
      "opt_implant": "Trồng Răng Imperial Implant",
      "opt_other": "Nha Khoa Tổng Quát / Khác",
      "submit_button": "Gửi Yêu Cầu"
    }
  },
  "footer": {
    "desc": "Chúng tôi cung cấp các dịch vụ nha khoa toàn diện giúp nụ cười của bạn luôn khỏe mạnh, vững chắc và đẹp rạng ngời. Công nghệ hiện đại kết hợp chăm sóc cá nhân hóa mang đến kết quả tối ưu.",
    "col1_heading": "Khám Phá",
    "col2_heading": "Giờ Làm Việc",
    "col3_heading": "Liên Hệ",
    "nav": {
      "about": "Về Chúng Tôi",
      "services": "Dịch Vụ",
      "doctors": "Đội Ngũ Bác Sĩ",
      "results": "Kết Quả Khách Hàng",
      "pricing": "Bảng Giá"
    },
    "hours": {
      "weekdays": "Thứ 2 - Thứ 6: 9:00 - 19:00",
      "saturday": "Thứ 7: 10:00 - 16:00",
      "sunday": "Chủ Nhật: Nghỉ"
    },
    "address": "123 Đường Main,<br>Dublin, Ireland",
    "contact_details": "+353-1234567<br>contact@dentalclinic.com",
    "copyright": "© 2024 Dental CLINIC. Tất cả quyền được bảo lưu.",
    "credits": "Thiết kế bởi Hubcom"
  }
}
```

---

### 2.2 `assets/i18n/en.json` (English Language)

```json
{
  "meta": {
    "title": "Dental CLINIC | Radiant Smiles - High Aesthetic Excellence",
    "description": "Dental CLINIC - Premium Editorial Aesthetic Dental Institute. Veneers, Invisalign Aligners, Dental Implants."
  },
  "header": {
    "logo": "DENTAL<br>CLINIC",
    "nav": {
      "about": "About Us",
      "services": "Services",
      "doctors": "Our Doctors",
      "pricing": "Pricing"
    },
    "mobile_nav": {
      "about": "About Us",
      "services": "Featured Services",
      "doctors": "Our Doctors",
      "pricing": "Pricing"
    },
    "cta": "Book Consultation",
    "mobile_menu_aria": "Open mobile menu"
  },
  "hero": {
    "badge": "EST. 2009 • DUBLIN, IRELAND",
    "title": "Healthy<br>Smiles Start<br>Here :)",
    "card1_subtitle": "Years of Professional<br>Experience in Patient Care",
    "card1_stat": "15+",
    "card2_subtitle": "Patient Satisfaction Rate<br>Through Quality Care",
    "card2_stat": "99%"
  },
  "about": {
    "title": "Over 12 years <strong>of</strong><br>Expertise in Caring<br><strong>for Your Smile</strong>",
    "desc_main": "At our clinic, <strong>your comfort and oral health</strong> are our top priorities. With over 12 years of experience in dentistry, we combine <strong>modern technology</strong> with gentle care to ensure every visit is stress-free and effective.",
    "desc_sec": "Our team is dedicated to <strong>creating healthy</strong>, confident smiles for patients of all ages.",
    "cta": "Book a<br>Consultation",
    "img1_alt": "Clinic Interior",
    "img2_alt": "Doctor Working",
    "img3_alt": "Reception"
  },
  "team": {
    "title": "Our Experienced Team<br><strong>Focused on Your</strong><br><strong>Comfort and Care</strong>",
    "desc": "<strong>Every specialist</strong> in our clinic combines experience, precision, and <strong>genuine respect</strong> for each patient.",
    "prev_aria": "Previous",
    "next_aria": "Next",
    "doc1": {
      "name": "Dr. Lucas Moreau",
      "role": "Prosthodontist"
    },
    "doc2": {
      "name": "Dr. Daniel Hughes",
      "role": "Oral Surgeon"
    },
    "doc3": {
      "name": "Dr. Olivia Bennett",
      "role": "Pediatric Dentist"
    },
    "doc4": {
      "name": "Dr. Marcus Johnson",
      "role": "Orthodontist"
    },
    "doc5": {
      "name": "Dr. Elena Rostova",
      "role": "Periodontist"
    },
    "doc6": {
      "name": "Dr. Carlos Mendes",
      "role": "Endodontist"
    }
  },
  "services": {
    "title": "Complete Care Solutions <strong>for Healthy</strong><strong>and Beautiful</strong> <strong>Smiles</strong>",
    "desc": "We offer comprehensive dental services to keep your smile healthy, strong, and beautiful. Our team combines <strong>modern technology</strong> with personalized care to ensure <strong>the best results.</strong>",
    "card1": {
      "title": "Therapeutic<br>Dentistry",
      "desc": "Treatment of<br>cavities, pulpitis, and<br>tooth restoration"
    },
    "card2": {
      "title": "Professional<br>Hygiene",
      "desc": "Cleaning,<br>prevention, and<br>gum health"
    },
    "card3": {
      "title": "Implants &<br>Surgery",
      "desc": "Reliable solutions<br>for tooth<br>replacement"
    },
    "card4": {
      "title": "Cosmetic<br>Dentistry",
      "desc": "Veneers, teeth<br>whitening, and<br>smile design"
    }
  },
  "testimonials": {
    "title": "Patient Trust Us - <strong>and</strong><br><strong>the Result Speaks</strong><br><strong>for Themselves</strong>",
    "desc": "Every smile you see here tells a story of care, precision, and transformation. We focus on real results that make our patients feel confident every single day.",
    "img_alt_1": "Happy Patient 1",
    "img_alt_2": "Happy Patient 2",
    "img_alt_3": "Happy Patient 3",
    "img_alt_4": "Happy Patient 4"
  },
  "pricing": {
    "title": "Signature<br><strong>Treatments</strong>",
    "desc": "Exclusive service packages designed for those who seek the highest standards of dental care, utilizing state-of-the-art technology.",
    "from": "From",
    "item1": {
      "title": "General Dentistry",
      "desc": "Comprehensive exam, 3D X-ray, scaling, and laser whitening.",
      "amount": "1.5M",
      "unit": "VND"
    },
    "item2": {
      "title": "Smile Design Veneer",
      "desc": "Ultra-thin 0.2mm Emax porcelain, 3D customized design, 15-year warranty.",
      "amount": "8.0M",
      "unit": "VND/Tooth"
    },
    "item3": {
      "title": "Imperial Implant",
      "desc": "Swiss Straumann implant, sterile surgery, lifetime warranty.",
      "amount": "22.0M",
      "unit": "VND/Implant"
    }
  },
  "booking": {
    "title": "Request a<br><strong class=\"font-medium\">Private Consultation</strong>",
    "desc": "Experience world-class dental care. Leave your details below and our concierge team will reach out to arrange your visit.",
    "form": {
      "name_placeholder": "Full Name",
      "phone_placeholder": "Phone Number",
      "date_placeholder": "Preferred Date",
      "select_default": "Select Service",
      "opt_veneer": "Smile Design Veneer",
      "opt_invisalign": "Invisalign Aligners",
      "opt_implant": "Imperial Implant",
      "opt_other": "General / Other",
      "submit_button": "Submit Request"
    }
  },
  "footer": {
    "desc": "We offer comprehensive dental services to keep your smile healthy, strong, and beautiful. Modern technology combined with personalized care to ensure the best results.",
    "col1_heading": "Explore",
    "col2_heading": "Working Hours",
    "col3_heading": "Contact",
    "nav": {
      "about": "About Us",
      "services": "Services",
      "doctors": "Our Doctors",
      "results": "Patient Results",
      "pricing": "Pricing"
    },
    "hours": {
      "weekdays": "Mon - Fri: 9:00 AM - 7:00 PM",
      "saturday": "Sat: 10:00 AM - 4:00 PM",
      "sunday": "Sun: Closed"
    },
    "address": "123 Main Street,<br>Dublin, Ireland",
    "contact_details": "+353-1234567<br>contact@dentalclinic.com",
    "copyright": "© 2024 Dental CLINIC. All rights reserved.",
    "credits": "Design by Hubcom"
  }
}
```

---

## 3. Technical Strategy & Recommendations for i18n Implementation

To achieve seamless, zero-friction client-side internationalization without heavy external frameworks:

1. **HTML Data Attributes Strategy**:
   - Element text content: Use `data-i18n="key"` (e.g. `<h2 data-i18n="about.title">...</h2>`). Support inner HTML formatting (`<strong>`, `<br>`) via `element.innerHTML`.
   - Input Placeholders: Use `data-i18n-placeholder="key"` (e.g. `<input data-i18n-placeholder="booking.form.name_placeholder" ...>`).
   - Image Alt Attributes: Use `data-i18n-alt="key"` (e.g. `<img data-i18n-alt="about.img1_alt" ...>`).
   - Accessibility ARIA Labels: Use `data-i18n-aria="key"` (e.g. `<button data-i18n-aria="header.mobile_menu_aria" ...>`).

2. **Language State & Persistence**:
   - Store preferred language in `localStorage` key `preferred_lang` (`'vi'` default).
   - Sync `<html>` attribute `<html lang="vi">` or `<html lang="en">` dynamically upon language change.

3. **Switcher UI Binding**:
   - Bind click event listeners to `.lang-btn` elements (in header and mobile drawer).
   - Toggle `.active` class on `.lang-btn` elements to reflect active language.

4. **Dynamic DOM Updating Script**:
   - Create lightweight `js/i18n.js` module.
   - Fetch translation dictionary JSON files asynchronously (`/assets/i18n/vi.json` & `/assets/i18n/en.json`) or embed in a lightweight JS object if offline file fetching is restricted.

---

## 4. Verification & Testing Method

1. **DOM Coverage Check**: Ensure all text nodes in `index.html` carry a corresponding `data-i18n*` attribute.
2. **Language Toggle Test**: Click VN and EN buttons in Desktop header and Mobile drawer, confirming that text, placeholders, and alt texts switch instantly.
3. **HTML Preservation**: Confirm that formatted text containing `<strong>` or `<br>` tags renders properly without raw tags visible on screen.
