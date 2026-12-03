/**
 * Portfolio Micro-Interactions Module
 * Spotlight card tracking, magnetic CTAs, scroll reveals, scroll-spy nav, mobile drawer, toast.
 */
(function () {
  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarsePointer = () => window.matchMedia('(pointer: coarse)').matches;

  function initSpotlightCards() {
    if (reducedMotion() || isCoarsePointer()) return;
    const cards = document.querySelectorAll('.spotlight-card');
    cards.forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', x + 'px');
        card.style.setProperty('--mouse-y', y + 'px');
      }, { passive: true });
    });
  }

  function initMagneticButtons() {
    if (reducedMotion() || isCoarsePointer()) return;
    const buttons = document.querySelectorAll('[data-magnetic]');
    buttons.forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        const tx = Math.max(-7, Math.min(7, relX * 0.16));
        const ty = Math.max(-5, Math.min(5, relY * 0.16));
        btn.style.transform = 'translate3d(' + tx.toFixed(2) + 'px, ' + ty.toFixed(2) + 'px, 0)';
      }, { passive: true });

      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  function initScrollReveals() {
    const items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;

    if (reducedMotion() || typeof IntersectionObserver === 'undefined') {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    function revealInViewport() {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      items.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 60 && rect.bottom > -40) {
          el.classList.add('is-visible');
        }
      });
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.01,
      rootMargin: '0px 0px 60px 0px'
    });

    items.forEach((el) => observer.observe(el));
    revealInViewport();
    window.addEventListener('scroll', revealInViewport, { passive: true });
    window.addEventListener('hashchange', () => window.setTimeout(revealInViewport, 50));
  }

  function initNavigation() {
    const siteNav = document.getElementById('site-nav');
    const toggleBtn = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const navLinks = document.querySelectorAll('[data-nav-link]');
    const sections = ['about', 'experience', 'projects', 'skills', 'credentials', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function setDrawerOpen(isOpen) {
      if (!drawer || !toggleBtn) return;
      drawer.classList.toggle('open', isOpen);
      drawer.setAttribute('aria-hidden', String(!isOpen));
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    }

    if (toggleBtn && drawer) {
      toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = drawer.classList.contains('open');
        setDrawerOpen(!isOpen);
      });

      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setDrawerOpen(false));
      });

      document.addEventListener('click', (e) => {
        if (drawer.classList.contains('open') && !drawer.contains(e.target) && !toggleBtn.contains(e.target)) {
          setDrawerOpen(false);
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('open')) {
          setDrawerOpen(false);
          toggleBtn.focus();
        }
      });
    }

    function updateScrollState() {
      if (siteNav) {
        siteNav.classList.toggle('scrolled', window.scrollY > 24);
      }

      const scrollPos = window.scrollY + 180;
      let currentId = sections.length ? sections[0].id : '';
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= scrollPos) {
          currentId = sections[i].id;
        }
      }

      navLinks.forEach((link) => {
        const target = link.getAttribute('data-nav-link');
        link.classList.toggle('active', target === currentId);
      });
    }

    window.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();
  }

  function showToast(message) {
    let toast = document.getElementById('toast-feedback');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast-feedback';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  function initClipboard() {
    const copyBtn = document.getElementById('copy-email-btn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', () => {
      const email = 'kamarudeenabubakar87@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email)
          .then(() => showToast('Copied: ' + email))
          .catch(() => showToast(email));
      } else {
        showToast(email);
      }
    });
  }

  window.PortfolioInteractions = {
    init: function () {
      initSpotlightCards();
      initMagneticButtons();
      initScrollReveals();
      initNavigation();
      initClipboard();
    }
  };
})();
