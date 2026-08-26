import { CLINIC_CONFIG } from './config.js';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Feather Icons
  if (window.feather) {
    window.feather.replace();
  }

  initNavigation();
  renderHeroContent();
  renderServices();
  renderDoctors();
  renderAchievements();
  renderStats();
  initBeforeAfterSlider();
  renderWhyChooseUs();
  initTreatmentFinder();
  renderTestimonials();
  renderFAQs();
  renderContactInfo();
  initScrollAnimations();
  initBackToTop();
});

/* --------------------------------------------------------------------------
   1. NAVIGATION & MOBILE DRAWER
   -------------------------------------------------------------------------- */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (hamburger && mobileDrawer) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileDrawer.classList.toggle('active');
      document.body.style.overflow = mobileDrawer.classList.contains('active') ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileDrawer.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }
}

/* --------------------------------------------------------------------------
   2. HERO SECTION DATA POPULATION
   -------------------------------------------------------------------------- */
function renderHeroContent() {
  const container = document.getElementById('hero-trust-chips-container');
  if (!container || !CLINIC_CONFIG.trustChips) return;

  container.innerHTML = CLINIC_CONFIG.trustChips.map(chip => `
    <div class="trust-chip">
      <div class="trust-chip-icon">
        <i data-feather="${chip.icon}"></i>
      </div>
      <span>${chip.text}</span>
    </div>
  `).join('');

  if (window.feather) window.feather.replace();
}

/* --------------------------------------------------------------------------
   3. SERVICES GRID & DETAIL MODAL
   -------------------------------------------------------------------------- */
function renderServices() {
  const container = document.getElementById('services-container');
  if (!container) return;

  container.innerHTML = CLINIC_CONFIG.services.map(service => `
    <div class="service-card reveal-up">
      <div>
        <div class="service-badge-icon">
          <img src="${service.image}" alt="${service.title} Illustration" class="service-badge-img" loading="lazy">
        </div>
        <h3>${service.title}</h3>
        <p>${service.shortDesc}</p>
      </div>

      <div class="service-footer">
        <span style="font-size: 0.85rem; color: var(--text-muted); font-weight: 500;">
          <i data-feather="clock" style="width: 14px; vertical-align: middle;"></i> ${service.duration}
        </span>
        <button class="service-link" data-service-id="${service.id}">
          Learn More <i data-feather="arrow-right"></i>
        </button>
      </div>
    </div>
  `).join('');

  if (window.feather) window.feather.replace();

  // Attach modal trigger listeners
  container.querySelectorAll('.service-link').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const serviceId = e.currentTarget.getAttribute('data-service-id');
      openServiceModal(serviceId);
    });
  });

  // Modal close handlers
  const modalOverlay = document.getElementById('service-modal');
  const closeBtn = document.getElementById('service-modal-close');

  if (closeBtn) {
    closeBtn.addEventListener('click', () => modalOverlay.classList.remove('active'));
  }
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) modalOverlay.classList.remove('active');
    });
  }
}

