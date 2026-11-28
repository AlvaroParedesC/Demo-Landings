// Preset de demostración: peluquería canina FICTICIA. Nombres, dirección y personas son inventados.
export default {
  demo: true,

  negocio: {
    nombre: 'Pelusa Spa Canino',
    rubro: { es: 'Peluquería canina', en: 'Dog grooming' },
    eslogan: { es: 'Baño, corte y mimos para tu perro, sin estrés.', en: 'Stress-free baths, cuts and cuddles for your dog.' },
    direccion: 'Calle Ficticia 456',
    comuna: 'Ñuñoa',
    telefono: '+56 9 0000 0002',
    whatsapp: '+56 9 0000 0002',
    email: 'hola@pelusaspa.example',
    redes: { instagram: 'https://instagram.com/', facebook: 'https://facebook.com/', tiktok: 'https://tiktok.com/' },
    schemaTipo: 'LocalBusiness',
    rangoPrecios: '$$',
    url: '',
  },

  tema: {
    estilo: 'claro',
    colores: {
      primario: '#C2410C', // coral quemado
      sobrePrimario: '#FFFFFF',
      secundario: '#0F766E', // teal
      sobreSecundario: '#FFFFFF',
      fondo: '#FFF8F0',
      texto: '#2B2340',
      textoSuave: '#5E5670',
    },
    fuentes: {
      titulo: "'Fredoka', 'Trebuchet MS', sans-serif",
      cuerpo: "'Nunito', system-ui, sans-serif",
      googleFonts: 'family=Fredoka:wght@500;600&family=Nunito:wght@400;600;700',
    },
    pesoTitulo: 600,
    trackingTitulo: '0',
    radio: '22px',
    decoracion: 'burbujas',
    tarjetas: 'sombra',
    titulos: 'normal',
    iconoMarca: 'huella',
  },

  idiomas: ['es', 'en'],

  seo: {
    titulo: { es: 'Pelusa Spa Canino — Peluquería canina en Ñuñoa', en: 'Pelusa Spa Canino — Dog grooming in Ñuñoa' },
    descripcion: {
      es: 'Baño, corte de raza, deslanado y corte de uñas con productos hipoalergénicos. Agenda por WhatsApp.',
      en: 'Baths, breed cuts, de-shedding and nail trims with hypoallergenic products. Book by WhatsApp.',
    },
    imagenOG: 'assets/canina/og.jpg',
  },

  agenda: {
    zonaHoraria: 'America/Santiago',
    horario: {
      lun: null,
      mar: [['09:30', '13:30'], ['15:00', '19:00']],
      mie: [['09:30', '13:30'], ['15:00', '19:00']],
      jue: [['09:30', '13:30'], ['15:00', '19:00']],
      vie: [['09:30', '13:30'], ['15:00', '19:00']],
      sab: [['09:30', '15:00']],
      dom: null,
    },
    diasCerrados: ['2026-12-25', '2027-01-01'],
    bloqueMin: 60,
    margenMin: 120,
    anticipacionDias: 30,
  },

  secciones: [
    {
      tipo: 'hero',
      datos: {
        variante: 'dividido',
        rotulo: { es: 'Peluquería canina en Ñuñoa', en: 'Dog grooming in Ñuñoa' },
        titulo: { es: 'Sale limpio, peinado y feliz', en: 'Clean, fluffy and happy' },
        subtitulo: {
          es: 'Bañamos y cortamos con calma, de a un perro a la vez. Sin jaulas, sin secadores ruidosos y con premio al final.',
          en: 'Calm baths and cuts, one dog at a time. No cages, no loud dryers, and a treat at the end.',
        },
        imagen: {
          src: 'assets/canina/hero.webp',
          srcset: 'assets/canina/hero-800.webp 800w, assets/canina/hero.webp 1400w',
          ancho: 1400, alto: 1050,
          posicion: '50% 30%',
          alt: { es: 'Perro blanco recién peinado con pañuelo celeste y corbata', en: 'Freshly groomed white dog wearing a blue bandana and tie' },
        },
        botones: [
          { texto: { es: 'Agendar baño', en: 'Book a bath' }, href: '#reserva', icono: 'calendario' },
          { texto: { es: 'Escríbenos', en: 'Message us' }, accion: 'whatsapp', mensaje: { es: 'Hola, tengo una consulta sobre mi perro.', en: 'Hi, I have a question about my dog.' } },
        ],
        destacados: [
          { es: 'Productos hipoalergénicos', en: 'Hypoallergenic products' },
          { es: 'Un perro a la vez', en: 'One dog at a time' },
          { es: 'Retiro a domicilio', en: 'Home pickup' },
        ],
      },
    },
    {
      tipo: 'servicios',
      datos: {
        rotulo: { es: 'Servicios', en: 'Services' },
        titulo: { es: 'Un spa a su medida', en: 'A spa that fits them' },
        intro: { es: 'El precio final depende del tamaño y del estado del pelaje. Te lo confirmamos antes de empezar.', en: 'Final price depends on size and coat condition. We confirm it before we start.' },
        items: [
          { icono: 'banera', nombre: { es: 'Baño completo', en: 'Full bath' }, descripcion: { es: 'Shampoo según pelaje, secado suave, oídos y perfume.', en: 'Coat-specific shampoo, gentle dry, ears and fragrance.' }, precioDesde: 15000, duracionMin: 60 },
          { icono: 'tijeras', nombre: { es: 'Baño + corte de raza', en: 'Bath + breed cut' }, descripcion: { es: 'Corte a tijera o máquina según el estándar o a tu gusto.', en: 'Scissor or clipper cut, breed standard or your style.' }, precioDesde: 24000, duracionMin: 120, destacado: true },
          { icono: 'burbujas', nombre: { es: 'Deslanado', en: 'De-shedding' }, descripcion: { es: 'Retira el pelo muerto: menos pelos en tu casa.', en: 'Removes dead undercoat: less hair at home.' }, precioDesde: 18000, duracionMin: 90 },
          { icono: 'huella', nombre: { es: 'Corte de uñas', en: 'Nail trim' }, descripcion: { es: 'Con lima y revisión de almohadillas.', en: 'With filing and paw-pad check.' }, precio: 5000, duracionMin: 15 },
          { icono: 'corazon', nombre: { es: 'Primer baño cachorro', en: 'First puppy bath' }, descripcion: { es: 'Sesión corta para que conozca el agua sin miedo.', en: 'A short session so they meet water without fear.' }, precio: 12000, duracionMin: 45 },
          { icono: 'camion', nombre: { es: 'Retiro y entrega', en: 'Pickup & drop-off' }, descripcion: { es: 'Lo buscamos y lo devolvemos en Ñuñoa y Providencia.', en: 'We pick up and return in Ñuñoa and Providencia.' }, precioDesde: 4000 },
        ],
      },
    },
    {
      tipo: 'galeria',
      datos: {
        rotulo: { es: 'Clientes peludos', en: 'Furry clients' },
        titulo: { es: 'Antes de irse a casa', en: 'Before heading home' },
        imagenes: [
          { src: 'assets/canina/corte.webp', grande: 'assets/canina/corte-grande.webp', ancho: 560, alto: 560, alt: { es: 'Perro blanco pequeño mientras le recortan el pelo con tijera', en: 'Small white dog getting a scissor trim' } },
          { src: 'assets/canina/amigos.webp', grande: 'assets/canina/amigos-grande.webp', ancho: 560, alto: 560, alt: { es: 'Dos perros sentados frente a flores amarillas', en: 'Two dogs sitting in front of yellow flowers' } },
          { src: 'assets/canina/pasto.webp', grande: 'assets/canina/pasto-grande.webp', ancho: 560, alto: 560, alt: { es: 'Cocker dorado acostado de espaldas en el pasto', en: 'Golden cocker lying on its back in the grass' } },
          { src: 'assets/canina/flor.webp', grande: 'assets/canina/flor-grande.webp', ancho: 560, alto: 560, alt: { es: 'Golden retriever con una flor rosada en el hocico', en: 'Golden retriever holding a pink flower' } },
          { src: 'assets/canina/paseo.webp', grande: 'assets/canina/paseo-grande.webp', ancho: 560, alto: 560, alt: { es: 'Dos perros corriendo por un camino de tierra al atardecer', en: 'Two dogs running down a dirt road at sunset' } },
          { src: 'assets/canina/retrato.webp', grande: 'assets/canina/retrato-grande.webp', ancho: 560, alto: 560, alt: { es: 'Retrato de un perro tricolor sobre fondo rosado', en: 'Portrait of a tricolor dog on a pink background' } },
        ],
      },
    },
    {
      // Ejemplo de sección desactivada: no se renderiza ni aparece en el menú.
      tipo: 'equipo',
      activo: false,
      datos: { titulo: { es: 'Equipo', en: 'Team' }, personas: [{ nombre: 'Camila Inventada', rol: { es: 'Groomer', en: 'Groomer' } }] },
    },
    {
      tipo: 'testimonios',
      datos: {
        rotulo: { es: 'Opiniones', en: 'Reviews' },
        titulo: { es: 'Colas que se mueven', en: 'Wagging tails' },
        items: [
          { estrellas: 5, autor: 'Dueña de ejemplo', detalle: { es: 'Poodle toy', en: 'Toy poodle' }, texto: { es: 'Mi perrita es miedosa y volvió tranquila. Me mandaron fotos durante el baño.', en: 'My dog is anxious and came back calm. They sent me photos during the bath.' } },
          { estrellas: 5, autor: 'Dueño de ejemplo', detalle: { es: 'Golden retriever', en: 'Golden retriever' }, texto: { es: 'El deslanado es otro nivel. Por fin no hay pelos en el sillón.', en: 'The de-shedding is next level. Finally no hair on the couch.' } },
          { estrellas: 5, autor: 'Dueña de ejemplo', detalle: { es: 'Schnauzer', en: 'Schnauzer' }, texto: { es: 'Corte de raza perfecto y el retiro a domicilio me salva la semana.', en: 'Perfect breed cut and the home pickup saves my week.' } },
        ],
      },
    },
    {
      tipo: 'reserva',
      id: 'reserva',
      datos: {
        rotulo: { es: 'Agenda', en: 'Booking' },
        titulo: { es: 'Reserva su hora', en: 'Book their slot' },
        intro: { es: 'Cuéntanos de tu perro y te confirmamos por WhatsApp el precio y la hora.', en: 'Tell us about your dog and we will confirm price and time on WhatsApp.' },
        salida: 'whatsapp',
        boton: { es: 'Enviar por WhatsApp', en: 'Send via WhatsApp' },
        campos: [
          { id: 'nombre', tipo: 'texto', label: { es: 'Tu nombre', en: 'Your name' }, requerido: true, min: 2 },
          { id: 'telefono', tipo: 'telefono', label: { es: 'Teléfono', en: 'Phone' }, requerido: true, placeholder: '+56 9 1234 5678' },
          { id: 'mascota', tipo: 'texto', label: { es: 'Nombre y raza del perro', en: "Dog's name and breed" }, requerido: true, placeholder: { es: 'Ej: Toby, schnauzer', en: 'E.g. Toby, schnauzer' }, autocompletar: 'off' },
          {
            id: 'tamano', tipo: 'select', label: { es: 'Tamaño', en: 'Size' }, requerido: true,
            opciones: [
              { valor: 'Pequeño (hasta 10 kg)', texto: { es: 'Pequeño (hasta 10 kg)', en: 'Small (up to 10 kg)' } },
              { valor: 'Mediano (10–25 kg)', texto: { es: 'Mediano (10–25 kg)', en: 'Medium (10–25 kg)' } },
              { valor: 'Grande (más de 25 kg)', texto: { es: 'Grande (más de 25 kg)', en: 'Large (over 25 kg)' } },
            ],
          },
          { id: 'servicio', tipo: 'select', label: { es: 'Servicio', en: 'Service' }, opciones: 'servicios', requerido: true, ancho: 'completo' },
          { id: 'fecha', tipo: 'fecha', label: { es: 'Fecha', en: 'Date' }, requerido: true },
          { id: 'hora', tipo: 'hora', label: { es: 'Hora de llegada', en: 'Drop-off time' }, requerido: true },
          { id: 'comentario', tipo: 'textarea', label: { es: '¿Algo que debamos saber?', en: 'Anything we should know?' }, placeholder: { es: 'Alergias, nervios, si muerde al cortar uñas…', en: 'Allergies, nerves, nail-trim issues…' } },
        ],
        privacidad: { es: 'Usamos tus datos solo para coordinar la visita.', en: 'We only use your details to arrange the visit.' },
      },
    },
    {
      tipo: 'horario',
      datos: {
        rotulo: { es: 'Dónde estamos', en: 'Where we are' },
        titulo: { es: 'Horario y ubicación', en: 'Hours & location' },
        nota: { es: 'Cerramos a la hora de almuerzo para que los perros también descansen.', en: 'We close at lunchtime so the dogs can rest too.' },
        mapa: { consulta: 'Ñuñoa, Santiago, Chile' },
      },
    },
    {
      tipo: 'faq',
      datos: {
        rotulo: { es: 'Dudas', en: 'FAQ' },
        titulo: { es: 'Preguntas frecuentes', en: 'Frequently asked questions' },
        abrirPrimera: true,
        items: [
          { pregunta: { es: '¿Cuánto se demora?', en: 'How long does it take?' }, respuesta: { es: 'Entre 1 y 3 horas según tamaño y servicio. Te avisamos por WhatsApp cuando esté listo.', en: 'Between 1 and 3 hours depending on size and service. We message you when ready.' } },
          { pregunta: { es: '¿Necesita vacunas al día?', en: 'Do vaccines need to be up to date?' }, respuesta: { es: 'Sí, pedimos antirrábica y óctuple vigentes.', en: 'Yes, we require current rabies and core vaccines.' } },
          { pregunta: { es: '¿Atienden gatos?', en: 'Do you groom cats?' }, respuesta: { es: 'Por ahora solo perros.', en: 'Dogs only for now.' } },
          { pregunta: { es: '¿Puedo quedarme mientras lo bañan?', en: 'Can I stay during the bath?' }, respuesta: { es: 'Preferimos que no: la mayoría se calma más rápido sin su humano a la vista.', en: 'We prefer not: most dogs calm down faster without their human in sight.' } },
        ],
      },
    },
    {
      tipo: 'cta',
      datos: {
        titulo: { es: '¿Le toca baño?', en: 'Bath time?' },
        texto: { es: 'Quedan pocas horas esta semana. Escríbenos y lo agendamos.', en: 'Few slots left this week. Message us and we will book it.' },
        botones: [
          { texto: { es: 'Escribir por WhatsApp', en: 'Message on WhatsApp' }, accion: 'whatsapp', mensaje: { es: 'Hola, quiero agendar un baño para mi perro.', en: 'Hi, I would like to book a bath for my dog.' } },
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
