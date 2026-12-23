// Fondo de "Lo que hago" en el inicio (ES y EN): al pasar por cada área aparece detrás, con poca opacidad,
// un carrusel con proyectos de esa área. En celular (sin hover) se activa el área que queda en el medio de la pantalla.
// Con "reducir movimiento" el carrusel queda quieto.
//
// Las imágenes de cada área van en orden en la lista de abajo (rutas desde la raíz del sitio).

const FONDO_AREAS = [
  // 01 · Product Design UX/UI
  ['compra-gamer-rediseno-800.webp', 'deep-work-app-800.webp', 'axosense-landing-800.webp', 'aesthe-home-800.webp', 'kairo-web-800.webp', 'axosense-mobile-800.webp', 'aesthe-mobile-800.webp', 'portfolio-mockup-800.webp'],
  // 02 · Producción audiovisual
  ['la-casa-del-te-800.webp', 'costuras-del-pasado-800.webp', 'tomas-camarografo-evento-800.webp', 'equipo-transmision-800.webp', 'gimbal-monitor-800.webp', 'le-papillon-campana-800.webp', 'tomas-camara-escenario-800.webp', 'tomas-camara-perfil-800.webp'],
  // 03 · Desarrollo Full Stack
  ['asenware-web-800.webp', 'kairo-web-800.webp', 'federico-villarino-landing-800.webp', 'donramon-ecommerce-800.webp', 'ecommerce-backend-api-800.webp', 'nimat-solutions-web-800.webp', 'kairo-figma-vs-codigo-800.webp', 'federico-villarino-dispositivos-800.webp'],
  // 04 · Diseño gráfico
  ['retoma-manual-de-marca-800.webp', 'fondo/posteo-retoma-carrusel-1.webp', 'mockups/axosense-01-sala-800.webp', 'fondo/posteo-altoque-01.webp', 'mockups/altoque-02-banner-reja-800.webp', 'fondo/posteo-shell-mirvar-abril-09.webp', 'mockups/retoma-03-taza-800.webp', 'fondo/posteo-kuchabicho-01.webp', 'tomix-visuals-branding.webp', 'mockups/axosense-07-bolsas-800.webp', 'fondo/posteo-shell-mirvar-comidas-1.webp', 'mockups/altoque-01-edificio-800.webp'],
];

(function () {
  const list = document.querySelector('.area-list');
  if (!list) return;
  const rows = [...list.querySelectorAll('.area-row')];
  const section = list.closest('section');
  if (!section || !rows.length) return;
  const siteRoot = new URL('../', (document.currentScript && document.currentScript.src) || window.location.href);
  const url = (f) => new URL('assets/img/' + f, siteRoot).href;

  section.classList.add('areas');
  const bg = document.createElement('div');
  bg.className = 'areas-bg';
  bg.setAttribute('aria-hidden', 'true');
  section.prepend(bg);

  // Un juego por área, con tres filas que van en sentidos alternados. Las imágenes se cargan la primera vez que se usa.
  const sets = rows.map((row, i) => {
    const set = document.createElement('div');
    set.className = 'areas-bg__set';
    bg.append(set);
    let built = false;
    const build = () => {
      if (built) return;
      built = true;
      const imgs = FONDO_AREAS[i] || [];
      // Tres filas: se reparten las imágenes en orden, una a cada fila
      const groups = [[], [], []];
      imgs.forEach((f, k) => groups[k % 3].push(f));
      groups.forEach((group, r) => {
        if (!group.length) return;
        const rowEl = document.createElement('div');
        rowEl.className = 'areas-bg__row' + (r % 2 ? ' areas-bg__row--rev' : '');
        const track = document.createElement('div');
        track.className = 'areas-bg__track';
        // Dos copias seguidas para que el movimiento dé la vuelta sin saltos
        for (let c = 0; c < 2; c++) {
          group.forEach((f) => {
            const im = document.createElement('img');
            im.src = url(f);
            im.alt = '';
            im.decoding = 'async';
            im.draggable = false;
            track.append(im);
          });
        }
        rowEl.append(track);
        set.append(rowEl);
      });
    };
    return { set, build };
  });

  let active = -1;
  const activate = (i) => {
    if (i === active) return;
    active = i;
    sets.forEach((s, k) => {
      if (k === i) s.build();
      s.set.classList.toggle('is-on', k === i);
    });
    section.classList.toggle('areas--on', i >= 0);
  };

  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (canHover) {
    rows.forEach((row, i) => {
      row.addEventListener('mouseenter', () => activate(i));
      row.addEventListener('focus', () => activate(i));
    });
    list.addEventListener('mouseleave', () => activate(-1));
    list.addEventListener('focusout', (e) => { if (!list.contains(e.relatedTarget)) activate(-1); });
  } else if ('IntersectionObserver' in window) {
    // Celular: se activa el área que pasa por el medio de la pantalla
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) activate(rows.indexOf(e.target));
        else if (rows.indexOf(e.target) === active) activate(-1);
      });
    }, { rootMargin: '-40% 0px -40% 0px' });
    rows.forEach((r) => io.observe(r));
  }
})();
