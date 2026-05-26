/* ============================================
   STREVON TECH SOLUTIONS — main.js
   Animations · Interactions · Scroll effects
   ============================================ */

(function () {
  'use strict';

  /* ---- CUSTOM CURSOR ---- */
  const cursor = document.getElementById('cursor');
  const cursorTrail = document.getElementById('cursorTrail');
  let mouseX = 0, mouseY = 0;
  let trailX = 0, trailY = 0;

  if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top  = mouseY + 'px';
    });

    // Smooth trail
    function animateTrail() {
      trailX += (mouseX - trailX) * 0.12;
      trailY += (mouseY - trailY) * 0.12;
      cursorTrail.style.left = trailX + 'px';
      cursorTrail.style.top  = trailY + 'px';
      requestAnimationFrame(animateTrail);
    }
    animateTrail();

    // Hover state
    document.querySelectorAll('a, button, .service-card, .work-card, .testimonial').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }

  /* ---- NAV SCROLL ---- */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  /* ---- HAMBURGER / MOBILE MENU ---- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ---- HERO PARTICLES ---- */
  const heroParticles = document.getElementById('heroParticles');
  function createHeroParticle() {
    const p = document.createElement('div');
    p.className = 'hero-particle';
    const x = Math.random() * 100;
    const duration = 4 + Math.random() * 6;
    const delay = Math.random() * 4;
    const drift = (Math.random() - 0.5) * 60 + 'px';
    p.style.cssText = `
      left: ${x}%; bottom: ${Math.random() * 30}%;
      width: ${1 + Math.random() * 3}px;
      height: ${1 + Math.random() * 3}px;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      --drift: ${drift};
    `;
    heroParticles.appendChild(p);
  }
  for (let i = 0; i < 28; i++) createHeroParticle();

  /* ---- AMBIENT PARTICLES (around hero visual) ---- */
  const ambientParticles = document.getElementById('ambientParticles');
  if (ambientParticles) {
    const colors = ['#F5A623', '#3B6EF0', '#F5A623', '#EDE8E0'];
    for (let i = 0; i < 14; i++) {
      const dot = document.createElement('div');
      dot.className = 'ambient-dot';
      const size = 2 + Math.random() * 4;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const ax = (Math.random() - 0.5) * 40 + 'px';
      const ay = (Math.random() - 0.5) * 40 + 'px';
      const bx = (Math.random() - 0.5) * 30 + 'px';
      const by = (Math.random() - 0.5) * 30 + 'px';
      dot.style.cssText = `
        width: ${size}px; height: ${size}px;
        background: ${color};
        top: ${10 + Math.random() * 80}%;
        left: ${5 + Math.random() * 90}%;
        opacity: 0.4;
        animation-duration: ${5 + Math.random() * 6}s;
        animation-delay: ${Math.random() * 4}s;
        --ax: ${ax}; --ay: ${ay};
        --bx: ${bx}; --by: ${by};
        filter: blur(${Math.random() > 0.7 ? '1px' : '0px'});
      `;
      ambientParticles.appendChild(dot);
    }
  }

  /* ---- INTERSECTION OBSERVER — reveal animations ---- */
  const observerOptions = { threshold: 0.12, rootMargin: '0px 0px -40px 0px' };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;
        setTimeout(() => el.classList.add('visible'), delay);
        revealObserver.unobserve(el);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal-up, .reveal-card').forEach(el => {
    revealObserver.observe(el);
  });

  // Stagger reveal-cards within grids
  document.querySelectorAll('.reveal-card').forEach(el => {
    const idx = parseInt(el.dataset.index || 0);
    el.style.transitionDelay = (idx * 80) + 'ms';
  });

  /* ---- HERO WORD REVEAL ---- */
  const heroWords = document.querySelectorAll('.hero-word');
  const heroEyebrow = document.querySelector('.hero-eyebrow');

  setTimeout(() => {
    if (heroEyebrow) heroEyebrow.classList.add('visible');
  }, 200);

  heroWords.forEach(word => {
    const delay = parseInt(word.dataset.delay || 0);
    setTimeout(() => word.classList.add('visible'), delay + 300);
  });

  // Hero transform object
  const transformObject = document.getElementById('transformObject');
  if (transformObject) {
    setTimeout(() => transformObject.classList.add('visible'), 900);
  }

  // Hero sub and cta
  document.querySelectorAll('.hero-sub, .hero-cta-row').forEach(el => {
    const delay = parseInt(el.dataset.delay || 500);
    setTimeout(() => el.classList.add('visible'), delay);
  });
  // Make sure these also trigger the reveal-up class
  setTimeout(() => {
    document.querySelectorAll('.hero .reveal-up').forEach(el => {
      const delay = parseInt(el.dataset.delay || 0);
      setTimeout(() => el.classList.add('visible'), delay);
    });
  }, 100);

  /* ---- MAGNETIC BUTTONS ---- */
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px) scale(1.04)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  /* ---- CURSOR-REACTIVE HERO OBJECT ---- */
  const heroVisual = document.getElementById('heroVisual');
  if (heroVisual && window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
      const rect = heroVisual.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = (e.clientX - centerX) / window.innerWidth;
      const dy = (e.clientY - centerY) / window.innerHeight;
      heroVisual.style.transform = `translateY(-50%) translate(${dx * 14}px, ${dy * 10}px)`;
    });
  }

  /* ---- SCROLL-TRIGGERED SECTION SEAMS ---- */
  const seams = document.querySelectorAll('.seam-flash');
  const seamObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '0.8';
        setTimeout(() => { entry.target.style.opacity = '0.4'; }, 600);
      }
    });
  }, { threshold: 1.0 });
  seams.forEach(s => seamObserver.observe(s));

  /* ---- PARALLAX ON SCROLL ---- */
  let lastScrollY = window.scrollY;
  function handleParallax() {
    const scrollY = window.scrollY;

    // Testimonials subtle parallax
    document.querySelectorAll('.testimonial').forEach((el, i) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        const offset = (progress - 0.5) * 20 * (i % 2 === 0 ? 1 : -1);
        el.style.transform = `translateY(${offset}px)`;
      }
    });

    lastScrollY = scrollY;
  }
  window.addEventListener('scroll', handleParallax, { passive: true });

  /* ---- CONTACT FORM ---- */
  const submitBtn = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');
  const contactForm = document.querySelector('.contact-form');

  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const name    = document.getElementById('f-name')?.value.trim();
      const biz     = document.getElementById('f-biz')?.value.trim();
      const phone   = document.getElementById('f-phone')?.value.trim();
      const message = document.getElementById('f-message')?.value.trim();

      if (!name || !phone) {
        // Shake the empty fields
        if (!name) shakeField('f-name');
        if (!phone) shakeField('f-phone');
        return;
      }

      // Submit
      submitBtn.innerHTML = '<span>Sending…</span>';
      submitBtn.disabled = true;

      setTimeout(() => {
        contactForm.style.opacity = '0';
        contactForm.style.transition = 'opacity 0.4s';
        setTimeout(() => {
          contactForm.style.display = 'none';
          formSuccess.classList.add('show');
        }, 400);
      }, 1200);
    });
  }

  function shakeField(id) {
    const input = document.getElementById(id);
    if (!input) return;
    input.style.animation = 'shake 0.4s ease';
    input.addEventListener('animationend', () => input.style.animation = '', { once: true });
  }

  // Inject shake keyframes
  const shakeStyle = document.createElement('style');
  shakeStyle.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20%       { transform: translateX(-6px); }
      40%       { transform: translateX(6px); }
      60%       { transform: translateX(-4px); }
      80%       { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(shakeStyle);

  /* ---- SMOOTH ANCHOR SCROLL ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---- NUMBER COUNTER (for stats when visible) ---- */
  function animateCount(el, target, duration) {
    let start = 0;
    const step = target / (duration / 16);
    const isFloat = target % 1 !== 0;
    function update() {
      start = Math.min(start + step, target);
      el.textContent = isFloat ? start.toFixed(1) : Math.floor(start).toLocaleString('en-IN');
      if (start < target) requestAnimationFrame(update);
    }
    update();
  }

  /* ---- PAGE LOAD FADE-IN ---- */
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s';
  window.addEventListener('load', () => {
    document.body.style.opacity = '1';
  });

  /* ---- SERVICE CARD SPOTLIGHT ---- */
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, #13131F, #0E0E16)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });

  console.log('%cSTREVON TECH SOLUTIONS', 'font-size:18px; font-weight:bold; color:#F5A623;');
  console.log('%cIgnite Your Digital Presence · strevon.in', 'font-size:12px; color:#3B6EF0;');

})();
