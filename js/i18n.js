/**
 * js/i18n.js - Dual-Language Support (Vietnamese & English)
 * Dental CLINIC - Static Web Landing Page
 */

const TRANSLATIONS = {
  vi: {
    meta: {
      title: "Dental CLINIC | Nụ Cười Tỏa Sáng - Đẳng Cấp Thẩm Mỹ",
      description: "Viện Nha Khoa Thẩm Mỹ & Kiến Tạo Nụ Cười cao cấp. Bọc răng sứ Veneer, Niềng răng Invisalign, Trồng răng Implant."
    },
    header: {
      logo: "DENTAL<br>CLINIC",
      nav: {
        about: "Về Chúng Tôi",
        services: "Dịch Vụ",
        doctors: "Chuyên Gia",
        pricing: "Bảng Giá"
      },
      mobile_nav: {
        about: "Về Chúng Tôi",
        services: "Dịch Vụ",
        doctors: "Chuyên Gia",
        pricing: "Bảng Giá"
      },
      cta: "Tư Vấn Ngay",
      lang: {
        vn: "VN",
        en: "EN"
      },
      mobile_menu_aria: "Mở menu"
    },
    hero: {
      badge: "THÀNH LẬP 2009 • DUBLIN, IRELAND",
      title: "<strong>Khởi Nguồn</strong><br>Nụ Cười Rạng Rỡ",
      card1_subtitle: "Năm kinh nghiệm <strong>chuyên sâu</strong> trong ngành nha khoa",
      card1_stat: "12+",
      card2_subtitle: "Bệnh nhân <strong>hài lòng</strong> với chất lượng dịch vụ",
      card2_stat: "99%"
    },
    partners: {
      item1: "Invisalign",
      item2: "Straumann",
      item3: "Nobel Biocare",
      item4: "3M Oral Care",
      item5: "Dentsply Sirona",
      item6: "Ivoclar"
    },
    about: {
      title: "Hơn 12 Năm<br><strong>Kiến Tạo</strong> Nụ Cười<br><strong>Hoàn Mỹ</strong>",
      desc_main: "Chúng tôi coi trọng <strong>trải nghiệm êm ái và sức khỏe lâu dài</strong> của bạn. Bằng việc kết hợp <strong>công nghệ nha khoa tiên tiến</strong> cùng phác đồ chuẩn xác, mỗi lần điều trị không chỉ an toàn mà còn nhẹ nhàng tuyệt đối.",
      desc_sec: "Tự hào mang đến <strong>sự tự tin và nụ cười rạng rỡ</strong> cho hàng ngàn khách hàng trong suốt thập kỷ qua.",
      cta: "Đặt Lịch<br>Tư Vấn",
      img1_alt: "Không gian phòng khám",
      img2_alt: "Bác sĩ đang điều trị",
      img3_alt: "Khu vực lễ tân"
    },
    team: {
      title: "Đội Ngũ <strong>Chuyên Gia</strong><br>Tận Tâm & <strong>Giàu Kinh Nghiệm</strong>",
      desc: "Hội tụ những <strong>bác sĩ nha khoa hàng đầu</strong>, cam kết mang lại sự an tâm tuyệt đối và <strong>kết quả điều trị hoàn hảo</strong> cho từng khách hàng.",
      prev_aria: "Trước",
      next_aria: "Sau",
      doc1: { name: "BS. Lucas Moreau", role: "Chuyên Gia Phục Hình Sứ" },
      doc2: { name: "BS. Daniel Hughes", role: "Phẫu Thuật Hàm Mặt & Implant" },
      doc3: { name: "BS. Olivia Bennett", role: "Nha Khoa Trẻ Em" },
      doc4: { name: "BS. Marcus Johnson", role: "Chuyên Gia Chỉnh Nha" },
      doc5: { name: "BS. Elena Rostova", role: "Chuyên Gia Nha Chu" },
      doc6: { name: "BS. Carlos Mendes", role: "Điều Trị Nội Nha" }
    },
    services: {
      title: "Giải Pháp <strong>Toàn Diện</strong><br>Cho Nụ Cười <strong>Khỏe Đẹp</strong>",
      desc: "Từ nha khoa tổng quát đến thẩm mỹ chuyên sâu, chúng tôi ứng dụng <strong>công nghệ hiện đại</strong> và phác đồ cá nhân hóa nhằm mang lại <strong>hiệu quả điều trị tối ưu nhất.</strong>",
      prev_aria: "Trước",
      next_aria: "Sau",
      card1: {
        title: "Nha Khoa<br>Bệnh Lý",
        desc: "Điều trị sâu răng,<br>viêm tủy và phục hồi<br>răng hư tổn."
      },
      card2: {
        title: "Vệ Sinh<br>Chuyên Sâu",
        desc: "Làm sạch mảng bám,<br>phòng ngừa bệnh lý<br>và bảo vệ nướu."
      },
      card3: {
        title: "Trồng Răng<br>Implant",
        desc: "Giải pháp an toàn,<br>bền vững vĩnh viễn<br>cho răng đã mất."
      },
      card4: {
        title: "Nha Khoa<br>Thẩm Mỹ",
        desc: "Dán sứ Veneer, tẩy<br>trắng và thiết kế<br>nụ cười chuẩn tỷ lệ."
      }
    },
    testimonials: {
      title: "Niềm Tin <strong>Khách Hàng</strong> —<br>Minh Chứng Qua <strong>Nụ Cười Thực Tế</strong>",
      desc: "Mỗi sự thay đổi là một câu chuyện về <strong>chất lượng và sự tận tâm</strong>. Hàng ngàn khách hàng đã <strong>tìm lại sự tự tin</strong> với nụ cười rạng rỡ của chính mình.",
      prev_aria: "Trước",
      next_aria: "Sau",
      label_before: "Trước",
      label_after: "Sau",
      card1: {
        name: "Chị Minh Anh",
        service: "Dán Răng Sứ Veneer",
        quote: "\"Nụ cười mới giúp tôi <strong>tự tin tuyệt đối</strong> khi giao tiếp, mở ra vô số cơ hội trong công việc.\"",
        before_alt: "Minh Anh - Trước",
        after_alt: "Minh Anh - Sau"
      },
      card2: {
        name: "Chị Lan Phương",
        service: "Cấy Ghép Implant",
        quote: "\"Trồng răng Implant <strong>rất nhẹ nhàng</strong>, ăn nhai thoải mái và tự nhiên y như răng thật.\"",
        before_alt: "Lan Phương - Trước",
        after_alt: "Lan Phương - Sau"
      },
      card3: {
        name: "Chú Hoàng Nam",
        service: "Niềng Răng Invisalign",
        quote: "\"Khay trong suốt <strong>cực kỳ thẩm mỹ</strong>. Suốt quá trình niềng hầu như không ai phát hiện ra!\"",
        before_alt: "Hoàng Nam - Trước",
        after_alt: "Hoàng Nam - Sau"
      },
      card4: {
        name: "Cô Thu Thảo",
        service: "Tẩy Trắng Răng",
        quote: "\"Răng bật trắng 3 tông chỉ sau 60 phút. Tôi đặc biệt hài lòng với <strong>độ bóng sáng tự nhiên</strong> này.\"",
        before_alt: "Thu Thảo - Trước",
        after_alt: "Thu Thảo - Sau"
      },
      card5: {
        name: "Chị Khánh Linh",
        service: "Bọc Răng Sứ",
        quote: "\"Dáng sứ tinh tế, màu sắc <strong>trong trẻo, tự nhiên</strong> đã làm sáng bừng toàn bộ khuôn mặt tôi.\"",
        before_alt: "Khánh Linh - Trước",
        after_alt: "Khánh Linh - Sau"
      },
      card6: {
        name: "Chị Bảo Ngọc",
        service: "Thiết Kế Nụ Cười 3D",
        quote: "\"Phần mềm 3D cho tôi <strong>xem trước kết quả chính xác</strong>, giúp tôi cực kỳ an tâm khi làm.\"",
        before_alt: "Bảo Ngọc - Trước",
        after_alt: "Bảo Ngọc - Sau"
      }
    },
    pricing: {
      title: "Bảng Giá<br><strong>Dịch Vụ Cao Cấp</strong>",
      desc: "Những gói dịch vụ được thiết kế chuyên biệt dành cho ai đang tìm kiếm <strong>tiêu chuẩn nha khoa vượt trội</strong> cùng <strong>trang thiết bị hiện đại bậc nhất</strong>.",
      from: "Từ",
      item1: {
        title: "Nha Khoa Tổng Quát",
        desc: "Khám tổng quát, chụp phim 3D, cạo vôi răng siêu âm và tẩy trắng Laser.",
        amount: "1.5 Tr",
        unit: "VNĐ"
      },
      item2: {
        title: "Dán Sứ Veneer 3D",
        desc: "Mặt sứ Emax siêu mỏng 0.2mm, bảo tồn răng gốc, bảo hành chính hãng 15 năm.",
        amount: "8.0 Tr",
        unit: "VNĐ/Răng"
      },
      item3: {
        title: "Implant Straumann",
        desc: "Trụ Implant Thụy Sĩ cao cấp, tương thích sinh học 100%, bảo hành trọn đời.",
        amount: "22.0 Tr",
        unit: "VNĐ/Trụ"
      }
    },
    booking: {
      title: "Đăng Ký<br><strong class=\"font-medium\">Tư Vấn Chuyên Sâu</strong>",
      desc: "Trải nghiệm <strong>dịch vụ nha khoa chuẩn quốc tế</strong>. Để lại thông tin, chuyên viên của chúng tôi sẽ liên hệ để <strong>sắp xếp lịch hẹn riêng</strong> cho bạn.",
      success_alert: "Cảm ơn {name} đã đăng ký!\nDental CLINIC sẽ liên hệ với bạn trong thời gian sớm nhất.",
      form: {
        name_placeholder: "Họ và Tên",
        phone_placeholder: "Số Điện Thoại",
        date_placeholder: "Ngày Dự Kiến",
        select_default: "Dịch Vụ Quan Tâm",
        opt_veneer: "Dán Sứ Veneer Smile Design",
        opt_invisalign: "Niềng Răng Invisalign",
        opt_implant: "Trồng Răng Implant",
        opt_other: "Nha Khoa Tổng Quát / Khác",
        submit_button: "Gửi Yêu Cầu"
      }
    },
    footer: {
      desc: "Viện nha khoa thẩm mỹ cao cấp, ứng dụng <strong>công nghệ hiện đại</strong> và phác đồ điều trị cá nhân hóa để mang lại nụ cười <strong>hoàn mỹ, bền vững</strong> cho từng khách hàng.",
      col1_heading: "Khám Phá",
      col2_heading: "Giờ Làm Việc",
      col3_heading: "Liên Hệ",
      nav: {
        about: "Về Chúng Tôi",
        services: "Dịch Vụ",
        doctors: "Đội Ngũ",
        results: "Khách Hàng",
        pricing: "Bảng Giá"
      },
      hours: {
        weekdays: "Thứ 2 - Thứ 6: 9:00 - 19:00",
        saturday: "Thứ 7: 10:00 - 16:00",
        sunday: "Chủ Nhật: Nghỉ"
      },
      address: "123 Đường Main,<br>Dublin, Ireland",
      contact_details: "+353-1234567<br>contact@dentalclinic.com",
      copyright: "© 2024 Dental CLINIC. All rights reserved.",
      credits: "Thiết kế bởi",
      social_tiktok_aria: "TikTok",
      social_instagram_aria: "Instagram",
      social_facebook_aria: "Facebook"
    }
  },

  en: {
    meta: {
      title: "Dental CLINIC | Radiant Smiles - High Aesthetic Excellence",
      description: "Dental CLINIC - Premium Editorial Aesthetic Dental Institute. Veneers, Invisalign Aligners, Dental Implants."
    },
    header: {
      logo: "DENTAL<br>CLINIC",
      nav: {
        about: "About Us",
        services: "Services",
        doctors: "Our Doctors",
        pricing: "Pricing"
      },
      mobile_nav: {
        about: "About Us",
        services: "Featured Services",
        doctors: "Our Doctors",
        pricing: "Pricing"
      },
      cta: "Book Consultation",
      lang: {
        vn: "VN",
        en: "EN"
      },
      mobile_menu_aria: "Open mobile menu"
    },
    hero: {
      badge: "EST. 2009 • DUBLIN, IRELAND",
      title: "<strong>Healthy Smiles</strong><br>Start Here",
      card1_subtitle: "Years of Professional Experience in <strong>Patient Care</strong>",
      card1_stat: "12+",
      card2_subtitle: "Patient Satisfaction Rate Through <strong>Quality Care</strong>",
      card2_stat: "99%"
    },
    partners: {
      item1: "Invisalign",
      item2: "Straumann",
      item3: "Nobel Biocare",
      item4: "3M Oral Care",
      item5: "Dentsply Sirona",
      item6: "Ivoclar"
    },
    about: {
      title: "Over 12 years of <strong>Expertise</strong><br>in Caring <strong>for Your Smile</strong>",
      desc_main: "At our clinic, <strong>your comfort and oral health</strong> are our top priorities. With over 12 years of experience in dentistry, we combine <strong>modern technology</strong> with gentle care to ensure every visit is stress-free and effective.",
      desc_sec: "Our team is dedicated to <strong>creating healthy</strong>, confident smiles for patients of all ages.",
      cta: "Book a<br>Consultation",
      img1_alt: "Clinic Interior",
      img2_alt: "Doctor Working",
      img3_alt: "Reception"
    },
    team: {
      title: "Our Experienced Team<br>Focused on <strong>Your Comfort</strong><br>and <strong>Care</strong>",
      desc: "<strong>Every specialist</strong> in our clinic combines experience, precision, and <strong>genuine respect</strong> for each patient.",
      prev_aria: "Previous",
      next_aria: "Next",
      doc1: { name: "Dr. Lucas Moreau", role: "Prosthodontist" },
      doc2: { name: "Dr. Daniel Hughes", role: "Oral Surgeon" },
      doc3: { name: "Dr. Olivia Bennett", role: "Pediatric Dentist" },
      doc4: { name: "Dr. Marcus Johnson", role: "Orthodontist" },
      doc5: { name: "Dr. Elena Rostova", role: "Periodontist" },
      doc6: { name: "Dr. Carlos Mendes", role: "Endodontist" }
    },
    services: {
      title: "<strong>Complete Care Solutions</strong><br>for <strong>Healthy & Beautiful Smiles</strong>",
      desc: "We offer comprehensive dental services to keep your smile healthy, strong, and beautiful. Our team combines <strong>modern technology</strong> with personalized care to ensure <strong>the best results.</strong>",
      prev_aria: "Previous",
      next_aria: "Next",
      card1: {
        title: "Therapeutic<br>Dentistry",
        desc: "Treatment of<br>cavities, pulpitis, and<br>tooth restoration"
      },
      card2: {
        title: "Professional<br>Hygiene",
        desc: "Cleaning,<br>prevention, and<br>gum health"
      },
      card3: {
        title: "Implants &<br>Surgery",
        desc: "Reliable solutions<br>for tooth<br>replacement"
      },
      card4: {
        title: "Cosmetic<br>Dentistry",
        desc: "Veneers, teeth<br>whitening, and<br>smile design"
      }
    },
    testimonials: {
      title: "Patients <strong>Trust Us</strong> —<br>Results Speak <strong>for Themselves</strong>",
      desc: "Every smile you see here tells a story of <strong>care, precision, and transformation</strong>. We focus on <strong>real results</strong> that make our patients feel confident every single day.",
      prev_aria: "Previous",
      next_aria: "Next",
      label_before: "Before",
      label_after: "After",
      card1: {
        name: "Minh Anh",
        service: "Smile Design Veneers",
        quote: "\"My new smile gave me <strong>total confidence in client negotiations</strong> and unlocked new career opportunities.\"",
        before_alt: "Minh Anh - Before treatment",
        after_alt: "Minh Anh - After treatment"
      },
      card2: {
        name: "Lan Phuong",
        service: "Imperial Implant",
        quote: "\"The implant procedure was <strong>completely painless</strong>, allowing me to eat with natural strength.\"",
        before_alt: "Lan Phuong - Before treatment",
        after_alt: "Lan Phuong - After treatment"
      },
      card3: {
        name: "Hoang Nam",
        service: "Invisalign Aligners",
        quote: "\"Invisalign aligners are so discrete that no one even noticed I was <strong>undergoing orthodontic treatment</strong>.\"",
        before_alt: "Hoang Nam - Before treatment",
        after_alt: "Hoang Nam - After treatment"
      },
      card4: {
        name: "Thu Thao",
        service: "Laser Teeth Whitening",
        quote: "\"Teeth brightened 3 shades in just 60 minutes of laser whitening. Extremely happy with the <strong>natural shine</strong>.\"",
        before_alt: "Thu Thao - Before treatment",
        after_alt: "Thu Thao - After treatment"
      },
      card5: {
        name: "Khanh Linh",
        service: "Porcelain Crown Restoration",
        quote: "\"The porcelain shade and translucent shape <strong>perfectly complement</strong> my natural facial aesthetic.\"",
        before_alt: "Khanh Linh - Before treatment",
        after_alt: "Khanh Linh - After treatment"
      },
      card6: {
        name: "Bao Ngoc",
        service: "3D Smile Design",
        quote: "\"3D simulation technology allowed me to <strong>preview the 100% exact outcome</strong> before starting treatment.\"",
        before_alt: "Bao Ngoc - Before treatment",
        after_alt: "Bao Ngoc - After treatment"
      }
    },
    pricing: {
      title: "Signature<br><strong>Treatments</strong>",
      desc: "Exclusive service packages designed for those who seek the <strong>highest standards of dental care</strong>, utilizing <strong>state-of-the-art technology</strong>.",
      from: "From",
      item1: {
        title: "General Dentistry",
        desc: "Comprehensive exam, 3D X-ray, scaling, and laser whitening.",
        amount: "1.5M",
        unit: "VND"
      },
      item2: {
        title: "Smile Design Veneer",
        desc: "Ultra-thin 0.2mm Emax porcelain, 3D customized design, 15-year warranty.",
        amount: "8.0M",
        unit: "VND/Tooth"
      },
      item3: {
        title: "Imperial Implant",
        desc: "Swiss Straumann implant, sterile surgery, lifetime warranty.",
        amount: "22.0M",
        unit: "VND/Implant"
      }
    },
    booking: {
      title: "Request a<br><strong class=\"font-medium\">Private Consultation</strong>",
      desc: "Experience <strong>world-class dental care</strong>. Leave your details below and our concierge team will reach out to <strong>arrange your private visit</strong>.",
      success_alert: "Thank you {name} for registering for a consultation!\nDental CLINIC has received your information and will contact you shortly.",
      form: {
        name_placeholder: "Full Name",
        phone_placeholder: "Phone Number",
        date_placeholder: "Preferred Date",
        select_default: "Select Service",
        opt_veneer: "Smile Design Veneer",
        opt_invisalign: "Invisalign Aligners",
        opt_implant: "Imperial Implant",
        opt_other: "General / Other",
        submit_button: "Submit Request"
      }
    },
    footer: {
      desc: "We offer <strong>comprehensive dental care</strong> to keep your smile <strong>healthy, strong, and radiant</strong>. <strong>Modern technology</strong> combined with personalized care ensures the best results.",
      col1_heading: "Explore",
      col2_heading: "Working Hours",
      col3_heading: "Contact",
      nav: {
        about: "About Us",
        services: "Services",
        doctors: "Our Doctors",
        results: "Patient Results",
        pricing: "Pricing"
      },
      hours: {
        weekdays: "Mon - Fri: 9:00 AM - 7:00 PM",
        saturday: "Sat: 10:00 AM - 4:00 PM",
        sunday: "Sun: Closed"
      },
      address: "123 Main Street,<br>Dublin, Ireland",
      contact_details: "+353-1234567<br>contact@dentalclinic.com",
      copyright: "© 2024 Dental CLINIC. All rights reserved.",
      credits: "Design by",
      social_tiktok_aria: "TikTok",
      social_instagram_aria: "Instagram",
      social_facebook_aria: "Facebook"
    }
  }
};

