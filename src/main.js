import './style.css';
import AOS from 'aos';

// Initialize AOS animation
document.addEventListener('DOMContentLoaded', () => {
  AOS.init({
    duration: 1200,
    easing: 'ease-in-out',
    once: true,
    offset: 40,
  });

  // Carousel Controller
  initCarousel();

  // Stats Counter Animation
  initCounters();
});

function initCarousel() {
  const carousel = document.getElementById('myCarousel');
  if (!carousel) return;

  const items = carousel.querySelectorAll('.carousel-inner .item');
  const indicators = carousel.querySelectorAll('.carousel-indicators li');
  const prevBtn = carousel.querySelector('.carousel-control.left');
  const nextBtn = carousel.querySelector('.carousel-control.right');

  let currentIndex = 0;
  let intervalId = null;
  const slideInterval = 4000;

  function showSlide(index) {
    if (items.length === 0) return;
    
    // Normalize index
    if (index >= items.length) {
      currentIndex = 0;
    } else if (index < 0) {
      currentIndex = items.length - 1;
    } else {
      currentIndex = index;
    }

    items.forEach((item, i) => {
      if (i === currentIndex) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    indicators.forEach((indicator, i) => {
      if (i === currentIndex) {
        indicator.classList.add('active');
      } else {
        indicator.classList.remove('active');
      }
    });
  }

  function nextSlide() {
    showSlide(currentIndex + 1);
  }

  function prevSlide() {
    showSlide(currentIndex - 1);
  }

  function startAutoplay() {
    if (intervalId) clearInterval(intervalId);
    intervalId = setInterval(nextSlide, slideInterval);
  }

  function stopAutoplay() {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      nextSlide();
      startAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      prevSlide();
      startAutoplay();
    });
  }

  indicators.forEach((indicator, idx) => {
    indicator.addEventListener('click', () => {
      showSlide(idx);
      startAutoplay();
    });
  });

  // Pause on hover
  carousel.addEventListener('mouseenter', stopAutoplay);
  carousel.addEventListener('mouseleave', startAutoplay);

  // Touch Swipe for Mobile
  let touchStartX = 0;
  let touchEndX = 0;

  carousel.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    stopAutoplay();
  }, { passive: true });

  carousel.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
    startAutoplay();
  }, { passive: true });

  function handleSwipe() {
    const diff = touchEndX - touchStartX;
    if (Math.abs(diff) > 40) {
      if (diff < 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  }

  startAutoplay();
}

function initCounters() {
  const counterElements = document.querySelectorAll('.whyus2-border h2');
  if (!counterElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.textContent.trim();
        const match = text.match(/(\d+)(\+?)/);
        if (match) {
          const targetNum = parseInt(match[1], 10);
          const suffix = match[2] || '+';
          animateNumber(el, targetNum, suffix);
        }
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  counterElements.forEach((el) => observer.observe(el));
}

function animateNumber(element, target, suffix) {
  const duration = 1500;
  const start = 0;
  const startTime = performance.now();

  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out quad
    const easeProgress = 1 - (1 - progress) * (1 - progress);
    const current = Math.floor(start + (target - start) * easeProgress);

    element.textContent = current.toLocaleString() + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target.toLocaleString() + suffix;
    }
  }

  requestAnimationFrame(update);
}
