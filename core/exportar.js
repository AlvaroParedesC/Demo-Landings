// Exportar HTML estático (opcional): abre la página con ?exportar=1 y se descarga un
// index.html con el contenido y las etiquetas SEO/Open Graph ya escritas.
// Sirve para que WhatsApp, Facebook o LinkedIn muestren la vista previa del enlace,
// porque esos robots no ejecutan JavaScript. main.js sigue agregando la interactividad.

export function exportar({ clave, lang }) {
  const copia = document.documentElement.cloneNode(true);
  copia.querySelector('#app')?.setAttribute('data-prerender', `${clave}|${lang}`);
  copia.querySelectorAll('iframe').forEach((f) => f.remove());
  copia.querySelectorAll('.visor').forEach((v) => v.removeAttribute('open'));
  copia.querySelectorAll('[aria-expanded="true"]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
  const html = `<!doctype html>\n${copia.outerHTML}`;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
  a.download = 'index.html';
  document.body.append(a);
  a.click();
  a.remove();
  console.info('[exportar] index.html descargado. Reemplaza el index.html del sitio publicado por este archivo.');
}
