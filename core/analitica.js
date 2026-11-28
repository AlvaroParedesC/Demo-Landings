// Vercel Web Analytics para HTML estático (sin npm): equivale a inject() de @vercel/analytics.
// Vercel sirve el script en /_vercel/insights/script.js una vez que activas Analytics en el
// dashboard del proyecto. No usa cookies.
//
// Solo se carga en el sitio publicado: en localhost ese archivo no existe y daría un 404.
const SRC = '/_vercel/insights/script.js';
const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\]|.*\.localhost|.*\.test)$/;

export function iniciarAnalitica({ vercel = true } = {}) {
  if (!vercel || LOCAL.test(location.hostname) || location.protocol === 'file:') return;
  if (document.querySelector(`script[src="${SRC}"]`)) return; // ya está (p. ej. HTML exportado)
  // Cola oficial de Vercel: guarda las llamadas a va() hasta que cargue el script.
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  const s = document.createElement('script');
  s.defer = true;
  s.src = SRC;
  document.head.append(s);
}