let currentLang = 'vi';

/**
 * Safely get nested value from dictionary by dot-notation key (e.g. 'booking.form.name_placeholder')
 */
function getNestedTranslation(obj, path) {
  if (!obj || !path) return null;
  return path.split('.').reduce((prev, curr) => (prev && prev[curr] !== undefined) ? prev[curr] : null, obj);
}

/**
 * Translation helper function with parameter interpolation
 * Example: t('booking.success_alert', { name: customerName })
 * @param {string} key - Dot notation dictionary key
 * @param {Object} params - Key-value map for parameter replacements (e.g. { name: 'John' })
 * @returns {string} Translated string or key if missing
 */
function t(key, params = {}) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS['vi'];
  let str = getNestedTranslation(dict, key);

  if (str === null || str === undefined) {
    // Fallback to Vietnamese dictionary
    str = getNestedTranslation(TRANSLATIONS['vi'], key);
  }

  if (str === null || str === undefined) {
    return key;
  }

  if (typeof str === 'string' && params && typeof params === 'object') {
    Object.keys(params).forEach(paramKey => {
      str = str.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), params[paramKey]);
    });
  }

  return str;
}

/**
 * Set active language, update DOM elements, sync button states and persist choice in localStorage
 * @param {string} lang - 'vi' or 'en'
 */
