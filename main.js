/* D'MIA GOURMET — interacciones (sin dependencias) */
(() => {
  'use strict';

  /* ---------- Configuración ---------- */
  // Número de WhatsApp en formato internacional, sin "+" ni espacios. Ej: "5215512345678".
  // Vacío = WhatsApp abre el selector de contacto con el mensaje ya escrito.
  const WA_NUMBER = '';
  const HELLO = 'Hola, quiero regalar una experiencia D’MIA ✨';

  const waUrl = (text) =>
    `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  /* ---------- Datos de ejemplo (sustituir por el catálogo real) ---------- */
  const OCC = {
    todas:          'Convierte una fecha especial en un recuerdo.',
    cumpleanos:     'Convierte una fecha especial en un recuerdo.',
    aniversarios:   'Para celebrar el tiempo que se comparte.',
    gracias:        'Detalles que dicen mucho sin decir una palabra.',
    teqiero:        'Hay muchas formas de decir “te quiero”.',
    felicitaciones: 'Para celebrar, agradecer o simplemente sorprender.',
    empresas:       'Regalos corporativos que sí se disfrutan.'
  };
  const CAT_LABEL = { tablas: 'Tabla gourmet', desayunos: 'Desayuno sorpresa', regalos: 'Regalo' };
  const BASE_OF = { tablas: 'Tabla gourmet', desayunos: 'Desayuno sorpresa', regalos: 'Caja de regalo' };

  const PRODUCTS = [
    { id: 'clasica', cat: 'tablas', name: 'Tabla D’MIA Clásica', img: 'tabla.jpg',
      desc: 'Quesos, carnes frías, uvas, fresas y miel sobre madera. La tabla para brindar sin prisa.',
      inc: ['Selección de quesos', 'Carnes frías', 'Fruta fresca y frutos secos', 'Miel y panes artesanales'],
      sizes: ['Para 2', 'Para 4', 'Para 8'], occ: ['cumpleanos', 'aniversarios', 'felicitaciones', 'gracias'], badge: 'Favorita' },
    { id: 'reserva', cat: 'tablas', name: 'Tabla Gran Reserva', img: 'tabla-oscura.jpg',
      desc: 'Más queso, más carácter. Jamón curado, nueces y frutos rojos para una mesa que impresiona.',
      inc: ['Quesos madurados', 'Jamón curado', 'Nueces y frutos rojos', 'Grissini y panes crujientes'],
      sizes: ['Para 4', 'Para 8', 'Para 12'], occ: ['cumpleanos', 'felicitaciones', 'empresas'] },
    { id: 'charcuteria', cat: 'tablas', name: 'Tabla Charcutería', img: 'pd-charcuterie-board-massachusetts.jpg', pd: true,
      desc: 'Carnes curadas, pan crujiente y encurtidos, servidos sobre pizarra. Sabor con carácter.',
      inc: ['Carnes curadas', 'Pan artesanal', 'Encurtidos y untables', 'Hojas verdes'],
      sizes: ['Para 2', 'Para 4'], occ: ['cumpleanos', 'empresas', 'felicitaciones'] },
    { id: 'dulce', cat: 'tablas', name: 'Tabla Dulce y Fresca', img: 'pd-fresh-cheese-board.jpg', pd: true,
      desc: 'Fresas, galletas, quesos suaves y flores comestibles. Ligera, colorida y para compartir.',
      inc: ['Fresas y frutas de temporada', 'Galletas artesanales', 'Quesos suaves', 'Flores comestibles'],
      sizes: ['Para 2', 'Para 4'], occ: ['teqiero', 'aniversarios', 'cumpleanos'], badge: 'Nueva' },
    { id: 'marmol', cat: 'tablas', name: 'Tabla para Brindar', img: 'pd-cheese-and-charcuterie-board-pasadena-ca.jpg', pd: true,
      desc: 'Una tabla larga y elegante, pensada para dos. Queso, embutidos, uvas y pan tostado.',
      inc: ['Quesos y embutidos', 'Uvas y almendras', 'Pan tostado'],
      sizes: ['Para 2'], occ: ['aniversarios', 'teqiero'] },

    { id: 'gran-dia', cat: 'desayunos', name: 'Hoy es un gran día', img: 'caja-desayuno.jpg',
      desc: 'Croissant recién horneado, jugo natural, mermelada y fruta, con una tarjeta escrita para ti.',
      inc: ['Croissant artesanal', 'Jugo natural', 'Mermelada y granola', 'Fruta fresca', 'Tarjeta personalizada'],
      sizes: ['Individual', 'Para 2'], occ: ['cumpleanos', 'teqiero', 'gracias', 'felicitaciones'], badge: 'Favorito' },
    { id: 'pequenos', cat: 'desayunos', name: 'Pequeños detalles, grandes momentos', img: 'desayuno-tarjeta.jpg',
      desc: 'Un desayuno en caja con moño, fruta y frutos secos. Para empezar el día diciendo lo que sientes.',
      inc: ['Croissant y pan dulce', 'Jugo natural', 'Fruta y frutos secos', 'Tarjeta con tu mensaje'],
      sizes: ['Individual', 'Para 2'], occ: ['aniversarios', 'teqiero', 'gracias'] },
    { id: 'croissants', cat: 'desayunos', name: 'Croissants para Empezar', img: 'pd-morning-breakfast-croissant.jpg', pd: true,
      desc: 'Un desayuno sencillo y cálido: croissants dorados y un café para disfrutar con calma.',
      inc: ['Croissants artesanales', 'Café o té', 'Mermelada de la casa'],
      sizes: ['Individual', 'Para 2'], occ: ['gracias', 'cumpleanos'] },

    { id: 'ramo', cat: 'regalos', name: 'Ramo con Detalle', img: 'flores-kraft.jpg',
      desc: 'Rosas, lisianthus y eucalipto envueltos en papel kraft, con etiqueta D’MIA y tarjeta.',
      inc: ['Ramo de flores de temporada', 'Envoltura en papel kraft', 'Etiqueta y tarjeta D’MIA'],
      sizes: ['Mediano', 'Grande'], occ: ['teqiero', 'aniversarios', 'cumpleanos'], badge: 'Favorito' },
    { id: 'caja-negra', cat: 'regalos', name: 'Caja Negra D’MIA', img: 'caja-negra.jpg',
      desc: 'Caja negra mate con listón, lista para regalar. Se llena con lo que tú elijas.',
      inc: ['Caja negra mate con logo dorado', 'Listón y papel seda', 'Tarjeta institucional D’MIA'],
      sizes: ['Estándar', 'Premium'], occ: ['empresas', 'felicitaciones', 'gracias'] },
    { id: 'gracias', cat: 'regalos', name: 'Gracias por Ser Parte', img: 'tarjeta-gracias.jpg',
      desc: 'Un detalle pequeño con una tarjeta escrita a tu manera. Para agradecer como se merece.',
      inc: ['Detalle gourmet', 'Tarjeta escrita a mano', 'Empaque D’MIA'],
      sizes: ['Estándar'], occ: ['gracias', 'empresas'] },
    { id: 'brindis', cat: 'regalos', name: 'Brindis', img: 'pd-champagne-glasses-1.jpg', pd: true,
      desc: 'Para celebrar: bebida, copas y un detalle dulce. Porque hay noticias que merecen un brindis.',
      inc: ['Bebida para brindar', 'Detalle dulce', 'Tarjeta personalizada'],
      sizes: ['Para 2'], occ: ['felicitaciones', 'aniversarios'] }
  ];

  /* ---------- Utilidades ---------- */
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const state = { cat: 'todo', occ: 'todas' };
  const todayISO = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const fmtDate = (iso) => {
    if (!iso) return '';
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' });
  };

  /* WhatsApp genérico en todos los enlaces marcados */
  $$('[data-wa="hello"]').forEach(a => a.href = waUrl(HELLO));
  $('#year').textContent = new Date().getFullYear();
  $$('input[type=date]').forEach(i => i.min = todayISO());

  /* ---------- Header: sombra y ocultar al bajar ---------- */
  const header = $('.site-header');
  let lastY = 0, ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = scrollY;
      header.classList.toggle('is-scrolled', y > 8);
      header.classList.toggle('is-hidden', y > lastY && y > 480 && !$('#mobileMenu').offsetParent);
      lastY = y; ticking = false;
    });
  }, { passive: true });

  /* ---------- Menú móvil ---------- */
  const menu = $('#mobileMenu'), menuBtn = $('#menuBtn');
  const setMenu = (open) => {
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) $('#menuClose').focus(); else menuBtn.focus();
  };
  menuBtn.addEventListener('click', () => setMenu(true));
  $('#menuClose').addEventListener('click', () => setMenu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });
  $$('a', menu).forEach(a => a.addEventListener('click', () => { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }));

  /* ---------- Catálogo ---------- */
  const grid = $('#grid'), count = $('#count');
  const cardHTML = (p, i) => `
    <button class="card" type="button" data-id="${p.id}" style="animation-delay:${Math.min(i, 8) * 45}ms" aria-label="Ver ${p.name}">
      <span class="card-img">
        <img src="assets/${p.img}" alt="${p.name}" loading="lazy" ${p.pd ? 'class="pd"' : ''}>
        ${p.badge ? `<span class="card-badge">${p.badge}</span>` : ''}
        <span class="card-quick">Ver detalle</span>
      </span>
      <span class="card-title">${p.name}</span>
      <span class="card-desc">${p.desc.split('. ')[0].replace(/\.$/, '')}.</span>
      <span class="card-sizes">${p.sizes.map(s => `<span>${s}</span>`).join('')}</span>
    </button>`;

  function renderCatalog() {
    const list = PRODUCTS.filter(p =>
      (state.cat === 'todo' || p.cat === state.cat) &&
      (state.occ === 'todas' || p.occ.includes(state.occ)));
    grid.innerHTML = list.length
      ? list.map(cardHTML).join('')
      : '<p class="empty">Aún no tenemos algo para esa combinación. Escríbenos y lo armamos contigo.</p>';
    count.textContent = `${list.length} ${list.length === 1 ? 'opción' : 'opciones'}`;
  }

  function setCat(cat, scroll) {
    state.cat = cat;
    $$('#catTabs .tab').forEach(t => {
      const on = t.dataset.cat === cat;
      t.classList.toggle('is-on', on); t.setAttribute('aria-selected', String(on));
    });
    renderCatalog();
    if (scroll) $('#coleccion').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function setOcc(occ) {
    state.occ = occ;
    $$('#occChips .chip').forEach(c => {
      const on = c.dataset.occ === occ;
      c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', String(on));
    });
    $('#occQuote').textContent = OCC[occ];
    renderCatalog();
  }

  $$('#catTabs .tab').forEach(t => t.addEventListener('click', () => setCat(t.dataset.cat)));
  $$('#occChips .chip').forEach(c => c.addEventListener('click', () => setOcc(c.dataset.occ)));
  $$('[data-filter]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    setOcc('todas'); setCat(a.dataset.filter, true);
  }));
  renderCatalog();

  /* ---------- Detalle de producto ---------- */
  const dlg = $('#pdp');
  let current = null, size = '';
  function openProduct(id) {
    current = PRODUCTS.find(p => p.id === id); if (!current) return;
    size = current.sizes[0];
    $('#pdpImg').src = `assets/${current.img}`; $('#pdpImg').alt = current.name;
    $('#pdpCat').textContent = CAT_LABEL[current.cat];
    $('#pdpTitle').textContent = current.name;
    $('#pdpDesc').textContent = current.desc;
    $('#pdpInc').innerHTML = current.inc.map(x => `<li>${x}</li>`).join('');
    $('#pdpSizes').innerHTML = current.sizes.map((s, i) =>
      `<button type="button" class="size" role="radio" aria-checked="${i === 0}" data-size="${s}">${s}</button>`).join('');
    $('#pdpDate').value = ''; $('#pdpMsg').value = '';
    updatePdpLink();
    dlg.showModal();
  }
  function updatePdpLink() {
    const d = $('#pdpDate').value, m = $('#pdpMsg').value.trim();
    const lines = [HELLO, '', `Me interesa: ${current.name} (${size}).`];
    if (d) lines.push(`Fecha: ${fmtDate(d)}.`);
    if (m) lines.push(`Mensaje para la tarjeta: “${m}”.`);
    $('#pdpWa').href = waUrl(lines.join('\n'));
  }
  grid.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) openProduct(c.dataset.id); });
  $('#pdpSizes').addEventListener('click', e => {
    const b = e.target.closest('.size'); if (!b) return;
    size = b.dataset.size;
    $$('.size', dlg).forEach(x => x.setAttribute('aria-checked', String(x === b)));
    updatePdpLink();
  });
  $('#pdpDate').addEventListener('input', updatePdpLink);
  $('#pdpMsg').addEventListener('input', updatePdpLink);
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  $('#pdpCustom').addEventListener('click', () => {
    dlg.close();
    const baseInput = $(`input[name=base][value="${BASE_OF[current.cat]}"]`);
    if (baseInput) baseInput.checked = true;
    if ($('#pdpMsg').value) $('#msg').value = $('#pdpMsg').value;
    if ($('#pdpDate').value) $('#date').value = $('#pdpDate').value;
    updateBuilder();
    $('#arma').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- Arma tu D'MIA ---------- */
  const form = $('#builder'), msg = $('#msg');
  const DEFAULT_MSG = 'Hoy es un gran día porque existes.';
  function updateBuilder() {
    const fd = new FormData(form);
    const base = fd.get('base');
    const extras = fd.getAll('extra');
    const text = msg.value.trim();
    const date = $('#date').value, zone = $('#zone').value.trim();

    $('#msgCount').textContent = msg.value.length;
    $('#cardMsg').textContent = text || DEFAULT_MSG;
    $('#sBase').textContent = base;
    $('#sExtras').textContent = extras.length ? extras.join(', ') : 'Ninguno todavía';
    $('#sWhen').textContent = date ? fmtDate(date) + (zone ? ` · ${zone}` : '') : (zone || 'Por confirmar');

    const lines = [HELLO, '', `Base: ${base}`];
    if (extras.length) lines.push(`Detalles: ${extras.join(', ')}`);
    if (text) lines.push(`Mensaje: “${text}”`);
    if (date) lines.push(`Fecha: ${fmtDate(date)}`);
    if (zone) lines.push(`Zona: ${zone}`);
    $('#sendBuilder').href = waUrl(lines.join('\n'));
  }
  form.addEventListener('input', updateBuilder);
  form.addEventListener('submit', e => e.preventDefault());
  updateBuilder();

  /* ---------- Cotización corporativa ---------- */
  $('#corpForm').addEventListener('submit', e => {
    e.preventDefault();
    const co = $('#cCompany').value.trim(), q = $('#cQty').value, d = $('#cDate').value;
    const lines = ['Hola, quiero cotizar regalos corporativos D’MIA ✨', '',
      `Empresa: ${co || 'por confirmar'}`, `Ocasión: ${$('#cOcc').value}`];
    if (q) lines.push(`Cantidad aproximada: ${q}`);
    if (d) lines.push(`Fecha requerida: ${fmtDate(d)}`);
    window.open(waUrl(lines.join('\n')), '_blank', 'noopener');
  });

  /* ---------- Revelado al scroll (solo lo que está fuera de pantalla) ---------- */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    $$('.section-head, .cat, .promise-list li, .process li, .band-grid > *, .corp > *, .review, .faq-wrap > *, .builder > *').forEach(el => {
      if (el.getBoundingClientRect().top > innerHeight * .95) { el.classList.add('will-reveal'); io.observe(el); }
    });
  }

  /* ---------- Parallax suave en el hero ---------- */
  if (!reduce) {
    const px = $$('[data-parallax]');
    let raf = 0;
    addEventListener('scroll', () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (scrollY > innerHeight) return;
        px.forEach(el => { el.style.transform = `translateY(${(scrollY * parseFloat(el.dataset.parallax)).toFixed(1)}px)`; });
      });
    }, { passive: true });
  }
})();
