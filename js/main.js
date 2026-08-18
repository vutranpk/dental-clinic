/**
 * main.js - Client-Side Interactivity & Form Validation
 * Nha Khoa Sơn - Static Web Landing Page
 */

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
  initHeroIntro();
  initScrollReveal();
  initCustomCursor();
});

/**
 * Results/Testimonials Slider Interaction
 */
function initResultsSlider() {
  const slider = document.querySelector('.js-results-slider');
  const prevBtn = document.querySelector('.js-results-prev');
  const nextBtn = document.querySelector('.js-results-next');

  if (!slider || !prevBtn || !nextBtn) return;

  enableDragToScroll(slider);

  const slides = Array.from(slider.children);
  if (slides.length === 0) return;

  // Clone slides for infinite loop
  // Append to the end
  slides.forEach(slide => {
    slider.appendChild(slide.cloneNode(true));
  });
  
  // Prepend to the start (in reverse order to maintain visual order)
  [...slides].reverse().forEach(slide => {
    slider.insertBefore(slide.cloneNode(true), slider.firstChild);
  });

  // Scroll to original first slide
  setTimeout(() => {
    const originalFirst = slider.children[slides.length];
    const scrollPos = originalFirst.offsetLeft - (slider.clientWidth / 2) + (originalFirst.clientWidth / 2);
    slider.scrollTo({ left: scrollPos, behavior: 'instant' });
  }, 100);

  // Jump back if scrolling past edges
  let isScrolling = false;
  slider.addEventListener('scroll', () => {
    if (isScrolling) return;
    
    // threshold for infinite jump
    const threshold = slides[0].clientWidth;
    
    if (slider.scrollLeft < threshold) {
      isScrolling = true;
      const target = slider.children[slides.length * 2 - 1]; // jump to last original
      slider.scrollLeft = target.offsetLeft - (slider.clientWidth / 2) + (target.clientWidth / 2);
      setTimeout(() => { isScrolling = false; }, 50);
    } else if (slider.scrollLeft > slider.scrollWidth - slider.clientWidth - threshold) {
      isScrolling = true;
      const target = slider.children[slides.length]; // jump to first original
      slider.scrollLeft = target.offsetLeft - (slider.clientWidth / 2) + (target.clientWidth / 2);
      setTimeout(() => { isScrolling = false; }, 50);
    }
  });

  nextBtn.addEventListener('click', () => {
    const slideWidth = slider.children.length > 1 ? slider.children[1].offsetLeft - slider.children[0].offsetLeft : slider.clientWidth / 2;
    slider.scrollBy({ left: slideWidth, behavior: 'smooth' });
  });

  prevBtn.addEventListener('click', () => {
    const slideWidth = slider.children.length > 1 ? slider.children[1].offsetLeft - slider.children[0].offsetLeft : slider.clientWidth / 2;
    slider.scrollBy({ left: -slideWidth, behavior: 'smooth' });
  });
}

/**
 * Services Slider Interaction
 */
