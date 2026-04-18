/* ===== Villa Westfalia — Premium JS ===== */
(function () {
  'use strict';

  /* ---------- Preloader ---------- */
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById('preloader').classList.add('hidden');
    }, 2000);
  });

  /* ---------- Navbar scroll ---------- */
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    lastScroll = window.scrollY;
  }, { passive: true });

  /* ---------- Mobile menu ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  /* ---------- Hero parallax ---------- */
  const heroBg = document.querySelector('.hero-bg img');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight) {
        heroBg.style.transform = `scale(1.08) translateY(${y * 0.3}px)`;
      }
    }, { passive: true });
  }

  /* ---------- Button ripple ---------- */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Gallery lightbox ---------- */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let currentIndex = 0;
  const gallerySrcs = [];

  galleryItems.forEach((item, i) => {
    const img = item.querySelector('img');
    gallerySrcs.push(img.src);
    item.addEventListener('click', () => {
      currentIndex = i;
      openLightbox();
    });
  });

  function openLightbox() {
    lightboxImg.src = gallerySrcs[currentIndex];
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex - 1 + gallerySrcs.length) % gallerySrcs.length;
    lightboxImg.src = gallerySrcs[currentIndex];
  });
  lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex + 1) % gallerySrcs.length;
    lightboxImg.src = gallerySrcs[currentIndex];
  });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lightboxPrev.click();
    if (e.key === 'ArrowRight') lightboxNext.click();
  });

  /* ---------- Reviews ---------- */
  const reviews = [
    { name: 'Maria Ionescu', text: 'Absolutely stunning villa! The SPA was divine and the staff went above and beyond. Will definitely return for another retreat.', rating: 5, date: 'March 2026' },
    { name: 'Andrei Popescu', text: 'The perfect getaway. Beautiful rooms, excellent restaurant, and the garden is a paradise. Highly recommended for couples.', rating: 5, date: 'February 2026' },
    { name: 'Elena Dragomir', text: 'We celebrated our anniversary here and it was magical. The attention to detail is remarkable. Truly a five-star experience.', rating: 5, date: 'January 2026' },
    { name: 'Florin Moldovan', text: 'Outstanding hospitality. The wellness center is top-notch and the local cuisine at the restaurant was extraordinary.', rating: 5, date: 'March 2026' },
    { name: 'Cristina Radu', text: 'A hidden gem in Transylvania! Everything from the architecture to the service screams luxury. Cannot wait to come back.', rating: 5, date: 'December 2025' },
    { name: 'Daniel Kovács', text: 'Perfect location for a peaceful retreat. The rooms are beautifully decorated and incredibly comfortable.', rating: 4, date: 'February 2026' },
    { name: 'Ana-Maria Szabó', text: 'The garden is breathtaking, especially in the evening light. The whole property feels like a dream. Pure relaxation.', rating: 5, date: 'November 2025' },
    { name: 'György Farkas', text: 'Excellent value for such a premium experience. The SPA treatments were professional and deeply relaxing.', rating: 5, date: 'January 2026' },
    { name: 'Iulia Constantin', text: 'From check-in to checkout, every moment was perfect. The breakfast spread was incredible — fresh and locally sourced.', rating: 5, date: 'March 2026' },
    { name: 'Mihai Tănase', text: 'We hosted a small family gathering here and the team made it effortless. Beautiful venue, wonderful food, exceptional service.', rating: 5, date: 'October 2025' }
  ];

  const track = document.getElementById('reviewsTrack');
  reviews.forEach(r => {
    const stars = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
    const initials = r.name.split(' ').map(n => n[0]).join('');
    const card = document.createElement('div');
    card.className = 'review-card reveal';
    card.innerHTML = `
      <div class="review-header">
        <div class="review-avatar">${initials}</div>
        <div>
          <div class="review-name">${r.name}</div>
          <div class="review-date">${r.date}</div>
        </div>
      </div>
      <div class="review-stars">${stars}</div>
      <p class="review-text">"${r.text}"</p>
    `;
    track.appendChild(card);
  });

  // Re-observe newly added review cards
  track.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

})();
