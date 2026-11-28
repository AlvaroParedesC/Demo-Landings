// SEO generado desde la config: <title>, meta description, Open Graph, Twitter y JSON-LD.
// Todas las operaciones son "upsert" (crean o actualizan), así se pueden repetir sin duplicar.

import { CLAVES_DIA } from './util.js';

const DIAS_SCHEMA = { lun: 'Monday', mar: 'Tuesday', mie: 'Wednesday', jue: 'Thursday', vie: 'Friday', sab: 'Saturday', dom: 'Sunday' };

function meta(attr, clave, valor) {
  let m = document.head.querySelector(`meta[${attr}="${clave}"]`);
  if (!valor) { m?.remove(); return; }
  if (!m) { m = document.createElement('meta'); m.setAttribute(attr, clave); document.head.append(m); }
  m.setAttribute('content', valor);
}

function link(rel, href) {
  let l = document.head.querySelector(`link[rel="${rel}"]`);
  if (!href) { l?.remove(); return; }
  if (!l) { l = document.createElement('link'); l.rel = rel; document.head.append(l); }
  l.href = href;
}

function jsonLd(id, datos) {
  let s = document.getElementById(id);
  if (!datos) { s?.remove(); return; }
  if (!s) { s = document.createElement('script'); s.type = 'application/ld+json'; s.id = id; document.head.append(s); }
  s.textContent = JSON.stringify(datos);
}

const absoluta = (url, base) => {
  if (!url) return '';
  try { return new URL(url, base || location.href).href; } catch { return url; }
};

export function aplicarSEO(cfg, { t, lang }) {
  const n = cfg.negocio;
  const seo = cfg.seo || {};
  const titulo = t(seo.titulo) || `${n.nombre} — ${t(n.eslogan)}`;
  const descripcion = t(seo.descripcion) || t(n.eslogan);
  const url = n.url || location.href.split('#')[0];
  const imagen = absoluta(seo.imagenOG || cfg.secciones.find((s) => s.tipo === 'hero')?.datos?.imagen?.src, n.url);

  document.title = titulo;
  document.documentElement.lang = lang === 'es' ? 'es-CL' : lang;
  meta('name', 'description', descripcion);
  meta('name', 'robots', seo.noindex ? 'noindex, nofollow' : '');
  link('canonical', n.url || '');
  if (seo.favicon) { link('icon', seo.favicon); document.head.querySelector('link[rel="icon"]').dataset.propio = '1'; }

  meta('property', 'og:type', 'website');
  meta('property', 'og:title', titulo);
  meta('property', 'og:description', descripcion);
  meta('property', 'og:url', url);
  meta('property', 'og:site_name', n.nombre);
  meta('property', 'og:locale', lang === 'es' ? 'es_CL' : 'en_US');
  meta('property', 'og:image', imagen);
  meta('name', 'twitter:card', imagen ? 'summary_large_image' : 'summary');

  jsonLd('ld-negocio', negocioSchema(cfg, { t, url, imagen, descripcion }));
  jsonLd('ld-faq', faqSchema(cfg, t));
}

function negocioSchema(cfg, { t, url, imagen, descripcion }) {
  const n = cfg.negocio;
  const horario = cfg.agenda?.horario || {};
  const especificacion = CLAVES_DIA.flatMap((d) =>
    (horario[d] || []).map(([abre, cierra]) => ({
      '@type': 'OpeningHoursSpecification', dayOfWeek: DIAS_SCHEMA[d], opens: abre, closes: cierra,
    })),
  );
  const servicios = cfg.secciones.find((s) => s.tipo === 'servicios' && s.activo !== false)?.datos?.items || [];
  return {
    '@context': 'https://schema.org',
    '@type': n.schemaTipo || 'LocalBusiness',
    name: n.nombre,
    description: descripcion,
    url,
    image: imagen || undefined,
    logo: n.logo ? absoluta(n.logo, n.url) : undefined,
    telephone: n.telefono,
    email: n.email,
    priceRange: n.rangoPrecios,
    address: {
      '@type': 'PostalAddress',
      streetAddress: n.direccion,
      addressLocality: n.comuna,
      addressRegion: n.region || 'Región Metropolitana',
      addressCountry: 'CL',
    },
    geo: n.geo ? { '@type': 'GeoCoordinates', latitude: n.geo.lat, longitude: n.geo.lng } : undefined,
    sameAs: Object.values(n.redes || {}).filter(Boolean),
    openingHoursSpecification: especificacion.length ? especificacion : undefined,
    makesOffer: servicios.length
      ? servicios.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: t(s.nombre) },
          ...(s.precioDesde || s.precio
            ? { priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'CLP', ...(s.precio ? { price: s.precio } : { minPrice: s.precioDesde }) } }
            : {}),
        }))
      : undefined,
  };
}

function faqSchema(cfg, t) {
  const faq = cfg.secciones.find((s) => s.tipo === 'faq' && s.activo !== false)?.datos?.items;
  if (!faq?.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((p) => ({
      '@type': 'Question', name: t(p.pregunta),
      acceptedAnswer: { '@type': 'Answer', text: t(p.respuesta) },
    })),
  };
}