function initServicesSlider() {
  const section = document.getElementById('services');
  if (!section) return;
  const slider = section.querySelector('.editorial-services__slider');
  const prevBtn = section.querySelector('.slider-arrow--prev');
  const nextBtn = section.querySelector('.slider-arrow--next');

  if (!slider || !prevBtn || !nextBtn) return;

  enableDragToScroll(slider);

  prevBtn.addEventListener('click', () => {
    const slideWidth = slider.children.length > 1 ? slider.children[1].offsetLeft - slider.children[0].offsetLeft : slider.clientWidth / 2;
    slider.scrollBy({ left: -slideWidth, behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    const slideWidth = slider.children.length > 1 ? slider.children[1].offsetLeft - slider.children[0].offsetLeft : slider.clientWidth / 2;
    slider.scrollBy({ left: slideWidth, behavior: 'smooth' });
  });
}

/**
 * Team Slider Interaction
 */
function initTeamSlider() {
  const section = document.getElementById('team');
  if (!section) return;
  const slider = section.querySelector('.js-team-slider');
  const prevBtn = section.querySelector('.slider-arrow--prev');
  const nextBtn = section.querySelector('.slider-arrow--next');

  if (!slider || !prevBtn || !nextBtn) return;

  enableDragToScroll(slider);

  prevBtn.addEventListener('click', () => {
    const slideWidth = slider.children.length > 1 ? slider.children[1].offsetLeft - slider.children[0].offsetLeft : slider.clientWidth / 2;
    slider.scrollBy({ left: -slideWidth, behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    const slideWidth = slider.children.length > 1 ? slider.children[1].offsetLeft - slider.children[0].offsetLeft : slider.clientWidth / 2;
    slider.scrollBy({ left: slideWidth, behavior: 'smooth' });
  });
}

/**
 * Team Showcase (Doctors Section) Interaction
 */
function initTeamShowcase() {
  const showcase = document.getElementById('team-showcase');
  if (!showcase) return;

  const photoCards = showcase.querySelectorAll('.photo-card');
  const memberRows = showcase.querySelectorAll('.member-row');

  const handleHover = (targetId) => {
    if (targetId) {
      showcase.classList.add('has-hover');
    } else {
      showcase.classList.remove('has-hover');
    }

    photoCards.forEach(card => {
      if (card.dataset.target === targetId) card.classList.add('is-active');
      else card.classList.remove('is-active');
    });

    memberRows.forEach(row => {
      if (row.dataset.target === targetId) row.classList.add('is-active');
      else row.classList.remove('is-active');
    });
  };

  photoCards.forEach(el => {
    el.addEventListener('mouseenter', () => handleHover(el.dataset.target));
    el.addEventListener('mouseleave', () => handleHover(null));
  });

  memberRows.forEach(el => {
    el.addEventListener('mouseenter', () => handleHover(el.dataset.target));
    el.addEventListener('mouseleave', () => handleHover(null));
  });
}

/**
 * Hero Intro Animation — Triggers cinematic entrance sequence
 * Adds .hero-intro-ready class to hero section after a brief delay,
 * allowing CSS animations to fire in staggered order.
 */
function initHeroIntro() {
  const hero = document.querySelector('.hero-section');
  if (!hero) return;

  // Small delay to ensure canvas/images have started loading
  setTimeout(() => {
    hero.classList.add('hero-intro-ready');
  }, 200);
}

/**
 * Scroll Reveal Engine — IntersectionObserver-based
 * Observes all [data-reveal] elements and adds .is-revealed when visible.
 * Supports data-reveal-delay for stagger timing.
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('[data-reveal]');
  if (revealElements.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.revealDelay;
        if (delay) {
          el.style.transitionDelay = delay;
        }
        el.classList.add('is-revealed');
        observer.unobserve(el); // Only reveal once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/**
 * Sticky Header - Toggles transparent class based on scroll position
 */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  const headerGlass = document.querySelector('.site-header-glass');
  if (!header) return;
  
  const handleScroll = () => {
    const heroWrapper = document.getElementById('hero-scroll-wrapper');
    // If the hero sequence wrapper exists, the next section overlaps by 100vh
    // So the transition point is at offsetHeight - 100vh (window.innerHeight)
    const triggerHeight = heroWrapper ? heroWrapper.offsetHeight - window.innerHeight - 50 : 50;
    
    if (window.scrollY > triggerHeight) {
      header.classList.remove('site-header--transparent');
      if (headerGlass) headerGlass.classList.remove('site-header-glass--transparent');
    } else {
      header.classList.add('site-header--transparent');
      if (headerGlass) headerGlass.classList.add('site-header-glass--transparent');
    }
  };
  
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Check on init
}

/**
 * Mobile Drawer Navigation Toggle with Accessibility (ARIA) & Backdrop/Click-outside
 */
function initMobileMenu() {
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (!mobileBtn || !mobileMenu) return;

  const iconOpen = `<svg class="icon-md" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>`;
  const iconClose = `<svg class="icon-md" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>`;

  const toggleMenu = (show) => {
    const isExpanded = show !== undefined ? show : !mobileMenu.classList.contains('is-active');
    if (isExpanded) {
      mobileMenu.classList.add('is-active');
      mobileBtn.setAttribute('aria-expanded', 'true');
      mobileMenu.setAttribute('aria-hidden', 'false');
      mobileBtn.innerHTML = iconClose;
    } else {
      mobileMenu.classList.remove('is-active');
      mobileBtn.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
      mobileBtn.innerHTML = iconOpen;
    }
  };

  mobileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  // Close menu when clicking navigation links inside drawer
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggleMenu(false);
    });
  });

  // Close menu when clicking outside mobile drawer or button
  document.addEventListener('click', (e) => {
    if (mobileMenu.classList.contains('is-active') &&
        !mobileMenu.contains(e.target) &&
        !mobileBtn.contains(e.target)) {
      toggleMenu(false);
    }
  });

  // Close menu on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-active')) {
      toggleMenu(false);
      mobileBtn.focus();
    }
  });
}

/**
 * Client-Side Form Validation for #booking-form
 * Validates Name (non-empty), Phone (Vietnamese regex: ^0[3|5|7|8|9]+[0-9]{8}$), Date (required)
 */
