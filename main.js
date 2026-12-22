/* D'MIA GOURMET — interacciones (sin dependencias) */
(() => {
  'use strict';

  /* ---------- Configuración ---------- */
  // WhatsApp de D'MIA en formato internacional, sin "+" ni espacios.
  const WA_NUMBER = '523320339460';
  const HELLO = 'Hola, quiero hacer un pedido navideño D’MIA 🎄';

  const waUrl = (text) =>
    `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  /* ---------- Catálogo real (Navidad 2026) ---------- */
  const CAT_LABEL = { canastas: 'Canasta', cajas: 'Caja de regalo' };
  const IVA = 0.16;
  const money = (n) => '$' + Math.round(n).toLocaleString('es-MX');

  const PRODUCTS = [
    { id: 'pino', cat: 'canastas', name: 'Canasta pino navideño', price: 1180, img: 'canasta-pino.jpg',
      kind: 'Canasta de mimbre',
      desc: 'Canasta de mimbre con vino, queso, jamón serrano y ostiones ahumados, con moño y piña natural.',
      inc: ['Vino Riunite 187 ml', 'Queso untable Gallo Azul', 'Ostiones ahumados', 'Jamón serrano', 'Aceitunas', 'Moño y piña natural decorativa'] },
    { id: 'vino-charcuteria', cat: 'canastas', name: 'Canasta vino y charcutería', price: 1200, img: 'canasta-vino-charcuteria.jpg',
      kind: 'Canasta de mimbre',
      desc: 'Una botella de vino tinto con jamón serrano, chorizo pamplona, queso y ostiones, en canasta de mimbre.',
      inc: ['Vino tinto 750 ml', 'Jamón serrano y chorizo pamplona', 'Aceitunas', 'Ostiones ahumados', 'Queso untable Gallo Azul', 'Moño decorativo'] },
    { id: 'con-vino', cat: 'canastas', name: 'Canasta con vino', price: 1480, img: 'canasta-con-vino.jpg',
      kind: 'Canasta de mimbre con flores',
      desc: 'Canasta de mimbre con flores, vino tinto, jamón serrano, queso y chocolates Ferrero Rocher.',
      inc: ['Botella de vino tinto', 'Queso Gallo Azul', 'Chocolates Ferrero Rocher', 'Jamón serrano', 'Atún premium', 'Aceitunas'] },
    { id: 'cristalino', cat: 'cajas', name: 'Cristalino', price: 2200, img: 'cristalino.jpg',
      kind: 'Caja negra con papel y moño dorado',
      desc: 'Tequila 1800 Cristalino con frascos de almendras con chocolate, pistaches y arándano, y chocolates Ferrero Rocher, en caja negra con papel y moño dorado.',
      inc: ['Tequila 1800 Añejo Cristalino 700 ml', 'Frasco de almendras con chocolate', 'Frasco de pistaches', 'Frasco de arándano deshidratado', 'Caja de chocolates Ferrero Rocher', '3 chocolates Ferrero Rocher sueltos'] },
    { id: 'black-label', cat: 'cajas', name: 'Black Label navideño', price: 2800, img: 'black-label.jpg',
      kind: 'Caja con relleno',
      desc: 'Whisky Johnnie Walker Black Label con jamón serrano, quesos, chocolates Ferrero Rocher y botanas gourmet.',
      inc: ['Whisky Johnnie Walker Black Label', '8 chocolates Ferrero Rocher', 'Jamón serrano', 'Cuña de queso de bola y queso untable Gallo Azul', 'Mermeladas mini, aceitunas y pistaches', 'Jamonilla y atún premium'] },
    { id: 'osito', cat: 'cajas', name: 'Osito de chocolate', price: 300, img: 'osito.jpg',
      kind: 'Caja kraft con ventana',
      desc: 'Osito de chocolate con hojuelas y moño, en caja kraft con ventana y listón.',
      inc: ['Osito de chocolate con moño', 'Caja kraft con ventana', 'Listón y sello D’MIA Gourmet'] }
  ];

  /* ---------- Utilidades ---------- */
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const state = { cat: 'todo' };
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
    <button class="card" type="button" data-id="${p.id}" style="animation-delay:${i * 45}ms" aria-label="Ver ${p.name}, ${money(p.price)}">
      <span class="card-img">
        <img src="assets/${p.img}" alt="${p.name}" loading="lazy" width="1000" height="1000">
        <span class="card-quick">Ver detalle</span>
      </span>
      <span class="card-kind">${p.kind}</span>
      <span class="card-title">${p.name}</span>
      <span class="card-desc">${p.desc}</span>
      <span class="card-price">${money(p.price)}</span>
    </button>`;

  function renderCatalog() {
    const list = PRODUCTS.filter(p => state.cat === 'todo' || p.cat === state.cat);
    grid.innerHTML = list.map(cardHTML).join('');
    count.textContent = `${list.length} ${list.length === 1 ? 'regalo' : 'regalos'}`;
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

  $$('#catTabs .tab').forEach(t => t.addEventListener('click', () => setCat(t.dataset.cat)));
  $$('[data-filter]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    setCat(a.dataset.filter, true);
  }));
  renderCatalog();

  /* ---------- Detalle de producto ---------- */
  const dlg = $('#pdp');
  let current = null;
  function openProduct(id) {
    current = PRODUCTS.find(p => p.id === id); if (!current) return;
    $('#pdpImg').src = `assets/${current.img}`; $('#pdpImg').alt = current.name;
    $('#pdpCat').textContent = `${CAT_LABEL[current.cat]} · ${current.kind}`;
    $('#pdpTitle').textContent = current.name;
    $('#pdpPrice').textContent = money(current.price);
    $('#pdpDesc').textContent = current.desc;
    $('#pdpInc').innerHTML = current.inc.map(x => `<li>${x}</li>`).join('');
    $('#pdpDate').value = ''; $('#pdpMsg').value = '';
    updatePdpLink();
    dlg.showModal();
  }
  function updatePdpLink() {
    const d = $('#pdpDate').value, m = $('#pdpMsg').value.trim();
    const lines = [HELLO, '', `Quiero pedir: ${current.name} (${money(current.price)}).`];
    if (d) lines.push(`Fecha de entrega: ${fmtDate(d)}.`);
    if (m) lines.push(`Dedicatoria: “${m}”.`);
    $('#pdpWa').href = waUrl(lines.join('\n'));
  }
  grid.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) openProduct(c.dataset.id); });
  $('#pdpDate').addEventListener('input', updatePdpLink);
  $('#pdpMsg').addEventListener('input', updatePdpLink);
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  $('#pdpCustom').addEventListener('click', () => {
    dlg.close();
    const input = $(`input[name=base][value="${current.id}"]`);
    if (input) input.checked = true;
    if ($('#pdpMsg').value) $('#msg').value = $('#pdpMsg').value;
    if ($('#pdpDate').value) $('#date').value = $('#pdpDate').value;
    updateBuilder();
    $('#pedido').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- Pedido ---------- */
  const form = $('#builder'), msg = $('#msg');
  const DEFAULT_MSG = 'Felices fiestas';
  $('#bases').innerHTML = PRODUCTS.map((p, i) => `
    <label class="base"><input type="radio" name="base" value="${p.id}" ${i === 0 ? 'checked' : ''}>
      <span class="base-in"><b>${p.name}</b><small>${p.kind}</small><span class="pr">${money(p.price)}</span></span></label>`).join('');

  function updateBuilder() {
    const fd = new FormData(form);
    const p = PRODUCTS.find(x => x.id === fd.get('base')) || PRODUCTS[0];
    const invoice = $('#invoice').checked;
    const text = msg.value.trim();
    const date = $('#date').value, zone = $('#zone').value.trim();
    const total = invoice ? p.price * (1 + IVA) : p.price;

    $('#msgCount').textContent = msg.value.length;
    $('#cardMsg').textContent = text || DEFAULT_MSG;
    $('#sBase').textContent = p.name;
    $('#sPriceLbl').textContent = invoice ? 'Con factura' : 'Precio';
    $('#sPrice').textContent = invoice ? `${money(p.price)} + IVA = ${money(total)}` : money(p.price);
    $('#sWhen').textContent = date ? fmtDate(date) + (zone ? ` · ${zone}` : '') : (zone || 'Por confirmar');

    const lines = [HELLO, '', `Regalo: ${p.name} (${money(p.price)})`];
    if (text) lines.push(`Dedicatoria: “${text}”`);
    if (date) lines.push(`Fecha de entrega: ${fmtDate(date)}`);
    if (zone) lines.push(`Zona: ${zone}`);
    if (invoice) lines.push(`Requiero factura (+16% IVA): total ${money(total)}`);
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
    $$('.section-head, .promise-list li, .process li, .band-grid > *, .corp > *, .faq-wrap > *, .builder > *').forEach(el => {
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
