// ========== LANGUAGE TOGGLE ==========
const langToggle = document.getElementById('langToggle');
let currentLang = 'en';

if (langToggle) {
  langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    const isAr = currentLang === 'ar';

    // Set direction
    document.documentElement.setAttribute('dir', isAr ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', currentLang);

    // Update active state on toggle
    langToggle.querySelectorAll('.lang-toggle__option').forEach(opt => {
      opt.classList.toggle('lang-toggle__option--active', opt.dataset.lang === currentLang);
    });

    // Translate all .i18n elements
    document.querySelectorAll('.i18n').forEach(el => {
      const text = isAr ? el.dataset.ar : el.dataset.en;
      if (!text) return;
      el.innerHTML = text;
    });
  });
}

// ========== HERO DROPDOWN ==========
const heroDropdownBtn = document.getElementById('heroDropdownBtn');
const heroDropdownMenu = document.getElementById('heroDropdownMenu');

if (heroDropdownBtn && heroDropdownMenu) {
  heroDropdownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = heroDropdownMenu.classList.toggle('open');
    heroDropdownBtn.setAttribute('aria-expanded', isOpen);
  });

  // Close when clicking outside
  document.addEventListener('click', () => {
    heroDropdownMenu.classList.remove('open');
    heroDropdownBtn.setAttribute('aria-expanded', 'false');
  });

  // Close when an item is clicked
  heroDropdownMenu.querySelectorAll('.hero__dropdown-item').forEach(item => {
    item.addEventListener('click', () => {
      heroDropdownMenu.classList.remove('open');
      heroDropdownBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      // Close mobile nav if open
      document.body.classList.remove('nav-open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
});

// ========== STICKY HEADER ==========
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  if (currentScroll > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  lastScroll = currentScroll;
}, { passive: true });

// ========== MOBILE NAV ==========
const hamburger = document.getElementById('hamburger');
const navOverlay = document.getElementById('navOverlay');

hamburger.addEventListener('click', () => {
  const isOpen = document.body.classList.toggle('nav-open');
  hamburger.setAttribute('aria-expanded', isOpen);
});

navOverlay.addEventListener('click', () => {
  document.body.classList.remove('nav-open');
  hamburger.setAttribute('aria-expanded', 'false');
});

// ========== SCROLL ANIMATIONS ==========
const animateElements = document.querySelectorAll('.animate-on-scroll');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

animateElements.forEach(el => observer.observe(el));

// ========== SIGN CARD EXPAND/COLLAPSE ==========
document.querySelector('.signs__grid')?.addEventListener('click', (e) => {
  const card = e.target.closest('[data-expandable]');
  if (!card) return;
  // Don't collapse if clicking a link inside
  if (e.target.closest('a')) return;

  const wasExpanded = card.classList.contains('sign-card--expanded');

  // Collapse all
  document.querySelectorAll('.sign-card--expanded').forEach(c => {
    c.classList.remove('sign-card--expanded');
    c.setAttribute('aria-expanded', 'false');
  });

  // Toggle clicked card
  if (!wasExpanded) {
    card.classList.add('sign-card--expanded');
    card.setAttribute('aria-expanded', 'true');
  }
});

// ========== BACK TO TOP ==========
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 600) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
