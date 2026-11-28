# Landing pyme — plantilla configurable

Landing page de una sola página, mobile-first, que se arma **completa desde un archivo de configuración**.
Sirve como demo de portafolio (4 rubros ficticios) y como base para cada cliente: para un negocio nuevo
basta copiar un preset, editarlo y cambiar las imágenes, sin tocar HTML, CSS ni JS.

- HTML, CSS y JavaScript puros (ES modules). Sin npm, sin dependencias y sin paso de build.
- Tema por variables CSS, textos en ES/EN, secciones ordenables y activables.
- Formulario de reserva con validación accesible que abre **WhatsApp con el mensaje ya escrito** (o el correo).
- SEO generado desde la config: `title`, meta description, Open Graph y JSON-LD (`LocalBusiness` o subtipo + `FAQPage`).
- Accesibilidad WCAG AA: contraste revisado, labels, foco visible, navegación por teclado y lightbox con `<dialog>`.

## Cómo correrlo

Los ES modules no funcionan abriendo `index.html` con doble clic (`file://`): el navegador bloquea
los `import` por seguridad (CORS). Hace falta un servidor local, y Python ya trae uno:

```bash
cd landing-pyme
python3 -m http.server 8000
```

Abre <http://localhost:8000>. Para ver otro rubro: <http://localhost:8000/?rubro=taller>.

**Mientras desarrollas, mejor usa el servidor incluido** (también sin dependencias):

```bash
python3 servidor.py          # http://localhost:8000
```

Hace lo mismo que `http.server`, pero sin caché (después de editar un `.js` no verás módulos
viejos mezclados con nuevos, lo que con `http.server` exige recargar con Cmd/Ctrl+Shift+R) y
con una cola de conexiones más grande: la página pide ~25 módulos en paralelo y `http.server`
solo acepta 5 conexiones en espera, lo que a veces demora la primera carga varios segundos.
Ninguno de los dos problemas ocurre en los hostings de producción.

## Cambiar de preset

| Rubro | Clave | Estilo |
|---|---|---|
| Barbería "Navaja & Roble" | `barberia` | verde botella y latón, Big Shoulders Display + Archivo, precios en pizarra de letras |
| Peluquería canina "Pelusa Spa Canino" | `canina` | azul de tina y amarillo pelota, Shantell Sans + Atkinson Hyperlegible, servicios en placas de collar |
| Taller mecánico "Torque Sur" | `taller` | grafito y azul overol, Encode Sans Expanded, valores en orden de trabajo, solo ES, formulario por correo |
| Pastelería "Dulce Almendra" | `pasteleria` | pistacho y cacao, Bagel Fat One + Lexend, carta con borde de blonda, encargos con 2 días de anticipación |

Cada preset tiene un solo elemento protagonista (la presentación de sus servicios, `datos.presentacion`:
`pizarra`, `placas`, `orden`, `carta` o `tarjetas`) y el resto se mantiene sobrio. Para un cliente nuevo,
elige la presentación que venga del mundo de su rubro.

Hay tres formas de cambiarlo:

- **URL:** `?rubro=canina` (también `?lang=en`).
- **Selector flotante:** aparece abajo a la izquierda cuando la config tiene `demo: true`.
- **Por defecto:** `rubroPorDefecto` en `config/index.js`.

Todos los negocios, direcciones, teléfonos y personas de los presets son **inventados**.

## Crear un cliente nuevo en 5 pasos

1. **Copia la plantilla:** `config/_plantilla.js` → `config/mi-cliente.js`. Viene comentada campo por campo. También puedes partir de un preset del mismo rubro.
2. **Regístralo** en `config/index.js`, deja solo esa entrada y ponla como `rubroPorDefecto`.
   En `index.html`, deja también solo su `<link rel="modulepreload" href="config/mi-cliente.js">`.
   ```js
   import miCliente from './mi-cliente.js';
   export const rubros = {
     'mi-cliente': { etiqueta: { es: 'Mi Cliente' }, config: miCliente },
   };
   export const rubroPorDefecto = 'mi-cliente';
   ```
