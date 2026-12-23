// Piezas de las secciones "Publicidad" y "Mockups de marca" de la página de Diseño gráfico (ES y EN).
//
// Para sumar una pieza, copiá la imagen a assets/img/publicidad/ (o assets/img/mockups/) y agregá una línea
// a la lista que corresponda con:
//   img:   la ruta de la imagen desde la raíz del sitio
//   chica: una versión más liviana para la grilla (opcional; si no está, se usa img)
//   es/en: el nombre de la pieza en español y en inglés (se muestra debajo y se usa como texto alternativo)
//   ancho / alto: las medidas de la imagen en píxeles
//
// Publicidad: con una sola pieza ocupa todo el ancho; con dos o más se arma una grilla de dos columnas
// (si son impares, la primera va a todo el ancho). Mockups de marca: una grilla de tres columnas por marca.
// Al tocar una pieza se abre en grande y se puede pasar a la siguiente. Si una lista está vacía, su sección no se muestra.

const PUBLICIDAD = [
  { img: 'assets/img/publicidad/retoma-billboard.png', es: 'Retomá · Cartel en vía pública', en: 'Retomá · Billboard', ancho: 1920, alto: 1080 },
  { img: 'assets/img/publicidad/retoma-revista.png', es: 'Retomá · Aviso en revista', en: 'Retomá · Magazine ad', ancho: 1920, alto: 1080 },
  { img: 'assets/img/publicidad/retoma-billboard-2.png', es: 'Retomá · Cartel de la app', en: 'Retomá · App billboard', ancho: 1920, alto: 1080 },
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
    dialog.className = 'ad-viewer';
    dialog.innerHTML = '<button type="button" class="ad-viewer__close" aria-label="' + (en ? 'Close' : 'Cerrar') + '">' + arrowSvg('M3 3l10 10M13 3 3 13') + '</button>' +
      '<button type="button" class="ad-viewer__nav ad-viewer__nav--prev" aria-label="' + (en ? 'Previous' : 'Anterior') + '">' + arrowSvg('M10 3 5 8l5 5') + '</button>' +
      '<button type="button" class="ad-viewer__nav ad-viewer__nav--next" aria-label="' + (en ? 'Next' : 'Siguiente') + '">' + arrowSvg('M6 3l5 5-5 5') + '</button>' +
      '<img alt=""><p class="ad-viewer__caption"></p>';
    big = dialog.querySelector('img');
    cap = dialog.querySelector('.ad-viewer__caption');
    dialog.querySelector('.ad-viewer__close').addEventListener('click', () => dialog.close());
    dialog.querySelector('.ad-viewer__nav--prev').addEventListener('click', () => show(cur - 1));
    dialog.querySelector('.ad-viewer__nav--next').addEventListener('click', () => show(cur + 1));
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
    dialog.classList.toggle('ad-viewer--single', items.length < 2);
    show(i);
    if (typeof dialog.showModal === 'function') dialog.showModal(); else window.open(url(items[i].img), '_blank', 'noopener');
  };

  const grid = (items, cls) => {
    const g = document.createElement('div');
    g.className = cls;
    items.forEach((p, i) => {
      const fig = document.createElement('figure');
      fig.className = 'ad';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ad__open';
      btn.setAttribute('aria-label', p.titulo + (en ? ' (view larger)' : ' (ver en grande)'));
      const img = document.createElement('img');
      img.src = url(p.chica || p.img);
      img.alt = p.titulo;
      img.width = p.ancho || 1920;
      img.height = p.alto || 1080;
      img.loading = 'lazy';
      img.decoding = 'async';
      btn.append(img);
      btn.addEventListener('click', () => open(items, i));
      const fc = document.createElement('figcaption');
      fc.textContent = p.titulo;
      fig.append(btn, fc);
      g.append(fig);
    });
    return g;
  };

  // Publicidad
  const adList = document.querySelector('[data-ad-list]');
  const ads = PUBLICIDAD.filter((p) => p && p.img).map((p) => Object.assign({}, p, { titulo: titleOf(p) }));
  if (adList && ads.length) {
    let cls = 'ads reveal';
    if (ads.length === 1) cls += ' ads--single';
    else if (ads.length % 2) cls += ' ads--odd';
    adList.append(grid(ads, cls));
    const s = adList.closest('section');
    if (s) s.hidden = false;
  }

  // Mockups de marca
  const mkList = document.querySelector('[data-mockup-list]');
  const groups = MOCKUPS.filter((g) => g && g.piezas && g.piezas.length);
  if (mkList && groups.length) {
    groups.forEach((g) => {
      const wrap = document.createElement('div');
      wrap.className = 'mockups reveal';
      const h = document.createElement('h3');
      h.className = 'mockups__brand';
      h.textContent = g.marca;
      const items = g.piezas.map((p) => Object.assign({}, p, { titulo: g.marca + ' · ' + titleOf(p) }));
      wrap.append(h, grid(items, 'ads ads--three'));
      mkList.append(wrap);
    });
    const s = mkList.closest('section');
    if (s) s.hidden = false;
  }
})();
