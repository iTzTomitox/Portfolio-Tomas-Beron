// Mockups de la sección "Publicidad" de la página de Diseño gráfico (ES y EN).
//
// Para sumar uno, copiá la imagen a assets/img/publicidad/ y agregá una línea a la lista con:
//   img:   la ruta de la imagen desde la raíz del sitio
//   es/en: el nombre de la pieza en español y en inglés (se muestra debajo y se usa como texto alternativo)
//   ancho / alto: las medidas de la imagen en píxeles
//
// Con una sola pieza ocupa todo el ancho; con dos o más se arma una grilla de dos columnas.
// Al tocar una pieza se abre en grande. Si la lista está vacía, la sección no se muestra.

const PUBLICIDAD = [
  { img: 'assets/img/publicidad/retoma-billboard.png', es: 'Retomá · Cartel en vía pública', en: 'Retomá · Billboard', ancho: 1920, alto: 1080 },
  { img: 'assets/img/publicidad/retoma-revista.png', es: 'Retomá · Aviso en revista', en: 'Retomá · Magazine ad', ancho: 1920, alto: 1080 },
];

(function () {
  const siteRoot = new URL('../', (document.currentScript && document.currentScript.src) || window.location.href);
  const list = document.querySelector('[data-ad-list]');
  if (!list) return;
  const en = (document.documentElement.lang || '').toLowerCase().startsWith('en');
  const items = PUBLICIDAD.filter((p) => p && p.img);
  if (!items.length) return;

  const titleOf = (p) => (en ? p.en : p.es) || p.es || p.en || '';

  // Visor: la pieza en grande, se cierra con el botón, tocando afuera o con Escape
  const dialog = document.createElement('dialog');
  dialog.className = 'ad-viewer';
  dialog.innerHTML = '<button type="button" class="ad-viewer__close" aria-label="' + (en ? 'Close' : 'Cerrar') + '"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3 3 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button><img alt=""><p class="ad-viewer__caption"></p>';
  const big = dialog.querySelector('img');
  const cap = dialog.querySelector('.ad-viewer__caption');
  dialog.querySelector('.ad-viewer__close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  document.body.append(dialog);

  const grid = document.createElement('div');
  grid.className = 'ads reveal' + (items.length === 1 ? ' ads--single' : '');
  items.forEach((p) => {
    const title = titleOf(p);
    const fig = document.createElement('figure');
    fig.className = 'ad';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ad__open';
    btn.setAttribute('aria-label', title + (en ? ' (view larger)' : ' (ver en grande)'));
    const img = document.createElement('img');
    img.src = new URL(p.img, siteRoot).href;
    img.alt = title;
    img.width = p.ancho || 1920;
    img.height = p.alto || 1080;
    img.loading = 'lazy';
    img.decoding = 'async';
    btn.append(img);
    btn.addEventListener('click', () => {
      big.src = img.src;
      big.alt = title;
      cap.textContent = title;
      if (typeof dialog.showModal === 'function') dialog.showModal(); else window.open(img.src, '_blank', 'noopener');
    });
    const fc = document.createElement('figcaption');
    fc.textContent = title;
    fig.append(btn, fc);
    grid.append(fig);
  });
  list.append(grid);
  const section = list.closest('section');
  if (section) section.hidden = false;
})();