3. **Completa la config:** datos del negocio, colores, horario, servicios, campos del formulario y FAQ. Pon `demo: false` y la `url` final.
4. **Cambia las imágenes** en `assets/mi-cliente/` (ver tamaños abajo) y ajusta las rutas en la config.
5. **Revisa y publica:** abre la consola del navegador. Si algún color no cumple el contraste AA, aparece un aviso `[tema]`. Luego publica la carpeta (ver más abajo).

### Imágenes recomendadas

| Uso | Tamaño | Formato |
|---|---|---|
| Hero | 1400×1050 + versión 800×1000 para móvil | WebP, calidad ~60 |
| Galería (miniatura) | 560×560 | WebP |
| Galería (visor, `grande`) | ~1200 px de ancho | WebP |
| Open Graph (`seo.imagenOG`) | 1200×630 | **JPG** (mejor soporte en WhatsApp/Facebook) |

Para convertir a WebP sin instalar nada puedes usar <https://squoosh.app> (funciona en el navegador).
Pon `ancho` y `alto` reales en la config: evitan saltos de diseño (CLS). Si un recorte corta una cara,
usa `posicion: '50% 25%'` (punto focal).

## Vista previa en WhatsApp/Facebook (opcional)

El sitio se arma con JavaScript. Google lo ejecuta, pero los robots que generan la vista previa de un
enlace (WhatsApp, Facebook, LinkedIn) **no**. Para que el enlace se vea con título, descripción e imagen:

1. Abre el sitio con `?exportar=1`, por ejemplo `http://localhost:8000/?exportar=1`.
2. Se descarga un `index.html` con el contenido, las metas y el JSON-LD ya escritos.
3. Reemplaza el `index.html` de la carpeta que vas a publicar por ese archivo.

La página sigue funcionando igual: `main.js` detecta el HTML pre-renderizado y solo agrega la
interactividad (menú, formulario, galería). Si cambias la config, vuelve a exportar.

## Publicarlo gratis

Lo que se publica es la carpeta completa (puedes omitir `.tmp/`, `config/_plantilla.js` y los presets que no uses).

- **Vercel** (configurado en este repo): en <https://vercel.com/new> elige *Import Git Repository* y selecciona el repo. Deja *Framework Preset: Other*, sin *Build Command* ni *Output Directory* (es HTML estático) y pulsa *Deploy*. Cada `git push` a `main` vuelve a publicar solo. `vercel.json` agrega cabeceras de seguridad y caché de 7 días para `assets/`, y `.vercelignore` deja fuera los archivos de desarrollo.
  - **Analítica:** en el proyecto de Vercel ve a *Analytics → Enable*. El sitio ya carga el script (`core/analitica.js`, sin npm) solo cuando está publicado; en `localhost` no hace nada. Se desactiva con `analitica = { vercel: false }` en `config/index.js`.

- **Netlify Drop:** entra a <https://app.netlify.com/drop> y arrastra la carpeta. Te da una URL al instante; luego puedes conectar un dominio propio.
- **Cloudflare Pages:** *Workers & Pages → Create → Pages → Upload assets*, sube la carpeta y sin comando de build.
- **GitHub Pages:** sube el repo a GitHub, *Settings → Pages → Deploy from branch → main / (root)*. El archivo `.nojekyll` ya está incluido para que GitHub no ignore archivos.

Después de publicar, completa `negocio.url` con la URL final (canonical y Open Graph) y mide con
Lighthouse (Chrome DevTools → pestaña *Lighthouse* → *Mobile*).

## Estructura

```
index.html          esqueleto mínimo + precarga de módulos
servidor.py         servidor local de desarrollo sin caché (opcional)
styles.css          estilos mobile-first, todo con variables CSS
main.js             motor: carga config → tema → SEO → secciones
core/
  tema.js           config.tema → variables CSS, aviso de contraste, favicon generado
  seo.js            title, description, Open Graph, JSON-LD
  i18n.js           textos de interfaz ES/EN y resolución de textos { es, en }
  demo.js           franja de demo y selector de rubro
  bloques.js        piezas comunes (botones, imágenes, encabezados de sección)
  iconos.js         íconos SVG propios (lista de nombres en el archivo)
  exportar.js       exportación a HTML estático
  util.js           escape HTML, formato CLP, fechas en zona horaria, wa.me
sections/           un módulo por tipo de sección: render(datos, ctx) y montar() opcional
config/
  index.js          registro de configs + número de contacto de la franja demo
  _plantilla.js     plantilla comentada para clientes nuevos
  barberia.js · canina.js · taller.js · pasteleria.js
assets/<rubro>/     imágenes WebP + og.jpg
```

