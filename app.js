/* =========================================================
   TU BAKERY (demo) — Interacciones
   Sin dependencias externas. Todo el contenido sale de data.js
   ========================================================= */
(() => {
  'use strict';
  const D = window.LB;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const byId = Object.fromEntries(D.menu.map(m => [m.id, m]));
  const money = n => `${D.brand.currency} ${Number.isInteger(n) ? n : n.toFixed(2)}`;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const TAGS = { firma: 'Firma de la casa', top: 'Más pedido', nuevo: 'Nuevo', veg: 'Vegetariano', sg: 'Sin gluten' };
  const wa = text => `https://wa.me/${D.brand.whatsapp}?text=${encodeURIComponent(text)}`;

  /* ---------- Imágenes: local → respaldo → ilustración ---------- */
  const hue = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7) % 28 + 12; // tonos cálidos 12–40
  const unsplash = (fb, w) => `https://images.unsplash.com/${fb}?w=${w}&q=78&auto=format&fit=crop`;
  function mountImg(el, id, w = 900) {
    if (!el || !id) return;
    const item = byId[id] || D.gallery.find(g => g.id === id) || (D.scenes || []).find(g => g.id === id) || {};
    el.innerHTML = '';
    el.classList.remove('art');
    el.style.setProperty('--h', hue(id));
    el.dataset.initial = (item.name || 'Latte').charAt(0);
    const img = new Image();
    img.alt = item.name || '';
    img.decoding = 'async';
    if (!el.closest('.hero, .loader')) img.loading = 'lazy';
    let stage = 0;
    img.onload = () => img.classList.add('ok');
    img.onerror = () => {
      stage++;
      if (stage === 1 && item.img && item.fb) { img.removeAttribute('srcset'); img.src = unsplash(item.fb, w); }
      else { img.remove(); el.classList.add('art'); }
    };
    if (item.img) img.src = item.img;
    else if (item.fb) {
      const ws = [400, 700, 1000, 1400, 2000].filter(x => x <= Math.max(w * 1.6, 700));
      img.srcset = ws.map(x => `${unsplash(item.fb, x)} ${x}w`).join(', ');
      img.sizes = el.dataset.sizes || '(max-width: 900px) 90vw, 45vw';
      img.src = unsplash(item.fb, w);
    } else { el.classList.add('art'); return; }
    el.appendChild(img);
  }
  const mountAll = (root = document) => $$('[data-img]', root).forEach(el => mountImg(el, el.dataset.img, +el.dataset.w || 900));

  /* ---------- Hora de Lima ---------- */
  const DAYS = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  function limaNow() {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Lima', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).map(x => [x.type, x.value]));
    return { d: DAYS[p.weekday], mins: (+p.hour % 24) * 60 + +p.minute };
  }
  function openState() {
    const { d, mins } = limaNow();
    const today = D.hours.find(h => h.d === d);
    const open = toMin(today.open), close = toMin(today.close);
    if (mins >= open && mins < close) {
      const left = close - mins;
      return { open: true, short: 'Abierto ahora', long: left <= 60 ? `Abierto · cierra en ${left} min` : `Abierto · hasta las ${today.close}` };
    }
    if (mins < open) return { open: false, short: `Abre ${today.open}`, long: `Cerrado · abrimos hoy a las ${today.open}` };
    const tomorrow = D.hours.find(h => h.d === (d + 1) % 7);
    return { open: false, short: `Abre ${tomorrow.open}`, long: `Cerrado · abrimos mañana a las ${tomorrow.open}` };
  }
  function bakeState() {
    const { mins } = limaNow();
    const st = openState();
    const list = D.bakes.map(b => ({ ...b, m: toMin(b.t) }));
    let nowIdx = -1, nextIdx = -1;
    list.forEach((b, i) => { if (b.m <= mins && mins - b.m < 60) nowIdx = i; });
    nextIdx = list.findIndex(b => b.m > mins);
    const lastPast = list.reduce((a, b, i) => (b.m <= mins ? i : a), -1);
    return { list, nowIdx: st.open ? nowIdx : -1, nextIdx, lastPast, mins };
  }

  /* ---------- Estado abierto / cerrado ---------- */
  function renderStatus() {
    const st = openState();
    const s = $('#navStatus');
    s.className = 'status ' + (st.open ? 'open' : 'closed');
    $('b', s).textContent = st.short;
    $('#visitStatus').innerHTML = st.open ? `<b>Abierto ahora.</b> ${esc(st.long.split('· ')[1])}` : `<b>Cerrado.</b> ${esc(st.long.split('· ')[1])}`;
    const { d } = limaNow();
    $('#hours').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(i => D.hours.find(h => h.d === i))
      .map(h => `<li class="${h.d === d ? 'today' : ''}"><span>${h.label}</span><span>${h.open} – ${h.close}</span></li>`).join('');
  }

  /* ---------- Del horno ---------- */
  function renderOven() {
    const b = bakeState();
    const tl = $('#timeline');
    tl.innerHTML = '<span class="timeline__progress" id="tlProg"></span>' + b.list.map((x, i) => {
      const cls = i === b.nowIdx ? 'now' : i === b.nextIdx ? 'next' : x.m <= b.mins ? 'past' : '';
      const chip = cls === 'now' ? 'Saliendo ahora' : cls === 'next' ? 'Próxima tanda' : '';
      return `<li class="tl reveal ${cls}" style="--d:${i * .06}s"><time>${x.t}</time><div class="tl__name">${esc(x.label)}${chip ? `<span class="tl__chip">${chip}</span>` : ''}</div></li>`;
    }).join('');
    const feat = b.nowIdx >= 0 ? b.list[b.nowIdx] : b.list[b.nextIdx] || b.list[0];
    const isNow = b.nowIdx >= 0;
    const item = byId[feat.item];
    $('#ovenNow').innerHTML = `<div class="ph" data-img="${feat.item}"></div><div><small>${isNow ? 'Recién salido · ' + feat.t : 'Próxima horneada · ' + feat.t}</small><b>${esc(feat.label)}</b><p>${esc(item.notes)} · ${money(item.price)}</p></div>`;
    $('#heroLive').innerHTML = `<span class="dot">${icon('bake', 18)}</span><span>${isNow ? `Saliendo del horno: <b>${esc(feat.label)}</b>` : `Próxima horneada ${feat.t}: <b>${esc(feat.label)}</b>`}</span>`;
    mountAll($('#ovenNow'));
    observeReveals(tl);
    // línea de progreso del día
    requestAnimationFrame(() => {
      const rows = $$('.tl', tl);
      const idx = b.nowIdx >= 0 ? b.nowIdx : b.lastPast;
      const prog = $('#tlProg');
      if (idx < 0 || !rows[idx]) return;
      const target = rows[idx].offsetTop + rows[idx].offsetHeight / 2 - 10;
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { prog.style.height = target + 'px'; io.disconnect(); } }, { threshold: .3 });
      io.observe(tl);
    });
  }

  /* ---------- Carta ---------- */
  const state = { cat: D.categories[0].id, q: '', tags: new Set() };
  function renderTabs() {
    const tabs = $('#tabs');
    D.categories.forEach(c => {
      const b = document.createElement('button');
      b.className = 'tab';
      b.role = 'tab';
      b.dataset.cat = c.id;
      b.textContent = c.name;
      b.setAttribute('aria-selected', c.id === state.cat);
      b.addEventListener('click', () => {
        state.cat = c.id;
        if (state.q || state.tags.size) { state.q = ''; $('#search').value = ''; state.tags.clear(); $$('.chip').forEach(x => x.classList.remove('on')); }
        syncTabs(); renderGrid();
        const top = $('#carta').getBoundingClientRect().top + scrollY + ($('.sec-head', $('#carta')).offsetHeight) + 40;
        if (scrollY > top) scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
      });
      tabs.appendChild(b);
    });
    syncTabs();
    addEventListener('resize', syncTabs);
  }
  function syncTabs() {
    const filtering = state.q || state.tags.size;
    let active = null;
    $$('.tab').forEach(t => { const on = !filtering && t.dataset.cat === state.cat; t.setAttribute('aria-selected', on); if (on) active = t; });
    const pill = $('#tabsPill');
    if (!active) { pill.style.width = '0px'; return; }
    pill.style.width = active.offsetWidth + 'px';
    pill.style.transform = `translateX(${active.offsetLeft}px)`;
    const tabs = $('#tabs');
    if (active.offsetLeft < tabs.scrollLeft || active.offsetLeft + active.offsetWidth > tabs.scrollLeft + tabs.clientWidth) tabs.scrollTo({ left: active.offsetLeft - 20, behavior: 'smooth' });
  }
  function filtered() {
    const q = state.q.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    return D.menu.filter(m => {
      if (!q && !state.tags.size && m.cat !== state.cat) return false;
      if (q && !norm(`${m.name} ${m.desc} ${m.notes}`).includes(q)) return false;
      for (const t of state.tags) if (!m.tags.includes(t)) return false;
      return true;
    });
  }
  function cardHTML(m, i) {
    const vis = m.tags.filter(t => ['firma', 'top', 'nuevo'].includes(t));
    const diet = m.tags.filter(t => ['veg', 'sg'].includes(t)).map(t => TAGS[t]);
    return `<article class="card" style="--d:${Math.min(i, 10) * .05}s" data-id="${m.id}" tabindex="0" role="button" aria-label="${esc(m.name)}, ${money(m.price)}. Ver detalles">
      <div class="card__img"><div class="card__tags">${vis.map(t => `<span class="tag tag--${t}">${TAGS[t]}</span>`).join('')}</div><div class="ph" data-img="${m.id}"></div></div>
      <button class="card__add" data-add="${m.id}" aria-label="Agregar ${esc(m.name)} al pedido">+</button>
      <div class="card__body">
        <div class="card__row"><h4 class="card__name">${esc(m.name)}</h4><span class="card__price">${money(m.price)}</span></div>
        <p class="card__notes">${esc(m.notes)}</p>
        ${diet.length ? `<div class="card__diet">${diet.join(' · ')}</div>` : ''}
      </div></article>`;
  }
  let gridTimer;
  function renderGrid(first) {
    const grid = $('#grid');
    const items = filtered();
    const filtering = state.q || state.tags.size;
    const cat = D.categories.find(c => c.id === state.cat);
    $('#catTitle').innerHTML = filtering
      ? `<h3>${items.length} ${items.length === 1 ? 'resultado' : 'resultados'}</h3><span>en toda la carta</span>`
      : `<h3>${esc(cat.name)}</h3><span>${esc(cat.kicker)} · ${items.length} opciones</span>`;
    $('#empty').hidden = items.length > 0;
    const old = $$('.card', grid);
    old.forEach(c => c.classList.add('leave'));
    clearTimeout(gridTimer);
    gridTimer = setTimeout(() => {
      grid.innerHTML = items.map(cardHTML).join('');
      mountAll(grid);
      requestAnimationFrame(() => requestAnimationFrame(() => $$('.card', grid).forEach(c => c.classList.add('show'))));
      bindTilt(grid);
    }, first || !old.length || reduced ? 0 : 240);
  }
  function bindCarta() {
    $('#grid').addEventListener('click', e => {
      const add = e.target.closest('[data-add]');
      if (add) { e.stopPropagation(); quickAdd(add.dataset.add, add.closest('.card').querySelector('.ph')); return; }
      const card = e.target.closest('.card');
      if (card) openModal(card.dataset.id);
    });
    $('#grid').addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('card')) { e.preventDefault(); openModal(e.target.dataset.id); }
    });
    let t;
    $('#search').addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => { state.q = e.target.value; syncTabs(); renderGrid(); }, 160); });
    $$('.chip').forEach(c => c.addEventListener('click', () => {
      const tag = c.dataset.tag;
      state.tags.has(tag) ? state.tags.delete(tag) : state.tags.add(tag);
      c.classList.toggle('on');
      syncTabs(); renderGrid();
    }));
    // En móvil, la barra se compacta (solo pestañas) cuando queda fija arriba
    const bar = $('#cartaBar');
    let thr = 0;
    const stick = () => {
      const stuck = bar.classList.contains('stuck');
      if (!stuck) thr = $('#catTitle').getBoundingClientRect().top + scrollY - 140;
      const on = stuck ? scrollY > thr - 80 : scrollY > thr + 40;
      if (on !== stuck && document.activeElement !== $('#search')) bar.classList.toggle('stuck', on);
    };
    addEventListener('scroll', stick, { passive: true });
    $('#clearFilters').addEventListener('click', () => {
      state.q = ''; $('#search').value = ''; state.tags.clear(); $$('.chip').forEach(x => x.classList.remove('on')); syncTabs(); renderGrid();
    });
  }
  function bindTilt(root) {
    if (!fine || reduced) return;
    $$('.card', root).forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
        card.style.transitionDelay = '0s';
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  /* ---------- Pedido (carrito) ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('lb-cart') || '[]').filter(l => byId[l.id]); } catch { cart = []; }
  const save = () => { try { localStorage.setItem('lb-cart', JSON.stringify(cart)); } catch {} };
  const total = () => cart.reduce((a, l) => a + l.unit * l.qty, 0);
  const count = () => cart.reduce((a, l) => a + l.qty, 0);
  function defaultSel(m) { const o = D.options[m.opt] || []; return Object.fromEntries(o.map(x => [x.id, 0])); }
  function lineFrom(m, sel, qty, note) {
    const opts = (D.options[m.opt] || []);
    const extra = opts.reduce((a, o) => a + o.choices[sel[o.id] || 0].p, 0);
    const labels = opts.map(o => o.choices[sel[o.id] || 0].n).filter(n => n !== 'Sin extra');
    return { key: `${m.id}|${JSON.stringify(sel)}|${note || ''}`, id: m.id, qty, unit: m.price + extra, opts: labels, note: note || '' };
  }
  function addLine(line) {
    const ex = cart.find(l => l.key === line.key);
    ex ? (ex.qty += line.qty) : cart.push(line);
    save(); renderCart();
  }
  function quickAdd(id, fromEl) {
    const m = byId[id];
    addLine(lineFrom(m, defaultSel(m), 1, ''));
    fly(fromEl);
    toast(`${m.name} agregado al pedido`);
  }
  function renderCart() {
    const n = count();
    const c = $('#cartCount');
    c.textContent = n; c.classList.toggle('has', n > 0);
    $('#mcCount').textContent = n; $('#mcTotal').textContent = money(total());
    $('#mobileCta').hidden = n === 0;
    $('#dEmpty').hidden = n > 0; $('#dFoot').hidden = n === 0; $('#dList').hidden = n === 0;
    $('#dTotal').textContent = money(total());
    $('#dList').innerHTML = cart.map((l, i) => {
      const m = byId[l.id];
      return `<li class="ditem" style="animation-delay:${i * .04}s"><div class="ph" data-img="${l.id}"></div>
        <div><b>${esc(m.name)}</b><small>${esc([...l.opts, l.note && `“${l.note}”`].filter(Boolean).join(' · ') || m.notes)}</small>
        <div class="qty"><button data-q="-1" data-k="${i}" aria-label="Quitar uno">−</button><span>${l.qty}</span><button data-q="1" data-k="${i}" aria-label="Agregar uno">+</button></div></div>
        <span class="ditem__price">${money(l.unit * l.qty)}</span></li>`;
    }).join('');
    mountAll($('#dList'));
  }
  function bump() { const b = $('#cartBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
  function fly(fromEl) {
    if (!fromEl || reduced) return bump();
    const target = (innerWidth <= 900 && !$('#mobileCta').hidden ? $('#mobileCta') : $('#cartBtn')).getBoundingClientRect();
    const r = fromEl.getBoundingClientRect();
    const f = document.createElement('div');
    f.className = 'fly';
    f.appendChild(fromEl.cloneNode(true));
    f.style.left = r.left + r.width / 2 - 30 + 'px';
    f.style.top = r.top + r.height / 2 - 30 + 'px';
    document.body.appendChild(f);
    const dx = target.left + target.width / 2 - (r.left + r.width / 2);
    const dy = target.top + target.height / 2 - (r.top + r.height / 2);
    f.animate([
      { transform: 'translate(0,0) scale(1.6)', opacity: 1 },
      { transform: `translate(${dx * .5}px, ${dy * .5 - 120}px) scale(1)`, opacity: 1, offset: .5 },
      { transform: `translate(${dx}px, ${dy}px) scale(.25)`, opacity: .6 }
    ], { duration: 850, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => { f.remove(); bump(); };
  }
  function bindDrawer() {
    const dr = $('#drawer');
    const open = () => { dr.hidden = false; document.body.classList.add('no-scroll'); setTimeout(() => $('.drawer__head .icon-btn').focus(), 50); };
    const close = () => { dr.classList.add('closing'); setTimeout(() => { dr.hidden = true; dr.classList.remove('closing'); document.body.classList.remove('no-scroll'); }, 380); };
    $('#cartBtn').addEventListener('click', open);
    $('#mobileCta').addEventListener('click', e => { e.preventDefault(); open(); });
    dr.addEventListener('click', e => { if (e.target.closest('[data-dclose]')) close(); });
    $('#dList').addEventListener('click', e => {
      const b = e.target.closest('[data-q]'); if (!b) return;
      const l = cart[+b.dataset.k]; l.qty += +b.dataset.q;
      if (l.qty <= 0) cart.splice(+b.dataset.k, 1);
      save(); renderCart();
    });
    $$('input[name=mode]').forEach(r => r.addEventListener('change', () => { $('#dAddrWrap').hidden = $('input[name=mode]:checked').value !== 'Delivery'; }));
    $('#dClear').addEventListener('click', () => { cart = []; save(); renderCart(); });
    $('#dSend').addEventListener('click', () => {
      const mode = $('input[name=mode]:checked').value;
      const name = $('#dName').value.trim();
      const addr = ($('#dAddr') && $('#dAddr').value.trim()) || '';
      if (!name) { toast('Escribe a nombre de quién va el pedido'); $('#dName').focus(); return; }
      if (mode === 'Delivery' && !addr) { toast('Escribe tu dirección y distrito para el delivery'); $('#dAddr').focus(); return; }
      const lines = cart.map(l => {
        const m = byId[l.id];
        return `• ${l.qty}× ${m.name}${l.opts.length ? ` (${l.opts.join(', ')})` : ''} — ${money(l.unit * l.qty)}${l.note ? `\n   Nota: ${l.note}` : ''}`;
      });
      const msg = `Hola Tu Bakery 👋 Quiero hacer un pedido:\n\n${lines.join('\n')}\n\nTotal: ${money(total())}\nEntrega: ${mode}${addr && mode === 'Delivery' ? `\nDirección: ${addr}` : ''}\nNombre: ${name}`;
      window.open(wa(msg), '_blank', 'noopener');
    });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !dr.hidden) close(); });
  }

  /* ---------- Modal de producto ---------- */
  const M = { item: null, qty: 1, sel: {}, last: null };
  function openModal(id) {
    const m = byId[id]; if (!m) return;
    const modal = $('#modal');
    if (modal.hidden) M.last = document.activeElement;
    Object.assign(M, { item: m, qty: 1, sel: defaultSel(m) });
    mountImg($('#mImg'), m.id, 1400);
    $('#mTags').innerHTML = m.tags.map(t => `<span class="tag tag--${t}">${TAGS[t]}</span>`).join('');
    $('#mTitle').textContent = m.name;
    $('#mNotes').textContent = m.notes;
    $('#mDesc').textContent = m.desc;
    $('#mNote').value = '';
    $('#mOpts').innerHTML = (D.options[m.opt] || []).map(o => `<fieldset class="seg opt"><legend>${o.label}</legend>${
      o.choices.map((c, i) => `<label><input type="radio" name="o-${o.id}" value="${i}" ${i === 0 ? 'checked' : ''}><span>${esc(c.n)}${c.p ? `<small>+${c.p}</small>` : ''}</span></label>`).join('')
    }</fieldset>`).join('');
    const pairs = (m.pair || []).map(p => byId[p]).filter(Boolean);
    $('#mPair').innerHTML = pairs.length ? `<p>Combina perfecto con</p><div class="pair">${pairs.map(p => `<button data-pair="${p.id}"><div class="ph" data-img="${p.id}"></div><span>${esc(p.name)}<br><b>${money(p.price)}</b></span></button>`).join('')}</div>` : '';
    mountAll($('#mPair'));
    updModal();
    if (modal.hidden) {
      modal.hidden = false;
      document.body.classList.add('no-scroll');
      setTimeout(() => $('.modal__x').focus(), 60);
    } else {
      $('.modal__sheet').scrollTop = 0; $('.modal__body').scrollTop = 0;
    }
  }
  function updModal() {
    const l = lineFrom(M.item, M.sel, M.qty, '');
    $('#mQty').textContent = M.qty;
    $('#mPrice').textContent = money(l.unit * M.qty);
  }
  function closeModal() {
    const modal = $('#modal');
    if (modal.hidden) return;
    modal.classList.add('closing');
    setTimeout(() => { modal.hidden = true; modal.classList.remove('closing'); document.body.classList.remove('no-scroll'); M.last && M.last.focus && M.last.focus(); }, 340);
  }
  function bindModal() {
    const modal = $('#modal');
    modal.addEventListener('click', e => {
      if (e.target.closest('[data-close]')) return closeModal();
      const p = e.target.closest('[data-pair]'); if (p) openModal(p.dataset.pair);
    });
    $('#mOpts').addEventListener('change', e => { const id = e.target.name.slice(2); M.sel[id] = +e.target.value; updModal(); });
    $('#mMinus').addEventListener('click', () => { M.qty = Math.max(1, M.qty - 1); updModal(); });
    $('#mPlus').addEventListener('click', () => { M.qty = Math.min(20, M.qty + 1); updModal(); });
    $('#mAdd').addEventListener('click', () => {
      addLine(lineFrom(M.item, { ...M.sel }, M.qty, $('#mNote').value.trim()));
      fly($('#mImg'));
      toast(`${M.qty}× ${M.item.name} agregado`);
      closeModal();
    });
    addEventListener('keydown', e => {
      if (modal.hidden) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'Tab') { // trampa de foco simple
        const f = $$('button, input, [tabindex="0"]', modal).filter(x => x.offsetParent !== null);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
  }

  /* ---------- Quiz ---------- */
  // Íconos de línea (trazo fino, monocromo) — heredan color con currentColor
  const ICON = {
    sunrise: '<path d="M3 18h18M6.5 18a5.5 5.5 0 0 1 11 0"/><path d="M12 4.5v3M4.6 9.6l2 1.6M19.4 9.6l-2 1.6M9.5 6.5 12 4l2.5 2.5"/><path d="M8 21h8"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/><path d="M16.5 3.5v2.5M15.25 4.75h2.5"/>',
    sweet: '<path d="M3.5 18.5 12 6l8.5 12.5z"/><path d="M3.5 18.5h17v1.5h-17zM8 12.5h8"/><circle cx="12" cy="4" r="1.2"/>',
    savory: '<path d="M4 12.5c0-4 3.6-7 8-7s8 3 8 7"/><path d="M3 12.5h18M4.5 15.5h15M5 15.5c0 2 1.5 3 3 3h8c1.5 0 3-1 3-3"/>',
    hot: '<path d="M4.5 10h12v4.5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"/><path d="M16.5 11.5h1.5a2.5 2.5 0 0 1 0 5h-1.6M3 21.5h15"/><path d="M8.5 3c-.8 1 .8 2 0 3.5M12.5 3c-.8 1 .8 2 0 3.5"/>',
    cold: '<path d="M6 4h12l-1.6 15.2a2 2 0 0 1-2 1.8H9.6a2 2 0 0 1-2-1.8z"/><path d="M6.6 9.5h10.8"/><rect x="9" y="11.5" width="3.2" height="3.2" rx=".6"/><rect x="12.4" y="14.2" width="2.8" height="2.8" rx=".6"/><path d="M13.5 4 15 1.5"/>',
    bake: '<path d="M3 15.5c1.5-5 4.5-8 9-8s7.5 3 9 8c-2 1.5-4 2-9 2s-7-.5-9-2z"/><path d="M8 9l1.5 7M12 7.5v9.5M16 9l-1.5 7"/>'
  };
  const icon = (k, size = 24) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
  const QUIZ = [
    { q: '¿En qué momento estás?', o: [['sunrise', 'Mañana', 'Empezando el día', 'm'], ['sun', 'Tarde', 'La pausa merecida', 't'], ['moon', 'Noche', 'Antojo de último momento', 'n']] },
    { q: '¿Qué se te antoja?', o: [['sweet', 'Algo dulce', 'Postre, glaseado, chocolate', 'd'], ['savory', 'Algo salado', 'Algo para llenar', 's']] },
    { q: '¿Caliente o frío?', o: [['hot', 'Caliente', 'Taza humeante', 'c'], ['cold', 'Frío', 'Con mucho hielo', 'f']] }
  ];
  function quizResult(a) {
    const [time, taste, temp] = a;
    const drink = temp === 'c' ? (taste === 'd' ? (time === 'n' ? 'chai' : 'latte-caramelo') : (time === 'm' ? 'latte-casa' : 'flat-white'))
                               : (taste === 'd' ? (time === 'm' ? 'iced-latte' : 'frappe') : (time === 't' ? 'limonada' : 'cold-brew'));
    const food = taste === 'd' ? (time === 'm' ? 'cinnamon-roll' : time === 't' ? 'cheesecake' : 'torta-chocolate')
                               : (time === 'm' ? 'tostada-palta' : time === 't' ? 'croissant-jyq' : 'bagel');
    return [drink, food];
  }
  function renderQuiz(step = 0, ans = []) {
    const body = $('#quizBody');
    $('#quizBar').style.width = `${(step / QUIZ.length) * 100}%`;
    if (step < QUIZ.length) {
      const s = QUIZ[step];
      body.innerHTML = `<div class="q"><p class="q__step">Pregunta ${step + 1} de ${QUIZ.length}</p><h3 class="q__title">${s.q}</h3>
        <div class="q__opts">${s.o.map(o => `<button class="q__opt" data-v="${o[3]}"><span class="q__ico">${icon(o[0])}</span><div><b>${o[1]}</b><small>${o[2]}</small></div><span class="q__arrow" aria-hidden="true">→</span></button>`).join('')}</div></div>`;
      $$('.q__opt', body).forEach(b => b.addEventListener('click', () => renderQuiz(step + 1, [...ans, b.dataset.v])));
      return;
    }
    const ids = quizResult(ans);
    const items = ids.map(i => byId[i]);
    const sum = items.reduce((a, m) => a + m.price, 0);
    body.innerHTML = `<div class="q"><p class="q__step">Tu combo ideal</p><h3 class="q__title">${esc(items[0].name)} + ${esc(items[1].name)}</h3>
      <div class="q__result">${items.map(m => `<div class="q__item"><div class="ph" data-img="${m.id}"></div><b>${esc(m.name)}</b><small>${esc(m.notes)} · ${money(m.price)}</small></div>`).join('')}</div>
      <div class="q__actions"><button class="btn btn--dark" id="qAdd">Agregar combo · ${money(sum)}</button><button class="btn btn--line" id="qAgain">Repetir</button></div></div>`;
    mountAll(body);
    $('#qAdd').addEventListener('click', () => { items.forEach(m => addLine(lineFrom(m, defaultSel(m), 1, ''))); fly($('.q__item .ph', body)); toast('Combo agregado a tu pedido'); });
    $('#qAgain').addEventListener('click', () => renderQuiz());
  }

  /* ---------- Encargos ---------- */
  function bindCake() {
    const f = $('#cakeForm');
    const min = new Date(Date.now() + 2 * 864e5);
    const iso = new Date(min.getTime() - min.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    $('#cakeDate').min = iso;
    f.addEventListener('submit', e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f));
      const err = $('#cakeErr');
      if (!d.nombre.trim()) { err.textContent = 'Cuéntanos tu nombre.'; err.hidden = false; return; }
      if (!d.fecha || d.fecha < iso) { err.textContent = 'Elige una fecha con al menos 48 horas de anticipación.'; err.hidden = false; return; }
      err.hidden = true;
      const fecha = new Date(d.fecha + 'T12:00').toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long' });
      window.open(wa(`Hola Tu Bakery 🎂 Quiero cotizar una torta por encargo:\n\n• Nombre: ${d.nombre.trim()}\n• Fecha: ${fecha}\n• Sabor: ${d.sabor}\n• Porciones: ${d.porciones}${d.idea.trim() ? `\n• Idea: ${d.idea.trim()}` : ''}`), '_blank', 'noopener');
    });
  }

  /* ---------- Galería, visita, FAQ ---------- */
  function renderGallery() {
    $('#galleryGrid').innerHTML = D.gallery.map((g, i) => `<button class="reveal" style="--d:${(i % 4) * .07}s" data-lb="${i}" aria-label="Ampliar: ${esc(g.name || 'foto ' + (i + 1))}"><div class="ph" data-img="${g.id}" data-w="900"></div><span class="gallery__cap">${esc(g.name || '')}</span></button>`).join('');
    mountAll($('#galleryGrid'));
    const lb = $('#lightbox');
    let cur = 0;
    const show = i => { cur = (i + D.gallery.length) % D.gallery.length; mountImg($('#lbImg'), D.gallery[cur].id, 1600); $('#lbCap').textContent = `${cur + 1} / ${D.gallery.length} · ${D.gallery[cur].name || ''}`; };
    $('#galleryGrid').addEventListener('click', e => {
      const b = e.target.closest('[data-lb]'); if (!b) return;
      show(+b.dataset.lb); lb.hidden = false; document.body.classList.add('no-scroll');
    });
    const close = () => { lb.hidden = true; document.body.classList.remove('no-scroll'); };
    lb.addEventListener('click', e => {
      if (e.target.closest('[data-lbnav]')) { show(cur + +e.target.closest('[data-lbnav]').dataset.lbnav); return; }
      if (e.target.closest('.ph img')) return;
      close();
    });
    addEventListener('keydown', e => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(cur + 1);
      if (e.key === 'ArrowLeft') show(cur - 1);
    });
  }
  /* ---------- Contadores y parallax de secciones ---------- */
  function bindExtras() {
    const nums = $$('[data-count]');
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; io.unobserve(e.target);
      const el = e.target, to = +el.dataset.count, t0 = performance.now(), dur = reduced ? 1 : 1600;
      (function tick(n) { const p = Math.min(1, (n - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); })(t0);
    }), { threshold: .6 });
    nums.forEach(n => io.observe(n));
    if (reduced) return;
    const pars = $$('[data-parallax]');
    const loop = () => {
      pars.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        const img = $('img', el); if (img) img.style.transform = `translate3d(0, ${k * -(+el.dataset.parallax || 60)}px, 0) scale(1.15)`;
      });
      requestAnimationFrame(loop);
    };
    loop();
  }
  function renderInfo() {
    const ig = D.brand.instagram || 'https://www.instagram.com/';
    $('#igLink').href = ig; $('#igFoot').href = ig;
    if (D.brand.igHandle) $('#igHandle').textContent = D.brand.igHandle;
    $('#addr').textContent = D.brand.address;
    $('#mapsLink').href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(D.brand.mapsQuery)}`;
    $('#waLink').href = wa('Hola Tu Bakery 👋');
    $('#waFloat').href = wa('Hola Tu Bakery 👋 Tengo una consulta'); $('#waFoot').href = wa('Hola Tu Bakery 👋');
    const map = $('#mapFrame'); if (map) map.src = `https://maps.google.com/maps?q=${encodeURIComponent(D.brand.mapsQuery)}&z=15&output=embed`;
    $('#year').textContent = new Date().getFullYear();
    $('#faq').innerHTML = D.faq.map(f => `<details class="reveal"><summary>${esc(f.q)}</summary><div class="faq__a"><p>${esc(f.a)}</p></div></details>`).join('');
    $$('#faq details').forEach(d => d.addEventListener('toggle', () => {
      if (!d.open || reduced) return;
      const a = $('.faq__a', d);
      a.animate([{ height: '0px', opacity: 0 }, { height: a.scrollHeight + 'px', opacity: 1 }], { duration: 450, easing: 'cubic-bezier(.22,1,.36,1)' });
    }));
  }

  /* ---------- Reveal ---------- */
  const revealIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
  }), { threshold: .15, rootMargin: '0px 0px -6% 0px' }) : null;
  function observeReveals(root = document) {
    $$('.reveal, .reveal-img', root).forEach(el => {
      if (!revealIO || reduced) return el.classList.add('in');
      revealIO.observe(el);
    });
  }

  /* ---------- Nav, cursor, magnetismo, parallax ---------- */
  function bindChrome() {
    const nav = $('#nav');
    const onScroll = () => nav.classList.toggle('scrolled', scrollY > 30);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();

    const links = $$('.nav__links a');
    const secIO = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    ['historia', 'carta', 'horno', 'antojo', 'encargos', 'visitanos'].forEach(id => secIO.observe($('#' + id)));

    const burger = $('#burger'), mnav = $('#mobileNav');
    const toggle = force => {
      const open = force ?? !mnav.classList.contains('open');
      mnav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open);
      document.body.classList.toggle('no-scroll', open);
    };
    burger.addEventListener('click', () => toggle());
    $$('a', mnav).forEach(a => a.addEventListener('click', () => toggle(false)));

    if (!fine || reduced) return;
    // Cursor
    const cur = $('#cursor'), label = $('#cursorLabel');
    let mx = -100, my = -100, cx = -100, cy = -100;
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; cur.style.opacity = 1; });
    document.addEventListener('pointerover', e => {
      const t = e.target.closest('.card, [data-lb], .q__opt');
      cur.classList.toggle('big', !!t);
      label.textContent = t ? (t.matches('[data-lb]') ? 'Abrir' : t.matches('.q__opt') ? 'Elegir' : 'Ver') : '';
    });
    // Magnético
    $$('.magnetic').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px, ${(e.clientY - r.top - r.height / 2) * .3}px)`;
      });
      b.addEventListener('pointerleave', () => (b.style.transform = ''));
    });
    (function loop() {
      cx += (mx - cx) * .18; cy += (my - cy) * .18;
      cur.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* ---------- Loader e inicio ---------- */
  function loader() {
    const el = $('#loader');
    const finish = () => {
      el.classList.add('done');
      document.body.classList.remove('is-loading');
      document.body.classList.add('ready');
      setTimeout(() => el.remove(), 1200);
    };
    if (reduced) { el.remove(); document.body.classList.remove('is-loading'); document.body.classList.add('ready'); return; }
    const fill = $('#loaderFill'), foam = $('#loaderFoam'), pct = $('#loaderPct');
    const start = performance.now(), dur = 1700;
    let loaded = false;
    Promise.race([Promise.all([document.fonts ? document.fonts.ready : 0, new Promise(r => addEventListener('load', r, { once: true }))]), new Promise(r => setTimeout(r, 4000))]).then(() => (loaded = true));
    (function tick(now) {
      let p = Math.min(1, (now - start) / dur);
      if (!loaded) p = Math.min(p, .9);
      const e = 1 - Math.pow(1 - p, 3);
      const y = 104 - e * 62;
      fill.setAttribute('y', y); foam.setAttribute('y', y - 4);
      pct.textContent = Math.round(e * 100);
      if (p < 1) requestAnimationFrame(tick); else setTimeout(finish, 250);
    })(start);
  }

  /* ---------- Init ---------- */
  loader();
  mountAll();
  renderStatus();
  renderOven();
  renderTabs();
  renderGrid(true);
  bindCarta();
  renderCart();
  bindDrawer();
  bindModal();
  renderQuiz();
  bindCake();
  renderGallery();
  renderInfo();
  observeReveals();
  bindChrome();
  bindExtras();
  setInterval(() => { renderStatus(); }, 60000);
})();
