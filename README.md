<h1 align="center">Hi 👋, I'm Tomas Beron</h1>
<h3 align="center">I am passionate about audiovisual arts, user interface and user experience.</h3>

- 🔭 I’m currently working on [PortFolio Tomas Beron](https://itztomitox.github.io/Portfolio-Tomas-Beron/)

- 🌱 I’m currently learning **UX/UI and Audiovisual producer**

- 👨‍💻 All of my projects are available at [https://www.behance.net/tomasberon](https://www.behance.net/tomasberon)

- 💬 Ask me about **Figma, Premiere Pro,**

- 📫 How to reach me **tomasnahuel2004@outlook.com**

- 📄 Know about my experiences [https://www.linkedin.com/in/tomas-beron/details/education/](https://www.linkedin.com/in/tomas-beron/details/education/)

<h3 align="left">Connect with me:</h3>
<p align="left">
<a href="https://www.linkedin.com/in/tomas-beron/" target="blank"><img align="center" src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/linked-in-alt.svg" alt="https://www.linkedin.com/in/tomas-beron/" height="30" width="40" /></a>
<a href="https://www.instagram.com/tomix_visuals/" target="blank"><img align="center" src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/instagram.svg" alt="https://www.instagram.com/tomix_visuals/" height="30" width="40" /></a>
<a href="https://www.behance.net/tomasberon" target="blank"><img align="center" src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/behance.svg" alt="https://www.behance.net/tomasberon" height="30" width="40" /></a>
<a href="https://discord.gg/itz_tomitox" target="blank"><img align="center" src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/discord.svg" alt="itz_tomitox" height="30" width="40" /></a>
</p>

<h3 align="left">Languages and Tools:</h3>
<p align="left"> <a href="https://www.blender.org/" target="_blank" rel="noreferrer"> <img src="https://download.blender.org/branding/community/blender_community_badge_white.svg" alt="blender" width="40" height="40"/> </a> <a href="https://getbootstrap.com" target="_blank" rel="noreferrer"> <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/bootstrap/bootstrap-plain-wordmark.svg" alt="bootstrap" width="40" height="40"/> </a> <a href="https://www.w3schools.com/css/" target="_blank" rel="noreferrer"> <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original-wordmark.svg" alt="css3" width="40" height="40"/> </a> <a href="https://www.figma.com/" target="_blank" rel="noreferrer"> <img src="https://www.vectorlogo.zone/logos/figma/figma-icon.svg" alt="figma" width="40" height="40"/> </a> <a href="https://git-scm.com/" target="_blank" rel="noreferrer"> <img src="https://www.vectorlogo.zone/logos/git-scm/git-scm-icon.svg" alt="git" width="40" height="40"/> </a> <a href="https://www.w3.org/html/" target="_blank" rel="noreferrer"> <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original-wordmark.svg" alt="html5" width="40" height="40"/> </a> <a href="https://www.adobe.com/in/products/illustrator.html" target="_blank" rel="noreferrer"> <img src="https://www.vectorlogo.zone/logos/adobe_illustrator/adobe_illustrator-icon.svg" alt="illustrator" width="40" height="40"/> </a> <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank" rel="noreferrer"> <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" alt="javascript" width="40" height="40"/> </a> <a href="https://www.photoshop.com/en" target="_blank" rel="noreferrer"> <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/photoshop/photoshop-line.svg" alt="photoshop" width="40" height="40"/> </a> <a href="https://www.ruby-lang.org/en/" target="_blank" rel="noreferrer"> <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/ruby/ruby-original.svg" alt="ruby" width="40" height="40"/> </a> </p>


---

## Sobre este sitio

Portfolio estático publicado en Vercel (https://portfolio-tomas-beron.vercel.app): HTML, Sass y JavaScript sin frameworks.

```
index.html              Portada
en/                     Versión en inglés de todas las páginas (botón EN / ES en la navegación)
pages/                  Trabajos, áreas (UX/UI, audiovisual, web, gráfico) y contacto
404.html                Página de error
scss/                   Estilos fuente (tokens, base, componentes y páginas)
css/styles.css          CSS compilado (es el que carga el sitio)
script/main.js          Tema claro/oscuro, menú móvil, animaciones y video diferido
script/videos.js        Lista de videos de la sección "Edición y motion"
script/formulario.js    Envío del formulario de contacto con EmailJS
assets/img/             Imágenes optimizadas en WebP (varios tamaños)
assets/icons/sprite.svg Íconos de herramientas y redes
sitemap.xml, robots.txt SEO
```

### Editar estilos

El sitio se publica tal cual (sin paso de build en Vercel), así que después de editar `scss/` hay que compilar y commitear `css/styles.css`.

```bash
npm install
npm run css:watch   # recompila css/styles.css mientras editás scss/
npm run css         # versión final minificada
```

### Agregar una imagen

Exportala en WebP (ancho de 800 px y 1600 px, por ejemplo `mi-proyecto-800.webp` y `mi-proyecto-1600.webp`) en `assets/img/` y usala con `srcset`, `width`, `height`, `alt` y `loading="lazy"`, como el resto de las imágenes.

### Agregar un video

Los videos de la sección "Edición y motion" (página audiovisual, en español y en inglés) salen de la lista `VIDEOS` al principio de `script/videos.js`. Para sumar uno, agregá una línea con el link de YouTube y el título en los dos idiomas:

```js
{ link: 'https://youtu.be/XXXXXXXXXXX', es: 'Showreel 2026', en: 'Showreel 2026', showreel: true },
```

`showreel: true` lo pone arriba y a todo el ancho, y `vertical: true` lo muestra en 9:16 (los links de `/shorts/` ya se toman como verticales). Los verticales van juntos en un carrusel que sale de los dos bordes de la pantalla, se mueve solo, da la vuelta sin fin y se puede arrastrar, deslizar o mover con las flechas; se frena al pasar el mouse, al reproducir un video o con el botón de pausa, y queda quieto si el sistema tiene activado "reducir movimiento". Tiene dos estilos, `curvo` (en arco) y `plano`, que se eligen en `REEL_STYLE` al principio de `script/videos.js`; para compararlos sin tocar nada, agregá `?carrusel=plano` o `?carrusel=curvo` a la dirección. Los horizontales van en dos columnas debajo. Las miniaturas se cargan en la mejor calidad que tenga YouTube. El reproductor de YouTube se carga recién cuando se hace clic. Si la lista está vacía, la sección no aparece.

### Al publicar una página nueva

Agregala a `sitemap.xml` y dale su propio `<title>`, `meta description`, `canonical` y etiquetas Open Graph.

### Versión en inglés

Cada página tiene su par en `en/` con el mismo nombre (por ejemplo `pages/contacto.html` y `en/pages/contacto.html`). Ambas versiones se enlazan entre sí con `hreflang` y aparecen en `sitemap.xml`. Si cambiás un texto en español, actualizá también su página en inglés.