function openServiceModal(serviceId) {
  const service = CLINIC_CONFIG.services.find(s => s.id === serviceId);
  if (!service) return;

  const phoneRaw = CLINIC_CONFIG.contact.phoneRaw;
  const waRaw = CLINIC_CONFIG.contact.whatsappRaw;
  const waMsg = encodeURIComponent(`Hello, I would like to inquire about ${service.title} at SmileCare Dental Clinic.`);

  const content = document.getElementById('service-modal-content');
  content.innerHTML = `
    <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 20px;">
      <div class="service-badge-icon" style="margin-bottom: 0;">
        <img src="${service.image}" alt="${service.title}" class="service-badge-img">
      </div>
      <div>
        <h3 style="margin-bottom: 4px;">${service.title}</h3>
        <span class="badge badge-mint"><i data-feather="clock"></i> Duration: ${service.duration}</span>
      </div>
    </div>
    
    <p style="font-size: 1.05rem; margin-bottom: 24px; color: var(--text-main);">${service.fullDesc}</p>
    
    <h4 style="margin-bottom: 12px; font-size: 1.1rem;">Key Treatment Benefits:</h4>
    <ul style="margin-bottom: 32px; display: flex; flex-direction: column; gap: 10px;">
      ${service.benefits.map(b => `
        <li style="display: flex; align-items: center; gap: 10px; font-size: 0.95rem;">
          <i data-feather="check-circle" style="color: var(--primary-blue); width: 18px;"></i> ${b}
        </li>
      `).join('')}
    </ul>
    
    <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; padding-top: 20px; border-top: 1px solid var(--neutral-border);">
      <a href="tel:${phoneRaw}" class="btn btn-primary" onclick="document.getElementById('service-modal').classList.remove('active')">
        <i data-feather="phone-call"></i> Call Clinic
      </a>
      <a href="https://wa.me/${waRaw}?text=${waMsg}" target="_blank" rel="noopener" class="btn btn-whatsapp" onclick="document.getElementById('service-modal').classList.remove('active')">
        <i data-feather="message-circle"></i> WhatsApp Us
      </a>
    </div>
  `;

  if (window.feather) window.feather.replace();
  document.getElementById('service-modal').classList.add('active');
}

/* --------------------------------------------------------------------------
   4. MEET OUR DOCTORS
   -------------------------------------------------------------------------- */
function renderDoctors() {
  const container = document.getElementById('doctors-container');
  if (!container) return;

  const phoneRaw = CLINIC_CONFIG.contact.phoneRaw;

  container.innerHTML = CLINIC_CONFIG.doctors.map(doc => `
    <div class="doctor-card reveal-up">
      <div class="doctor-photo-wrapper">
        <img src="${doc.image}" alt="${doc.name}" class="doctor-photo" width="400" height="400">
      </div>
      <div class="doctor-content">
        <h3>${doc.name}</h3>
        <p class="doctor-degree">${doc.degree}</p>
        <p class="doctor-title">${doc.title}</p>
        
        <div class="doctor-footer">
          <span style="font-size: 0.85rem; color: var(--text-muted); font-weight: 600;">${doc.experience}</span>
          <a href="tel:${phoneRaw}" class="btn btn-secondary" style="padding: 8px 18px; font-size: 0.85rem;">
            <i data-feather="phone" style="width: 14px;"></i> Call Specialist
          </a>
        </div>
      </div>
    </div>
  `).join('');

  if (window.feather) window.feather.replace();
}

/* --------------------------------------------------------------------------
   5. AWARDS & ACHIEVEMENTS TIMELINE
   -------------------------------------------------------------------------- */
function renderAchievements() {
  const container = document.getElementById('timeline-container');
  if (!container) return;

  container.innerHTML = CLINIC_CONFIG.achievements.map((item, index) => `
    <div class="timeline-item reveal-up">
      <div class="timeline-node">
        <i data-feather="award" style="width: 20px;"></i>
      </div>
      <div class="timeline-content">
        <span class="timeline-year">${item.year}</span>
        <h4>${item.title}</h4>
        <p style="margin-top: 6px; font-size: 0.9rem;">${item.desc}</p>
      </div>
    </div>
  `).join('');

  if (window.feather) window.feather.replace();
}

/* --------------------------------------------------------------------------
   6. CLINIC STATISTICS & ANIMATED COUNT-UP
   -------------------------------------------------------------------------- */
function renderStats() {
  const container = document.getElementById('stats-container');
  if (!container) return;

  container.innerHTML = CLINIC_CONFIG.stats.map(stat => `
    <div class="stat-item reveal-up">
      <h2 class="counter-number" data-target="${stat.value}" data-suffix="${stat.suffix}" data-decimal="${stat.isDecimal || false}">
        0${stat.suffix}
      </h2>
      <p>${stat.label}</p>
    </div>
  `).join('');

  initCountUpObserver();
}

