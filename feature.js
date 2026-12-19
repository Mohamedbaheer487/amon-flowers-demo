/* Amon Flowers - bouquet builder: pick flowers, size, wrapping and card; see it live; the order lands in the shop's dashboard. */
window.FEATURE = (() => {
 const F = [
  { id: 'red', c: '#b3123a', c2: '#e0425f', ar: 'ورد أحمر', en: 'Red roses' },
  { id: 'pink', c: '#ef8fae', c2: '#ffc2d4', ar: 'ورد بينك', en: 'Pink roses' },
  { id: 'white', c: '#f4efe6', c2: '#ffffff', ar: 'ورد أبيض', en: 'White roses' },
  { id: 'tulip', c: '#e8603c', c2: '#ffa07f', ar: 'توليب', en: 'Tulips' },
  { id: 'lily', c: '#f6e7f0', c2: '#d98cb5', ar: 'ليليام', en: 'Lilies' },
  { id: 'sun', c: '#f2b51b', c2: '#6b3e12', ar: 'عباد شمس', en: 'Sunflowers' },
  { id: 'baby', c: '#ffffff', c2: '#e9e4da', ar: 'جيبسوفيلا', en: 'Baby\'s breath', small: 1 },
  { id: 'green', c: '#6f8f6a', c2: '#9db795', ar: 'أوراق خضراء', en: 'Eucalyptus', leaf: 1 }
 ];
 const W = [{ id: 'kraft', c: '#c8a57c', ar: 'كرافت', en: 'Kraft' }, { id: 'blush', c: '#f3c9cf', ar: 'بينك فاتح', en: 'Blush' }, { id: 'black', c: '#262222', ar: 'أسود', en: 'Black' }, { id: 'ivory', c: '#f3ede1', ar: 'أوف وايت', en: 'Ivory' }];
 const SZ = [{ id: 's', n: 9, ar: 'صغير', en: 'Small' }, { id: 'm', n: 15, ar: 'وسط', en: 'Medium' }, { id: 'l', n: 25, ar: 'كبير', en: 'Large' }];
 const st = { mix: { red: 5, pink: 3, baby: 2, green: 2 }, wrap: 'blush', size: 'm', day: 1 };
 const L = {
  ar: { kick: 'صمّم باقتك', title: 'اختار الورد، <em>وشوف البوكيه قدامك.</em>', sub: 'اختار نوع الورد والعدد والتغليف، واكتب الكارت. الطلب بيوصل للمحل على طول ونبعتلك صورة قبل التوصيل.', flowers: 'الورد', size: 'المقاس', wrap: 'التغليف', card: 'كلام الكارت', cardPh: 'مثلًا: كل سنة وإنتي طيبة', when: 'إمتى؟', today: 'النهارده', tmr: 'بكرة', after: 'بعد بكرة', name: 'اسمك', phone: 'واتساب', area: 'التوصيل لـ', areaPh: 'المنطقة، أو استلام من المحل', stems: 'وردة', send: 'اطلب البوكيه', need: 'اختار ورد واكتب اسمك ورقمك', ok: 'وصل طلبك! رقم الطلب', wa: 'ابعته على واتساب', tip: 'المقاس بيظبط العدد تلقائيًا، وتقدر تزود أو تقلل أي نوع.' },
  en: { kick: 'Build a bouquet', title: 'Pick the flowers, <em>watch your bouquet grow.</em>', sub: 'Choose flowers, size and wrapping, and write your card. The order goes straight to the shop and we send you a photo before delivery.', flowers: 'Flowers', size: 'Size', wrap: 'Wrapping', card: 'Card message', cardPh: 'e.g. Happy birthday, with love', when: 'When?', today: 'Today', tmr: 'Tomorrow', after: 'Day after', name: 'Your name', phone: 'WhatsApp', area: 'Deliver to', areaPh: 'Area, or pick up in the shop', stems: 'stems', send: 'Order this bouquet', need: 'Add flowers, your name and number', ok: 'Order received! Order no.', wa: 'Send on WhatsApp', tip: 'The size sets the number of stems; add or remove any flower.' }
 };
 const total = () => Object.values(st.mix).reduce((a, b) => a + b, 0);
 function fit() { const sz = SZ.find(s => s.id === st.size).n, t = total(); if (!t) { st.mix = { red: sz - 4, green: 4 }; return; } const k = sz / t; let sum = 0; const keys = Object.keys(st.mix); keys.forEach(x => { st.mix[x] = Math.max(1, Math.round(st.mix[x] * k)); sum += st.mix[x]; }); st.mix[keys[0]] += sz - sum; if (st.mix[keys[0]] < 1) st.mix[keys[0]] = 1; }
 function svg() {
  const list = []; F.forEach(f => { for (let i = 0; i < (st.mix[f.id] || 0); i++) list.push(f); });
  const leaves = list.filter(f => f.leaf), small = list.filter(f => f.small), main = list.filter(f => !f.leaf && !f.small);
  const order = [...leaves, ...main, ...small], n = order.length || 1, w = W.find(x => x.id === st.wrap).c;
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const blooms = order.map((f, i) => {
   const ring = Math.sqrt((i + .5) / n), a = i * 2.399, r = 22 + ring * (40 + n * 1.6);
   const x = 160 + Math.cos(a) * r * 1.05, y = 140 + Math.sin(a) * r * .62 - (f.leaf ? 10 : 0), s = f.small ? 7 : f.leaf ? 16 : 15 + rnd() * 4;
   if (f.leaf) return `<ellipse cx="${x}" cy="${y}" rx="${s * .55}" ry="${s * 1.25}" transform="rotate(${(a * 57) % 180} ${x} ${y})" fill="${f.c}" opacity=".95"/>`;
   if (f.small) return `<g fill="${f.c}" stroke="${f.c2}" stroke-width=".6"><circle cx="${x}" cy="${y}" r="${s * .45}"/><circle cx="${x + 6}" cy="${y - 4}" r="${s * .38}"/><circle cx="${x - 5}" cy="${y + 3}" r="${s * .4}"/></g>`;
   if (f.id === 'sun') return `<g><circle cx="${x}" cy="${y}" r="${s}" fill="${f.c}"/><circle cx="${x}" cy="${y}" r="${s * .45}" fill="${f.c2}"/></g>`;
   if (f.id === 'tulip') return `<path d="M${x - s * .7} ${y + s * .4} Q${x - s * .8} ${y - s} ${x} ${y - s * .9} Q${x + s * .8} ${y - s} ${x + s * .7} ${y + s * .4} Z" fill="${f.c}"/><path d="M${x} ${y - s * .8} L${x} ${y + s * .3}" stroke="${f.c2}" stroke-width="2"/>`;
   return `<g><circle cx="${x}" cy="${y}" r="${s}" fill="${f.c}"/><circle cx="${x}" cy="${y}" r="${s * .66}" fill="none" stroke="${f.c2}" stroke-width="2.2" opacity=".85"/><circle cx="${x}" cy="${y}" r="${s * .32}" fill="none" stroke="${f.c2}" stroke-width="2" opacity=".9"/></g>`;
  }).join('');
  return `<svg viewBox="0 0 320 330" role="img" aria-label="bouquet preview"><defs><linearGradient id="wg" x1="0" x2="1"><stop offset="0" stop-color="${w}" stop-opacity=".82"/><stop offset=".5" stop-color="${w}"/><stop offset="1" stop-color="${w}" stop-opacity=".78"/></linearGradient></defs>
   <path d="M60 150 L160 320 L260 150 Q160 120 60 150Z" fill="url(#wg)"/>${blooms}
   <path d="M88 168 L160 320 L232 168 Q160 196 88 168Z" fill="${w}" stroke="rgba(0,0,0,.08)"/><path d="M135 262 Q160 252 185 262 L176 276 Q160 270 144 276Z" fill="#7a1f3d"/><path d="M160 268 l-22 26 M160 268 l20 28" stroke="#7a1f3d" stroke-width="5" stroke-linecap="round"/></svg>`;
 }
 function draw(ctx) {
  const l = L[ctx.lang];
  ctx.$('#bqArt').innerHTML = svg();
  ctx.$('#bqCount').textContent = total() + ' ' + l.stems;
  ctx.$$('[data-fq]').forEach(e => e.textContent = st.mix[e.dataset.fq] || 0);
  ctx.$$('[data-fl]').forEach(e => e.classList.toggle('on', !!st.mix[e.dataset.fl]));
  const card = ctx.$('#bqCard').value.trim(); ctx.$('#bqCardShow').textContent = card || '…'; ctx.$('#bqCardShow').classList.toggle('empty', !card);
 }
 return {
  render(ctx) {
   const l = L[ctx.lang];
   return `<div class="feat bq-w"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="bq"><div class="bq-stage"><div class="bq-art" id="bqArt"></div><p class="bq-count" id="bqCount"></p><div class="bq-card"><small>${ctx.nm(ctx.C.name)}</small><p id="bqCardShow" class="empty">…</p></div></div>
   <div class="bq-ctl">
    <p class="bq-l">${l.flowers}</p><div class="bq-fl">${F.map(f => `<div class="fl-row" data-fl="${f.id}"><i style="background:radial-gradient(circle at 40% 35%,${f.c2},${f.c})"></i><span>${ctx.nm(f)}</span><button type="button" data-dec="${f.id}" aria-label="-">−</button><b data-fq="${f.id}">0</b><button type="button" data-inc="${f.id}" aria-label="+">+</button></div>`).join('')}</div>
    <p class="mut bq-tip">${l.tip}</p>
    <div class="bq-two"><div><p class="bq-l">${l.size}</p><div class="seg3">${SZ.map(s => `<button type="button" data-sz="${s.id}" class="${s.id === st.size ? 'on' : ''}">${ctx.nm(s)}<small>${s.n}</small></button>`).join('')}</div></div>
    <div><p class="bq-l">${l.wrap}</p><div class="sw">${W.map(w => `<button type="button" data-wr="${w.id}" class="${w.id === st.wrap ? 'on' : ''}" title="${ctx.nm(w)}"><i style="background:${w.c}"></i><span>${ctx.nm(w)}</span></button>`).join('')}</div></div></div>
    <label><span>${l.card}</span><input id="bqCard" maxlength="90" placeholder="${l.cardPh}"></label>
    <div class="seg3">${[l.today, l.tmr, l.after].map((x, i) => `<button type="button" data-bd="${i}" class="${st.day === i ? 'on' : ''}">${x}</button>`).join('')}</div>
    <div class="bq-two"><label><span>${l.name}</span><input id="bqName" autocomplete="name"></label><label><span>${l.phone}</span><input id="bqPhone" dir="ltr" inputmode="tel"></label></div>
    <label><span>${l.area}</span><input id="bqArea" placeholder="${l.areaPh}"></label>
    <button type="button" class="btn pri wide" id="bqSend">${l.send}</button><p class="err" id="bqErr" hidden>${l.need}</p><div class="bq-ok" id="bqOk" hidden></div>
   </div></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; draw(ctx);
   ctx.$$('[data-inc]').forEach(b => b.onclick = () => { st.mix[b.dataset.inc] = (st.mix[b.dataset.inc] || 0) + 1; draw(ctx); });
   ctx.$$('[data-dec]').forEach(b => b.onclick = () => { const k = b.dataset.dec; if (st.mix[k]) { st.mix[k]--; if (!st.mix[k]) delete st.mix[k]; } draw(ctx); });
   ctx.$$('[data-sz]').forEach(b => b.onclick = () => { st.size = b.dataset.sz; ctx.$$('[data-sz]').forEach(x => x.classList.toggle('on', x === b)); fit(); draw(ctx); });
   ctx.$$('[data-wr]').forEach(b => b.onclick = () => { st.wrap = b.dataset.wr; ctx.$$('[data-wr]').forEach(x => x.classList.toggle('on', x === b)); draw(ctx); });
   ctx.$$('[data-bd]').forEach(b => b.onclick = () => { st.day = +b.dataset.bd; ctx.$$('[data-bd]').forEach(x => x.classList.toggle('on', x === b)); });
   $('#bqCard').oninput = () => draw(ctx);
   $('#bqSend').onclick = () => {
    const l = L[ctx.lang], n = $('#bqName').value.trim(), ph = $('#bqPhone').value.replace(/\D/g, '');
    if (!total() || n.length < 2 || ph.length < 8) { $('#bqErr').hidden = false; return; }
    $('#bqErr').hidden = true;
    const mixTxt = F.filter(f => st.mix[f.id]).map(f => st.mix[f.id] + ' ' + f.en).join(', '), wrap = W.find(w => w.id === st.wrap).en, area = $('#bqArea').value.trim();
    const it = ctx.DB.add({ name: n, phone: ph, services: ['hand'], date: ctx.DB.off(st.day), time: '', how: area ? 'deliver' : 'pickup', area, card: $('#bqCard').value.trim(), status: 'new', source: 'website', notes: `Bouquet: ${mixTxt} · ${wrap} wrapping (${total()} stems)` });
    $('#bqOk').hidden = false; $('#bqOk').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(`Amon Flowers order ${it.id}\n${mixTxt}\n${wrap} wrapping\nCard: ${it.card || '-'}\n${it.date} · ${area || 'Pickup'}\n${n}`)}">${l.wa}</a>`;
   };
  }
 };
})();
