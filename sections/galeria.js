// Galería: grilla de imágenes + lightbox accesible con <dialog> nativo
// (trampa de foco y Escape incluidos), flechas de teclado y retorno del foco.
// datos: { rotulo, titulo, intro, imagenes: [{ src, alt, ancho, alto, grande? }] }
import { esc, plantilla } from '../core/util.js';
import { icono } from '../core/iconos.js';
import { cabecera, imagen, seccion } from '../core/bloques.js';

export function render(d, ctx) {
  if (!d?.imagenes?.length) return '';
  const { t, ui, id } = ctx;
  const items = d.imagenes.map((img, i) => `<li class="galeria__item${img.destacada ? ' galeria__item--destacada' : ''}">
      <button type="button" class="galeria__btn" data-i="${i}" aria-label="${esc(plantilla(ui.ampliar, { alt: t(img.alt) }))}">
        ${imagen(img, ctx, { clase: 'galeria__img', sizes: '(min-width: 60em) 33vw, 50vw' })}
      </button>
    </li>`).join('');
  return seccion(
    { id, tipo: 'galeria', etiqueta: d.titulo ? `aria-labelledby="${id}-titulo"` : '' },
    `${cabecera(d, ctx, `${id}-titulo`)}
    <ul class="galeria">${items}</ul>
    <dialog class="visor" aria-label="${esc(ui.galeriaDialogo)}">
      <figure class="visor__figura">
        <img class="visor__img" alt="">
        <figcaption class="visor__pie"><span class="visor__alt"></span> <span class="visor__contador"></span></figcaption>
      </figure>
      <button type="button" class="visor__btn visor__cerrar" data-accion="cerrar" aria-label="${esc(ui.cerrar)}">${icono('cerrar')}</button>
      <button type="button" class="visor__btn visor__prev" data-accion="-1" aria-label="${esc(ui.anterior)}">${icono('izquierda')}</button>
      <button type="button" class="visor__btn visor__next" data-accion="1" aria-label="${esc(ui.siguiente)}">${icono('derecha')}</button>
    </dialog>`,
  );
}

export function montar(el, d, { t, ui }) {
  const visor = el.querySelector('.visor');
  if (!visor?.showModal) return;
  const img = visor.querySelector('.visor__img');
  const alt = visor.querySelector('.visor__alt');
  const contador = visor.querySelector('.visor__contador');
  const total = d.imagenes.length;
  let actual = 0;
  let origen = null;

  const mostrar = (i) => {
    actual = (i + total) % total;
    const datos = d.imagenes[actual];
    img.src = datos.grande || datos.src;
    img.alt = t(datos.alt);
    alt.textContent = t(datos.alt);
    contador.textContent = `(${plantilla(ui.contador, { i: actual + 1, n: total })})`;
  };

  el.querySelectorAll('.galeria__btn').forEach((b) => b.addEventListener('click', () => {
    origen = b;
    mostrar(Number(b.dataset.i));
    visor.showModal();
    visor.querySelector('.visor__cerrar').focus();
  }));
  visor.addEventListener('click', (e) => {
    const accion = e.target.closest('[data-accion]')?.dataset.accion;
    if (accion === 'cerrar' || e.target === visor) visor.close();
    else if (accion) mostrar(actual + Number(accion));
  });
  visor.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') mostrar(actual - 1);
    if (e.key === 'ArrowRight') mostrar(actual + 1);
  });
  visor.addEventListener('close', () => origen?.focus({ preventScroll: true }));
}
