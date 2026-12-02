import './style.css';
import AOS from 'aos';

document.addEventListener('DOMContentLoaded', () => {
  AOS.init({
    duration: 650,
    easing: 'ease-out-cubic',
    once: true,
    offset: 24,
  });

  initStickyHeader();
  initMobileNav();
  initHeroShowcase();
  initServiceFilters();
});

function initStickyHeader() {
  const header = document.getElementById('siteHeader');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    drawer.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    const icon = toggle.querySelector('i');
    if (icon) {
      icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    }
  };

  toggle.addEventListener('click', () => {
    setOpen(drawer.hidden);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

function initHeroShowcase() {
  const carousel = document.getElementById('heroCarousel');
  if (!carousel) return;

  const slides = carousel.querySelectorAll('.banner-slide');
  const tabs = carousel.querySelectorAll('.hero-tab');
  const prevBtn = carousel.querySelector('.grand-prev');
  const nextBtn = carousel.querySelector('.grand-next');

  if (!slides.length) return;

  let currentIndex = 0;
  let intervalId = null;
  const AUTOPLAY_MS = 5500;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentIndex);
    });

    tabs.forEach((tab, i) => {
      const isActive = i === currentIndex;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });
  }

  function startAutoplay() {
    stopAutoplay();
    intervalId = setInterval(() => showSlide(currentIndex + 1), AUTOPLAY_MS);
  }

  function stopAutoplay() {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  prevBtn?.addEventListener('click', () => {
    showSlide(currentIndex - 1);
    startAutoplay();
  });

  nextBtn?.addEventListener('click', () => {
    showSlide(currentIndex + 1);
    startAutoplay();
  });

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = parseInt(tab.dataset.slide || '0', 10);
      showSlide(idx);
      startAutoplay();
    });
  });

  carousel.addEventListener('mouseenter', stopAutoplay);
  carousel.addEventListener('mouseleave', startAutoplay);

  // Touch swipe on mobile
  let touchStartX = 0;
  carousel.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoplay();
    },
    { passive: true }
  );

  carousel.addEventListener(
    'touchend',
    (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 40) {
        showSlide(diff < 0 ? currentIndex + 1 : currentIndex - 1);
      }
      startAutoplay();
    },
    { passive: true }
  );

  startAutoplay();
}

function initServiceFilters() {
  const buttons = document.querySelectorAll('.filter-pill');
  const cards = document.querySelectorAll('#servicesGrid .service-card');
  const ribbonLinks = document.querySelectorAll('.ribbon-item[data-jump-filter]');
  if (!buttons.length || !cards.length) return;

  function applyFilter(filter) {
    buttons.forEach((b) => {
      const active = (b.dataset.filter || 'all') === filter;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });

    cards.forEach((card) => {
      const category = card.dataset.category || '';
      const match = filter === 'all' || category === filter;
      card.classList.toggle('is-hidden', !match);
    });

    AOS.refresh();
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filter || 'all');
    });
  });

  ribbonLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const targetFilter = link.dataset.jumpFilter;
      if (targetFilter) {
        applyFilter(targetFilter);
      }
    });
  });
}
