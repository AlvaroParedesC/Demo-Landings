// Preset de demostración: barbería FICTICIA. Nombres, dirección y personas son inventados.
export default {
  demo: true,

  negocio: {
    nombre: 'Navaja & Roble',
    rubro: { es: 'Barbería', en: 'Barbershop' },
    eslogan: { es: 'Barbería clásica con oficio, sin apuro.', en: 'Classic barbering, done properly.' },
    direccion: 'Av. Ejemplo 123, local 4',
    comuna: 'Providencia',
    telefono: '+56 9 0000 0001',
    whatsapp: '+56 9 0000 0001',
    email: 'hola@navajayroble.example',
    redes: { instagram: 'https://instagram.com/', facebook: '', tiktok: '' },
    schemaTipo: 'HairSalon',
    rangoPrecios: '$$',
    url: '', // URL pública final (para canonical y Open Graph), ej: 'https://navajayroble.cl/'
  },

  tema: {
    estilo: 'oscuro',
    colores: {
      primario: '#D4954A', // latón
      sobrePrimario: '#15120F',
      secundario: '#9E3B33', // burdeo (solo como fondo, no como texto)
      sobreSecundario: '#FFFFFF',
      fondo: '#15120F',
      texto: '#F2EAE0',
      textoSuave: '#BDB2A3',
    },
    fuentes: {
      titulo: "'Oswald', 'Arial Narrow', sans-serif",
      cuerpo: "'Source Sans 3', system-ui, sans-serif",
      googleFonts: 'family=Oswald:wght@500;600&family=Source+Sans+3:wght@400;600;700',
    },
    pesoTitulo: 600,
    trackingTitulo: '0.01em',
    radio: '4px',
    decoracion: 'lineas',
    tarjetas: 'borde',
    titulos: 'mayusculas',
    iconoMarca: 'navaja',
  },

  idiomas: ['es', 'en'],

  seo: {
    titulo: { es: 'Navaja & Roble — Barbería clásica en Providencia', en: 'Navaja & Roble — Classic barbershop in Providencia' },
    descripcion: {
      es: 'Cortes, perfilado de barba y afeitado con navaja y toalla caliente. Reserva tu hora por WhatsApp.',
      en: 'Haircuts, beard trims and hot-towel straight-razor shaves. Book by WhatsApp.',
    },
    imagenOG: 'assets/barberia/og.jpg',
  },

  agenda: {
    zonaHoraria: 'America/Santiago',
    horario: {
      lun: [['12:00', '20:00']],
      mar: [['10:00', '20:00']],
      mie: [['10:00', '20:00']],
      jue: [['10:00', '20:00']],
      vie: [['10:00', '21:00']],
      sab: [['10:00', '18:00']],
      dom: null,
    },
    diasCerrados: ['2026-12-25', '2027-01-01'],
    bloqueMin: 45,
    margenMin: 60,
    anticipacionDias: 21,
  },

  secciones: [
    {
      tipo: 'hero',
      datos: {
        variante: 'cubre',
        rotulo: { es: 'Barbería · Providencia', en: 'Barbershop · Providencia' },
        titulo: { es: 'Corte, barba y conversación', en: 'Cuts, beards and good talk' },
        subtitulo: {
          es: 'Tijera, máquina y navaja como se hace de verdad. Reserva tu hora y llega directo al sillón.',
          en: 'Scissors, clippers and straight razor, done right. Book your slot and go straight to the chair.',
        },
        imagen: {
          src: 'assets/barberia/hero.webp',
          srcset: 'assets/barberia/hero-800.webp 800w, assets/barberia/hero.webp 1400w',
          ancho: 1400, alto: 1050,
          alt: { es: 'Interior de barbería con sillones de cuero y lámparas colgantes', en: 'Barbershop interior with leather chairs and pendant lamps' },
        },
        botones: [
          { texto: { es: 'Reservar hora', en: 'Book now' }, href: '#reserva', icono: 'calendario' },
          { texto: { es: 'Ver precios', en: 'See prices' }, href: '#servicios', icono: false },
        ],
        destacados: [
          { es: 'Toalla caliente incluida', en: 'Hot towel included' },
          { es: 'Pago con tarjeta', en: 'Cards accepted' },
          { es: 'A pasos del metro', en: 'Near the subway' },
        ],
      },
    },
    {
      tipo: 'servicios',
      datos: {
        rotulo: { es: 'Servicios', en: 'Services' },
        titulo: { es: 'Lo que hacemos', en: 'What we do' },
        intro: { es: 'Precios de referencia. El valor final depende del largo y del trabajo.', en: 'Reference prices. Final price depends on length and work.' },
        items: [
          { icono: 'tijeras', nombre: { es: 'Corte clásico', en: 'Classic cut' }, descripcion: { es: 'Tijera y máquina, lavado y peinado con producto.', en: 'Scissors and clippers, wash and styling.' }, precioDesde: 14000, duracionMin: 45 },
          { icono: 'navaja', nombre: { es: 'Afeitado con navaja', en: 'Straight-razor shave' }, descripcion: { es: 'Toalla caliente, espuma tradicional y aceite post afeitado.', en: 'Hot towel, traditional lather and after-shave oil.' }, precio: 12000, duracionMin: 40 },
          { icono: 'bigote', nombre: { es: 'Perfilado de barba', en: 'Beard trim' }, descripcion: { es: 'Forma, rebaje y contorno con navaja.', en: 'Shape, trim and razor line-up.' }, precio: 9000, duracionMin: 30 },
          { icono: 'peine', nombre: { es: 'Corte + barba', en: 'Cut + beard' }, descripcion: { es: 'El combo completo, con toalla caliente.', en: 'The full combo, with hot towel.' }, precioDesde: 21000, duracionMin: 75, destacado: true },
          { icono: 'toalla', nombre: { es: 'Corte infantil', en: 'Kids cut' }, descripcion: { es: 'Para menores de 12 años, con paciencia incluida.', en: 'Under 12, patience included.' }, precio: 11000, duracionMin: 30 },
          { icono: 'brillo', nombre: { es: 'Diseño y degradado', en: 'Fade & design' }, descripcion: { es: 'Fade, líneas y detalles a mano alzada.', en: 'Fades, lines and freehand details.' }, precioDesde: 16000, duracionMin: 60 },
        ],
      },
    },
    {
      tipo: 'galeria',
      datos: {
        rotulo: { es: 'El local', en: 'The shop' },
        titulo: { es: 'Pasa a ver', en: 'Come on in' },
        imagenes: [
          { src: 'assets/barberia/sillones.webp', grande: 'assets/barberia/sillones-grande.webp', ancho: 560, alto: 560, destacada: true, alt: { es: 'Sillones de barbero tapizados frente a espejos iluminados', en: 'Upholstered barber chairs in front of lit mirrors' } },
          { src: 'assets/barberia/tijeras.webp', grande: 'assets/barberia/tijeras-grande.webp', ancho: 560, alto: 560, alt: { es: 'Barbero entresacando el pelo con tijera y peine', en: 'Barber thinning hair with shears and comb' } },
          { src: 'assets/barberia/sillon.webp', grande: 'assets/barberia/sillon-grande.webp', ancho: 560, alto: 560, alt: { es: 'Sillón de barbero cromado en penumbra', en: 'Chrome barber chair in dim light' } },
          { src: 'assets/barberia/salon.webp', grande: 'assets/barberia/salon-grande.webp', ancho: 560, alto: 560, alt: { es: 'Salón con sillones, lavamanos y repisas de productos', en: 'Salon with chairs, sinks and product shelves' } },
          { src: 'assets/barberia/hero-800.webp', grande: 'assets/barberia/hero.webp', ancho: 800, alto: 1000, alt: { es: 'Fila de sillones bajo lámparas colgantes', en: 'Row of chairs under pendant lamps' } },
        ],
      },
    },
    {
      tipo: 'equipo',
      datos: {
        rotulo: { es: 'Equipo', en: 'Team' },
        titulo: { es: 'Manos con oficio', en: 'Skilled hands' },
        personas: [
          { nombre: 'Tomás Ejemplar', rol: { es: 'Barbero fundador', en: 'Founding barber' }, bio: { es: '15 años detrás del sillón.', en: '15 years behind the chair.' } },
          { nombre: 'Rocío Modelo', rol: { es: 'Especialista en fade', en: 'Fade specialist' }, bio: { es: 'Degradados limpios y diseños.', en: 'Clean fades and designs.' } },
          { nombre: 'Matías Prueba', rol: { es: 'Barba y navaja', en: 'Beard & razor' }, bio: { es: 'El afeitado más prolijo del barrio.', en: 'Neatest shave in the area.' } },
          { nombre: 'Javiera Demo', rol: { es: 'Recepción y agenda', en: 'Front desk' }, bio: { es: 'Te ayuda a encontrar hora.', en: 'Helps you find a slot.' } },
        ],
      },
    },
    {
      tipo: 'testimonios',
      datos: {
        rotulo: { es: 'Opiniones', en: 'Reviews' },
        titulo: { es: 'Lo que dicen', en: 'What people say' },
        items: [
          { estrellas: 5, autor: 'Cliente de ejemplo', detalle: { es: 'Corte + barba', en: 'Cut + beard' }, texto: { es: 'Llegué a la hora y me atendieron al tiro. El afeitado con toalla caliente vale cada peso.', en: 'Showed up on time and got seated right away. The hot-towel shave is worth every peso.' } },
          { estrellas: 5, autor: 'Clienta de ejemplo', detalle: { es: 'Corte infantil', en: 'Kids cut' }, texto: { es: 'Mi hijo odiaba cortarse el pelo. Acá salió feliz y con un corte impecable.', en: 'My son hated haircuts. He left happy with a perfect cut.' } },
          { estrellas: 4, autor: 'Cliente de ejemplo', detalle: { es: 'Diseño y degradado', en: 'Fade & design' }, texto: { es: 'Buen ambiente, buena música y un degradado muy parejo. Vuelvo el próximo mes.', en: 'Great vibe, good music and a very even fade. Back next month.' } },
        ],
      },
    },
    {
      tipo: 'reserva',
      id: 'reserva',
      datos: {
        rotulo: { es: 'Reserva', en: 'Booking' },
        titulo: { es: 'Agenda tu hora', en: 'Book your slot' },
        intro: { es: 'Completa el formulario y se abrirá WhatsApp con tu mensaje listo. Te confirmamos en minutos.', en: 'Fill in the form and WhatsApp will open with your message ready. We confirm within minutes.' },
        salida: 'whatsapp',
        boton: { es: 'Reservar por WhatsApp', en: 'Book via WhatsApp' },
        campos: [
          { id: 'nombre', tipo: 'texto', label: { es: 'Nombre', en: 'Name' }, requerido: true, min: 2 },
          { id: 'telefono', tipo: 'telefono', label: { es: 'Teléfono', en: 'Phone' }, requerido: true, placeholder: '+56 9 1234 5678' },
          { id: 'servicio', tipo: 'select', label: { es: 'Servicio', en: 'Service' }, opciones: 'servicios', requerido: true, ancho: 'completo' },
          { id: 'barbero', tipo: 'select', label: { es: 'Barbero', en: 'Barber' }, opciones: [{ valor: 'Cualquiera', texto: { es: 'Cualquiera disponible', en: 'Anyone available' } }, 'Tomás', 'Rocío', 'Matías'], ancho: 'completo' },
          { id: 'fecha', tipo: 'fecha', label: { es: 'Fecha', en: 'Date' }, requerido: true },
          { id: 'hora', tipo: 'hora', label: { es: 'Hora', en: 'Time' }, requerido: true },
          { id: 'comentario', tipo: 'textarea', label: { es: 'Comentario', en: 'Notes' }, placeholder: { es: 'Ej: quiero mantener el largo arriba', en: 'E.g. keep the length on top' } },
        ],
        privacidad: { es: 'Tus datos solo se usan para coordinar tu reserva.', en: 'Your details are only used to arrange your booking.' },
      },
    },
    {
      tipo: 'horario',
      datos: {
        rotulo: { es: 'Visítanos', en: 'Visit us' },
        titulo: { es: 'Horario y ubicación', en: 'Hours & location' },
        nota: { es: 'Festivos: cerrado el 25 de diciembre y el 1 de enero.', en: 'Holidays: closed Dec 25 and Jan 1.' },
        mapa: { consulta: 'Providencia, Santiago, Chile' },
      },
    },
    {
      tipo: 'faq',
      datos: {
        rotulo: { es: 'Dudas', en: 'FAQ' },
        titulo: { es: 'Preguntas frecuentes', en: 'Frequently asked questions' },
        items: [
          { pregunta: { es: '¿Atienden sin reserva?', en: 'Do you take walk-ins?' }, respuesta: { es: 'Sí, si hay un sillón libre. Con reserva te aseguras la hora.', en: 'Yes, if a chair is free. Booking guarantees your slot.' } },
          { pregunta: { es: '¿Qué medios de pago aceptan?', en: 'What payment methods do you accept?' }, respuesta: { es: 'Efectivo, débito, crédito y transferencia.', en: 'Cash, debit, credit card and bank transfer.' } },
          { pregunta: { es: '¿Puedo cambiar o cancelar mi hora?', en: 'Can I change or cancel?' }, respuesta: { es: 'Claro, avísanos por WhatsApp con al menos 3 horas de anticipación.', en: 'Sure, just message us on WhatsApp at least 3 hours before.' } },
          { pregunta: { es: '¿Hay estacionamiento?', en: 'Is there parking?' }, respuesta: { es: 'Hay estacionamientos pagados en la misma cuadra.', en: 'There is paid parking on the same block.' } },
        ],
      },
    },
    {
      tipo: 'cta',
      datos: {
        titulo: { es: '¿Toca corte esta semana?', en: 'Due for a cut this week?' },
        texto: { es: 'Escríbenos y te buscamos un hueco hoy mismo.', en: 'Message us and we will find you a slot today.' },
        botones: [
          { texto: { es: 'Escribir por WhatsApp', en: 'Message on WhatsApp' }, accion: 'whatsapp', mensaje: { es: 'Hola, quiero una hora para esta semana.', en: 'Hi, I would like a slot this week.' } },
          { texto: { es: 'Llamar', en: 'Call' }, accion: 'llamar' },
        ],
      },
    },
    {
      tipo: 'footer',
      datos: {
        whatsappFlotante: true,
        mensajeWhatsApp: { es: 'Hola, vengo desde la web.', en: 'Hi, I found you on your website.' },
        creditos: { es: 'Fotos: Unsplash (ver README).', en: 'Photos: Unsplash (see README).' },
      },
    },
  ],
};
