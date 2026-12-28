// Fondo de "Lo que hago" en el inicio (ES y EN): al pasar por cada área aparece detrás, con poca opacidad,
// un carrusel con proyectos de esa área. Solo en pantallas con mouse: en celular y tablet no aparece, así queda más limpio.
// Con "reducir movimiento" el carrusel queda quieto.
//
// Cada área tiene cuatro filas, una por cada área de la lista, y cada fila lleva sus propias imágenes (rutas desde
// assets/img/). Ninguna imagen se repite dentro de un área ni con las fotos de la derecha. Los mockups de páginas web van
// también en Product Design UX/UI, y todos los mockups son de pantalla completa (sin collages con márgenes).
// Cada fila tiene que ser más ancha que la pantalla, así no se ve la misma imagen dos veces a la vez (6 o 7 por fila).
// En Producción audiovisual también van las portadas de YouTube: yt('ID') para un video horizontal y ytv('ID') para uno vertical.
// El fondo cubre toda la lista, desde la línea de arriba de la primera área hasta la última línea.

const yt = (id) => 'https://i.ytimg.com/vi/' + id + '/hq720.jpg';
const ytv = (id) => 'https://i.ytimg.com/vi/' + id + '/oardefault.jpg';

const FONDO_AREAS = [
  // 01 · Product Design UX/UI: pantallas, secciones de sitios y todos los mockups de páginas web
  [
    ['compra-gamer-rediseno-800.webp', 'fondo/web-aesthe-servicios.webp', 'le-papillon-macbook-800.webp', 'fondo/web-vpgroup-inicio.webp', 'deep-work-app-800.webp', 'fondo/mock-federico-tablet.webp', 'fondo/web-axosense-productos.webp', 'menu-shell-miniatura-800.webp', 'fondo/web-retoma-miniatura.webp', 'donramon-macbook-800.webp'],
    ['fondo/web-vpgroup-macbook-concierto.webp', 'fondo/web-aesthe-nosotros.webp', 'fondo/mock-kairo-laptop.webp', 'axosense-mobile-800.webp', 'fondo/web-deep-work-miniatura.webp', 'federico-villarino-macbook-800.webp', 'fondo/web-vpgroup-beneficios.webp', 'fondo/web-compra-gamer-pantalla.webp', 'fondo/web-le-papillon-sitio.webp', 'fondo/mock-federico-celular-servicios.webp'],
    ['aesthe-home-800.webp', 'fondo/web-axosense-nosotros.webp', 'nimat-solutions-macbook-800.webp', 'vp-group-macbook-800.webp', 'fondo/web-aesthe-testimonios.webp', 'fondo/mock-federico-dispositivos.webp', 'fondo/web-vpgroup-mobile.webp', 'portfolio-mockup-800.webp', 'fondo/web-axosense-porque.webp', 'fondo/mock-federico-celular-sobre-mi.webp'],
    ['axosense-landing-800.webp', 'fondo/web-vpgroup-nosotros.webp', 'fondo/web-full-stack-portfolio.webp', 'aesthe-mobile-800.webp', 'fondo/web-axosense-newsletter.webp', 'fondo/web-aesthe-miniatura.webp', 'fondo/web-vpgroup-macbook-festival.webp', 'fondo/mock-federico-tablet-contacto.webp', 'fondo/web-aesthe-por-que.webp', 'fondo/mock-federico-laptop.webp', 'fondo/web-axosense-miniatura.webp'],
  ],
  // 02 · Producción audiovisual: fotos y portadas de los videos
  [
    ['la-casa-del-te-800.webp', ytv('1LlD4c6S-Ek'), yt('9ngrdAdD9bk'), ytv('XXym7fvvG7g'), 'gimbal-monitor-800.webp', ytv('e5tDJ91cbwY'), yt('vk2_PI9sqCI')],
    ['costuras-del-pasado-800.webp', ytv('n-0aBcR0Vq8'), yt('GO8OiVs0cPw'), ytv('kMPOQ6Ibz3A'), 'tomas-camarografo-evento-800.webp', ytv('jpXuoGgGlOg'), 'ruido-800.webp'],
    ['le-papillon-campana-800.webp', ytv('hQOOQGpVY6Q'), yt('WLsqpoFEdYo'), ytv('elIlZPSYHtw'), 'equipo-transmision-800.webp', ytv('bo8C1Wc6M0o'), yt('uamMeF7PSRY')],
    ['tomas-camara-escenario-800.webp', ytv('StFhgaCuvIM'), yt('DTOsL6UOB3Y'), ytv('aNg3WeK9SX0'), 'fondo/av-tomas-camara-show.webp', ytv('fU8zpI_OBuk')],
  ],
  // 03 · Desarrollo Full Stack: sitios programados, secciones, vistas en celular y mockups
  [
    ['kairo-web-800.webp', 'fondo/web-federico-servicios.webp', 'donramon-ecommerce-800.webp', 'ecommerce-backend-api-800.webp', 'asenware-web-800.webp', 'fondo/web-donramon-mobile.webp'],
    ['federico-villarino-landing-800.webp', 'fondo/web-donramon-inicio.webp', 'nimat-solutions-web-800.webp', 'fondo/web-kairo-proyectos.webp', 'fondo/web-full-stack-portfolio.webp', 'fondo/mock-federico-tablet-contacto.webp'],
    ['fondo/web-donramon-catalogo.webp', 'fondo/web-kairo-nosotros.webp', 'fondo/web-federico-resenas.webp', 'nimat-solutions-macbook-800.webp', 'portfolio-mockup-800.webp', 'fondo/web-federico-mobile.webp'],
    ['donramon-macbook-800.webp', 'fondo/mock-federico-celular-sobre-mi.webp', 'fondo/web-kairo-contacto.webp', 'fondo/web-federico-contacto.webp', 'fondo/web-donramon-producto.webp', 'federico-villarino-macbook-800.webp'],
  ],
  // 04 · Diseño gráfico: manual de marca, posteos, campañas y mockups
  [
    ['retoma-manual-de-marca-800.webp', 'fondo/posteo-altoque-01.webp', 'mockups/axosense-01-sala-800.webp', 'fondo/posteo-shell-mirvar-abril-09.webp', 'mockups/retoma-02-cartel-800.webp', 'fondo/posteo-kuchabicho-01.webp', 'mockups/altoque-03-tarjetas-800.webp'],
    ['mockups/altoque-02-banner-reja-800.webp', 'fondo/posteo-retoma-carrusel-1.webp', 'mockups/axosense-05-mochila-800.webp', 'fondo/gd-retoma-billboard.webp', 'fondo/posteo-shell-mirvar-03.webp', 'mockups/axosense-10-bordado-800.webp', 'fondo/posteo-kuchabicho-06.webp'],
    ['mockups/retoma-03-taza-800.webp', 'fondo/posteo-altoque-servicio-1.webp', 'mockups/axosense-07-bolsas-800.webp', 'mockups/altoque-05-cartel-800.webp', 'fondo/posteo-shell-mirvar-comidas-1.webp', 'mockups/retoma-06-tarjetas-800.webp', 'mockups/axosense-02-cuaderno-800.webp'],
    ['mockups/altoque-01-edificio-800.webp', 'mockups/retoma-01-icono-app-800.webp', 'mockups/axosense-08-cajas-800.webp', 'fondo/gd-retoma-revista.webp', 'mockups/retoma-05-remera-800.webp', 'mockups/axosense-03-almohadon-800.webp'],
  ],
];

