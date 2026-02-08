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

  // Dropdowns: toggle on click for touch / small screens
  document.querySelectorAll('.nav-item.dropdown > a.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      const parent = link.parentElement;
      const menu = parent.querySelector('.dropdown-menu');
      if (!menu) return;

      // On narrow screens, open/close on click
      if (window.innerWidth <= 900) {
        e.preventDefault();
        const isOpen = parent.classList.toggle('open');
        if (isOpen) {
          menu.style.opacity = '1';
          menu.style.visibility = 'visible';
          menu.style.transform = 'translateY(0)';
        } else {
          menu.style.opacity = '0';
          menu.style.visibility = 'hidden';
          menu.style.transform = 'translateY(-10px)';
        }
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

});
function myFunction() {
  var checkBox = document.getElementById("myCheck");
  var text = document.getElementById("text");
  if (checkBox.checked == true){
    text.style.display = "block";
  } else {
     text.style.display = "none";
  }
}
