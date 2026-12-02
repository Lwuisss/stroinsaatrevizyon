/**
 * STRO İnşaat & Mimarlık — Ortak Çekirdek (Header, Footer, Preloader, Lenis, İmleç)
 */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';

  const NAV_ITEMS = [
    { href: 'index.html', label: 'ANASAYFA' },
    { href: 'hakkimizda.html', label: 'HAKKIMIZDA' },
    { href: 'insaat-mimarlik.html', label: 'İNŞAAT & MİMARLIK' },
    { href: 'kentsel-donusum.html', label: 'KENTSEL DÖNÜŞÜM' },
    { href: 'referanslar.html', label: 'REFERANSLAR' },
    { href: 'iletisim.html', label: 'İLETİŞİM' }
  ];

  function injectChrome() {
    // 1. Skip link + arka plan katmanları
    if (!document.querySelector('.bg-grain')) {
      document.body.insertAdjacentHTML(
        'afterbegin',
        `<a class="skip-link" href="#main-content">İçeriğe geç</a>
         <div class="ambient-orbs" aria-hidden="true">
           <div class="ambient-orb ambient-orb--orange"></div>
           <div class="ambient-orb ambient-orb--green"></div>
           <div class="ambient-orb ambient-orb--gold"></div>
         </div>
         <div class="bg-grain" aria-hidden="true"></div>
         <div class="page-curtain" aria-hidden="true"></div>
         <div class="custom-cursor" aria-hidden="true"></div>`
      );
    }

    // 2. Preloader (sadece ilk yüklemede ve reduced-motion kapalıysa)
    if (!prefersReducedMotion && !document.querySelector('.preloader')) {
      const preloaderHTML = `
        <div class="preloader" id="preloader" aria-hidden="true">
          <img class="preloader__logo" src="assets/logo/yazi2.png" alt="STRO İnşaat &amp; Mimarlık" width="220" height="60">
          <div class="preloader__bar"><div class="preloader__fill"></div></div>
        </div>`;
      document.body.insertAdjacentHTML('afterbegin', preloaderHTML);
    }

    // 3. Header
    const headerMount = document.getElementById('site-header-mount');
    if (headerMount) {
      const navLinksHTML = NAV_ITEMS.map((item) => {
        const isActive = currentFile === item.href || (currentFile === '' && item.href === 'index.html');
        return `<li><a class="nav-link${isActive ? ' is-active' : ''}" href="${item.href}">${item.label}</a></li>`;
      }).join('');

      const mobileLinksHTML = NAV_ITEMS.map((item) => {
        const isActive = currentFile === item.href || (currentFile === '' && item.href === 'index.html');
        return `<li class="mobile-menu__item"><a class="mobile-menu__link${isActive ? ' is-active' : ''}" href="${item.href}">${item.label}</a></li>`;
      }).join('');

      headerMount.outerHTML = `
        <header class="site-header" id="site-header">
          <div class="container header-inner">
            <a class="site-logo" href="index.html" aria-label="STRO İnşaat &amp; Mimarlık Anasayfa">
              <img src="assets/logo/yazi2.png" alt="STRO İnşaat - Mimarlık" width="176" height="44">
            </a>
            <nav class="site-nav" aria-label="Ana menü">
              <ul class="nav-list">${navLinksHTML}</ul>
            </nav>
            <div class="header-actions">
              <a class="header-phone" href="tel:+902126762222" aria-label="Telefon ile ara: (0212) 676 22 22">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <span class="header-phone__text">(0212) 676 22 22</span>
              </a>
              <button class="menu-toggle" id="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Menüyü aç">
                <span class="menu-toggle__line"></span>
                <span class="menu-toggle__line"></span>
              </button>
            </div>
          </div>
        </header>
        <div class="mobile-menu" id="mobile-menu" aria-hidden="true">
          <nav aria-label="Mobil menü">
            <ul class="mobile-menu__list">${mobileLinksHTML}</ul>
          </nav>
          <div class="mobile-menu__meta">
            <a href="tel:+902126762222">(0212) 676 22 22</a>
            <a href="mailto:bilgi@stro.com.tr">bilgi@stro.com.tr</a>
            <span>Marmara Cd. Bekir Aşçı İş Merkezi No:10 Avcılar/İstanbul</span>
          </div>
        </div>`;
    }

    // 4. Footer
    const footerMount = document.getElementById('site-footer-mount');
    if (footerMount) {
      const quickLinksHTML = NAV_ITEMS.map(
        (item) => `<li><a href="${item.href}">${item.label}</a></li>`
      ).join('');

      footerMount.outerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div class="footer-brand">
                <a class="site-logo" href="index.html" aria-label="STRO İnşaat &amp; Mimarlık">
                  <img src="assets/logo/yazi2.png" alt="STRO İnşaat - Mimarlık" width="176" height="44" loading="lazy">
                </a>
                <p>42 yıllık tecrübe, 3 nesil bilgi birikimi ile Marmara, Doğu ve Güneydoğu Anadolu'da güvenle yükselen yaşam alanları.</p>
                <div class="footer-socials" aria-label="Sosyal medya ve konum bağlantıları">
                  <a class="social-btn" href="https://www.instagram.com/stro_insaat_mimarlik/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                  </a>
                  <a class="social-btn" href="https://www.facebook.com/stromimarlik/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                  </a>
                  <a class="social-btn" href="https://www.youtube.com/@STROGayrimenkul" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
                  </a>
                  <a class="social-btn" href="https://maps.google.com/?q=Marmara+Cd.+Bekir+A%C5%9F%C3%A7%C4%B1+%C4%B0%C5%9F+Merkezi+No:10+Avc%C4%B1lar+%C4%B0stanbul" target="_blank" rel="noopener noreferrer" aria-label="Google Maps Konumu">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  </a>
                </div>
              </div>
              <div>
                <h3 class="footer-heading">Hızlı Bağlantılar</h3>
                <ul class="footer-links">${quickLinksHTML}</ul>
              </div>
              <div>
                <h3 class="footer-heading">İletişim</h3>
                <div class="footer-contact">
                  <p>Marmara Cd. Bekir Aşçı İş Merkezi No:10 Avcılar/İstanbul</p>
                  <a href="tel:+902126762222">(0212) 676 22 22</a>
                  <a href="mailto:bilgi@stro.com.tr">bilgi@stro.com.tr</a>
                  <a href="https://maps.google.com/?q=Marmara+Cd.+Bekir+A%C5%9F%C3%A7%C4%B1+%C4%B0%C5%9F+Merkezi+No:10+Avc%C4%B1lar+%C4%B0stanbul" target="_blank" rel="noopener noreferrer">Haritada Görüntüle &rarr;</a>
                </div>
              </div>
            </div>
            <div class="footer-bottom">
              <p>&copy; 2025 Stro İnşaat Gayrimenkul. Tüm hakları saklıdır.</p>
              <p>Güvenle Yükselen Yaşam Alanları</p>
            </div>
          </div>
        </footer>`;
    }
  }

  function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;
    const hide = () => {
      preloader.classList.add('is-done');
      window.setTimeout(() => preloader.remove(), 700);
    };
    window.setTimeout(hide, 1150);
  }

  function initLenisAndHeader() {
    const header = document.getElementById('site-header');
    let lastScroll = 0;

    function handleScroll(y) {
      if (!header) return;
      header.classList.toggle('is-scrolled', y > 24);
      if (y > 140 && y > lastScroll) {
        header.classList.add('is-hidden');
      } else {
        header.classList.remove('is-hidden');
      }
      lastScroll = y;
    }

    if (!prefersReducedMotion && typeof window.Lenis === 'function') {
      const lenis = new window.Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
      });
      window.stroLenis = lenis;

      lenis.on('scroll', (e) => {
        handleScroll(e.scroll);
        if (window.ScrollTrigger) {
          window.ScrollTrigger.update();
        }
      });

      if (window.gsap) {
        window.gsap.ticker.add((time) => {
          lenis.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (time) => {
          lenis.raf(time);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      }
    } else {
      window.addEventListener('scroll', () => handleScroll(window.scrollY), { passive: true });
    }
  }

  function initMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('mobile-menu');
    if (!toggle || !menu) return;

    function setMenu(open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
      menu.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (window.stroLenis) {
        open ? window.stroLenis.stop() : window.stroLenis.start();
      }
    }

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setMenu(!isOpen);
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  function initPageTransitions() {
    if (prefersReducedMotion) return;
    const curtain = document.querySelector('.page-curtain');
    if (!curtain) return;

    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('tel:') ||
        href.startsWith('mailto:') ||
        href.startsWith('http') ||
        link.target === '_blank' ||
        e.metaKey ||
        e.ctrlKey
      ) {
        return;
      }
      e.preventDefault();
      curtain.classList.add('is-active');
      window.setTimeout(() => {
        window.location.href = href;
      }, 360);
    });
  }

  function initCustomCursor() {
    if (prefersReducedMotion) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const cursor = document.querySelector('.custom-cursor');
    if (!cursor) return;

    document.documentElement.classList.add('has-custom-cursor');

    let mouseX = 0;
    let mouseY = 0;
    let curX = 0;
    let curY = 0;
    let active = false;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!active) {
        curX = mouseX;
        curY = mouseY;
        active = true;
        cursor.classList.add('is-visible');
      }
    });

    document.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-visible');
      active = false;
    });

    function tick() {
      curX += (mouseX - curX) * 0.2;
      curY += (mouseY - curY) * 0.2;
      cursor.style.left = curX + 'px';
      cursor.style.top = curY + 'px';
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    document.addEventListener('mouseover', (e) => {
      const viewTarget = e.target.closest('[data-cursor="view"]');
      const linkTarget = e.target.closest('a, button');
      cursor.classList.remove('is-view', 'is-link');
      cursor.textContent = '';

      if (viewTarget) {
        cursor.classList.add('is-view');
        cursor.textContent = 'Gör';
      } else if (linkTarget) {
        cursor.classList.add('is-link');
      }
    });

    // Manyetik butonlar
    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width / 2) * 0.18;
        const dy = (e.clientY - rect.top - rect.height / 2) * 0.18;
        btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    injectChrome();
    initPreloader();
    initLenisAndHeader();
    initMobileMenu();
    initPageTransitions();
    initCustomCursor();
  });
})();
