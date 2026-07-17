/* ==========================================================================
   МЕМОРИАЛЬНЫЙ ЛЕНДИНГ — script.js
   GSAP + ScrollTrigger + AOS + чистый JavaScript (без фреймворков)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------
     0. Инициализация AOS (появление блоков при скролле)
  ------------------------------------------------------------------ */
  AOS.init({
    duration: 900,
    easing: 'ease-out-cubic',
    once: true,
    offset: 80,
    disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  });

  /* ------------------------------------------------------------------
     1. Регистрация плагина GSAP ScrollTrigger
  ------------------------------------------------------------------ */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     2. HERO — плавное появление текста (GSAP timeline)
  ------------------------------------------------------------------ */
  function heroIntro() {
    if (prefersReducedMotion || !window.gsap) return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.to('#heroEyebrow', { opacity: 1, y: 0, duration: 0.9, delay: 0.2 }, 0)
      .fromTo('#heroEyebrow', { y: 16 }, { y: 0, duration: 0.9 }, 0)

      .fromTo('#heroPortrait', { opacity: 0, scale: 0.85, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 1.1 }, 0.15)

      .fromTo('.hero-name .line', { yPercent: 120, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.12 }, 0.35)

      .fromTo('#heroDates', { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.9 }, 0.75)

      .fromTo('#heroQuoteLine', { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.9 }, 0.92)

      .fromTo('#heroBtn', { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.9 }, 1.05);
  }
  heroIntro();

  /* ------------------------------------------------------------------
     3. HERO — параллакс фонового изображения при скролле
  ------------------------------------------------------------------ */
  function heroParallax() {
    if (prefersReducedMotion || !window.gsap || !window.ScrollTrigger) return;

    gsap.to('#heroBg', {
      yPercent: 18,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    gsap.to('.hero-content', {
      yPercent: 22,
      opacity: 0.4,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  }
  heroParallax();

  /* ------------------------------------------------------------------
     4. Навигация — фон при скролле + активная подсветка
  ------------------------------------------------------------------ */
  const nav = document.getElementById('siteNav');
  const scrollProgress = document.getElementById('scrollProgress');

  function handleScrollEffects() {
    const scrollY = window.scrollY || window.pageYOffset;

    // фон навигации
    if (nav) {
      if (scrollY > 60) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    }

    // прогресс-бар скролла
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      scrollProgress.style.width = progress + '%';
    }
  }

  window.addEventListener('scroll', handleScrollEffects, { passive: true });
  handleScrollEffects();

  /* ------------------------------------------------------------------
     5. GSAP — reveal изображений (галерея) при появлении в зоне видимости
  ------------------------------------------------------------------ */
  function galleryReveal() {
    if (!window.gsap) return;
    const items = gsap.utils.toArray('.masonry-item');

    if (prefersReducedMotion || !window.ScrollTrigger) {
      items.forEach(item => item.style.opacity = 1);
      return;
    }

    items.forEach((item, i) => {
      gsap.fromTo(item,
        { opacity: 0, y: 40, scale: 0.96 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          delay: (i % 3) * 0.08,
          scrollTrigger: {
            trigger: item,
            start: 'top 92%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
  }
  galleryReveal();

  /* ------------------------------------------------------------------
     6. GSAP — заполнение вертикальной линии таймлайна при скролле
  ------------------------------------------------------------------ */
  function timelineFill() {
    const line = document.getElementById('timelineLine');
    const track = document.getElementById('timelineTrack');
    if (!line || !track) return;

    if (prefersReducedMotion || !window.gsap || !window.ScrollTrigger) {
      line.style.setProperty('--fill', '100%');
      return;
    }

    gsap.fromTo(line, { '--fill': '0%' }, {
      '--fill': '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: track,
        start: 'top 70%',
        end: 'bottom 60%',
        scrub: 0.6
      }
    });

    // Лёгкое покачивание точек при появлении
    gsap.utils.toArray('.timeline-dot').forEach((dot) => {
      gsap.fromTo(dot, { scale: 0 }, {
        scale: 1,
        duration: 0.6,
        ease: 'back.out(2.2)',
        scrollTrigger: {
          trigger: dot,
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      });
    });
  }
  timelineFill();

  /* ------------------------------------------------------------------
     7. GSAP — анимация карточек воспоминаний (лёгкое всплытие)
  ------------------------------------------------------------------ */
  function memoriesAnimation() {
    if (prefersReducedMotion || !window.gsap || !window.ScrollTrigger) return;

    gsap.utils.toArray('.memory-card').forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0,
          duration: 0.9,
          ease: 'power3.out',
          delay: (i % 3) * 0.07,
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
  }
  memoriesAnimation();

  /* ------------------------------------------------------------------
     8. GSAP — финальная цитата: мягкое увеличение и появление
  ------------------------------------------------------------------ */
  function finalQuoteAnimation() {
    if (prefersReducedMotion || !window.gsap || !window.ScrollTrigger) return;

    gsap.fromTo('.final-quote',
      { opacity: 0, y: 30, letterSpacing: '0.02em' },
      {
        opacity: 1, y: 0, letterSpacing: '0em',
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.final-section',
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );

    gsap.fromTo('.final-mark',
      { opacity: 0, rotate: -30, scale: 0.5 },
      {
        opacity: 1, rotate: 0, scale: 1,
        duration: 1,
        ease: 'back.out(1.8)',
        scrollTrigger: {
          trigger: '.final-section',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  }
  finalQuoteAnimation();

  /* ------------------------------------------------------------------
     9. GSAP — плавное появление заголовков биографии (доп. слой к AOS)
  ------------------------------------------------------------------ */
  function bioTitleAnimation() {
    if (prefersReducedMotion || !window.gsap || !window.ScrollTrigger) return;

    gsap.fromTo('.bio-divider',
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1,
        ease: 'power2.out',
        transformOrigin: 'center',
        scrollTrigger: {
          trigger: '.bio-divider',
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      }
    );
  }
  bioTitleAnimation();

  /* ------------------------------------------------------------------
     10. LIGHTBOX — открытие фотографий из галереи
  ------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const galleryItems = Array.from(document.querySelectorAll('.masonry-item'));

  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    const src = galleryItems[currentIndex].getAttribute('data-full');
    const altText = galleryItems[currentIndex].querySelector('img').getAttribute('alt');

    lightboxImg.setAttribute('src', src);
    lightboxImg.setAttribute('alt', altText);
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function showNext(direction) {
    currentIndex = (currentIndex + direction + galleryItems.length) % galleryItems.length;
    const src = galleryItems[currentIndex].getAttribute('data-full');
    const altText = galleryItems[currentIndex].querySelector('img').getAttribute('alt');

    if (window.gsap) {
      gsap.to(lightboxImg, {
        opacity: 0, duration: 0.2, onComplete: () => {
          lightboxImg.setAttribute('src', src);
          lightboxImg.setAttribute('alt', altText);
          gsap.to(lightboxImg, { opacity: 1, duration: 0.3 });
        }
      });
    } else {
      lightboxImg.setAttribute('src', src);
      lightboxImg.setAttribute('alt', altText);
    }
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => showNext(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => showNext(1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext(1);
    if (e.key === 'ArrowLeft') showNext(-1);
  });

  /* ------------------------------------------------------------------
     11. Кнопка "Сохранить память" — тост-уведомление + подсказка Ctrl+D
  ------------------------------------------------------------------ */
  const saveMemoryBtn = document.getElementById('saveMemoryBtn');
  const toast = document.getElementById('toast');
  let toastTimeout = null;

  function showToast() {
    if (!toast) return;
    toast.classList.add('show');

    if (window.gsap) {
      gsap.fromTo(toast, { y: 20 }, { y: 0, duration: 0.5, ease: 'power3.out' });
    }

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 3600);
  }

  if (saveMemoryBtn) {
    saveMemoryBtn.addEventListener('click', () => {
      showToast();

      // Небольшая обратная связь на самой кнопке
      if (window.gsap) {
        gsap.fromTo(saveMemoryBtn,
          { scale: 1 },
          { scale: 1.04, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.inOut' }
        );
      }
    });
  }

  /* ------------------------------------------------------------------
     12. Плавный скролл для внутренних якорных ссылок
  ------------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length < 2) return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      const offset = 90;
      const top = targetEl.getBoundingClientRect().top + window.pageYOffset - offset;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ------------------------------------------------------------------
     13. Текущий год в футере
  ------------------------------------------------------------------ */
  const footerYear = document.getElementById('footerYear');
  if (footerYear) footerYear.textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------
     14. Обновление ScrollTrigger после полной загрузки (шрифты/изображения)
  ------------------------------------------------------------------ */
  window.addEventListener('load', () => {
    if (window.ScrollTrigger) {
      ScrollTrigger.refresh();
    }
    if (window.AOS) {
      AOS.refresh();
    }
  });

});