function initCountUpObserver() {
  const counters = document.querySelectorAll('.counter-number');
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        counters.forEach(counter => {
          const target = parseFloat(counter.getAttribute('data-target'));
          const suffix = counter.getAttribute('data-suffix') || '';
          const isDecimal = counter.getAttribute('data-decimal') === 'true';
          const duration = 2000;
          const startTime = performance.now();

          function updateNumber(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const currentVal = easeProgress * target;

            counter.textContent = isDecimal 
              ? currentVal.toFixed(1) + suffix 
              : Math.floor(currentVal).toLocaleString('en-IN') + suffix;

            if (progress < 1) {
              requestAnimationFrame(updateNumber);
            }
          }

          requestAnimationFrame(updateNumber);
        });
      }
    });
  }, { threshold: 0.4 });

  const statsSection = document.getElementById('stats');
  if (statsSection) observer.observe(statsSection);
}

/* --------------------------------------------------------------------------
   7. CUSTOM BEFORE/AFTER SMILE TRANSFORMATION SLIDER
   -------------------------------------------------------------------------- */
function initBeforeAfterSlider() {
  const wrapper = document.getElementById('ba-slider');
  const beforeImg = document.getElementById('ba-before-img');
  const afterImg = document.getElementById('ba-after-img');
  const tabs = document.querySelectorAll('.tab-btn');

  if (!wrapper) return;

  let isDragging = false;

  function setSliderPosition(x) {
    const rect = wrapper.getBoundingClientRect();
    let offsetX = x - rect.left;
    if (offsetX < 0) offsetX = 0;
    if (offsetX > rect.width) offsetX = rect.width;

    const percentage = (offsetX / rect.width) * 100;
    wrapper.style.setProperty('--slider-pos', `${percentage}%`);
  }

  wrapper.addEventListener('mousedown', (e) => {
    isDragging = true;
    setSliderPosition(e.clientX);
  });

  window.addEventListener('mouseup', () => isDragging = false);
  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    setSliderPosition(e.clientX);
  });

  wrapper.addEventListener('touchstart', (e) => {
    isDragging = true;
    setSliderPosition(e.touches[0].clientX);
  });

  window.addEventListener('touchend', () => isDragging = false);
  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    setSliderPosition(e.touches[0].clientX);
  });

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const category = tab.getAttribute('data-category');
      const transform = CLINIC_CONFIG.galleryTransformations.find(g => g.id === category);

      if (transform && beforeImg && afterImg) {
        beforeImg.src = transform.beforeImage;
        afterImg.src = transform.afterImage;
        wrapper.style.setProperty('--slider-pos', '50%');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   8. WHY CHOOSE US GRID
   -------------------------------------------------------------------------- */
function renderWhyChooseUs() {
  const container = document.getElementById('why-container');
  if (!container) return;

  container.innerHTML = CLINIC_CONFIG.whyChooseUs.map(item => `
    <div class="why-card reveal-up">
      <div class="why-icon">
        <i data-feather="${item.icon}"></i>
      </div>
      <h3>${item.title}</h3>
      <p style="margin-top: 8px; font-size: 0.9rem;">${item.desc}</p>
    </div>
  `).join('');

  if (window.feather) window.feather.replace();
}

/* --------------------------------------------------------------------------
   9. INTERACTIVE TREATMENT FINDER
   -------------------------------------------------------------------------- */
function initTreatmentFinder() {
  const chipsContainer = document.getElementById('finder-chips');
  const resultCard = document.getElementById('finder-result-card');
  if (!chipsContainer || !resultCard) return;

  chipsContainer.innerHTML = CLINIC_CONFIG.treatmentFinder.map((item, index) => `
    <button class="finder-chip ${index === 0 ? 'active' : ''}" data-id="${item.id}">
      <i data-feather="${item.icon}"></i> ${item.symptom}
    </button>
  `).join('');

  if (window.feather) window.feather.replace();

  selectTreatmentOption(CLINIC_CONFIG.treatmentFinder[0].id);

  chipsContainer.querySelectorAll('.finder-chip').forEach(chip => {
    chip.addEventListener('click', (e) => {
      chipsContainer.querySelectorAll('.finder-chip').forEach(c => c.classList.remove('active'));
      const btn = e.currentTarget;
      btn.classList.add('active');
      selectTreatmentOption(btn.getAttribute('data-id'));
    });
  });
}

function selectTreatmentOption(id) {
  const item = CLINIC_CONFIG.treatmentFinder.find(t => t.id === id);
  const resultCard = document.getElementById('finder-result-card');
  if (!item || !resultCard) return;

  const phoneRaw = CLINIC_CONFIG.contact.phoneRaw;
  const waRaw = CLINIC_CONFIG.contact.whatsappRaw;
  const waMsg = encodeURIComponent(`Hello, I would like to consult about ${item.recommendation} at SmileCare Dental Clinic.`);

  resultCard.innerHTML = `
    <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px;">
      <span class="badge badge-coral">Recommended Clinical Action</span>
    </div>
    <h3 style="margin-bottom: 12px; font-size: 1.4rem; color: var(--text-main);">${item.recommendation}</h3>
    <p style="font-size: 1.05rem; margin-bottom: 24px; color: var(--text-muted);">${item.detail}</p>
    
    <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;">
      <a href="tel:${phoneRaw}" class="btn btn-primary">
        <i data-feather="phone-call"></i> Call Us to Book
      </a>
      <a href="https://wa.me/${waRaw}?text=${waMsg}" target="_blank" rel="noopener" class="btn btn-whatsapp">
        <i data-feather="message-circle"></i> WhatsApp Consultation
      </a>
    </div>
  `;

  if (window.feather) window.feather.replace();
}

/* --------------------------------------------------------------------------
   10. TESTIMONIALS CAROUSEL
   -------------------------------------------------------------------------- */
function renderTestimonials() {
  const container = document.getElementById('testimonial-slider-container');
  if (!container) return;

  let currentIndex = 0;
  const testimonials = CLINIC_CONFIG.testimonials;

  function updateSlide() {
    const item = testimonials[currentIndex];
    container.innerHTML = `
      <div class="testimonial-card">
        <div class="stars">
          ${'★'.repeat(item.stars)}
        </div>
        <p class="review-text">"${item.review}"</p>
        <div class="author-info">
          <div class="author-avatar">${item.avatarText}</div>
          <div style="text-align: left;">
            <h4 style="font-size: 1rem; margin-bottom: 2px;">${item.name}</h4>
            <span style="font-size: 0.85rem; color: var(--text-muted);">${item.role}</span>
          </div>
        </div>

        <div style="margin-top: 28px; display: flex; justify-content: center; align-items: center; gap: 16px;">
          <button id="prev-testi" class="btn btn-secondary" style="padding: 10px 14px;">
            <i data-feather="chevron-left"></i>
          </button>
          <div style="display: flex; gap: 8px;">
            ${testimonials.map((_, idx) => `
              <span style="width: 10px; height: 10px; border-radius: 50%; background: ${idx === currentIndex ? 'var(--primary-blue)' : 'var(--neutral-border)'}; display: inline-block;"></span>
            `).join('')}
          </div>
          <button id="next-testi" class="btn btn-secondary" style="padding: 10px 14px;">
            <i data-feather="chevron-right"></i>
          </button>
        </div>
      </div>
    `;

    if (window.feather) window.feather.replace();

    document.getElementById('prev-testi').addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
      updateSlide();
    });

    document.getElementById('next-testi').addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % testimonials.length;
      updateSlide();
    });
  }

  updateSlide();
}

