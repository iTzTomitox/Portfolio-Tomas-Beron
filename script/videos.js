// Videos de la sección "Edición y motion" de la página audiovisual (ES y EN).
//
// Para sumar un video, agregá una línea a la lista de abajo con:
//   link:     el link de YouTube (youtu.be/..., youtube.com/watch?v=... o youtube.com/shorts/...)
//   es / en:  el título corto en español y en inglés
//   showreel: true en el showreel, para que vaya arriba y a todo el ancho (opcional)
//   vertical: true si el video es vertical, 9:16 (opcional; los links de /shorts/ ya lo son).
//   poster:   una imagen propia para la miniatura, con la ruta desde la raíz del sitio (opcional;
//             si no está, se usa la miniatura de YouTube)
//             Los verticales van juntos en un carrusel que se mueve solo, debajo del showreel,
//             y los horizontales en otro carrusel igual, debajo de ese.
//
// Ejemplo:
//   { link: 'https://youtu.be/XXXXXXXXXXX', es: 'Showreel 2026', en: 'Showreel 2026', showreel: true },
//
// Si la lista está vacía, la sección no se muestra.

const VIDEOS = [
  { link: 'https://youtu.be/KflHm5cljf0', es: 'Showreel 2026', en: 'Showreel 2026', showreel: true, poster: 'assets/img/showreel-bienvenido-blanco-1600.webp' },
  { link: 'https://youtu.be/1LlD4c6S-Ek', es: 'AlToque · Video promocional 1', en: 'AlToque · Promo video 1', vertical: true },
  { link: 'https://youtu.be/F-LMcU_u5tk', es: 'AlToque · Video promocional 2', en: 'AlToque · Promo video 2', vertical: true },
  { link: 'https://youtu.be/mB_ksjvf6Hk', es: 'AlToque · Video promocional 3', en: 'AlToque · Promo video 3', vertical: true },
  { link: 'https://youtu.be/TKmcs-5OkSA', es: 'AlToque · Video promocional 4', en: 'AlToque · Promo video 4', vertical: true },
  { link: 'https://youtu.be/Iiuu3WahykI', es: 'AlToque · Trend para redes', en: 'AlToque · Social media trend', vertical: true },
  { link: 'https://youtu.be/StFhgaCuvIM', es: 'AlToque · Animación "Sirve!"', en: 'AlToque · "Sirve!" animation', vertical: true },
  { link: 'https://youtu.be/jpXuoGgGlOg', es: 'AlToque · Reel de la app', en: 'AlToque · App reel', vertical: true },
  { link: 'https://youtu.be/XXym7fvvG7g', es: 'Shell Mirvar · Reel 1', en: 'Shell Mirvar · Reel 1', vertical: true },
  { link: 'https://youtu.be/hQOOQGpVY6Q', es: 'Shell Mirvar · Reel 2', en: 'Shell Mirvar · Reel 2', vertical: true },
  { link: 'https://youtu.be/AIp8BzKrBHI', es: 'Shell Mirvar · Reel 3', en: 'Shell Mirvar · Reel 3', vertical: true },
  { link: 'https://youtu.be/kMPOQ6Ibz3A', es: 'La Hora Feliz · Promo de cumpleaños', en: 'La Hora Feliz · Birthday promo', vertical: true },
  { link: 'https://youtu.be/QeMGnHlrcOg', es: 'La Hora Feliz · Recorrido', en: 'La Hora Feliz · Venue tour', vertical: true },
  { link: 'https://youtu.be/YNBZ7gRlfzY', es: 'Buena Tierra · Reel de podcast', en: 'Buena Tierra · Podcast reel', vertical: true },
  { link: 'https://youtu.be/n-0aBcR0Vq8', es: "Smoothie's Café Manga · El lugar", en: "Smoothie's Café Manga · The place", vertical: true },
  { link: 'https://youtu.be/aNg3WeK9SX0', es: "Smoothie's Café Manga · Día del Amigo", en: "Smoothie's Café Manga · Friendship Day", vertical: true },
  { link: 'https://youtu.be/oxrAuoUVXmg', es: "Smoothie's Café Manga · Resumen del Día del Amigo", en: "Smoothie's Café Manga · Friendship Day recap", vertical: true },
  { link: 'https://youtu.be/fU8zpI_OBuk', es: "Smoothie's Café Manga · Día de la Niñez", en: "Smoothie's Café Manga · Children's Day", vertical: true },
  { link: 'https://youtu.be/e5tDJ91cbwY', es: 'Le Papillon · Video con Alfaparf Milano', en: 'Le Papillon · Video with Alfaparf Milano', vertical: true },
  { link: 'https://youtu.be/bo8C1Wc6M0o', es: 'Mi Mar Kids · Video del local', en: 'Mi Mar Kids · Store video', vertical: true },
  { link: 'https://youtu.be/P_6WsCo2YcQ', es: 'EMUBA Online · Misiones digitales', en: 'EMUBA Online · Digital missions', vertical: true },
  { link: 'https://youtu.be/ISsZKv1RBIc', es: 'EMUBA Online · Evangelismo práctico', en: 'EMUBA Online · Practical evangelism', vertical: true },
  { link: 'https://youtu.be/CfNyrx1R2Ro', es: 'EMUBA · Activar a tu iglesia', en: 'EMUBA · Activate your church', vertical: true },
  { link: 'https://youtu.be/Fnao3shEQSI', es: 'EMUBA Online · Transformados por su presencia', en: 'EMUBA Online · Transformed by His presence', vertical: true },
  { link: 'https://youtu.be/FAKICvbq3J4', es: 'EMUBA Online · Apasionados por su Espíritu', en: 'EMUBA Online · Passionate for His Spirit', vertical: true },
  { link: 'https://youtu.be/0goXdC6s64I', es: 'EMUBA · PIMU, promo', en: 'EMUBA · PIMU, promo', vertical: true },
  { link: 'https://youtu.be/zJipzC2DG-g', es: 'EMUBA · PIMU, faltan 2 días', en: 'EMUBA · PIMU, 2 days to go', vertical: true },
  { link: 'https://youtu.be/elIlZPSYHtw', es: 'One Piece · Póster animado (fan art)', en: 'One Piece · Animated poster (fan art)', vertical: true },
  { link: 'https://youtube.com/shorts/oOocwiuVXN0', es: 'Resident Evil Village · Fotomontaje (fan art)', en: 'Resident Evil Village · Photo composite (fan art)', vertical: true, poster: 'assets/img/resident-evil-village-poster.webp' },
  { link: 'https://youtu.be/9ngrdAdD9bk', es: 'Landking y Kama · Video institucional', en: 'Landking & Kama · Corporate video' },
  { link: 'https://youtu.be/vk2_PI9sqCI', es: 'Landking · Concesionarias 2026', en: 'Landking · Dealerships 2026' },
  { link: 'https://youtu.be/GO8OiVs0cPw', es: 'AlToque · Video comparativo', en: 'AlToque · Comparison video' },
  { link: 'https://youtu.be/WLsqpoFEdYo', es: 'El Encuentro · Video de introducción', en: 'El Encuentro · Intro video' },
  { link: 'https://youtu.be/uamMeF7PSRY', es: 'EMUBA · Testigos con Poder 2025, video resumen', en: 'EMUBA · Testigos con Poder 2025, recap video' },
  { link: 'https://youtu.be/eYmaHeG8TFA', es: 'Encuentro Canning · Prédica "No te comas las semillas"', en: 'Encuentro Canning · Sermon "No te comas las semillas"' },
  { link: 'https://youtu.be/DTOsL6UOB3Y', es: 'One Piece · Mockup en vía pública (fan art)', en: 'One Piece · Street mockup (fan art)' },
];

