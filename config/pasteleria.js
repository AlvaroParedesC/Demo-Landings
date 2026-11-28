// Preset de demostración: pastelería FICTICIA. Nombres, dirección y personas son inventados.
export default {
  demo: true,

  negocio: {
    nombre: 'Dulce Almendra',
    rubro: { es: 'Pastelería', en: 'Pastry shop' },
    eslogan: { es: 'Tortas y pastelería de autor, hechas a mano cada mañana.', en: 'Handmade cakes and pastries, baked fresh every morning.' },
    direccion: 'Av. Imaginaria 1010',
    comuna: 'La Reina',
    telefono: '+56 9 0000 0004',
    whatsapp: '+56 9 0000 0004',
    email: 'pedidos@dulcealmendra.example',
    redes: { instagram: 'https://instagram.com/', facebook: '', tiktok: 'https://tiktok.com/' },
    schemaTipo: 'Bakery',
    rangoPrecios: '$$',
    url: '',
  },

  tema: {
    estilo: 'claro',
    colores: {
      primario: '#A23B55', // frambuesa
      sobrePrimario: '#FFFFFF',
      secundario: '#5F6F3A', // pistacho
      sobreSecundario: '#FFFFFF',
      fondo: '#FDF4F1',
      superficie: '#F8E7E1',
      texto: '#3B2420',
      textoSuave: '#6E5650',
    },
    fuentes: {
      titulo: "'Fraunces', Georgia, serif",
      cuerpo: "'DM Sans', system-ui, sans-serif",
      googleFonts: 'family=Fraunces:opsz,wght@9..144,500;9..144,600&family=DM+Sans:wght@400;500;700',
    },
    pesoTitulo: 500,
    trackingTitulo: '-0.02em',
    radio: '14px',
    decoracion: 'ondas',
    tarjetas: 'borde',
    titulos: 'normal',
    iconoMarca: 'cupcake',
  },

  idiomas: ['es', 'en'],

  seo: {
    titulo: { es: 'Dulce Almendra — Pastelería artesanal en La Reina', en: 'Dulce Almendra — Artisan pastry shop in La Reina' },
    descripcion: {
      es: 'Tortas por encargo, kuchen, croissants y galletas hechas a mano. Encarga la tuya con 2 días de anticipación.',
      en: 'Custom cakes, kuchen, croissants and handmade cookies. Order yours 2 days ahead.',
    },
    imagenOG: 'assets/pasteleria/og.jpg',
  },

  agenda: {
    zonaHoraria: 'America/Santiago',
    horario: {
      lun: null,
      mar: [['09:00', '19:30']],
      mie: [['09:00', '19:30']],
      jue: [['09:00', '19:30']],
      vie: [['09:00', '20:00']],
      sab: [['09:00', '20:00']],
      dom: [['10:00', '14:00']],
    },
    diasCerrados: ['2026-12-25', '2027-01-01'],
    bloqueMin: 30,
    anticipacionMinDias: 2, // encargos con al menos 2 días
    anticipacionDias: 45,
  },

  secciones: [
    {
      tipo: 'hero',
      datos: {
        variante: 'centrado',
        rotulo: { es: 'Pastelería artesanal · La Reina', en: 'Artisan pastry · La Reina' },
        titulo: { es: 'Tortas que se recuerdan', en: 'Cakes people remember' },
        subtitulo: {
          es: 'Mantequilla de verdad, fruta de temporada y cero premezclas. Encarga tu torta o pasa por un café con croissant.',
          en: 'Real butter, seasonal fruit and no mixes. Order your cake or drop by for coffee and a croissant.',
        },
        imagen: {
          src: 'assets/pasteleria/hero.webp',
          srcset: 'assets/pasteleria/hero-800.webp 800w, assets/pasteleria/hero.webp 1400w',
          ancho: 1400, alto: 1050,
          alt: { es: 'Vitrina con tartas de frambuesa y pasteles de chocolate', en: 'Display case with raspberry tarts and chocolate cakes' },
        },
        botones: [
          { texto: { es: 'Encargar una torta', en: 'Order a cake' }, href: '#reserva', icono: 'torta' },
          { texto: { es: 'Ver la carta', en: 'See the menu' }, href: '#servicios', icono: false },
        ],
      },
    },
    {
      tipo: 'servicios',
      menu: { es: 'Carta', en: 'Menu' },
      datos: {
        rotulo: { es: 'La carta', en: 'The menu' },
        titulo: { es: 'Del horno a tu mesa', en: 'From our oven to your table' },
        intro: { es: 'Las tortas son por encargo. Lo demás lo encuentras en vitrina hasta agotar stock.', en: 'Cakes are made to order. Everything else is in the display case while it lasts.' },
        items: [
          { icono: 'torta', nombre: { es: 'Torta de frambuesa', en: 'Raspberry cake' }, descripcion: { es: 'Bizcocho de almendra, crema pastelera y frambuesas frescas.', en: 'Almond sponge, pastry cream and fresh raspberries.' }, precioDesde: 28000, destacado: true },
          { icono: 'torta', nombre: { es: 'Torta tres leches', en: 'Tres leches cake' }, descripcion: { es: 'La clásica, húmeda y con merengue tostado.', en: 'The classic, moist with toasted meringue.' }, precioDesde: 24000 },
          { icono: 'trigo', nombre: { es: 'Croissant de mantequilla', en: 'Butter croissant' }, descripcion: { es: '27 capas, horneado cada mañana.', en: '27 layers, baked every morning.' }, precio: 2500 },
          { icono: 'galleta', nombre: { es: 'Galletas chocochip (6 un.)', en: 'Choc-chip cookies (6)' }, descripcion: { es: 'Crujientes por fuera, blandas por dentro.', en: 'Crisp outside, soft inside.' }, precio: 6000 },
          { icono: 'cupcake', nombre: { es: 'Caja de 12 mini pasteles', en: 'Box of 12 mini pastries' }, descripcion: { es: 'Surtido para cumpleaños y reuniones.', en: 'Assorted, for birthdays and meetings.' }, precio: 18000 },
          { icono: 'regalo', nombre: { es: 'Mesa dulce para eventos', en: 'Dessert table for events' }, descripcion: { es: 'Cotizamos según número de invitados.', en: 'Quoted by number of guests.' }, precioDesde: 90000 },
        ],
        nota: { es: 'Opciones sin azúcar y sin gluten bajo pedido.', en: 'Sugar-free and gluten-free options on request.' },
      },
    },
    {
      tipo: 'galeria',
      datos: {
        rotulo: { es: 'Vitrina', en: 'Display' },
        titulo: { es: 'Recién salido del horno', en: 'Fresh out of the oven' },
        imagenes: [
          { src: 'assets/pasteleria/vitrina.webp', grande: 'assets/pasteleria/vitrina-grande.webp', ancho: 560, alto: 560, destacada: true, alt: { es: 'Mesón con pasteles, cruffins de chocolate y queque espolvoreado', en: 'Counter with pastries, chocolate cruffins and a dusted cake' } },
          { src: 'assets/pasteleria/croissants.webp', grande: 'assets/pasteleria/croissants-grande.webp', ancho: 560, alto: 560, alt: { es: 'Bandeja de croissants dorados', en: 'Tray of golden croissants' } },
          { src: 'assets/pasteleria/azucar.webp', grande: 'assets/pasteleria/azucar-grande.webp', ancho: 560, alto: 560, alt: { es: 'Croissants espolvoreados con azúcar flor', en: 'Croissants dusted with icing sugar' } },
          { src: 'assets/pasteleria/galletas.webp', grande: 'assets/pasteleria/galletas-grande.webp', ancho: 560, alto: 560, alt: { es: 'Galletas con chips de chocolate en un canasto', en: 'Chocolate chip cookies in a basket' } },
          { src: 'assets/pasteleria/hero-800.webp', grande: 'assets/pasteleria/hero.webp', ancho: 800, alto: 1000, alt: { es: 'Tartas de frambuesa en vitrina', en: 'Raspberry tarts on display' } },
        ],
      },
    },
    {
      tipo: 'equipo',
      datos: {
        rotulo: { es: 'Quiénes somos', en: 'About us' },
        titulo: { es: 'Las manos detrás del horno', en: 'The hands behind the oven' },
        personas: [
          { nombre: 'Isidora Inventada', rol: { es: 'Pastelera y fundadora', en: 'Pastry chef & founder' } },
          { nombre: 'Benjamín Ficción', rol: { es: 'Panadero', en: 'Baker' } },
          { nombre: 'Antonia Muestra', rol: { es: 'Decoración de tortas', en: 'Cake decorating' } },
        ],
      },
    },
    {
      tipo: 'testimonios',
      datos: {
        rotulo: { es: 'Opiniones', en: 'Reviews' },
        titulo: { es: 'Dicho con la boca llena', en: 'Said with a full mouth' },
        items: [
          { estrellas: 5, autor: 'Clienta de ejemplo', detalle: { es: 'Torta de cumpleaños', en: 'Birthday cake' }, texto: { es: 'La torta de frambuesa fue lo primero que se acabó en el cumpleaños.', en: 'The raspberry cake was the first thing gone at the party.' } },
          { estrellas: 5, autor: 'Cliente de ejemplo', detalle: { es: 'Desayuno', en: 'Breakfast' }, texto: { es: 'El mejor croissant que he probado en Santiago, y no exagero.', en: 'The best croissant I have had in Santiago, no exaggeration.' } },
          { estrellas: 5, autor: 'Clienta de ejemplo', detalle: { es: 'Mesa dulce', en: 'Dessert table' }, texto: { es: 'Organizaron la mesa dulce de mi matrimonio. Todo precioso y riquísimo.', en: 'They did the dessert table at my wedding. Beautiful and delicious.' } },
        ],
      },
    },
    {
      tipo: 'reserva',
      id: 'reserva',
      menu: { es: 'Encargos', en: 'Orders' },
      datos: {
        rotulo: { es: 'Encargos', en: 'Orders' },
        titulo: { es: 'Encarga tu torta', en: 'Order your cake' },
        intro: { es: 'Encargos con al menos 2 días de anticipación. Te confirmamos por WhatsApp con el valor final y el abono.', en: 'Orders need at least 2 days notice. We confirm the final price and deposit on WhatsApp.' },
        salida: 'whatsapp',
        saludo: { es: 'Hola {negocio}, quiero hacer un encargo:', en: 'Hi {negocio}, I would like to place an order:' },
        boton: { es: 'Enviar encargo por WhatsApp', en: 'Send order via WhatsApp' },
        campos: [
          { id: 'nombre', tipo: 'texto', label: { es: 'Nombre', en: 'Name' }, requerido: true, min: 2 },
          { id: 'telefono', tipo: 'telefono', label: { es: 'Teléfono', en: 'Phone' }, requerido: true, placeholder: '+56 9 1234 5678' },
          { id: 'producto', tipo: 'select', label: { es: 'Producto', en: 'Product' }, opciones: 'servicios', requerido: true },
          {
            id: 'porciones', tipo: 'select', label: { es: 'Porciones', en: 'Servings' },
            opciones: ['10', '15', '20', '30', { valor: 'Más de 30', texto: { es: 'Más de 30', en: 'More than 30' } }],
          },
          { id: 'fecha', tipo: 'fecha', label: { es: 'Fecha de retiro', en: 'Pickup date' }, requerido: true },
          { id: 'hora', tipo: 'hora', label: { es: 'Hora de retiro', en: 'Pickup time' }, requerido: true },
          { id: 'dedicatoria', tipo: 'textarea', label: { es: 'Dedicatoria o detalles', en: 'Message or details' }, placeholder: { es: 'Ej: "Feliz cumpleaños, Sofía", sin nueces…', en: 'E.g. "Happy birthday, Sofía", no nuts…' } },
        ],
        privacidad: { es: 'Usamos tus datos solo para coordinar tu encargo.', en: 'We only use your details to arrange your order.' },
      },
    },
    {
      tipo: 'horario',
      datos: {
        rotulo: { es: 'Visítanos', en: 'Visit us' },
        titulo: { es: 'Horario y ubicación', en: 'Hours & location' },
        nota: { es: 'Domingo solo vitrina, sin retiro de encargos grandes.', en: 'Sundays: display case only, no large order pickups.' },
        mapa: { consulta: 'La Reina, Santiago, Chile' },
      },
    },
    {
      tipo: 'faq',
      datos: {
        rotulo: { es: 'Dudas', en: 'FAQ' },
        titulo: { es: 'Preguntas frecuentes', en: 'Frequently asked questions' },
        items: [
          { pregunta: { es: '¿Con cuánta anticipación debo encargar?', en: 'How far ahead should I order?' }, respuesta: { es: 'Mínimo 2 días. Para eventos y mesas dulces, idealmente 2 semanas.', en: 'At least 2 days. For events and dessert tables, ideally 2 weeks.' } },
          { pregunta: { es: '¿Hacen despacho?', en: 'Do you deliver?' }, respuesta: { es: 'Sí, en La Reina, Ñuñoa y Providencia con costo según distancia.', en: 'Yes, in La Reina, Ñuñoa and Providencia, priced by distance.' } },
          { pregunta: { es: '¿Cómo se paga el encargo?', en: 'How do I pay for an order?' }, respuesta: { es: 'Con un abono del 50% por transferencia y el resto al retirar.', en: '50% deposit by bank transfer and the rest at pickup.' } },
          { pregunta: { es: '¿Tienen opciones sin gluten?', en: 'Do you have gluten-free options?' }, respuesta: { es: 'Sí, bajo pedido. Trabajamos en una cocina compartida, así que no es apto para celíacos estrictos.', en: 'Yes, on request. Our kitchen is shared, so it is not safe for strict celiacs.' } },
        ],
      },
    },
    {
      tipo: 'cta',
      datos: {
        titulo: { es: '¿Se viene un cumpleaños?', en: 'Birthday coming up?' },
        texto: { es: 'Encarga hoy y retira fresca el día que la necesitas.', en: 'Order today and pick it up fresh on the day.' },
        botones: [
          { texto: { es: 'Encargar por WhatsApp', en: 'Order on WhatsApp' }, accion: 'whatsapp', mensaje: { es: 'Hola, quiero encargar una torta.', en: 'Hi, I would like to order a cake.' } },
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