### Tipos de sección

`hero` · `servicios` · `reserva` · `galeria` · `equipo` · `testimonios` · `horario` · `faq` · `cta` · `footer`

Las secciones se muestran en el orden del arreglo `secciones`. `activo: false` oculta una, y una sección
sin contenido tampoco se renderiza ni aparece en el menú. Para crear un tipo nuevo, agrega
`sections/<tipo>.js` con `export function render(datos, ctx)` (y `montar(el, datos, ctx)` si necesita
comportamiento) y regístralo en `TIPOS` dentro de `main.js`.

### Modo demo

Con `demo: true` aparecen la franja superior ("Sitio de demostración — negocio ficticio"), el selector
flotante de rubro y el rótulo "Ejemplo" en los testimonios. Con `demo: false` no aparece nada de eso.
El WhatsApp de la franja se configura en `contactoDemo` (`config/index.js`).

## Créditos de imágenes

Fotos de [Unsplash](https://unsplash.com), bajo la [Licencia Unsplash](https://unsplash.com/license),
que permite uso comercial gratuito y no exige atribución. Igual se incluye la atribución como buena práctica.

| Archivo | Fotógrafo/a | Foto |
|---|---|---|
| `barberia/hero` | Jason Leung | <https://unsplash.com/photos/2seUdPQNy_I> |
| `barberia/sillones` | T (@tanyabarrow) | <https://unsplash.com/photos/fa0DqQ91dWU> |
| `barberia/salon` | Barney Goodman | <https://unsplash.com/photos/AXurvQTtO3Y> |
| `barberia/tijeras` | Gulom Nazarov | <https://unsplash.com/photos/DrG4V5skbMY> |
| `barberia/sillon` | Joshua Lawrence | <https://unsplash.com/photos/dU6eE_j2My8> |
| `canina/hero` | Freya Song | <https://unsplash.com/photos/_SwQCNo5X6E> |
| `canina/corte` | Buddy AN | <https://unsplash.com/photos/LpK2xddrElI> |
| `canina/amigos` | Alvan Nee | <https://unsplash.com/photos/gWNnnzho1ds> |
| `canina/paseo` | Alvan Nee | <https://unsplash.com/photos/T-0EW-SEbsE> |
| `canina/pasto` | Ralu Gal | <https://unsplash.com/photos/G8cB8hY3yvU> |
| `canina/flor` | Celine Sayuri Tagami | <https://unsplash.com/photos/2s6ORaJY6gI> |
| `canina/retrato` | Victor G | <https://unsplash.com/photos/N04FIfHhv_k> |
| `taller/hero` | Jimmy Nilsson Masth | <https://unsplash.com/photos/jL9zfzTVSwY> |
| `taller/llaves` | Isabela Kronemberger | <https://unsplash.com/photos/OegFhZfw6Ok> |
| `taller/manos` | Christian Buehner | <https://unsplash.com/photos/Fd6osyVbtG4> |
| `taller/motor` | Chad Kirchoff | <https://unsplash.com/photos/xe-e69j6-Ds> |
| `taller/revision` | Sasun Bughdaryan | <https://unsplash.com/photos/9gB7APNSquE> |
| `pasteleria/hero` | Ulysse Pointcheval | <https://unsplash.com/photos/1WmlAiYgnoI> |
| `pasteleria/vitrina` | Kirsten Drew | <https://unsplash.com/photos/n49BjsFf5dI> |
| `pasteleria/croissants` | Conor Brown | <https://unsplash.com/photos/sqkXyyj4WdE> |
| `pasteleria/azucar` | Mae Mu | <https://unsplash.com/photos/m9pzwmxm2rk> |
| `pasteleria/galletas` | Mae Mu | <https://unsplash.com/photos/kID9sxbJ3BQ> |

Íconos: SVG propios en `core/iconos.js`. Tipografías: Google Fonts (licencia OFL), opcionales.
