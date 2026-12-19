// Tema, menú móvil, animaciones de entrada y video diferido.
(function () {
  const root = document.documentElement;

  // Tema claro / oscuro (el valor inicial lo aplica el script del <head>)
  document.querySelectorAll('.theme-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  });

  // Menú móvil
  const nav = document.querySelector('.nav');
  const menuBtn = document.querySelector('.nav__menu-btn');
  if (nav && menuBtn) {
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
    };
    menuBtn.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    nav.querySelectorAll('.nav__links a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('click', (e) => { if (!nav.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  }

  // Animaciones al entrar en pantalla
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('is-in'));
  }

  // Números que se cuentan de a poco al aparecer en pantalla
  const counters = document.querySelectorAll('[data-count]');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (counters.length && 'IntersectionObserver' in window && !calm) {
    // El número real queda en el HTML (lo leen Google y los lectores de pantalla);
    // la animación corre en una copia que solo se ve.
    const run = (show) => {
      const end = Number(show.dataset.end);
      const time = 1200 + Math.min(end, 100) * 8;
      const start = performance.now();
      const step = (now) => {
        const t = Math.min((now - start) / time, 1);
        show.textContent = Math.round(end * (1 - Math.pow(1 - t, 3)));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const co = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          run(entry.target);
          co.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => {
      const show = document.createElement('span');
      show.setAttribute('aria-hidden', 'true');
      show.dataset.end = el.dataset.count;
      show.textContent = '0';
      el.classList.add('visually-hidden');
      el.after(show);
      co.observe(show);
    });
  }

  // Recomendaciones: grilla recortada con botón para ver todas
  const quotes = document.querySelector('.quotes-clip');
  const more = document.querySelector('.quotes__more');
  if (quotes && more) {
    const btn = more.querySelector('button');
    quotes.classList.add('is-collapsed');
    more.hidden = false;
    btn.addEventListener('click', () => {
      const open = quotes.classList.toggle('is-collapsed') === false;
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? btn.dataset.less : btn.dataset.more;
      if (!open) document.getElementById('recomendaciones').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // YouTube: carga el iframe recién cuando se hace clic
  document.querySelectorAll('.video[data-youtube]').forEach((el) => {
    el.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + el.dataset.youtube + '?autoplay=1';
      iframe.title = el.getAttribute('aria-label') || 'YouTube';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      el.replaceChildren(iframe);
    }, { once: true });
  });

  // Año actual en el pie
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
