document.addEventListener('DOMContentLoaded', () => {
  // Smooth-scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Dropdowns: toggle on click (always) and update ARIA
  document.querySelectorAll('.nav-item.dropdown > a.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      const parent = link.parentElement;
      const menu = parent.querySelector('.dropdown-menu');
      if (!menu) return;

      e.preventDefault();
      const isOpen = parent.classList.toggle('open');
      // update aria-expanded on the toggle link
      link.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

      if (isOpen) {
        menu.style.opacity = '1';
        menu.style.visibility = 'visible';
        menu.style.transform = 'translateY(0)';
      } else {
        menu.style.opacity = '0';
        menu.style.visibility = 'hidden';
        menu.style.transform = 'translateY(-10px)';
      }
    });
  });

  // Close dropdowns when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-menu')) {
      document.querySelectorAll('.nav-item.dropdown').forEach(d => {
        d.classList.remove('open');
        const m = d.querySelector('.dropdown-menu');
        if (m) {
          m.style.opacity = '0';
          m.style.visibility = 'hidden';
          m.style.transform = 'translateY(-10px)';
          const toggle = d.querySelector('a.nav-link');
          if (toggle) toggle.setAttribute('aria-expanded', 'false');
        }
      });
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.nav-item.dropdown').forEach(d => {
        d.classList.remove('open');
        const m = d.querySelector('.dropdown-menu');
        if (m) {
          m.style.opacity = '0';
          m.style.visibility = 'hidden';
          m.style.transform = 'translateY(-10px)';
          const toggle = d.querySelector('a.nav-link');
          if (toggle) toggle.setAttribute('aria-expanded', 'false');
        }
      });
    }
  });

  // Hero background image preload and fallback
  (function preloadHeroImage() {
    const hero = document.querySelector('.hero-section');
    if (!hero) return;
    // check inline background-image
    const bg = hero.style.backgroundImage;
    if (!bg) return;
    const match = bg.match(/url\((['"]?)(.*?)\1\)/);
    if (!match) return;
    const url = match[2];
    const img = new Image();
    img.src = url;
    img.onload = () => {
      hero.classList.add('hero-loaded');
      // ensure overlay is visible (keeps text readable)
      const overlay = hero.querySelector('.hero-overlay');
      if (overlay) overlay.style.background = 'rgba(0,0,0,0.35)';
    };
    img.onerror = () => {
      // If image fails to load, remove inline background to use CSS gradient fallback
      hero.style.backgroundImage = '';
    };
  })();

  // Gallery enhancements: lazy-load images + lightbox modal
  (function galleryEnhancements() {
    const imgs = Array.from(document.querySelectorAll('.gallery-item img'));
    if (!imgs.length) return;

    // Add lazy loading attribute where supported
    imgs.forEach(i => { try { i.loading = 'lazy'; } catch (e) {} });

    // Inject minimal lightbox styles so it works without editing CSS files
    const style = document.createElement('style');
    style.textContent = `
      .lightbox-modal{position:fixed;inset:0;display:none;align-items:center;justify-content:center;z-index:2000}
      .lightbox-modal.open{display:flex}
      .lightbox-overlay{position:absolute;inset:0;background:rgba(0,0,0,0.85)}
      .lightbox-content{position:relative;z-index:2;max-width:90%;max-height:90%;display:flex;align-items:center;gap:12px}
      .lightbox-img{max-width:100%;max-height:80vh;border-radius:8px;box-shadow:0 8px 30px rgba(0,0,0,0.5)}
      .lightbox-close{position:absolute;top:-10px;right:-10px;background:#111;color:#fff;border:none;border-radius:50%;width:36px;height:36px;font-size:20px;cursor:pointer}
      .lightbox-prev,.lightbox-next{background:rgba(0,0,0,0.5);border:none;color:white;font-size:26px;padding:8px;border-radius:6px;cursor:pointer}
    `;
    document.head.appendChild(style);

    // create lightbox DOM
    const modal = document.createElement('div');
    modal.className = 'lightbox-modal';
    modal.innerHTML = `
      <div class="lightbox-overlay"></div>
      <div class="lightbox-content">
        <button class="lightbox-prev" aria-label="Previous">&#10094;</button>
        <div style="display:flex;flex-direction:column;align-items:center;">
          <img class="lightbox-img" src="" alt="">
          <div class="lightbox-caption" style="margin-top:8px;color:#fff;text-align:center"></div>
        </div>
        <button class="lightbox-next" aria-label="Next">&#10095;</button>
        <button class="lightbox-close" aria-label="Close">&times;</button>
      </div>
    `;
    document.body.appendChild(modal);

    const overlay = modal.querySelector('.lightbox-overlay');
    const prevBtn = modal.querySelector('.lightbox-prev');
    const nextBtn = modal.querySelector('.lightbox-next');
    const closeBtn = modal.querySelector('.lightbox-close');
    const lightImg = modal.querySelector('.lightbox-img');
    const lightCaption = modal.querySelector('.lightbox-caption');

    let index = 0;

    function open(i) {
      index = i;
      lightImg.src = imgs[index].src;
      lightImg.alt = imgs[index].alt || '';
      // set caption from nearest .gallery-item dataset or inner caption if present
      const item = imgs[index].closest('.gallery-item');
      if (item) {
        const name = item.dataset.name || item.querySelector('.gallery-caption h4')?.textContent || '';
        const price = item.dataset.price || item.querySelector('.gallery-caption .price')?.textContent || '';
        lightCaption.textContent = name + (price ? (' — ' + price) : '');
      } else {
        lightCaption.textContent = imgs[index].alt || '';
      }
      modal.classList.add('open');
      document.documentElement.style.overflow = 'hidden';
    }

    function close() {
      modal.classList.remove('open');
      document.documentElement.style.overflow = '';
    }

    function next() { open((index + 1) % imgs.length); }
    function prev() { open((index - 1 + imgs.length) % imgs.length); }

    imgs.forEach((img, i) => img.addEventListener('click', (e) => { e.preventDefault(); open(i); }));
    overlay.addEventListener('click', close);
    closeBtn.addEventListener('click', close);
    nextBtn.addEventListener('click', next);
    prevBtn.addEventListener('click', prev);

    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    });
  })();

});
