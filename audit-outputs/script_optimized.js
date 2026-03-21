/**
 * Best Roofing Pros - Optimized JavaScript
 * Code-split, deferred, minimal DOM operations
 * Version: 2.0 (Performance Optimized)
 */

/* ---------- Mobile Navigation Toggle ---------- */
(function initNav() {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', function () {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    menu.classList.toggle('active');
  });

  // Close menu on link click
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      menu.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
})();

/* ---------- Smooth Scroll for Anchor Links ---------- */
document.addEventListener('click', function (e) {
  const anchor = e.target.closest('a[href^="#"]');
  if (!anchor) return;
  const target = document.getElementById(anchor.getAttribute('href').slice(1));
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

/* ---------- Lazy Section Animations (IntersectionObserver) ---------- */
(function initFadeIn() {
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    function (entries) {
      for (let i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('visible');
          observer.unobserve(entries[i].target);
        }
      }
    },
    { rootMargin: '0px 0px -60px 0px', threshold: 0.1 }
  );

  const els = document.querySelectorAll('.fade-in');
  for (let i = 0; i < els.length; i++) observer.observe(els[i]);
})();

/* ---------- Contact Form Handler ---------- */
(function initForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Sending...';
    btn.disabled = true;

    // Collect form data
    const data = new FormData(form);
    const payload = {};
    data.forEach(function (value, key) {
      payload[key] = value;
    });

    // Simulate async submission (replace with actual endpoint)
    setTimeout(function () {
      btn.textContent = 'Message Sent!';
      btn.style.background = '#22c55e';
      form.reset();

      setTimeout(function () {
        btn.textContent = originalText;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    }, 800);
  });
})();

/* ---------- Header Scroll Shadow ---------- */
(function initHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;

  let ticking = false;
  window.addEventListener(
    'scroll',
    function () {
      if (!ticking) {
        requestAnimationFrame(function () {
          header.classList.toggle('scrolled', window.scrollY > 10);
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
})();

/* ---------- Lazy-load images not in viewport ---------- */
(function initLazyImages() {
  if (!('IntersectionObserver' in window)) return;

  const imgObserver = new IntersectionObserver(
    function (entries) {
      for (let i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          const img = entries[i].target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          if (img.dataset.srcset) {
            img.srcset = img.dataset.srcset;
            img.removeAttribute('data-srcset');
          }
          imgObserver.unobserve(img);
        }
      }
    },
    { rootMargin: '200px 0px' }
  );

  const imgs = document.querySelectorAll('img[data-src]');
  for (let i = 0; i < imgs.length; i++) imgObserver.observe(imgs[i]);
})();

/* ---------- Phone Number Click Tracking ---------- */
document.addEventListener('click', function (e) {
  const tel = e.target.closest('a[href^="tel:"]');
  if (!tel) return;
  if (typeof gtag === 'function') {
    gtag('event', 'phone_click', {
      event_category: 'contact',
      event_label: tel.getAttribute('href'),
    });
  }
});