function initFormValidation() {
  const bookingForm = document.getElementById('booking-form');
  if (!bookingForm) return;

  const nameInput = document.getElementById('user_name');
  const phoneInput = document.getElementById('user_phone');
  const dateInput = document.getElementById('user_date');

  const groupName = document.getElementById('group-name');
  const groupPhone = document.getElementById('group-phone');
  const groupDate = document.getElementById('group-date');

  // Vietnamese mobile phone number regex pattern: 10 digits starting with 03, 05, 07, 08, 09
  const phoneRegex = /^0[3|5|7|8|9]+[0-9]{8}$/;

  // Clear errors on real-time input
  if (nameInput && groupName) {
    nameInput.addEventListener('input', () => {
      if (nameInput.value.trim() !== '') {
        groupName.classList.remove('form-group--error');
      }
    });
  }

  if (phoneInput && groupPhone) {
    phoneInput.addEventListener('input', () => {
      const cleanPhone = phoneInput.value.replace(/\s+/g, '');
      if (phoneRegex.test(cleanPhone)) {
        groupPhone.classList.remove('form-group--error');
      }
    });
  }

  if (dateInput && groupDate) {
    dateInput.addEventListener('change', () => {
      if (dateInput.value !== '') {
        groupDate.classList.remove('form-group--error');
      }
    });
  }

  // Form submit handler
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Validate Name
    if (nameInput && groupName) {
      if (nameInput.value.trim() === '') {
        groupName.classList.add('form-group--error');
        isValid = false;
      } else {
        groupName.classList.remove('form-group--error');
      }
    }

    // Validate Phone
    if (phoneInput && groupPhone) {
      const cleanPhone = phoneInput.value.replace(/\s+/g, '');
      if (!phoneRegex.test(cleanPhone)) {
        groupPhone.classList.add('form-group--error');
        isValid = false;
      } else {
        groupPhone.classList.remove('form-group--error');
      }
    }

    // Validate Date
    if (dateInput && groupDate) {
      if (!dateInput.value || dateInput.value.trim() === '') {
        groupDate.classList.add('form-group--error');
        isValid = false;
      } else {
        groupDate.classList.remove('form-group--error');
      }
    }

    if (isValid) {
      const customerName = nameInput ? nameInput.value.trim() : 'Quý khách';
      const alertMsg = typeof t === 'function'
        ? t('booking.success_alert', { name: customerName })
        : `Cảm ơn ${customerName} đã đăng ký tư vấn!\nDental CLINIC đã nhận được thông tin và sẽ liên hệ trong thời gian sớm nhất.`;
      alert(alertMsg);
      bookingForm.reset();
    } else {
      const firstErrorInput = bookingForm.querySelector('.form-group--error input, .form-group--error select');
      if (firstErrorInput) {
        firstErrorInput.focus();
      }
    }
  });
}

/**
 * Smooth Anchor Link Scrolling
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElem = document.querySelector(targetId);
      if (targetElem) {
        e.preventDefault();
        
        // Calculate dynamic offset (header height)
        const header = document.querySelector('.site-header');
        const headerHeight = header ? header.offsetHeight : 80;
        
        const elementPosition = targetElem.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        // Close mobile menu if it is active
        const mobileMenu = document.getElementById('mobile-menu');
        if (mobileMenu && !mobileMenu.classList.contains('translate-x-full')) {
          const mobileMenuBtn = document.getElementById('mobile-menu-btn');
          if (mobileMenuBtn) mobileMenuBtn.click();
        }
      }
    });
  });
}

/**
 * Helper to enable mouse drag-to-scroll on sliders
 */
function enableDragToScroll(slider) {
  if (!slider) return;
  let isDown = false;
  let startX;
  let scrollLeft;
  let isDragging = false;

  const startDrag = (e) => {
    isDown = true;
    isDragging = false;
    slider.classList.add('is-dragging');
    slider.style.scrollSnapType = 'none';
    slider.style.scrollBehavior = 'auto';
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
  };

  const stopDrag = () => {
    if (!isDown) return;
    isDown = false;
    slider.classList.remove('is-dragging');
    slider.style.scrollSnapType = '';
    slider.style.scrollBehavior = '';
  };

  slider.addEventListener('mousedown', startDrag);
  slider.addEventListener('mouseleave', stopDrag);
  slider.addEventListener('mouseup', stopDrag);

  slider.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 1.5;
    if (Math.abs(walk) > 5) {
      isDragging = true;
    }
    slider.scrollLeft = scrollLeft - walk;
  });

  slider.addEventListener('click', (e) => {
    if (isDragging) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, { capture: true });

  const images = slider.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('dragstart', (e) => e.preventDefault());
  });
}

/**
 * Custom Cursor Interaction
 */
function initCustomCursor() {
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  // Only init on devices with a fine pointer (mouse)
  if (!matchMedia('(pointer: fine)').matches) {
    dot.style.display = 'none';
    ring.style.display = 'none';
    return;
  }

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Dot moves instantly
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  // Lerp function for smooth ring trailing
  const lerp = (start, end, amt) => {
    return (1 - amt) * start + amt * end;
  };

  const render = () => {
    ringX = lerp(ringX, mouseX, 0.15); // Adjust 0.15 for trailing speed
    ringY = lerp(ringY, mouseY, 0.15);
    
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    
    requestAnimationFrame(render);
  };
  requestAnimationFrame(render);

  // Hover effects on interactive elements
  const interactives = document.querySelectorAll('a, button, input, textarea, select, .editorial-service-card, .photo-card, .editorial-results__slide');
  
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.classList.add('is-hovering');
    });
    el.addEventListener('mouseleave', () => {
      ring.classList.remove('is-hovering');
    });
  });

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    dot.classList.add('is-hidden');
    ring.classList.add('is-hidden');
  });
  document.addEventListener('mouseenter', () => {
    dot.classList.remove('is-hidden');
    ring.classList.remove('is-hidden');
  });
}