(function () {
  // Solo con mouse (hover): en celular y tablet no hay fondo
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const list = document.querySelector('.area-list');
  if (!list) return;
  const rows = [...list.querySelectorAll('.area-row')];
  const section = list.closest('section');
  if (!section || !rows.length) return;
  const siteRoot = new URL('../', (document.currentScript && document.currentScript.src) || window.location.href);
  const url = (f) => (/^https:\/\//.test(f) ? f : new URL('assets/img/' + f, siteRoot).href);

  section.classList.add('areas');
  list.classList.add('area-list--bg');
  const bg = document.createElement('div');
  bg.className = 'areas-bg';
  bg.setAttribute('aria-hidden', 'true');
  list.prepend(bg);

  // Un juego por área, con sus cuatro filas de imágenes en sentidos alternados. Las imágenes se cargan la primera vez que se usa.
  const sets = rows.map((row, i) => {
    const set = document.createElement('div');
    set.className = 'areas-bg__set';
    bg.append(set);
    let built = false;
    const build = () => {
      if (built) return;
      built = true;
      const groups = FONDO_AREAS[i] || [];
      groups.forEach((group, r) => {
        if (!group.length) return;
        const rowEl = document.createElement('div');
        rowEl.className = 'areas-bg__row' + (r % 2 ? ' areas-bg__row--rev' : '');
        const track = document.createElement('div');
        track.className = 'areas-bg__track';
        // La fila va dos veces seguida para que el movimiento dé la vuelta sin saltos. Como cada fila es más ancha
        // que la pantalla, la segunda vuelta nunca se ve al mismo tiempo que la primera.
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

  rows.forEach((row, i) => {
    row.addEventListener('mouseenter', () => activate(i));
    row.addEventListener('focus', () => activate(i));
  });
  list.addEventListener('mouseleave', () => activate(-1));
  list.addEventListener('focusout', (e) => { if (!list.contains(e.relatedTarget)) activate(-1); });
})();
