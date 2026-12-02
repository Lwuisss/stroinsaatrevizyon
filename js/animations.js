/**
 * STRO İnşaat & Mimarlık — GSAP & ScrollTrigger Animasyonları
 */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !window.gsap) return;

  const gsap = window.gsap;
  if (window.ScrollTrigger) {
    gsap.registerPlugin(window.ScrollTrigger);
  }

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Hero satır maskesi açılışı (preloader sonrasında)
    const heroLines = document.querySelectorAll('.hero__title .line-inner');
    if (heroLines.length) {
      gsap.from(heroLines, {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 1.05
      });

      gsap.from('.hero__subtitle, .hero__actions', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 1.3
      });
    }

    if (!window.ScrollTrigger) return;

    // 2. Bölümler & Kartlar: Fade-up + 80ms stagger
    document.querySelectorAll('[data-reveal-group]').forEach((group) => {
      const items = group.querySelectorAll('[data-reveal-item]');
      if (!items.length) return;
      gsap.from(items, {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: group,
          start: 'top 84%',
          once: true
        }
      });
    });

    // Tekil fade-up öğeleri
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 32,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true
        }
      });
    });

    // 3. Görsel clip-path açılma + hafif parallax
    document.querySelectorAll('[data-clip-reveal]').forEach((el) => {
      gsap.fromTo(
        el,
        { clipPath: 'inset(14% 0% 14% 0% round 28px)', opacity: 0.4 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 28px)',
          opacity: 1,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            once: true
          }
        }
      );
    });

    document.querySelectorAll('[data-parallax]').forEach((el) => {
      gsap.to(el, {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    });

    // 4. Hakkımızda altın çerçeve çizimi
    const frameRect = document.querySelector('.about-frame__rect');
    if (frameRect && typeof frameRect.getTotalLength === 'function') {
      const len = frameRect.getTotalLength();
      frameRect.style.strokeDasharray = len;
      frameRect.style.strokeDashoffset = len;
      gsap.to(frameRect, {
        strokeDashoffset: 0,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: frameRect,
          start: 'top 80%',
          once: true
        }
      });
    }

    // 5. Yaptığımız Yapılar: Yatay Scroll (masaüstü >= 1024px)
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const section = document.querySelector('.structures-section');
      const track = document.querySelector('.structures-track');
      if (!section || !track) return;

      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

      gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          end: () => '+=' + getDistance(),
          invalidateOnRefresh: true
        }
      });
    });
  });
})();