function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;

  // 1. Update document html lang attribute
  document.documentElement.lang = lang;

  // 2. Persist in localStorage safely
  try {
    localStorage.setItem('preferred_language', lang);
  } catch (e) {
    console.warn('localStorage is unavailable:', e);
  }

  // 3. Update document title and meta description
  const metaTitle = t('meta.title');
  if (metaTitle) document.title = metaTitle;

  const metaDescElem = document.querySelector('meta[name="description"]');
  const metaDesc = t('meta.description');
  if (metaDescElem && metaDesc) {
    metaDescElem.setAttribute('content', metaDesc);
  }

  // 4. Update elements with data-i18n (textContent)
  document.querySelectorAll('[data-i18n]').forEach(elem => {
    const key = elem.dataset.i18n;
    const translation = t(key);
    if (translation && translation !== key) {
      elem.textContent = translation;
    }
  });

  // 5. Update elements with data-i18n-html (innerHTML)
  document.querySelectorAll('[data-i18n-html]').forEach(elem => {
    const key = elem.dataset.i18nHtml;
    const translation = t(key);
    if (translation && translation !== key) {
      elem.innerHTML = translation;
    }
  });

  // 6. Update input placeholders with data-i18n-placeholder
  document.querySelectorAll('[data-i18n-placeholder]').forEach(elem => {
    const key = elem.dataset.i18nPlaceholder;
    const translation = t(key);
    if (translation && translation !== key) {
      elem.placeholder = translation;
    }
  });

  // 7. Update image alt texts with data-i18n-alt
  document.querySelectorAll('[data-i18n-alt]').forEach(elem => {
    const key = elem.dataset.i18nAlt;
    const translation = t(key);
    if (translation && translation !== key) {
      elem.alt = translation;
    }
  });

  // 8. Update aria labels with data-i18n-aria
  document.querySelectorAll('[data-i18n-aria]').forEach(elem => {
    const key = elem.dataset.i18nAria;
    const translation = t(key);
    if (translation && translation !== key) {
      elem.setAttribute('aria-label', translation);
    }
  });

  // 9. Update language switcher buttons state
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
 * Initialize i18n system on load
 */
function initI18n() {
  let savedLang = 'vi';
  try {
    savedLang = localStorage.getItem('preferred_language');
  } catch (e) {
    console.warn('localStorage is unavailable:', e);
  }

  if (!savedLang || !TRANSLATIONS[savedLang]) {
    savedLang = 'vi';
  }

  // Bind click handlers to all [data-lang] buttons
  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const lang = btn.dataset.lang;
      if (lang) {
        setLanguage(lang);
      }
    });
  });

  setLanguage(savedLang);
}

// Auto init when document is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initI18n);
} else {
  initI18n();
}
