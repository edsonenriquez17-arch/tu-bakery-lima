/* =========================================================
   TU BAKERY (demo) — Datos editables
   Para cambiar precios, textos o productos, edita solo este archivo.
   Fotos: cada producto usa una foto real (campo fb = id de Unsplash).
   Para usar fotos propias, súbelas a assets/img/ y añade al producto
   img: 'assets/img/mi-foto.jpg' — tiene prioridad sobre fb.
   ========================================================= */
window.LB = {
  brand: {
    name: 'Tu Bakery',
    instagram: 'https://www.instagram.com/',  // [Supuesto] reemplazar por el perfil real
    igHandle: '@tubakery.lima',          // [Supuesto] usuario de Instagram que se muestra en la galería
    whatsapp: '51900000000',            // [Supuesto] reemplazar por el número real (código país + número)
    address: 'Lima, Perú',               // [Supuesto] reemplazar por la dirección real
    mapsQuery: 'Panadería Lima',
    currency: 'S/'
  },

  // 0 = domingo … 6 = sábado  ·  [Supuesto] horario de ejemplo
  hours: [
    { d: 0, label: 'Domingo',   open: '08:00', close: '20:00' },
    { d: 1, label: 'Lunes',     open: '07:30', close: '21:00' },
    { d: 2, label: 'Martes',    open: '07:30', close: '21:00' },
    { d: 3, label: 'Miércoles', open: '07:30', close: '21:00' },
    { d: 4, label: 'Jueves',    open: '07:30', close: '21:00' },
    { d: 5, label: 'Viernes',   open: '07:30', close: '22:00' },
    { d: 6, label: 'Sábado',    open: '08:00', close: '22:00' }
  ],

  categories: [
    { id: 'cafe',      name: 'Cafés',          kicker: 'Espresso & leche' },
    { id: 'frio',      name: 'Bebidas frías',  kicker: 'Hielo & antojo' },
    { id: 'panaderia', name: 'Panadería',      kicker: 'Del horno' },
    { id: 'pasteleria',name: 'Pastelería',     kicker: 'Lo dulce' },
    { id: 'brunch',    name: 'Brunch',         kicker: 'Todo el día' }
  ],

  // Opciones de personalización por tipo
  options: {
    hot: [
      { id: 'size', label: 'Tamaño', choices: [{ n: '8 oz', p: 0 }, { n: '12 oz', p: 3 }] },
      { id: 'milk', label: 'Leche', choices: [{ n: 'Entera', p: 0 }, { n: 'Deslactosada', p: 0 }, { n: 'Avena', p: 3 }, { n: 'Almendras', p: 3 }] },
      { id: 'shot', label: 'Extra', choices: [{ n: 'Sin extra', p: 0 }, { n: 'Shot extra', p: 3 }] }
    ],
    cold: [
      { id: 'size', label: 'Tamaño', choices: [{ n: '12 oz', p: 0 }, { n: '16 oz', p: 3 }] },
      { id: 'milk', label: 'Leche', choices: [{ n: 'Entera', p: 0 }, { n: 'Avena', p: 3 }, { n: 'Almendras', p: 3 }] }
    ],
    warm: [
      { id: 'heat', label: 'Servir', choices: [{ n: 'Tibio', p: 0 }, { n: 'Natural', p: 0 }] }
    ]
  },

  // [Supuesto] Carta de ejemplo: reemplazar por la carta real del local.
  // tags: firma · top · nuevo · veg · sg (sin gluten)
  menu: [
    // ---- Cafés
    { id: 'latte-casa', cat: 'cafe', name: 'Latte de la casa', price: 13, opt: 'hot', tags: ['firma'],
      desc: 'Doble espresso de origen peruano y leche texturizada a 60°. Sedoso, dulce, con latte art en cada taza.', notes: 'Cacao · Caramelo · Avellana', fb: 'photo-1541167760496-1628856ab772', pair: ['croissant', 'cinnamon-roll'] },
    { id: 'latte-caramelo', cat: 'cafe', name: 'Latte caramelo salado', price: 15, opt: 'hot', tags: ['top'],
      desc: 'Nuestro latte con caramelo artesanal y un toque de flor de sal de Maras.', notes: 'Toffee · Sal · Crema', fb: 'photo-1509042239860-f550ce710b93', pair: ['croissant-almendras', 'alfajor'] },
    { id: 'cappuccino', cat: 'cafe', name: 'Cappuccino', price: 12, opt: 'hot', tags: [],
      desc: 'Un tercio espresso, un tercio leche, un tercio espuma. El clásico, bien hecho.', notes: 'Equilibrado · Cremoso', fb: 'photo-1572442388796-11668a67e53d', pair: ['pain-chocolat'] },
    { id: 'flat-white', cat: 'cafe', name: 'Flat white', price: 13, opt: 'hot', tags: [],
      desc: 'Doble ristretto con microespuma fina. Más café, menos leche.', notes: 'Intenso · Aterciopelado', fb: 'photo-1577968897966-3d4325b36b61', pair: ['croissant'] },
    { id: 'mocca', cat: 'cafe', name: 'Mocca', price: 15, opt: 'hot', tags: [],
      desc: 'Espresso, chocolate 70% de cacao peruano y leche vaporizada.', notes: 'Chocolate · Vainilla', fb: 'photo-1618576230663-9714aecfb99a', pair: ['torta-chocolate'] },
    { id: 'chai', cat: 'cafe', name: 'Chai latte', price: 14, opt: 'hot', tags: ['nuevo', 'veg'],
      desc: 'Infusión de especias (canela, cardamomo, jengibre) con leche espumada. Pídelo “dirty” con un shot.', notes: 'Especiado · Dulce', fb: 'photo-1555251415-4716d9d0b8af', pair: ['cinnamon-roll'] },
    { id: 'americano', cat: 'cafe', name: 'Americano', price: 9, opt: 'hot', tags: ['veg', 'sg'],
      desc: 'Espresso alargado con agua caliente. Limpio y aromático.', notes: 'Frutal · Limpio', fb: 'photo-1514432324607-a09d9b4aefdd', pair: ['pan-masa-madre'] },

    // ---- Frías
    { id: 'iced-latte', cat: 'frio', name: 'Iced latte', price: 14, opt: 'cold', tags: ['top'],
      desc: 'Espresso sobre hielo y leche fría. Agrégale vainilla o caramelo.', notes: 'Fresco · Suave', fb: 'photo-1461023058943-07fcbe16d735', pair: ['cookie'] },
    { id: 'cold-brew', cat: 'frio', name: 'Cold brew', price: 13, opt: null, tags: ['veg', 'sg'],
      desc: 'Café infusionado 18 horas en frío. Naturalmente dulce, baja acidez.', notes: 'Cítrico · Panela', fb: 'photo-1517701604599-bb29b565090c', pair: ['croissant'] },
    { id: 'matcha', cat: 'frio', name: 'Iced matcha latte', price: 16, opt: 'cold', tags: ['nuevo', 'sg'],
      desc: 'Matcha ceremonial batido a mano sobre leche fría. Verde, cremoso y vibrante.', notes: 'Herbal · Cremoso', fb: 'photo-1515823064-d6e0c04616a7', pair: ['cheesecake'] },
    { id: 'frappe', cat: 'frio', name: 'Frappé cookies & cream', price: 17, opt: 'cold', tags: ['top'],
      desc: 'Frappé de café con galleta triturada, crema batida y salsa de chocolate.', notes: 'Indulgente · Helado', fb: 'photo-1572490122747-3968b75cc699', pair: ['cookie'] },
    { id: 'limonada', cat: 'frio', name: 'Limonada frozen de hierbabuena', price: 12, opt: null, tags: ['veg', 'sg'],
      desc: 'Limón sutil, hierbabuena fresca y hielo frappé. El antídoto del verano limeño.', notes: 'Cítrico · Refrescante', fb: 'photo-1621263764928-df1444c5e859', pair: ['croissant-jyq'] },
    { id: 'smoothie', cat: 'frio', name: 'Smoothie frutos rojos', price: 15, opt: null, tags: ['veg', 'sg'],
      desc: 'Fresa, arándano, plátano y yogurt griego. Sin azúcar añadida.', notes: 'Frutal · Natural', fb: 'photo-1553530666-ba11a7da3888', pair: ['bowl'] },

    // ---- Panadería
    { id: 'croissant', cat: 'panaderia', name: 'Croissant de mantequilla', price: 8, opt: 'warm', tags: ['firma', 'veg'],
      desc: '27 capas de hojaldre con mantequilla francesa. Laminado a mano, horneado cada mañana.', notes: 'Crocante · Mantequilloso', fb: 'photo-1555507036-ab1f4038808a', pair: ['latte-casa', 'cappuccino'] },
    { id: 'pain-chocolat', cat: 'panaderia', name: 'Pain au chocolat', price: 9, opt: 'warm', tags: ['veg'],
      desc: 'Masa de croissant con dos barras de chocolate semiamargo que se funden al morder.', notes: 'Chocolate · Hojaldre', fb: 'photo-1623334044303-241021148842', pair: ['cappuccino'] },
    { id: 'cinnamon-roll', cat: 'panaderia', name: 'Cinnamon roll', price: 10, opt: 'warm', tags: ['top', 'veg'],
      desc: 'Rollo esponjoso de canela con glaseado de queso crema. Pídelo tibio.', notes: 'Canela · Glaseado', fb: 'photo-1509365465985-25d11c17e812', pair: ['chai', 'latte-casa'] },
    { id: 'croissant-almendras', cat: 'panaderia', name: 'Croissant de almendras', price: 12, opt: 'warm', tags: ['veg'],
      desc: 'Rehorneado con crema frangipane y almendras laminadas tostadas.', notes: 'Almendra · Azúcar glass', fb: 'photo-1530610476181-d83430b64dcd', pair: ['latte-caramelo'] },
    { id: 'croissant-jyq', cat: 'panaderia', name: 'Croissant jamón y queso', price: 14, opt: 'warm', tags: [],
      desc: 'Jamón inglés, queso gruyère y bechamel ligera, gratinado al horno.', notes: 'Salado · Gratinado', fb: 'photo-1639667851375-49c6c8c04b1c', pair: ['americano', 'limonada'] },
    { id: 'pan-masa-madre', cat: 'panaderia', name: 'Hogaza de masa madre', price: 18, opt: null, tags: ['veg'],
      desc: 'Fermentación lenta de 36 horas. Corteza crujiente, miga húmeda. Para llevar a casa.', notes: 'Rústico · Ácido suave', fb: 'photo-1509440159596-0249088772ff', pair: ['americano'] },

    // ---- Pastelería
    { id: 'cheesecake', cat: 'pasteleria', name: 'Cheesecake de maracuyá', price: 16, opt: null, tags: ['firma', 'veg'],
      desc: 'Estilo New York, base de galleta y coulis de maracuyá peruano. Ácido y cremoso.', notes: 'Maracuyá · Queso crema', fb: 'photo-1570781148825-b9c37b9531e7', pair: ['americano', 'matcha'] },
    { id: 'torta-chocolate', cat: 'pasteleria', name: 'Torta de chocolate', price: 15, opt: null, tags: ['top', 'veg'],
      desc: 'Bizcocho húmedo de cacao, ganache de chocolate 70% y un toque de flor de sal.', notes: 'Cacao · Húmeda', fb: 'photo-1578985545062-69928b1d9587', pair: ['mocca', 'latte-casa'] },
    { id: 'red-velvet', cat: 'pasteleria', name: 'Red velvet', price: 15, opt: null, tags: ['veg'],
      desc: 'Capas de bizcocho aterciopelado con frosting de queso crema y vainilla.', notes: 'Vainilla · Cacao suave', fb: 'photo-1586788680434-30d324b2d46f', pair: ['cappuccino'] },
    { id: 'tiramisu', cat: 'pasteleria', name: 'Tiramisú', price: 16, opt: null, tags: [],
      desc: 'Bizcotelas bañadas en nuestro espresso, crema de mascarpone y cacao.', notes: 'Café · Mascarpone', fb: 'photo-1571877227200-a0d98ea607e9', pair: ['americano'] },
    { id: 'alfajor', cat: 'pasteleria', name: 'Alfajor de maicena', price: 5, opt: null, tags: ['veg'],
      desc: 'El clásico peruano: tapitas que se deshacen, manjar blanco y azúcar en polvo.', notes: 'Manjar · Mantequilla', fb: 'photo-1604953781841-004f1848ed3d', pair: ['latte-caramelo'] },
    { id: 'cookie', cat: 'pasteleria', name: 'Cookie chocochip', price: 7, opt: 'warm', tags: ['top', 'veg'],
      desc: 'Bordes crocantes, centro suave y trozos generosos de chocolate. Del tamaño de tu mano.', notes: 'Chocolate · Mantequilla tostada', fb: 'photo-1558961363-fa8fdf82db35', pair: ['iced-latte', 'frappe'] },

    // ---- Brunch
    { id: 'tostada-palta', cat: 'brunch', name: 'Tostada de palta', price: 22, opt: null, tags: ['top', 'veg'],
      desc: 'Masa madre tostada, palta Hass, huevo pochado, semillas y aceite de oliva.', notes: 'Fresco · Proteico', fb: 'photo-1525351484163-7529414344d8', pair: ['americano', 'limonada'] },
    { id: 'pancakes', cat: 'brunch', name: 'Pancakes de la casa', price: 24, opt: null, tags: ['veg'],
      desc: 'Torre de pancakes esponjosos con frutos rojos, mantequilla batida y miel de maple.', notes: 'Esponjoso · Frutal', fb: 'photo-1528207776546-365bb710ee93', pair: ['latte-casa'] },
    { id: 'french-toast', cat: 'brunch', name: 'French toast brioche', price: 24, opt: null, tags: ['nuevo', 'veg'],
      desc: 'Brioche caramelizado, crema de vainilla, plátano y nueces.', notes: 'Caramelizado · Vainilla', fb: 'photo-1484723091739-30a097e8f929', pair: ['cappuccino'] },
    { id: 'bagel', cat: 'brunch', name: 'Bagel de salmón', price: 28, opt: null, tags: [],
      desc: 'Bagel de la casa, salmón ahumado, queso crema, alcaparras y cebolla encurtida.', notes: 'Ahumado · Fresco', fb: 'photo-1514460154823-73e3f57f72d2', pair: ['americano'] },
    { id: 'bowl', cat: 'brunch', name: 'Bowl de yogurt & granola', price: 18, opt: null, tags: ['veg', 'sg'],
      desc: 'Yogurt griego, granola artesanal sin gluten, frutas de estación y miel.', notes: 'Ligero · Crocante', fb: 'photo-1654923064926-be7e64267a31', pair: ['smoothie', 'matcha'] }
  ],

  // Horneadas del día [Supuesto]
  bakes: [
    { t: '07:00', item: 'pan-masa-madre', label: 'Hogazas de masa madre' },
    { t: '07:30', item: 'croissant',      label: 'Croissants de mantequilla' },
    { t: '09:00', item: 'cinnamon-roll',  label: 'Cinnamon rolls' },
    { t: '11:00', item: 'pain-chocolat',  label: 'Pain au chocolat' },
    { t: '13:00', item: 'croissant-jyq',  label: 'Croissants jamón y queso' },
    { t: '16:00', item: 'cookie',         label: 'Cookies recién salidas' },
    { t: '18:00', item: 'croissant',      label: 'Segunda tanda de croissants' }
  ],

  // Galería: añade fotos del feed como assets/img/feed-1.jpg … feed-8.jpg
  gallery: [
    { id: 'feed-1', name: 'Nuestro salón', fb: 'photo-1689037676470-b72230d5236e' },
    { id: 'feed-2', name: 'Croissants y latte', fb: 'photo-1515823662972-da6a2e4d3002' },
    { id: 'feed-3', name: 'Manos en la masa', fb: 'photo-1612884610549-ce221d92514a' },
    { id: 'feed-4', name: 'La vitrina', fb: 'photo-1568254183919-78a4f43a2877' },
    { id: 'feed-5', name: 'Cinnamon rolls del día', fb: 'photo-1604349347116-c9eeaf23700f' },
    { id: 'feed-6', name: 'Hogaza recién salida', fb: 'photo-1625489602996-c770d63da9df' },
    { id: 'feed-7', name: 'Torta por encargo', fb: 'photo-1586985289906-406988974504' },
    { id: 'feed-8', name: 'Pastelería fina', fb: 'photo-1534432182912-63863115e106' }
  ],

  // Fotos de ambiente (historia, espacio, encargos)
  scenes: [
    { id: 'hero-bg',    name: 'Croissants y café', fb: 'photo-1613187869034-fa8e42b2ab1c' },
    { id: 'story-1',    name: 'Panadero formando la masa', fb: 'photo-1649675602217-416a4fafcecb' },
    { id: 'story-2',    name: 'Horno de la panadería', fb: 'photo-1560427183-4efd29c38997' },
    { id: 'story-3',    name: 'Hogaza de masa madre', fb: 'photo-1625489602996-c770d63da9df' },
    { id: 'space',      name: 'El salón de Tu Bakery', fb: 'photo-1657498023828-1e0181449d9f' },
    { id: 'cake-order', name: 'Torta personalizada', fb: 'photo-1628509633348-a39defbc44c4' },
    { id: 'vitrina',    name: 'Vitrina de pastelería', fb: 'photo-1643944471768-2d2eac3afb6d' }
  ],

  faq: [
    { q: '¿Hacen delivery?', a: 'Sí. Arma tu pedido en la carta y envíalo por WhatsApp: te confirmamos tiempo y costo de envío según tu distrito.' },
    { q: '¿Tienen opciones sin gluten o veganas?', a: 'Sí. En la carta usa los filtros “Sin gluten” y “Vegetariano”. Si tienes una alergia, avísanos en la nota del pedido.' },
    { q: '¿Aceptan pedidos de tortas personalizadas?', a: 'Sí, con mínimo 48 horas de anticipación. Usa el formulario de “Por encargo” y te escribimos para coordinar diseño y sabor.' },
    { q: '¿Puedo reservar mesa?', a: 'Atendemos por orden de llegada. Para grupos de más de 6 personas escríbenos por WhatsApp y te guardamos espacio.' },
    { q: '¿Qué medios de pago aceptan?', a: 'Efectivo, tarjetas, Yape y Plin.' }
  ]
};
