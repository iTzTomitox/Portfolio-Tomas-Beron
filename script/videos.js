// Videos de la sección "Edición y motion" de la página audiovisual (ES y EN).
//
// Para sumar un video, agregá una línea a la lista de abajo con:
//   link:     el link de YouTube (youtu.be/..., youtube.com/watch?v=... o youtube.com/shorts/...)
//   es / en:  el título corto en español y en inglés
//   showreel: true en el showreel, para que vaya arriba y a todo el ancho (opcional)
//   vertical: true si el video es vertical, 9:16 (opcional; los links de /shorts/ ya lo son).
//             Los verticales van juntos en un carrusel que se mueve solo, debajo del showreel.
//
// Ejemplo:
//   { link: 'https://youtu.be/XXXXXXXXXXX', es: 'Showreel 2026', en: 'Showreel 2026', showreel: true },
//
// Si la lista está vacía, la sección no se muestra.

// Estilo del carrusel de verticales:
//   'curvo': las tarjetas forman un arco en perspectiva (las de los costados giran hacia adentro)
//   'plano': una tira recta que sale de los dos bordes de la pantalla
// Para comparar sin tocar esto, agregá ?carrusel=plano o ?carrusel=curvo al final de la dirección.
const REEL_STYLE = 'curvo';

const VIDEOS = [
  { link: 'https://youtu.be/KflHm5cljf0', es: 'Showreel 2026', en: 'Showreel 2026', showreel: true },
  { link: 'https://youtu.be/1LlD4c6S-Ek', es: 'AlToque · Video promocional 1', en: 'AlToque · Promo video 1', vertical: true },
  { link: 'https://youtu.be/F-LMcU_u5tk', es: 'AlToque · Video promocional 2', en: 'AlToque · Promo video 2', vertical: true },
  { link: 'https://youtu.be/mB_ksjvf6Hk', es: 'AlToque · Video promocional 3', en: 'AlToque · Promo video 3', vertical: true },
  { link: 'https://youtu.be/TKmcs-5OkSA', es: 'AlToque · Video promocional 4', en: 'AlToque · Promo video 4', vertical: true },
  { link: 'https://youtu.be/Iiuu3WahykI', es: 'AlToque · Trend para redes', en: 'AlToque · Social media trend', vertical: true },
  { link: 'https://youtu.be/XXym7fvvG7g', es: 'Shell Mirvar · Reel 1', en: 'Shell Mirvar · Reel 1', vertical: true },
  { link: 'https://youtu.be/hQOOQGpVY6Q', es: 'Shell Mirvar · Reel 2', en: 'Shell Mirvar · Reel 2', vertical: true },
  { link: 'https://youtu.be/AIp8BzKrBHI', es: 'Shell Mirvar · Reel 3', en: 'Shell Mirvar · Reel 3', vertical: true },
  { link: 'https://youtu.be/elIlZPSYHtw', es: 'One Piece · Póster animado (fan art)', en: 'One Piece · Animated poster (fan art)', vertical: true },
  { link: 'https://youtu.be/DTOsL6UOB3Y', es: 'One Piece · Mockup en vía pública (fan art)', en: 'One Piece · Street mockup (fan art)' },
];

(function () {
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

  // Tres grupos: el showreel arriba y grande, los verticales en un carrusel
  // y los horizontales en dos columnas.
  const groups = {
    showreel: { cls: 'videos videos--showreel', items: [] },
    vertical: { reel: true, items: [] },
    horizontal: { cls: 'videos', items: [] },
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
    if (v.isVertical) {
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
  // con las flechas, y da la vuelta sin fin. Con "reducir movimiento" activado
  // queda quieto y plano.
  const reel = (vids) => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const asked = new URLSearchParams(window.location.search).get('carrusel');
    const style = calm ? 'quieto' : (asked === 'plano' || asked === 'curvo') ? asked : REEL_STYLE;
    const loop = !calm && vids.length > 2;

    const root = document.createElement('div');
    root.className = 'reel reveal';
    root.dataset.style = style;

    const track = document.createElement('div');
    track.className = 'reel__track';
    track.tabIndex = 0;
    track.setAttribute('role', 'region');
    track.setAttribute('aria-roledescription', en ? 'carousel' : 'carrusel');
    track.setAttribute('aria-label', en ? 'Vertical videos' : 'Videos verticales');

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

    const icon = (d) => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const button = (label, d) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'reel__btn';
      b.setAttribute('aria-label', label);
      b.innerHTML = icon(d);
      return b;
    };
    const prev = button(en ? 'Previous video' : 'Video anterior', 'M15 5l-7 7 7 7');
    const next = button(en ? 'Next video' : 'Video siguiente', 'M9 5l7 7-7 7');
    const pause = button(en ? 'Pause the carousel' : 'Pausar el carrusel', 'M9 5v14M15 5v14');
    pause.setAttribute('aria-pressed', 'false');

    const controls = document.createElement('div');
    controls.className = 'reel__controls';
    controls.append(prev);
    if (!calm) controls.append(pause);
    controls.append(next);
    root.append(track, controls);

    // Arranca cuando la tira ya está en la página y tiene medidas
    const start = () => {
      const step = () => cards[0].offsetWidth + parseFloat(getComputedStyle(track).columnGap || 0);

      if (calm) {
        prev.addEventListener('click', () => track.scrollBy({ left: -step() }));
        next.addEventListener('click', () => track.scrollBy({ left: step() }));
        return;
      }

      const SPEED = 28; // píxeles por segundo
      const setWidth = () => (loop ? track.scrollWidth / copies : 0);
      if (loop) track.scrollLeft = setWidth();
      let pos = track.scrollLeft;
      let target = null;
      let stopped = false; // botón de pausa
      let hover = false;
      let focus = false;
      let visible = false;
      let holdUntil = 0;
      let playing = false;
      let drag = null;
      let moved = false;
      let shown = null;

      const hold = (ms) => { holdUntil = performance.now() + ms; };

      const go = (dir) => {
        target = (target ?? pos) + dir * step();
        hold(4000);
      };
      prev.addEventListener('click', () => go(-1));
      next.addEventListener('click', () => go(1));
      pause.addEventListener('click', () => {
        stopped = !stopped;
        pause.setAttribute('aria-pressed', String(stopped));
        pause.setAttribute('aria-label', stopped ? (en ? 'Play the carousel' : 'Reanudar el carrusel') : (en ? 'Pause the carousel' : 'Pausar el carrusel'));
        pause.innerHTML = icon(stopped ? 'M8 5l11 7-11 7z' : 'M9 5v14M15 5v14');
      });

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

      // Curvo: cada tarjeta gira según qué tan lejos está del centro
      const bend = () => {
        if (style !== 'curvo' || shown === pos) return;
        shown = pos;
        const half = track.clientWidth / 2;
        cards.forEach((item) => {
          const d = Math.max(-1.4, Math.min(1.4, (item.offsetLeft + item.offsetWidth / 2 - pos - half) / half));
          item.style.transform = 'perspective(1000px) rotateY(' + (-d * 30).toFixed(2) + 'deg) scale(' + (1 + Math.abs(d) * 0.14).toFixed(3) + ')';
        });
      };
      window.addEventListener('resize', () => { shown = null; });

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
        } else if (!stopped && !hover && !focus && !drag && !playing && visible && !document.hidden && now > holdUntil) {
          pos += SPEED * dt / 1000;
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

        bend();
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
      const r = reel(g.items);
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
