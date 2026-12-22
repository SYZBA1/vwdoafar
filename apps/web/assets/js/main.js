/**
 * VWDO AFAR — Main Interactive JavaScript
 * Implements Mesa Global motion, Smart Hide/Show Sticky Navigation,
 * Tab switching, Filters, Lightbox, Counters & Cookie consent.
 */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Announcement Bar Dismissal
  const annBar = document.querySelector('.announcement-bar');
  const annClose = document.querySelector('.announcement-close');
  if (annBar && annClose) {
    if (sessionStorage.getItem('vwdo_ann_dismissed')) {
      annBar.style.display = 'none';
      document.body.style.paddingTop = '84px'; // only header height
    } else {
      annClose.addEventListener('click', () => {
        annBar.style.display = 'none';
        sessionStorage.setItem('vwdo_ann_dismissed', 'true');
        document.body.style.paddingTop = '84px';
      });
    }
  }

  // 2. Smart Sticky Header (Hide on scroll down, show on scroll up)
  const header = document.querySelector('.site-header');
  if (header) {
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY <= 20) {
        // At the very top
        header.classList.remove('scrolled-down', 'scrolled-up');
        header.classList.add('at-top');
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down -> hide navbar
        header.classList.remove('scrolled-up', 'at-top');
        header.classList.add('scrolled-down');
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up -> show navbar with solid background & shadow
        header.classList.remove('scrolled-down', 'at-top');
        header.classList.add('scrolled-up');
      }
      lastScrollY = currentScrollY;
    }, { passive: true });
  }

  // 3. Mobile Drawer Navigation
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const drawerBackdrop = document.querySelector('.drawer-backdrop');
  const drawerClose = document.querySelector('.drawer-close');

  function openDrawer() {
    if (mobileDrawer) mobileDrawer.classList.add('open');
    if (drawerBackdrop) drawerBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    if (mobileDrawer) mobileDrawer.classList.remove('open');
    if (drawerBackdrop) drawerBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

  // 4. Hero Keyword Rotator (3.2s cycle)
  const rotatorWords = document.querySelectorAll('.rotator-word');
  if (rotatorWords.length > 0) {
    let currentIndex = 0;
    setInterval(() => {
      rotatorWords[currentIndex].classList.remove('active');
      currentIndex = (currentIndex + 1) % rotatorWords.length;
      rotatorWords[currentIndex].classList.add('active');
    }, 3200);
  }

  // 5. Stat Counter Count-up (M7 pattern)
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  if (statNumbers.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target'), 10);
          const suffix = el.getAttribute('data-suffix') || '';
          let count = 0;
          const duration = 1600;
          const stepTime = Math.abs(Math.floor(duration / 60));
          const stepVal = target / 60;
          
          const timer = setInterval(() => {
            count += stepVal;
            if (count >= target) {
              el.textContent = target.toLocaleString() + suffix;
              clearInterval(timer);
            } else {
              el.textContent = Math.floor(count).toLocaleString() + suffix;
            }
          }, stepTime);

          obs.unobserve(el);
        }
      });
    }, { threshold: 0.25 });

    statNumbers.forEach(num => observer.observe(num));
  }

  // 6. Interactive Tab Switching (M14 pattern for Donate tabs)
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');
      tabButtons.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPane = document.getElementById(targetId);
      if (targetPane) targetPane.classList.add('active');
    });
  });

  // 7. Interactive Filter Grid (M16 pattern for Projects & Gallery)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterItems = document.querySelectorAll('[data-category]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      filterItems.forEach(item => {
        const cats = item.getAttribute('data-category').split(' ');
        if (filter === 'all' || cats.includes(filter)) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // 8. Gallery Lightbox Modal (M15 pattern)
  const lightbox = document.querySelector('.lightbox-modal');
  const lightboxImg = document.querySelector('.lightbox-img');
  const lightboxCaption = document.querySelector('.lightbox-caption');
  const lightboxClose = document.querySelector('.lightbox-close');
  const galleryTriggers = document.querySelectorAll('[data-lightbox]');

  if (lightbox && lightboxImg) {
    galleryTriggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const src = trigger.getAttribute('href') || trigger.querySelector('img')?.src;
        const cap = trigger.getAttribute('data-caption') || trigger.querySelector('img')?.alt || '';
        if (src) {
          lightboxImg.src = src;
          if (lightboxCaption) lightboxCaption.textContent = cap;
          lightbox.classList.add('open');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
    });
  }

  // 9. Cookie Banner
  const cookieBanner = document.querySelector('.cookie-banner');
  const cookieAccept = document.querySelector('.cookie-accept');
  if (cookieBanner && cookieAccept) {
    if (!localStorage.getItem('vwdo_cookies_accepted')) {
      setTimeout(() => {
        cookieBanner.style.display = 'block';
      }, 1000);
    }
    cookieAccept.addEventListener('click', () => {
      localStorage.setItem('vwdo_cookies_accepted', 'true');
      cookieBanner.style.display = 'none';
    });
  }

});

  // 10. Mesa Hero Slider Controller
  const heroSlides = document.querySelectorAll('.hero-slide');
  const prevBtn = document.querySelector('.slider-arrow-prev');
  const nextBtn = document.querySelector('.slider-arrow-next');

  if (heroSlides.length > 0) {
    let currentSlide = 0;
    let slideInterval = null;

    function showSlide(index) {
      heroSlides.forEach((s, i) => {
        if (i === index) {
          s.classList.add('active');
        } else {
          s.classList.remove('active');
        }
      });
      currentSlide = index;
    }

    function nextSlide() {
      const nextIndex = (currentSlide + 1) % heroSlides.length;
      showSlide(nextIndex);
    }

    function prevSlide() {
      const prevIndex = (currentSlide - 1 + heroSlides.length) % heroSlides.length;
      showSlide(prevIndex);
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nextSlide();
        resetTimer();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prevSlide();
        resetTimer();
      });
    }

    function resetTimer() {
      if (slideInterval) clearInterval(slideInterval);
      slideInterval = setInterval(nextSlide, 4500);
    }

    resetTimer();
  }

  // 11. Mesa Search Modal
  const searchTrigger = document.querySelector('.search-btn-mesa');
  const searchModal = document.querySelector('.search-modal-overlay');
  const searchClose = document.querySelector('.search-modal-close');
  const searchInput = document.querySelector('.search-modal-input');

  if (searchTrigger && searchModal) {
    searchTrigger.addEventListener('click', () => {
      searchModal.classList.add('open');
      if (searchInput) searchInput.focus();
    });

    if (searchClose) {
      searchClose.addEventListener('click', () => {
        searchModal.classList.remove('open');
      });
    }

    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) {
        searchModal.classList.remove('open');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && searchModal.classList.contains('open')) {
        searchModal.classList.remove('open');
      }
    });
  }
