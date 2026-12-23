// Posteos de la sección "Contenido para redes" de la página de Diseño gráfico (ES y EN).
//
// Para sumar un posteo, copiá la imagen a assets/img/posteos/ y agregá una línea a la lista con:
//   img:   la ruta de la imagen desde la raíz del sitio (por ejemplo 'assets/img/posteos/cliente-1.jpg')
//   es/en: una descripción corta en español y en inglés (se usa como texto alternativo)
//   link:  el link al posteo en Instagram (opcional; si está, la tarjeta lo abre en una pestaña nueva)
//   laminas: para un posteo carrusel, las rutas de las láminas que siguen a la portada (opcional).
//          La tarjeta muestra la portada y unas flechas para pasar las láminas, como en Instagram.
//   ancho / alto: las medidas de la imagen en píxeles (opcional; si no están, se toma 1080 × 1440).
//                 Todos los marcos tienen el mismo tamaño (3:4) y el posteo se ve entero adentro.
//
// Ejemplo:
//   { img: 'assets/img/posteos/cliente-1.jpg', es: 'Cliente · Lanzamiento', en: 'Client · Launch', link: 'https://www.instagram.com/p/XXXXXXXXX/' },
//
// Si la lista está vacía, la sección no se muestra.

// Cuentas: cada posteo va dentro de un marco de posteo de Instagram con la foto y el nombre de su cuenta.
// La cuenta sale del comienzo del nombre de la imagen (retoma-..., altoque-..., shell-mirvar-..., kuchabicho-...),
// o del campo cuenta: 'clave' en la línea del posteo.
const CUENTAS = {
  retoma: { nombre: 'Retoma.App', foto: 'assets/img/posteos/avatar-retoma.png' },
  altoque: { nombre: 'al_toqueapp', foto: 'assets/img/posteos/avatar-altoque.png' },
  'shell-mirvar': { nombre: 'mirvarshell', foto: 'assets/img/posteos/avatar-shell-mirvar.png' },
  kuchabicho: { nombre: 'kuchabicho', foto: 'assets/img/posteos/avatar-kuchabicho.png' },
};