(function () {
  // Las rutas de "poster" se toman desde la raíz del sitio (este archivo está en /script/)
  const siteRoot = new URL('../', (document.currentScript && document.currentScript.src) || window.location.href);

  const list = document.querySelector('[data-video-list]');
  if (!list) return;

  const en = (document.documentElement.lang || '').toLowerCase().startsWith('en');

  // Saca el ID de 11 caracteres de cualquier link de YouTube
  const youtubeId = (link) => {
    let url;
    try { url = new URL(link); } catch (e) { return null; }
    const host = url.hostname.replace(/^(www\.|m\.)/, '');
    let id = null;
    if (host === 'youtu.be') id = url.pathname.split('/')[1];
    else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      const parts = url.pathname.split('/').filter(Boolean);
      if (parts[0] === 'watch') id = url.searchParams.get('v');
      else if (['shorts', 'embed', 'live'].includes(parts[0])) id = parts[1];
    }
    return id && /^[\w-]{11}$/.test(id) ? id : null;
  };

  const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>';

  const items = VIDEOS
    .map((v) => ({ ...v, id: youtubeId(v.link) }))
    .filter((v) => {
      if (!v.id) console.warn('Video sin link de YouTube válido:', v.link);
      return v.id;
    })
    .sort((a, b) => Boolean(b.showreel) - Boolean(a.showreel));

  if (!items.length) return;

  // Tres grupos: el showreel arriba y grande, y debajo dos carruseles:
  // uno con los verticales y otro con los horizontales.
  const groups = {
    showreel: { cls: 'videos videos--showreel', items: [] },
    vertical: { reel: true, items: [] },
    horizontal: { reel: true, wide: true, items: [] },
  };
  items.forEach((v) => {
    v.isVertical = !v.showreel && (v.vertical || /\/shorts\//.test(v.link));
    groups[v.showreel ? 'showreel' : v.isVertical ? 'vertical' : 'horizontal'].items.push(v);
  });

  // Miniatura en la mejor calidad disponible: prueba de mayor a menor y se queda con la primera que exista
  const setThumb = (img, id, names) => {
    let i = 0;
    const next = () => { img.src = 'https://i.ytimg.com/vi/' + id + '/' + names[i++] + '.jpg'; };
    img.addEventListener('error', () => { if (i < names.length) next(); });
    // YouTube a veces devuelve una imagen gris de 120 px en vez de un error
    img.addEventListener('load', () => { if (img.naturalWidth <= 120 && i < names.length) next(); });
    next();
  };

  const titleOf = (v) => (en ? v.en : v.es) || v.es || v.en || 'Video';

  // Botón con la miniatura; al hacer clic, script/main.js lo cambia por el reproductor
  const player = (v) => {
    const title = titleOf(v);
    const btn = document.createElement('button');
    btn.className = 'video' + (v.isVertical ? ' video--vertical' : '');
    btn.type = 'button';
    btn.dataset.youtube = v.id;
    btn.setAttribute('aria-label', (en ? 'Play the video ' : 'Reproducir el video ') + title + (en ? ' on YouTube' : ' en YouTube'));

    const img = document.createElement('img');
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.draggable = false;
    if (v.poster) {
      img.className = 'video__poster';
      img.width = 1600;
      img.height = 900;
      img.src = new URL(v.poster, siteRoot).href;
    } else if (v.isVertical) {
      // oardefault es la miniatura en su formato original (1080 × 1920 en los Shorts)
      img.width = 1080;
      img.height = 1920;
      setThumb(img, v.id, ['oardefault', 'maxresdefault', 'sddefault', 'hqdefault']);
    } else {
      img.width = 1280;
      img.height = 720;
      setThumb(img, v.id, ['maxresdefault', 'sddefault', 'hqdefault']);
    }

    const play = document.createElement('span');
    play.className = 'video__play';
    play.innerHTML = playIcon;
    btn.append(img, play);
    return btn;
  };

  const card = (v) => {
    const title = titleOf(v);

    const fig = document.createElement('figure');
    fig.className = 'video-item reveal' + (v.showreel ? ' video-item--showreel' : '') + (v.isVertical ? ' video-item--vertical' : '');

    const btn = player(v);

    const cap = document.createElement('figcaption');
    const strong = document.createElement('strong');
    strong.textContent = title;
    const link = document.createElement('a');
    link.className = 'text-link';
    link.href = 'https://youtu.be/' + v.id;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = en ? 'Watch on YouTube ↗' : 'Ver en YouTube ↗';
    cap.append(strong, link);

    fig.append(btn, cap);
    return fig;
  };

  // Carrusel de verticales: se mueve solo, se puede arrastrar, deslizar o mover
  // con las flechas del teclado, y da la vuelta sin fin. Con "reducir movimiento" activado
  // queda quieto.
  const reel = (vids, wide) => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const loop = !calm && vids.length > 2;

    const root = document.createElement('div');
    root.className = 'reel reveal' + (wide ? ' reel--wide' : '');
    if (calm) root.classList.add('reel--calm');

    const track = document.createElement('div');
    track.className = 'reel__track';
    track.tabIndex = 0;
    track.setAttribute('role', 'region');
    track.setAttribute('aria-roledescription', en ? 'carousel' : 'carrusel');
    track.setAttribute('aria-label', wide ? (en ? 'Horizontal videos' : 'Videos horizontales') : (en ? 'Vertical videos' : 'Videos verticales'));

    // Para que dé la vuelta sin cortes, la tira se repite tres veces y se ve la del medio.
    // Las copias no se leen ni se alcanzan con Tab, pero sí se pueden tocar.
    const copies = loop ? 3 : 1;
    const cards = [];
    for (let c = 0; c < copies; c++) {
      vids.forEach((v) => {
        const item = document.createElement('div');
        item.className = 'reel__item';
        const btn = player(v);
        // El título ya está en la etiqueta del botón, así que esta copia solo se ve
        const name = document.createElement('span');
        name.className = 'reel__title';
        name.setAttribute('aria-hidden', 'true');
        name.textContent = titleOf(v);
        btn.append(name);
        item.append(btn);
        if (loop && c !== 1) {
          item.setAttribute('aria-hidden', 'true');
          btn.tabIndex = -1;
        }
        track.append(item);
        cards.push(item);
      });
    }

    root.append(track);

    // Arranca cuando la tira ya está en la página y tiene medidas
    const start = () => {
      const step = () => cards[0].offsetWidth + parseFloat(getComputedStyle(track).columnGap || 0);

      if (calm) return;

      const SPEED = 28; // píxeles por segundo
      // Los verticales corren de derecha a izquierda y los horizontales al revés
      const dir = wide ? -1 : 1;
      const setWidth = () => (loop ? track.scrollWidth / copies : 0);
      if (loop) track.scrollLeft = setWidth();
      let pos = track.scrollLeft;
      let target = null;
      let hover = false;
      let focus = false;
      let visible = false;
      let holdUntil = 0;
      let playing = false;
      let drag = null;
      let moved = false;

      const hold = (ms) => { holdUntil = performance.now() + ms; };

      const go = (dir) => {
        target = (target ?? pos) + dir * step();
        hold(4000);
      };

      track.addEventListener('keydown', (e) => {
        if (e.target !== track) return;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          go(e.key === 'ArrowLeft' ? -1 : 1);
        }
      });

      track.addEventListener('mouseenter', () => { hover = true; });
      track.addEventListener('mouseleave', () => { hover = false; });
      // Solo frena con el foco del teclado; un clic con el mouse no lo deja quieto
      root.addEventListener('focusin', (e) => { focus = e.target.matches(':focus-visible'); });
      root.addEventListener('focusout', (e) => { if (!root.contains(e.relatedTarget)) focus = false; });
      track.addEventListener('wheel', () => { target = null; hold(2500); }, { passive: true });
      track.addEventListener('touchstart', () => { target = null; hold(60000); }, { passive: true });
      track.addEventListener('touchend', () => hold(2500), { passive: true });

      // Arrastrar con el mouse (en pantallas táctiles el deslizamiento ya es nativo)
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
      // Si fue un arrastre, el clic no abre el video
      track.addEventListener('click', (e) => {
        if (moved) {
          e.preventDefault();
          e.stopPropagation();
          moved = false;
        }
      }, true);
      // Mientras suena un video el carrusel se queda quieto
      track.addEventListener('click', (e) => {
        if (e.target.closest('.video')) playing = true;
      });

      if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }).observe(track);
      } else {
        visible = true;
      }

      let last = performance.now();
      const tick = (now) => {
        const dt = Math.min(now - last, 50);
        last = now;
        // Si se movió con el dedo, la rueda o el teclado, sigue desde ahí
        if (!drag && Math.abs(track.scrollLeft - pos) > 2) pos = track.scrollLeft;

        if (target !== null) {
          pos += (target - pos) * Math.min(1, dt / 110);
          if (Math.abs(target - pos) < 0.5) { pos = target; target = null; }
          track.scrollLeft = pos;
        } else if (!hover && !focus && !drag && !playing && visible && !document.hidden && now > holdUntil) {
          pos += dir * SPEED * dt / 1000;
          track.scrollLeft = pos;
        }

        // Da la vuelta: salta una tira entera sin que se note
        if (loop && !drag && !playing) {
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
    };

    return { root, start };
  };

  const starts = [];
  Object.values(groups).forEach((g) => {
    if (!g.items.length) return;
    if (g.reel) {
      const r = reel(g.items, g.wide);
      list.append(r.root);
      starts.push(r.start);
      return;
    }
    const wrap = document.createElement('div');
    wrap.className = g.cls;
    g.items.forEach((v) => wrap.append(card(v)));
    list.append(wrap);
  });

  const section = list.closest('section');
  if (section) section.hidden = false;
  starts.forEach((start) => start());
})();
