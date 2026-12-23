// (El archivo y las clases no usan la palabra "publicidad" ni "ad" porque los bloqueadores de anuncios los ocultan.)
// Piezas de la sección "Marca y publicidad" de la página de Diseño gráfico (ES y EN): campañas y mockups
// de marca, todo junto en un solo carrusel debajo de "Contenido para redes".
//
// Para sumar una pieza, copiá la imagen a assets/img/campanas/ (o assets/img/mockups/) y agregá una línea
// a la lista que corresponda con:
//   img:   la ruta de la imagen desde la raíz del sitio
//   chica: una versión más liviana para el carrusel (opcional; si no está, se usa img)
//   es/en: el nombre de la pieza en español y en inglés (se muestra debajo y se usa como texto alternativo)
//   ancho / alto: las medidas de la imagen en píxeles
//
// En el carrusel van primero las campañas de cada marca y después sus mockups, en el orden de MOCKUPS.
// Al tocar una pieza se abre en grande y se puede pasar a la siguiente. Si no hay piezas, la sección no se muestra.

const CAMPANAS = [
  { marca: 'Retomá', img: 'assets/img/campanas/retoma-billboard.png', es: 'Cartel en vía pública', en: 'Billboard', ancho: 1920, alto: 1080 },
  { marca: 'Retomá', img: 'assets/img/campanas/retoma-revista.png', es: 'Aviso en revista', en: 'Magazine ad', ancho: 1920, alto: 1080 },
  { marca: 'Retomá', img: 'assets/img/campanas/retoma-billboard-2.png', es: 'Cartel de la app', en: 'App billboard', ancho: 1920, alto: 1080 },
];

const M = 'assets/img/mockups/';
const mk = (file, es, en) => ({ img: M + file + '.webp', chica: M + file + '-800.webp', es, en, ancho: 1920, alto: 1080 });

const MOCKUPS = [
  { marca: 'Retomá', piezas: [
    mk('retoma-01-icono-app', 'Ícono de la app', 'App icon'),
    mk('retoma-02-cartel', 'Cartel de pared', 'Wall sign'),
    mk('retoma-03-taza', 'Taza', 'Mug'),
    mk('retoma-04-cuaderno', 'Cuaderno', 'Notebook'),
    mk('retoma-05-remera', 'Remera', 'T-shirt'),
    mk('retoma-06-tarjetas', 'Tarjetas personales', 'Business cards'),
  ] },
  { marca: 'AxoSense', piezas: [
    mk('axosense-01-sala', 'Sala de espera', 'Waiting room'),
    mk('axosense-02-cuaderno', 'Cuaderno', 'Notebook'),
    mk('axosense-03-almohadon', 'Almohadón', 'Cushion'),
    mk('axosense-04-pop-it', 'Pop it', 'Pop it'),
    mk('axosense-05-mochila', 'Mochila', 'Backpack'),
    mk('axosense-06-papeleria', 'Papelería', 'Stationery'),
    mk('axosense-07-bolsas', 'Bolsas', 'Bags'),
    mk('axosense-08-cajas', 'Cajas', 'Boxes'),
    mk('axosense-09-uniforme', 'Uniforme', 'Uniform'),
    mk('axosense-10-bordado', 'Bordado', 'Embroidery'),
  ] },
  { marca: 'Al Toque!', piezas: [
    mk('altoque-01-edificio', 'Fachada de edificio', 'Building facade'),
    mk('altoque-02-banner-reja', 'Banner en reja', 'Fence banner'),
    mk('altoque-03-tarjetas', 'Tarjetas', 'Cards'),
    mk('altoque-04-totem', 'Tótem', 'Totem'),
    mk('altoque-05-cartel', 'Cartel de pared', 'Wall sign'),
  ] },
];

