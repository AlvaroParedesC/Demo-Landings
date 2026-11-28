// =============================================================================
//  PLANTILLA DE CLIENTE — punto de partida para cada negocio nuevo
// -----------------------------------------------------------------------------
//  1. Copia este archivo:      config/_plantilla.js  →  config/mi-cliente.js
//  2. Regístralo en config/index.js (import + entrada en rubros) y ponlo como rubroPorDefecto;
//     en index.html deja solo su <link rel="modulepreload" href="config/mi-cliente.js">.
//  3. Completa los campos, cambia las imágenes en assets/mi-cliente/ y listo.
//
//  TEXTOS: cualquier texto visible acepta un string ('Hola') o un objeto por
//  idioma ({ es: 'Hola', en: 'Hello' }). Si solo usas español, basta el string.
//  Si un texto falta en un idioma, se muestra el del idioma principal.
// =============================================================================

export default {
  // true  → franja "Sitio de demostración", selector de rubro y testimonios
  //         rotulados como "Ejemplo".  false → sitio real del cliente.
  demo: false,

  // ---------------------------------------------------------------------------
  //  NEGOCIO: datos de contacto. Se usan en el encabezado, el footer, los
  //  botones de WhatsApp/llamar, el formulario y el SEO (JSON-LD).
  // ---------------------------------------------------------------------------
  negocio: {
    nombre: 'Nombre del Negocio',            // aparece en el logo de texto, título y footer
    rubro: 'Rubro',                           // informativo (ej. 'Barbería')
    eslogan: 'Una frase corta que diga qué hacen y para quién.',
    direccion: 'Calle 123, local 4',          // calle y número
    comuna: 'Comuna',                         // se usa en el mapa y el JSON-LD
    region: 'Región Metropolitana',           // opcional (por defecto RM)
    telefono: '+56 9 1234 5678',              // formato libre; el enlace tel: usa solo los dígitos
    whatsapp: '+56 9 1234 5678',              // número que recibe los mensajes (con código país)
    email: 'contacto@negocio.cl',
    redes: {                                  // deja '' para ocultar una red
      instagram: 'https://instagram.com/usuario',
      facebook: '',
      tiktok: '',
    },
    // Tipo schema.org para Google. LocalBusiness o un subtipo más preciso:
    // HairSalon, BeautySalon, AutoRepair, Bakery, Restaurant, CafeOrCoffeeShop,
    // Dentist, VeterinaryCare, PetStore, Store, HealthAndBeautyBusiness…
    schemaTipo: 'LocalBusiness',
    rangoPrecios: '$$',                       // opcional: $, $$, $$$
    url: 'https://www.negocio.cl/',           // URL final publicada (canonical + Open Graph)
    logo: '',                                 // opcional: 'assets/mi-cliente/logo.svg' (cuadrado)
    geo: null,                                // opcional: { lat: -33.43, lng: -70.61 }
  },

  // ---------------------------------------------------------------------------
  //  TEMA: todo se aplica como variables CSS. Revisa la consola del navegador:
  //  si una combinación de colores no llega a 4.5:1 (WCAG AA) aparece un aviso.
  // ---------------------------------------------------------------------------
  tema: {
    estilo: 'claro',                          // 'claro' | 'oscuro'
    colores: {
      primario: '#2F5D50',                    // botones principales y banda CTA
      sobrePrimario: '#FFFFFF',               // texto sobre el primario (opcional: se calcula)
      secundario: '#8A5A2B',                  // detalles, monogramas del equipo
      sobreSecundario: '#FFFFFF',             // opcional: se calcula
      fondo: '#FBFAF7',                       // fondo de la página
      texto: '#1C1C1A',                       // texto principal
      // Opcionales (si no se indican, se derivan de los anteriores):
      // superficie: '#F2F0EA',               // fondo de secciones alternas y tarjetas
      // textoSuave: '#55534D',               // bajadas y textos secundarios
      // borde: '#DCD9D1',
      // acento: '#2F5D50',                   // color de enlaces/rótulos; se elige solo uno que cumpla AA
    },
    fuentes: {
      titulo: "'Fraunces', Georgia, serif",   // pila CSS con respaldo del sistema
      cuerpo: "'DM Sans', system-ui, sans-serif",
      // Parámetros de Google Fonts (opcional). Déjalo en '' para usar solo fuentes del sistema.
      googleFonts: 'family=Fraunces:opsz,wght@9..144,500&family=DM+Sans:wght@400;700',
    },
    pesoTitulo: 600,                          // grosor de los títulos
    trackingTitulo: '-0.01em',                // espaciado de letras de los títulos
    radio: '10px',                            // radio de bordes (tarjetas, botones, imágenes)
    tarjetas: 'borde',                        // 'borde' | 'sombra' | 'solido' (formularios y horario)
    titulos: 'normal',                        // 'normal' | 'mayusculas'
    iconoMarca: 'brillo',                     // ícono del logo y favicon si no hay logo (ver core/iconos.js)
  },

  // Idiomas disponibles. El primero es el principal. Con más de uno aparece el selector ES/EN.
  idiomas: ['es'],

  // ---------------------------------------------------------------------------
  //  SEO: si se omite, se arma con nombre + eslogan y la imagen del hero.
  // ---------------------------------------------------------------------------
  seo: {
    titulo: 'Nombre del Negocio — Qué hacen en Comuna',   // ~60 caracteres
    descripcion: 'Qué ofrecen, dónde y cómo contactarlos. Entre 120 y 160 caracteres.',
    imagenOG: 'assets/mi-cliente/og.jpg',     // 1200×630 JPG: vista previa en WhatsApp/Facebook
    noindex: false,                           // true para que Google no la indexe (ej. borradores)
    favicon: '',                              // opcional: si se omite se genera con iconoMarca y el color primario
  },

  // ---------------------------------------------------------------------------
  //  AGENDA: alimenta la tabla de horario, el indicador "Abierto ahora",
  //  el JSON-LD y las reglas del formulario (fechas y horas disponibles).
  // ---------------------------------------------------------------------------
  agenda: {
    zonaHoraria: 'America/Santiago',
    horario: {                                // null = cerrado. Varios tramos: [['09:00','13:00'],['15:00','19:00']]
      lun: [['10:00', '19:00']],
      mar: [['10:00', '19:00']],
      mie: [['10:00', '19:00']],
      jue: [['10:00', '19:00']],
      vie: [['10:00', '19:00']],
      sab: [['10:00', '14:00']],
      dom: null,
    },
    diasCerrados: ['2026-12-25', '2027-01-01'], // feriados o vacaciones (AAAA-MM-DD)
    bloqueMin: 30,                            // cada cuántos minutos se ofrece una hora
    margenMin: 60,                            // para hoy: no ofrecer horas antes de ahora + margen
    anticipacionMinDias: 0,                   // días mínimos de anticipación (ej. 2 para encargos)
    anticipacionDias: 30,                     // hasta cuántos días hacia adelante se puede reservar
  },

  // ---------------------------------------------------------------------------
  //  SECCIONES: se muestran en este orden. Para ocultar una: activo: false.
  //  Si una sección no tiene contenido, tampoco se muestra.
  //  Campos comunes: tipo (obligatorio), id (ancla, por defecto = tipo),
  //  activo, menu (texto en el menú; false para no listarla).
  //  En casi todas: datos.titulo y datos.intro. Existe datos.rotulo (texto pequeño sobre el
//  título), pero úsalo solo si aporta información: un rótulo sobre cada título se ve a plantilla.
  // ---------------------------------------------------------------------------
  secciones: [
    {
      tipo: 'hero',
      datos: {
        variante: 'dividido',                 // 'cubre' (foto a sangre) | 'dividido' (texto + foto) | 'centrado'
        titulo: 'La promesa principal en pocas palabras',
        subtitulo: 'Una o dos frases que expliquen por qué elegirlos.',
        imagen: {
          src: 'assets/mi-cliente/hero.webp',               // ~1400×1050, WebP
          srcset: 'assets/mi-cliente/hero-800.webp 800w, assets/mi-cliente/hero.webp 1400w', // opcional
          ancho: 1400, alto: 1050,                          // dimensiones reales (evitan saltos de diseño)
          alt: 'Descripción de la foto para lectores de pantalla',
          posicion: '50% 50%',                              // opcional: punto focal del recorte
        },
        // Hasta 2 botones. accion: 'whatsapp' | 'llamar' | 'email'; o href: '#reserva'
        botones: [
          { texto: 'Reservar', href: '#reserva', icono: 'calendario' },
          { texto: 'Escríbenos', accion: 'whatsapp', mensaje: 'Hola, tengo una consulta.' },
        ],
      },
    },
    {
      tipo: 'servicios',
      datos: {
        // Cómo se muestran los servicios. Elige la que venga del mundo del rubro:
        //   'tarjetas' (genérica) · 'pizarra' (tablero de letras: barberías, cafés)
        //   'placas' (placas de collar: mascotas) · 'orden' (orden de trabajo: talleres, técnicos)
        //   'carta' (carta impresa con blonda: pastelerías, panaderías)
        presentacion: 'tarjetas',
        // orden: { titulo: 'Orden de trabajo', columnas: ['Trabajo', 'Tiempo', 'Valor'], sello: 'Presupuesto sin costo' },
        titulo: 'Servicios y precios',
        intro: 'Bajada opcional.',
        items: [
          // precio: valor fijo · precioDesde: muestra "desde $X" · ambos opcionales (CLP, sin puntos)
          // duracionMin: opcional · icono: ver lista en core/iconos.js · destacado: resalta la tarjeta
          { icono: 'brillo', nombre: 'Servicio 1', descripcion: 'Descripción breve.', precioDesde: 15000, duracionMin: 45 },
          { icono: 'check', nombre: 'Servicio 2', descripcion: 'Descripción breve.', precio: 10000, destacado: true },
        ],
        nota: 'Nota al pie opcional (ej. precios referenciales).',
      },
    },
    {
      tipo: 'galeria',
      datos: {
        titulo: 'Nuestro trabajo',
        imagenes: [
          // src: miniatura cuadrada (~560×560) · grande: versión para el visor (~1200 px de ancho)
          // destacada: ocupa 2×2 en escritorio
          { src: 'assets/mi-cliente/foto1.webp', grande: 'assets/mi-cliente/foto1-grande.webp', ancho: 560, alto: 560, alt: 'Descripción', destacada: true },
          { src: 'assets/mi-cliente/foto2.webp', grande: 'assets/mi-cliente/foto2-grande.webp', ancho: 560, alto: 560, alt: 'Descripción' },
        ],
      },
    },
    {
      tipo: 'equipo',
      activo: false,                          // actívalo si el rubro lo amerita
      datos: {
        titulo: 'Equipo',
        personas: [
          // foto opcional: { src, alt, ancho, alto }. Sin foto se muestra un monograma con las iniciales.
          { nombre: 'Nombre Apellido', rol: 'Cargo', bio: 'Una línea opcional.' },
        ],
      },
    },
    {
      tipo: 'testimonios',
      datos: {
        titulo: 'Lo que dicen',
        // En un sitio real usa solo opiniones verdaderas y con permiso del cliente.
        items: [
          { estrellas: 5, autor: 'Nombre del cliente', detalle: 'Servicio', texto: 'Opinión real.' },
        ],
      },
    },
    {
      tipo: 'reserva',
      id: 'reserva',
      menu: 'Reservar',                       // opcional: texto en menú y botón del encabezado
      datos: {
        titulo: 'Agenda tu hora',
        intro: 'Explica qué pasa al enviar el formulario.',
        salida: 'whatsapp',                   // 'whatsapp' (wa.me con mensaje escrito) | 'mailto'
        whatsapp: '',                         // opcional: otro número distinto al del negocio
        email: '',                            // opcional (mailto): otro correo distinto al del negocio
        asunto: 'Reserva desde la web',       // solo mailto
        saludo: 'Hola {negocio}, quiero reservar:', // primera línea del mensaje
        // mensaje: plantilla completa opcional con {idDelCampo}, ej.
        // 'Hola, soy {nombre}. Quiero {servicio} el {fecha} a las {hora}.'
        boton: 'Enviar por WhatsApp',
        campos: [
          // tipo: 'texto' | 'telefono' | 'email' | 'select' | 'fecha' | 'hora' | 'textarea'
          // requerido, min (caracteres), placeholder, ayuda, ancho: 'completo', autocompletar
          { id: 'nombre', tipo: 'texto', label: 'Nombre', requerido: true, min: 2 },
          { id: 'telefono', tipo: 'telefono', label: 'Teléfono', requerido: true, placeholder: '+56 9 1234 5678' },
          // opciones: 'servicios' toma los ítems de la sección servicios; o un arreglo:
          // ['A', 'B'] o [{ valor: 'A', texto: { es: 'A', en: 'A' } }]
          { id: 'servicio', tipo: 'select', label: 'Servicio', opciones: 'servicios', requerido: true, ancho: 'completo' },
          { id: 'fecha', tipo: 'fecha', label: 'Fecha', requerido: true },  // respeta agenda (cerrados, plazos)
          { id: 'hora', tipo: 'hora', label: 'Hora', requerido: true },     // bloques según horario del día elegido
          { id: 'comentario', tipo: 'textarea', label: 'Comentario' },
        ],
        privacidad: 'Tus datos solo se usan para coordinar tu reserva.',
      },
    },
    {
      tipo: 'horario',                        // la tabla sale de agenda.horario
      datos: {
        titulo: 'Horario y ubicación',
        nota: 'Nota opcional (feriados, estacionamiento…).',
        // El mapa de Google se carga solo al pulsar "Cargar mapa" (más rápido y sin cookies de terceros).
        // consulta: texto a buscar en Google Maps · embedUrl: URL de "Compartir → Insertar mapa"
        // cargarAlInicio: true para mostrarlo sin pulsar
        mapa: { consulta: 'Calle 123, Comuna, Chile' },
      },
    },
    {
      tipo: 'faq',
      datos: {
        titulo: 'Preguntas frecuentes',
        abrirPrimera: false,                  // true deja la primera respuesta abierta
        items: [
          { pregunta: '¿Pregunta frecuente?', respuesta: 'Respuesta clara y corta.' },
        ],
      },
    },
    {
      tipo: 'cta',
      datos: {
        titulo: 'Llamado a la acción final',
        texto: 'Una línea que empuje a contactar.',
        botones: [{ texto: 'Escribir por WhatsApp', accion: 'whatsapp', mensaje: 'Hola, quiero más información.' }],
      },
    },
    {
      tipo: 'footer',
      datos: {
        texto: '',                            // opcional; por defecto el eslogan
        whatsappFlotante: true,               // botón flotante de WhatsApp
        mensajeWhatsApp: 'Hola, vengo desde la web.',
        creditos: '',                         // ej. créditos de fotos
      },
    },
  ],
};