const POSTEOS = [
  { img: 'assets/img/posteos/retoma-carrusel-1.png', es: 'Retomá · Te guardé el lugar (carrusel)', en: 'Retomá · I saved your spot (carousel)', ancho: 1440, alto: 1440,
    laminas: ['assets/img/posteos/retoma-carrusel-2.png', 'assets/img/posteos/retoma-carrusel-3.png', 'assets/img/posteos/retoma-carrusel-4.png', 'assets/img/posteos/retoma-carrusel-5.png'] },
  { img: 'assets/img/posteos/altoque-amigo-1.png', es: 'Al Toque! · ¿Tenés un amigo emprendedor? (carrusel)', en: 'Al Toque! · Got an entrepreneur friend? (carousel)', ancho: 1080, alto: 1440,
    laminas: ['assets/img/posteos/altoque-amigo-2.png', 'assets/img/posteos/altoque-amigo-3.png', 'assets/img/posteos/altoque-amigo-4.png', 'assets/img/posteos/altoque-amigo-5.png'] },
  { img: 'assets/img/posteos/altoque-servicio-1.png', es: 'Al Toque! · ¿Ofrecés un servicio? (carrusel)', en: 'Al Toque! · Do you offer a service? (carousel)', ancho: 1080, alto: 1440,
    laminas: ['assets/img/posteos/altoque-servicio-2.png', 'assets/img/posteos/altoque-servicio-3.png', 'assets/img/posteos/altoque-servicio-4.png', 'assets/img/posteos/altoque-servicio-5.png', 'assets/img/posteos/altoque-servicio-6.png'] },
  { img: 'assets/img/posteos/altoque-01.png', es: 'Al Toque! · Generá ingresos extra (carrusel)', en: 'Al Toque! · Earn extra income (carousel)', ancho: 1080, alto: 1440,
    laminas: ['assets/img/posteos/altoque-02.png', 'assets/img/posteos/altoque-03.png', 'assets/img/posteos/altoque-04.png'] },
  { img: 'assets/img/posteos/altoque-05.png', es: 'Al Toque! · Sumate a la comunidad', en: 'Al Toque! · Join the community', ancho: 1080, alto: 1440 },
  { img: 'assets/img/posteos/altoque-06.png', es: 'Al Toque! · Conectamos soluciones', en: 'Al Toque! · We connect solutions', ancho: 1080, alto: 1440 },
  { img: 'assets/img/posteos/altoque-07.png', es: 'Al Toque! · Personas que resuelven', en: 'Al Toque! · People who get things done', ancho: 1080, alto: 1440 },
  { img: 'assets/img/posteos/altoque-08.png', es: 'Al Toque! · Oportunidades en el momento', en: 'Al Toque! · Opportunities right now', ancho: 1080, alto: 1440 },
  { img: 'assets/img/posteos/altoque-09.png', es: 'Al Toque! · Servicio SOS', en: 'Al Toque! · SOS service', ancho: 1080, alto: 1440 },
  { img: 'assets/img/posteos/altoque-10.png', es: 'Al Toque! · Todo lo que buscás', en: 'Al Toque! · Everything you are looking for', ancho: 1080, alto: 1440 },
  { img: 'assets/img/posteos/altoque-11.png', es: 'Al Toque! · ¿Necesitás ayuda en segundos? (rueda)', en: 'Al Toque! · Need help in seconds? (tire)', ancho: 1080, alto: 1080 },
  { img: 'assets/img/posteos/altoque-12.png', es: 'Al Toque! · ¿Necesitás ayuda en segundos? (puerta)', en: 'Al Toque! · Need help in seconds? (door)', ancho: 1080, alto: 1080 },
  { img: 'assets/img/posteos/shell-mirvar-abril-09.png', es: 'Shell Mirvar · Beneficios de abril (carrusel)', en: 'Shell Mirvar · April deals (carousel)', ancho: 1080, alto: 1440,
    laminas: ['assets/img/posteos/shell-mirvar-abril-01.png', 'assets/img/posteos/shell-mirvar-abril-02.png', 'assets/img/posteos/shell-mirvar-abril-03.png', 'assets/img/posteos/shell-mirvar-abril-04.png', 'assets/img/posteos/shell-mirvar-abril-05.png', 'assets/img/posteos/shell-mirvar-abril-06.png', 'assets/img/posteos/shell-mirvar-abril-07.png', 'assets/img/posteos/shell-mirvar-abril-08.png', 'assets/img/posteos/shell-mirvar-abril-10.png'] },
  { img: 'assets/img/posteos/shell-mirvar-01.png', es: 'Shell Mirvar · No te quedes a mitad', en: 'Shell Mirvar · Don’t stop halfway', ancho: 1080, alto: 1080 },
  { img: 'assets/img/posteos/shell-mirvar-02.png', es: 'Shell Mirvar · Gasolina de primera', en: 'Shell Mirvar · Premium fuel', ancho: 1080, alto: 1080 },
  { img: 'assets/img/posteos/shell-mirvar-03.png', es: 'Shell Mirvar · Tu parada es Mirvar', en: 'Shell Mirvar · Your stop is Mirvar', ancho: 1080, alto: 1080 },
  { img: 'assets/img/posteos/shell-mirvar-04.png', es: 'Shell Mirvar · Elegí calidad', en: 'Shell Mirvar · Choose quality', ancho: 1080, alto: 1080 },
  { img: 'assets/img/posteos/shell-mirvar-05.png', es: 'Shell Mirvar · Acompañamos tu viaje', en: 'Shell Mirvar · We go with you', ancho: 1080, alto: 1080 },
  { img: 'assets/img/posteos/shell-mirvar-06.png', es: 'Shell Mirvar · La diferencia está en la calidad', en: 'Shell Mirvar · Quality makes the difference', ancho: 1080, alto: 1080 },
  { img: 'assets/img/posteos/shell-mirvar-07.png', es: 'Shell Mirvar · Sentí la diferencia', en: 'Shell Mirvar · Feel the difference', ancho: 1080, alto: 1078 },
  { img: 'assets/img/posteos/shell-mirvar-08.png', es: 'Shell Mirvar · Confianza para avanzar', en: 'Shell Mirvar · Confidence to move forward', ancho: 1080, alto: 1080 },
  { img: 'assets/img/posteos/shell-mirvar-09.png', es: 'Shell Mirvar · Tanque lleno', en: 'Shell Mirvar · Full tank', ancho: 1080, alto: 1080 },
  { img: 'assets/img/posteos/shell-mirvar-10.png', es: 'Shell Mirvar · La potencia de tu motor', en: 'Shell Mirvar · Your engine’s power', ancho: 1080, alto: 1080 },
  { img: 'assets/img/posteos/shell-mirvar-11.png', es: 'Shell Mirvar · Todo lo que ganás (marzo)', en: 'Shell Mirvar · Everything you get (March)', ancho: 1080, alto: 1080 },
  { img: 'assets/img/posteos/shell-mirvar-12.png', es: 'Shell Mirvar · Productos premium', en: 'Shell Mirvar · Premium products', ancho: 1080, alto: 1080 },
  { img: 'assets/img/posteos/shell-mirvar-comidas-1.png', es: 'Shell Mirvar · Disfrutá cada momento (carrusel)', en: 'Shell Mirvar · Enjoy every moment (carousel)', ancho: 1080, alto: 1440,
    laminas: ['assets/img/posteos/shell-mirvar-comidas-2.png', 'assets/img/posteos/shell-mirvar-comidas-3.png', 'assets/img/posteos/shell-mirvar-comidas-4.png', 'assets/img/posteos/shell-mirvar-comidas-5.png'] },
  { img: 'assets/img/posteos/shell-mirvar-13.png', es: 'Shell Mirvar · Lo dicen nuestros clientes', en: 'Shell Mirvar · Our customers say it', ancho: 1080, alto: 1440 },
  { img: 'assets/img/posteos/shell-mirvar-14.png', es: 'Shell Mirvar · Potencia que se siente', en: 'Shell Mirvar · Power you can feel', ancho: 1080, alto: 1440 },
  { img: 'assets/img/posteos/shell-mirvar-15.png', es: 'Shell Mirvar · Tu próxima parada está acá', en: 'Shell Mirvar · Your next stop is here', ancho: 1080, alto: 1440 },
  { img: 'assets/img/posteos/shell-mirvar-16.png', es: 'Shell Mirvar · La calidad se transforma en rendimiento', en: 'Shell Mirvar · Quality turns into performance', ancho: 1080, alto: 1440 },
  { img: 'assets/img/posteos/shell-mirvar-17.png', es: 'Shell Mirvar · Energía que impulsa tu camino', en: 'Shell Mirvar · Energy that drives your way', ancho: 1080, alto: 1440 },
  { img: 'assets/img/posteos/shell-mirvar-18.png', es: 'Shell Mirvar · Más que una estación', en: 'Shell Mirvar · More than a station', ancho: 1080, alto: 1440 },
  { img: 'assets/img/posteos/shell-mirvar-19.png', es: 'Shell Mirvar · Potenciá tu moto', en: 'Shell Mirvar · Power up your motorbike', ancho: 1080, alto: 1440 },
  { img: 'assets/img/posteos/shell-mirvar-20.png', es: 'Shell Mirvar · Todo lo que ganás (abril)', en: 'Shell Mirvar · Everything you get (April)', ancho: 1080, alto: 1440 },
  { img: 'assets/img/posteos/kuchabicho-01.png', es: 'Kuchabicho · Tu gimnasio, sin invitados indeseados', en: 'Kuchabicho · Your gym, without unwanted guests', ancho: 1080, alto: 1440 },
  { img: 'assets/img/posteos/kuchabicho-02.png', es: 'Kuchabicho · Vendés o alquilás, fumigá primero', en: 'Kuchabicho · Selling or renting? Fumigate first', ancho: 1080, alto: 1440 },
  { img: 'assets/img/posteos/kuchabicho-03.png', es: 'Kuchabicho · Revisá tu hotel en 4 pasos', en: 'Kuchabicho · Check your hotel in 4 steps', ancho: 1080, alto: 1440 },
  { img: 'assets/img/posteos/kuchabicho-04.png', es: 'Kuchabicho · Revisá tu hotel en 3 pasos', en: 'Kuchabicho · Check your hotel in 3 steps', ancho: 1080, alto: 1440 },
  { img: 'assets/img/posteos/kuchabicho-05.png', es: 'Kuchabicho · Lo que más hacés mal', en: 'Kuchabicho · What you get wrong the most', ancho: 1080, alto: 1440 },
  { img: 'assets/img/posteos/kuchabicho-06.png', es: 'Kuchabicho · Cuánto dura cada tratamiento', en: 'Kuchabicho · How long each treatment lasts', ancho: 1080, alto: 1440 },
];