(function () {
  const siteRoot = new URL('../', (document.currentScript && document.currentScript.src) || window.location.href);
  const en = (document.documentElement.lang || '').toLowerCase().startsWith('en');
  const titleOf = (p) => (en ? p.en : p.es) || p.es || p.en || '';
  const url = (src) => new URL(src, siteRoot).href;

  // Visor: la pieza en grande; flechas para pasar dentro del mismo grupo; se cierra con la X, tocando afuera o con Escape
  let dialog, big, cap, group = [], cur = 0;
  const arrowSvg = (d) => '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ensureViewer = () => {
    if (dialog) return;
    dialog = document.createElement('dialog');
    dialog.className = 'pieza-visor';
    dialog.innerHTML = '<button type="button" class="pieza-visor__close" aria-label="' + (en ? 'Close' : 'Cerrar') + '">' + arrowSvg('M3 3l10 10M13 3 3 13') + '</button>' +
      '<button type="button" class="pieza-visor__nav pieza-visor__nav--prev" aria-label="' + (en ? 'Previous' : 'Anterior') + '">' + arrowSvg('M10 3 5 8l5 5') + '</button>' +
      '<button type="button" class="pieza-visor__nav pieza-visor__nav--next" aria-label="' + (en ? 'Next' : 'Siguiente') + '">' + arrowSvg('M6 3l5 5-5 5') + '</button>' +
      '<img alt=""><p class="pieza-visor__caption"></p>';
    big = dialog.querySelector('img');
    cap = dialog.querySelector('.pieza-visor__caption');
    dialog.querySelector('.pieza-visor__close').addEventListener('click', () => dialog.close());
    dialog.querySelector('.pieza-visor__nav--prev').addEventListener('click', () => show(cur - 1));
    dialog.querySelector('.pieza-visor__nav--next').addEventListener('click', () => show(cur + 1));
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(cur - 1);
      if (e.key === 'ArrowRight') show(cur + 1);
    });
    document.body.append(dialog);
  };
  const show = (n) => {
    cur = (n + group.length) % group.length;
    const p = group[cur];
    big.src = url(p.img);
    big.alt = p.titulo;
    cap.textContent = p.titulo;
  };
  const open = (items, i) => {
    ensureViewer();
    group = items;
    dialog.classList.toggle('pieza-visor--single', items.length < 2);
    show(i);
    if (typeof dialog.showModal === 'function') dialog.showModal(); else window.open(url(items[i].img), '_blank', 'noopener');
  };

  // Todas las piezas en una lista: por marca, primero las campañas y después los mockups
  const brands = [];
  MOCKUPS.forEach((g) => { if (g && g.marca && brands.indexOf(g.marca) < 0) brands.push(g.marca); });
  CAMPANAS.forEach((p) => { if (p && p.marca && brands.indexOf(p.marca) < 0) brands.push(p.marca); });
  const pieces = [];
  const add = (p, marca) => { if (p && p.img) pieces.push(Object.assign({}, p, { titulo: (marca ? marca + ' · ' : '') + titleOf(p) })); };
  brands.forEach((b) => {
    CAMPANAS.filter((p) => p && p.marca === b).forEach((p) => add(p, b));
    MOCKUPS.filter((g) => g && g.marca === b).forEach((g) => (g.piezas || []).forEach((p) => add(p, b)));
  });
  CAMPANAS.filter((p) => p && !p.marca).forEach((p) => add(p, ''));

  const list = document.querySelector('[data-marca-list]');
  if (!list || !pieces.length) return;

  const tile = (p, i) => {
    const fig = document.createElement('figure');
    fig.className = 'pieza';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pieza__abrir';
    btn.setAttribute('aria-label', p.titulo + (en ? ' (view larger)' : ' (ver en grande)'));
    const img = document.createElement('img');
    img.src = url(p.chica || p.img);
    img.alt = p.titulo;
    img.width = p.ancho || 1920;
    img.height = p.alto || 1080;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.draggable = false;
    btn.append(img);
    btn.addEventListener('click', () => open(pieces, i));
    const fc = document.createElement('figcaption');
    fc.textContent = p.titulo;
    fig.append(btn, fc);
    return fig;
  };

  // Carrusel como el de "Contenido para redes": se mueve solo y despacio, se puede arrastrar, deslizar
  // o mover con las flechas del teclado, y da la vuelta sin fin. Con "reducir movimiento" queda quieto.
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const loop = !calm && pieces.length > 2;

  const root = document.createElement('div');
  root.className = 'reel reel--marca reveal';
  if (calm) root.classList.add('reel--calm');
  const track = document.createElement('div');
  track.className = 'reel__track';
  track.tabIndex = 0;
  track.setAttribute('role', 'region');
  track.setAttribute('aria-roledescription', en ? 'carousel' : 'carrusel');
  track.setAttribute('aria-label', en ? 'Branding and advertising' : 'Marca y publicidad');

  const copies = loop ? 3 : 1;
  const cards = [];
  for (let c = 0; c < copies; c++) {
    pieces.forEach((p, i) => {
      const item = document.createElement('div');
      item.className = 'reel__item';
      const t = tile(p, i);
      item.append(t);
      if (loop && c !== 1) {
        item.setAttribute('aria-hidden', 'true');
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
  const SPEED = 24; // píxeles por segundo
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
  // Si fue un arrastre, el clic no abre la pieza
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
    } else if (!hover && !focus && !drag && visible && !document.hidden && now > holdUntil && !(dialog && dialog.open)) {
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