/* --------------------------------------------------------------------------
   11. FAQ ACCORDION
   -------------------------------------------------------------------------- */
function renderFAQs() {
  const container = document.getElementById('faq-container');
  if (!container) return;

  container.innerHTML = CLINIC_CONFIG.faqs.map((faq, index) => `
    <div class="faq-item ${index === 0 ? 'active' : ''}">
      <div class="faq-header">
        <span>${faq.question}</span>
        <div class="faq-icon">
          <i data-feather="chevron-down"></i>
        </div>
      </div>
      <div class="faq-body">
        <p style="font-size: 0.95rem; color: var(--text-muted);">${faq.answer}</p>
      </div>
    </div>
  `).join('');

  if (window.feather) window.feather.replace();

  container.querySelectorAll('.faq-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');

      container.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   12. CONTACT & LOCATION INFO
   -------------------------------------------------------------------------- */
function renderContactInfo() {
  const addr = CLINIC_CONFIG.contact.address;
  const phoneRaw = CLINIC_CONFIG.contact.phoneRaw;
  const phoneDisplay = CLINIC_CONFIG.contact.phoneDisplay;
  const waRaw = CLINIC_CONFIG.contact.whatsappRaw;
  const waMsg = encodeURIComponent(CLINIC_CONFIG.contact.whatsappDefaultMessage || 'Hello, I would like to book an appointment at SmileCare Dental Clinic.');

  const addressText = document.getElementById('contact-address-text');
  const hoursText = document.getElementById('contact-hours-text');
  const emailText = document.getElementById('contact-email-text');
  const mapIframe = document.getElementById('google-map-iframe');

  if (addressText) addressText.textContent = `${addr.street}, ${addr.city}, ${addr.state} ${addr.zip}`;
  if (hoursText) hoursText.textContent = CLINIC_CONFIG.contact.workingHours.map(h => `${h.days}: ${h.time}`).join(' | ');
  if (emailText) emailText.textContent = CLINIC_CONFIG.contact.email;
  if (mapIframe) mapIframe.src = CLINIC_CONFIG.contact.googleMapsEmbedUrl;

  // Bind dynamic phone & WhatsApp URLs across CTAs
  const callBtns = [
    document.getElementById('nav-call-btn'),
    document.getElementById('drawer-call-btn'),
    document.getElementById('hero-call-btn'),
    document.getElementById('quick-call-card'),
    document.getElementById('mobile-bottom-call'),
    document.getElementById('booking-call-action'),
    document.getElementById('contact-call-btn')
  ];

  callBtns.forEach(btn => {
    if (btn) btn.href = `tel:${phoneRaw}`;
  });

  const waBtns = [
    document.getElementById('drawer-wa-btn'),
    document.getElementById('hero-wa-btn'),
    document.getElementById('quick-wa-card'),
    document.getElementById('mobile-bottom-wa'),
    document.getElementById('booking-wa-action'),
    document.getElementById('fab-whatsapp')
  ];

  waBtns.forEach(btn => {
    if (btn) btn.href = `https://wa.me/${waRaw}?text=${waMsg}`;
  });

  // Social Links in Footer
  const socialContainer = document.getElementById('footer-social-links');
  if (socialContainer) {
    const socials = CLINIC_CONFIG.contact.socials;
    socialContainer.innerHTML = Object.keys(socials).map(key => `
      <a href="${socials[key]}" target="_blank" rel="noopener" style="width: 36px; height: 36px; border-radius: 50%; background: rgba(255,255,255,0.08); color: #FFF; display: flex; align-items: center; justify-content: center; transition: all var(--transition-fast);">
        <i data-feather="${key}"></i>
      </a>
    `).join('');
    if (window.feather) window.feather.replace();
  }
}

/* --------------------------------------------------------------------------
   13. SCROLL REVEAL ANIMATIONS & BACK-TO-TOP
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  const reveals = document.querySelectorAll('.reveal-up');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(el => observer.observe(el));
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
