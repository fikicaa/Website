// script.js — Aegis glavne skripte

document.addEventListener('DOMContentLoaded', () => {

  // ─── Mobilni izbornik ─────────────────────────────────────────────
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      nav.classList.contains('show') ? closeMenu() : openMenu();
    });
  }

  function openMenu() {
    if (!nav || !menuToggle) return;
    nav.classList.add('show');
    menuToggle.textContent = '✕';
    menuToggle.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    if (!nav || !menuToggle) return;
    nav.classList.remove('show');
    menuToggle.textContent = '≡';
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  document.addEventListener('click', (e) => {
    if (nav && nav.classList.contains('show')) {
      if (!nav.contains(e.target) && e.target !== menuToggle) closeMenu();
    }
  });

  if (nav) {
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) closeMenu();
      });
    });
  }

  // ─── Intersection Observer — fade-in ──────────────────────────────
  const fadeEls = document.querySelectorAll('.fade-in');
  if ('IntersectionObserver' in window && fadeEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -20px 0px' });
    fadeEls.forEach(el => observer.observe(el));
  } else {
    fadeEls.forEach(el => el.classList.add('visible'));
  }

  // ─── Glatko pomicanje ─────────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ─── Gumb za povratak na vrh ──────────────────────────────────────
  const scrollBtn = document.createElement('button');
  scrollBtn.id = 'scrollTop';
  scrollBtn.innerHTML = '↑';
  scrollBtn.setAttribute('aria-label', 'Povratak na vrh');
  document.body.appendChild(scrollBtn);

  window.addEventListener('scroll', () => {
    scrollBtn.classList.toggle('visible', window.scrollY > 400);
  });
  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ─── 3D nagib kartica ─────────────────────────────────────────────
  document.querySelectorAll('.card, .threat-block, .info-block, .ctf-block').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 4;
      const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -4;
      card.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ─── Kaskadno kašnjenje fade-in ───────────────────────────────────
  document.querySelectorAll('.threat-block.fade-in, .info-block.fade-in, .ctf-block.fade-in').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.045}s`;
  });

  // ─── Glitch efekt na logotipu ─────────────────────────────────────
  const logo = document.getElementById('aegisLogo');
  if (logo) {
    logo.addEventListener('mouseenter', () => {
      logo.style.opacity = '0.4';
      setTimeout(() => { logo.style.opacity = '1'; }, 55);
      setTimeout(() => { logo.style.opacity = '0.65'; }, 95);
      setTimeout(() => { logo.style.opacity = '1'; }, 130);
    });
  }

});