(function () {
  const siteRoot = new URL('../', (document.currentScript && document.currentScript.src) || window.location.href);
  const list = document.querySelector('[data-post-list]');
  if (!list) return;

  const en = (document.documentElement.lang || '').toLowerCase().startsWith('en');
  const posts = POSTEOS.filter((p) => p && p.img);
  if (!posts.length) return;

  const titleOf = (p) => (en ? p.en : p.es) || p.es || p.en || '';

  const cuentaDe = (p) => {
    if (p.cuenta && CUENTAS[p.cuenta]) return CUENTAS[p.cuenta];
    const file = p.img.split('/').pop();
    const key = Object.keys(CUENTAS).find((k) => file.startsWith(k + '-'));
    return key ? CUENTAS[key] : null;
  };

  const ICON = {
    verificado: '<svg class="ig__badge" viewBox="0 0 40 40" aria-hidden="true"><path fill="#0095f6" d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h5.975L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.162v-6.01L40 25.359 36.905 20 40 14.641l-5.248-3.03v-6.46h-6.419L25.358 0l-5.36 3.094Z"/><path fill="#fff" d="m17.168 26.876-6.27-6.271 2.122-2.121 4.148 4.148 9.104-9.104 2.122 2.12z"/></svg>',
    mas: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>',
    corazon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.4C1.5 7.8 3.6 4.5 7 4.5c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.4 0 5.5 3.3 4.3 6.6-1.8 4.8-9.3 9.4-9.3 9.4Z"/></svg>',
    comentario: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.7 16.9A9.3 9.3 0 1 0 17 20.4l4.3 1.1Z"/></svg>',
    enviar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 3 9.2 10.1M22 3l-7.6 18-5.2-10.9L2 6.9Z"/></svg>',
    guardar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 21.5 12 14.3l-7.5 7.2V2.5h15Z"/></svg>',
  };

  // Marco de posteo de Instagram: foto y nombre de la cuenta arriba, el posteo en el medio
  // (siempre del mismo tamaño) y los íconos de me gusta, comentar, enviar y guardar abajo.
  const frame = (p, post) => {
    const fig = document.createElement('article');
    fig.className = 'ig';
    const c = cuentaDe(p);
    const head = document.createElement('header');
    head.className = 'ig__head';
    if (c) {
      const av = document.createElement('span');
      av.className = 'ig__avatar';
      const im = document.createElement('img');
      im.src = new URL(c.foto, siteRoot).href;
      im.alt = '';
      im.width = 160;
      im.height = 160;
      im.loading = 'lazy';
      im.draggable = false;
      av.append(im);
      const name = document.createElement('span');
      name.className = 'ig__name';
      name.textContent = c.nombre;
      name.insertAdjacentHTML('beforeend', ICON.verificado);
      head.append(av, name);
    }
    head.insertAdjacentHTML('beforeend', '<span class="ig__more">' + ICON.mas + '</span>');
    const media = document.createElement('div');
    media.className = 'ig__media';
    media.append(post);
    const foot = document.createElement('footer');
    foot.className = 'ig__foot';
    foot.setAttribute('aria-hidden', 'true');
    foot.innerHTML = '<span>' + ICON.corazon + ICON.comentario + ICON.enviar + '</span>' + ICON.guardar;
    fig.append(head, media, foot);
    return fig;
  };

  const tile = (p) => {
    const title = titleOf(p);
    let el;
    if (p.link) {
      el = document.createElement('a');
      el.href = p.link;
      el.target = '_blank';
      el.rel = 'noopener';
      el.setAttribute('aria-label', title + (en ? ' (opens Instagram)' : ' (abre Instagram)'));
    } else {
      el = document.createElement('div');
    }
    el.className = 'post';
    const makeImg = (src, alt) => {
      const img = document.createElement('img');
      img.src = new URL(src, siteRoot).href;
      img.alt = alt;
      img.width = p.ancho || 1080;
      img.height = p.alto || 1440;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.draggable = false;
      return img;
    };
    const slides = [p.img].concat(Array.isArray(p.laminas) ? p.laminas : []);
    if (slides.length === 1) {
      el.append(makeImg(p.img, title));
    } else {
      // Posteo carrusel: la portada y flechas para pasar las láminas
      el.classList.add('post--carrusel');
      const total = slides.length;
      const imgs = slides.map((src, i) => {
        const im = makeImg(src, i === 0 ? title : title + (en ? ', slide ' : ', lámina ') + (i + 1) + (en ? ' of ' : ' de ') + total);
        if (i > 0) { im.classList.add('post__slide'); im.hidden = true; }
        return im;
      });
      el.append(...imgs);
      const count = document.createElement('span');
      count.className = 'post__count';
      count.setAttribute('aria-hidden', 'true');
      const dots = document.createElement('span');
      dots.className = 'post__dots';
      dots.setAttribute('aria-hidden', 'true');
      const dotEls = slides.map(() => { const d = document.createElement('i'); dots.append(d); return d; });
      let cur = 0;
      const show = (n) => {
        cur = (n + total) % total;
        imgs.forEach((im, i) => { im.hidden = i !== cur && i !== 0; im.classList.toggle('is-on', i === cur); });
        imgs[0].style.visibility = cur === 0 ? '' : 'hidden';
        dotEls.forEach((d, i) => d.classList.toggle('is-on', i === cur));
        count.textContent = (cur + 1) + '/' + total;
      };
      const arrow = (dir) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'post__arrow post__arrow--' + (dir < 0 ? 'prev' : 'next');
        b.setAttribute('aria-label', dir < 0 ? (en ? 'Previous slide' : 'Lámina anterior') : (en ? 'Next slide' : 'Lámina siguiente'));
        b.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="' + (dir < 0 ? 'M10 3 5 8l5 5' : 'M6 3l5 5-5 5') + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); show(cur + dir); });
        return b;
      };
      el.append(arrow(-1), arrow(1), count, dots);
      show(0);
    }
    // Sin título encima: los posteos ya traen su texto y se taparía
    return frame(p, el);
  };

  // Carrusel como el de Audiovisual: se mueve solo, se puede arrastrar, deslizar o mover
  // con las flechas del teclado, y da la vuelta sin fin. Con "reducir movimiento" queda quieto.
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const loop = !calm && posts.length > 2;

  const root = document.createElement('div');
  root.className = 'reel reel--posts reveal';
  if (calm) root.classList.add('reel--calm');

  const track = document.createElement('div');
  track.className = 'reel__track';
  track.tabIndex = 0;
  track.setAttribute('role', 'region');
  track.setAttribute('aria-roledescription', en ? 'carousel' : 'carrusel');
  track.setAttribute('aria-label', en ? 'Social media content' : 'Contenido para redes');

  const copies = loop ? 3 : 1;
  const cards = [];
  for (let c = 0; c < copies; c++) {
    posts.forEach((p) => {
      const item = document.createElement('div');
      item.className = 'reel__item';
      const t = tile(p);
      item.append(t);
      if (loop && c !== 1) {
        item.setAttribute('aria-hidden', 'true');
        t.querySelectorAll('a').forEach((a) => { a.tabIndex = -1; });
        t.querySelectorAll('button').forEach((b) => { b.tabIndex = -1; });
      }
      track.append(item);
      cards.push(item);
    });
  }
  root.append(track);
  list.append(root);

  const section = list.closest('section');
  if (section) section.hidden = false;

  if (calm) return;

  const step = () => cards[0].offsetWidth + parseFloat(getComputedStyle(track).columnGap || 0);
  const SPEED = 28; // píxeles por segundo
  const setWidth = () => (loop ? track.scrollWidth / copies : 0);
  if (loop) track.scrollLeft = setWidth();
  let pos = track.scrollLeft;
  let target = null;
  let hover = false;
  let focus = false;
  let visible = false;
  let holdUntil = 0;
  let drag = null;
  let moved = false;

  const hold = (ms) => { holdUntil = performance.now() + ms; };
  const go = (dir) => { target = (target ?? pos) + dir * step(); hold(4000); };

  track.addEventListener('keydown', (e) => {
    if (e.target !== track) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      go(e.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  track.addEventListener('mouseenter', () => { hover = true; });
  track.addEventListener('mouseleave', () => { hover = false; });
  root.addEventListener('focusin', (e) => { focus = e.target.matches(':focus-visible'); });
  root.addEventListener('focusout', (e) => { if (!root.contains(e.relatedTarget)) focus = false; });
  track.addEventListener('wheel', () => { target = null; hold(2500); }, { passive: true });
  track.addEventListener('touchstart', () => { target = null; hold(60000); }, { passive: true });
  track.addEventListener('touchend', () => hold(2500), { passive: true });

  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = { x: e.clientX, from: pos };
    moved = false;
    target = null;
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 5) moved = true;
    if (moved) {
      pos = drag.from - dx;
      track.scrollLeft = pos;
      root.classList.add('is-dragging');
    }
  });
  window.addEventListener('pointerup', () => {
    if (!drag) return;
    drag = null;
    root.classList.remove('is-dragging');
    hold(2500);
  });
  // Si fue un arrastre, el clic no abre el posteo
  track.addEventListener('click', (e) => {
    if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
  }, true);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }).observe(track);
  } else {
    visible = true;
  }

  let last = performance.now();
  const tick = (now) => {
    const dt = Math.min(now - last, 50);
    last = now;
    if (!drag && Math.abs(track.scrollLeft - pos) > 2) pos = track.scrollLeft;
    if (target !== null) {
      pos += (target - pos) * Math.min(1, dt / 110);
      if (Math.abs(target - pos) < 0.5) { pos = target; target = null; }
      track.scrollLeft = pos;
    } else if (!hover && !focus && !drag && visible && !document.hidden && now > holdUntil) {
      pos += SPEED * dt / 1000;
      track.scrollLeft = pos;
    }
    if (loop && !drag) {
      const w = setWidth();
      const shift = pos > w * 1.5 ? -w : pos < w * 0.5 ? w : 0;
      if (shift) {
        pos += shift;
        if (target !== null) target += shift;
        track.scrollLeft = pos;
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
