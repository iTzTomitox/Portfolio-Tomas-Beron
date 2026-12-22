// Videos de la sección "Edición y motion" de la página audiovisual (ES y EN).
//
// Para sumar un video, agregá una línea a la lista de abajo con:
//   link:     el link de YouTube (youtu.be/..., youtube.com/watch?v=... o youtube.com/shorts/...)
//   es / en:  el título corto en español y en inglés
//   showreel: true en el showreel, para que vaya arriba y a todo el ancho (opcional)
//   vertical: true si el video es vertical, 9:16 (opcional; los links de /shorts/ ya lo son).
//             Los verticales van juntos en una grilla compacta, debajo del showreel.
//
// Ejemplo:
//   { link: 'https://youtu.be/XXXXXXXXXXX', es: 'Showreel 2026', en: 'Showreel 2026', showreel: true },
//
// Si la lista está vacía, la sección no se muestra.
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

  // Tres grupos: el showreel arriba y grande, los verticales en una grilla
  // compacta de varias columnas y los horizontales en dos columnas.
  const groups = {
    showreel: { cls: 'videos videos--showreel', items: [] },
    vertical: { cls: 'videos videos--vertical', items: [] },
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

  const card = (v) => {
    const title = (en ? v.en : v.es) || v.es || v.en || 'Video';

    const fig = document.createElement('figure');
    fig.className = 'video-item reveal' + (v.showreel ? ' video-item--showreel' : '') + (v.isVertical ? ' video-item--vertical' : '');

    const btn = document.createElement('button');
    btn.className = 'video' + (v.isVertical ? ' video--vertical' : '');
    btn.type = 'button';
    btn.dataset.youtube = v.id;
    btn.setAttribute('aria-label', (en ? 'Play the video ' : 'Reproducir el video ') + title + (en ? ' on YouTube' : ' en YouTube'));

    const img = document.createElement('img');
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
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

  Object.values(groups).forEach((g) => {
    if (!g.items.length) return;
    const wrap = document.createElement('div');
    wrap.className = g.cls;
    g.items.forEach((v) => wrap.append(card(v)));
    list.append(wrap);
  });

  const section = list.closest('section');
  if (section) section.hidden = false;
})();
