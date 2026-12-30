/* GlowMix Lab — simulasi layering skincare (guest-first, localStorage) */
(function () {
  'use strict';

  var D = window.GlowData;
  var CATS = D.CATS, INGS = D.INGS, SKINS = D.SKINS;
  var byId = {}, catById = {}, skinById = {};
  INGS.forEach(function (i) { byId[i.id] = i; });
  CATS.forEach(function (c) { catById[c.id] = c; });
  SKINS.forEach(function (s) { skinById[s.id] = s; });
  var ing = function (id) { return byId[id]; };
  var catOf = function (i) { return catById[i.cat]; };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  };

  /* ---------- Ikon ---------- */
  var ICONS = {
    sparkle: '<path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z"/><path d="M19 16v4M17 18h4"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
    'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-up': '<path d="m18 15-6-6-6 6"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
    pencil: '<path d="M17 3l4 4L8 20l-5 1 1-5z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    droplet: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3"/><path d="M7.5 15h9"/>',
    waves: '<path d="M2 9c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 16c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M12 8v4M12 15.5h.01"/>',
    grip: '<circle cx="9" cy="6" r="1.3"/><circle cx="15" cy="6" r="1.3"/><circle cx="9" cy="12" r="1.3"/><circle cx="15" cy="12" r="1.3"/><circle cx="9" cy="18" r="1.3"/><circle cx="15" cy="18" r="1.3"/>'
  };
  function I(name, cls) {
    return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  /* ---------- Ilustrasi wajah ---------- */
  var faceUid = 0;
  function face(state, welcome) {
    var id = 'fc' + (++faceUid);
    var col = { idle: '#D9B3BF', safe: '#2B9A66', warn: '#D9821E', danger: '#D8435E' }[state];
    var bg = welcome ? '#FFDDE8' : { idle: '#FBEFF2', safe: '#E4F5EB', warn: '#FFF3DD', danger: '#FFDDE4' }[state];
    var ringCol = welcome ? '#FFFFFF' : col;
    var ringW = welcome ? 7 : 3;
    var dash = (state === 'idle' || state === 'safe' || welcome) ? '' : ' stroke-dasharray="7 6"';
    var ink = '#4A2332';
    var eyes, mouth, extra = '';
    if (state === 'idle') {
      eyes = '<circle cx="87" cy="108" r="3" fill="' + ink + '"/><circle cx="113" cy="108" r="3" fill="' + ink + '"/>';
      mouth = '<path d="M93 132h14" stroke="#C0556F" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
    } else if (state === 'safe') {
      eyes = '<path d="M81 107q6-7 12 0M107 107q6-7 12 0" stroke="' + ink + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
      mouth = '<path d="M92 130q8 8 16 0" stroke="#D65A7D" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
    } else if (state === 'warn') {
      eyes = '<circle cx="87" cy="108" r="3" fill="' + ink + '"/><circle cx="113" cy="108" r="3" fill="' + ink + '"/>' +
        '<path d="M80 100L94 95M120 100L106 95" stroke="' + ink + '" stroke-width="2.6" stroke-linecap="round"/>';
      mouth = '<path d="M93 133q3.5-3 7 0t7 0" stroke="#C0556F" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
      extra = '<circle cx="74" cy="118" r="1.6" fill="#E98A97"/><circle cx="127" cy="121" r="1.6" fill="#E98A97"/>';
    } else {
      eyes = '<circle cx="87" cy="109" r="3.4" fill="' + ink + '"/><circle cx="113" cy="109" r="3.4" fill="' + ink + '"/>' +
        '<path d="M79 95L95 102M121 95L105 102" stroke="' + ink + '" stroke-width="3.2" stroke-linecap="round"/>';
      mouth = '<path d="M92 137q8-8 16 0" stroke="#B32A45" stroke-width="2.8" fill="none" stroke-linecap="round"/>';
      extra = '<path d="M128 92c3 4 5 7 5 9.5a5 5 0 0 1-10 0c0-2.5 2-5.5 5-9.5z" fill="#6FB6E0"/>' +
        '<circle cx="73" cy="119" r="2" fill="#E8647C"/><circle cx="128" cy="122" r="2" fill="#E8647C"/><circle cx="82" cy="126" r="1.6" fill="#E8647C"/>';
    }
    var blush = state === 'danger' ? '#F08094' : '#F5A3B1';
    var badge = state === 'safe'
      ? '<path d="M-5 0l3.5 3.5L5-3.5" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
      : '<path d="M0-5.5V1.5" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/><circle cx="0" cy="5.6" r="1.6" fill="#fff"/>';
    var sparkles = state === 'safe' && !welcome
      ? '<path transform="translate(34 104) scale(.8)" d="M0-8C1-3 3-1 8 0C3 1 1 3 0 8C-1 3-3 1-8 0C-3-1-1-3 0-8Z" fill="#2B9A66"/>' +
        '<path transform="translate(168 64) scale(.6)" d="M0-8C1-3 3-1 8 0C3 1 1 3 0 8C-1 3-3 1-8 0C-3-1-1-3 0-8Z" fill="#F3A6BA"/>'
      : (welcome ? '<path transform="translate(24 62) scale(.7)" d="M0-8C1-3 3-1 8 0C3 1 1 3 0 8C-1 3-3 1-8 0C-3-1-1-3 0-8Z" fill="#F3A6BA"/><path transform="translate(176 44) scale(.9)" d="M0-8C1-3 3-1 8 0C3 1 1 3 0 8C-1 3-3 1-8 0C-3-1-1-3 0-8Z" fill="#D65A7D"/>' : '');
    return '<svg viewBox="0 0 200 200" role="img" aria-label="Ilustrasi wajah: ' + (state === 'idle' ? 'netral' : state === 'safe' ? 'tenang' : state === 'warn' ? 'waspada' : 'iritasi') + '" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><clipPath id="' + id + '"><circle cx="100" cy="100" r="88"/></clipPath></defs>' +
      '<circle cx="100" cy="100" r="88" fill="' + bg + '" stroke="' + ringCol + '" stroke-width="' + ringW + '"' + dash + '/>' +
      '<g clip-path="url(#' + id + ')">' +
      '<ellipse cx="100" cy="108" rx="46" ry="54" fill="#6B3A47"/>' +
      '<path d="M44 204C44 178 70 168 100 168C130 168 156 178 156 204Z" fill="#F3DDE0"/>' +
      '<rect x="90" y="148" width="20" height="26" rx="7" fill="#FBD8C0"/>' +
      '<circle cx="62" cy="114" r="6.5" fill="#FBD8C0"/><circle cx="138" cy="114" r="6.5" fill="#FBD8C0"/>' +
      '<ellipse cx="100" cy="112" rx="38" ry="42" fill="#FFE7D2"/>' +
      '<path d="M58 100C48 124 50 152 64 160L72 152C66 138 64 120 68 106Z" fill="#6B3A47"/>' +
      '<path transform="translate(200 0) scale(-1 1)" d="M58 100C48 124 50 152 64 160L72 152C66 138 64 120 68 106Z" fill="#6B3A47"/>' +
      '<path d="M61 104C58 70 78 56 100 56C122 56 142 70 139 104C131 92 118 84 100 84C82 84 69 92 61 104Z" fill="#6B3A47"/>' +
      '<path d="M60 92C72 72 128 72 140 92L136 99C126 84 74 84 64 99Z" fill="#F4A6BA"/>' +
      '<path d="M100 76C90 64 78 68 80 78C82 86 94 82 100 76Z" fill="#E0678A"/><path d="M100 76C110 64 122 68 120 78C118 86 106 82 100 76Z" fill="#E0678A"/>' +
      '<circle cx="100" cy="76" r="5" fill="#C9456B"/>' +
      '<ellipse cx="77" cy="123" rx="8" ry="5" fill="' + blush + '" opacity=".75"/><ellipse cx="123" cy="123" rx="8" ry="5" fill="' + blush + '" opacity=".75"/>' +
      '<path d="M100 112q-3.5 6 0 8" stroke="#E7A592" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      eyes + mouth + extra +
      '</g>' + sparkles +
      (state === 'idle' ? '' : '<g transform="translate(152 150)"><circle r="14.5" fill="#fff"/><circle r="11.5" fill="' + col + '"/>' + badge + '</g>') +
      '</svg>';
  }

  /* ---------- State & penyimpanan ---------- */
  var KEY_DRAFT = 'glowmix:draft:v1', KEY_RT = 'glowmix:routines:v1';
  var store = {
    get: function (k, f) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : f; } catch (e) { return f; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage penuh/diblokir */ } }
  };
  function fresh() { return { time: null, skins: [], picked: [], order: [], applied: [], selected: null, alerted: false }; }
  var S = Object.assign(fresh(), store.get(KEY_DRAFT, {}));
  function sanitize() {
    var valid = function (a) { return Array.isArray(a) ? a.filter(function (id) { return byId[id]; }) : []; };
    S.time = (S.time === 'am' || S.time === 'pm') ? S.time : null;
    S.skins = Array.isArray(S.skins) ? S.skins.filter(function (s) { return skinById[s]; }) : [];
    S.picked = valid(S.picked); S.order = valid(S.order); S.applied = valid(S.applied);
    S.skins = S.skins.slice(0, 1);
    if (!byId[S.selected]) S.selected = null;
  }
  sanitize();
  var routines = store.get(KEY_RT, []);
  if (!Array.isArray(routines)) routines = [];
  var saved = routines.filter(function (r) { return !/^sample/.test(r.id); });
  if (saved.length !== routines.length) { routines = saved; store.set(KEY_RT, routines); }
  var persist = function () { store.set(KEY_DRAFT, S); };
  var persistRt = function () { store.set(KEY_RT, routines); };

  var ui = { modal: null, pulse: false, focusSel: null, restoreFocus: null, filter: 'all', q: '', modalSig: '' };

  /* ---------- Helper umum ---------- */
  var timeLabel = function (t) { return t === 'am' ? 'Pagi' : t === 'pm' ? 'Malam' : ''; };
  function joinList(a) { return a.length <= 1 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' & ' + a[a.length - 1]; }
  function skinText(skins) {
    return 'Kulit ' + joinList((skins || []).map(function (s) { return skinById[s].label; }));
  }
  function ctxText(c) { c = c || S; return 'Rutinitas ' + timeLabel(c.time) + ' · ' + skinText(c.skins); }
  function pickedCats() {
    var out = [];
    S.picked.forEach(function (id) { var c = ing(id).cat; if (out.indexOf(c) < 0) out.push(c); });
    return out;
  }
  function syncOrder() {
    S.order = S.order.filter(function (id) { return S.picked.indexOf(id) >= 0; })
      .concat(S.picked.filter(function (id) { return S.order.indexOf(id) < 0; }));
  }

  /* ---------- Mesin analisis keamanan ---------- */
  function pairIssue(a, b, sens) {
    var has = function (x, y) {
      return (a.flags.indexOf(x) >= 0 && b.flags.indexOf(y) >= 0) || (a.flags.indexOf(y) >= 0 && b.flags.indexOf(x) >= 0);
    };
    var rinse = a.flags.indexOf('rinse') >= 0 || b.flags.indexOf('rinse') >= 0;
    var names = a.short + ' + ' + b.short;
    if (has('retinol', 'exfoliant')) {
      return rinse
        ? { level: 'warn', title: 'Retinol + AHA/BHA', text: names + ' cukup keras bila dipakai bersamaan; pantau kemerahan.' }
        : { level: 'danger', title: 'Retinol + AHA/BHA', text: names + ' dapat memicu iritasi kuat' + (sens ? ' pada kulit sensitif' : '') + '.' };
    }
    if (has('retinol', 'vitc')) {
      return { level: 'danger', title: 'Retinol + Vitamin C', text: names + ' dapat memicu iritasi kuat' + (sens ? ' pada kulit sensitif' : '') + '.' };
    }
    if (has('vitc', 'exfoliant')) {
      return { level: 'warn', title: 'Vitamin C + AHA/BHA', text: names + ' cukup keras bila dipakai bersamaan; pantau kemerahan.' };
    }
    return null;
  }

  function analyze(ids, full, ctx) {
    ctx = ctx || S;
    var items = ids.map(ing), sens = ctx.skins.indexOf('sensitif') >= 0, issues = [], pen = 0;
    var mult = sens ? 1.25 : 1, i, j;
    if (full) {
      for (i = 0; i < items.length - 1; i++) {
        var a = items[i], b = items[i + 1], ra = catOf(a).rank, rb = catOf(b).rank;
        if (ra > rb) {
          var text = rb === 0 ? catOf(b).name + ' sebaiknya dipakai paling awal.'
            : ra === 5 ? 'Sunscreen harus jadi lapisan paling akhir.'
            : 'Tekstur ' + catOf(a).name + ' lebih kental dari ' + catOf(b).name + '.';
          issues.push({ kind: 'order', level: 'warn', title: 'Urutan Perlu Dirapikan', text: text, ids: [a.id, b.id] });
          pen += 22;
        }
      }
    }
    for (i = 0; i < items.length; i++) {
      for (j = i + 1; j < items.length; j++) {
        var p = pairIssue(items[i], items[j], sens);
        if (p) {
          issues.push({ kind: 'conflict', level: p.level, title: p.title, text: p.text, ids: [items[i].id, items[j].id], names: items[i].short + ' + ' + items[j].short });
          pen += p.level === 'danger' ? Math.round(40 * mult) : 15;
        }
      }
    }
    if (full) {
      items.forEach(function (it) {
        if (it.time !== 'both' && it.time !== ctx.time) {
          var t = it.cat === 'sunscreen' ? 'Sunscreen tidak diperlukan pada rutinitas malam.' : it.short + ' lebih ideal dipakai ' + (it.time === 'pm' ? 'malam' : 'pagi') + ' hari.';
          issues.push({ kind: 'timing', level: 'warn', title: 'Waktu Pemakaian', text: t, ids: [it.id] });
          pen += 10;
        }
      });
      if (ctx.time === 'am' && items.length && !items.some(function (it) { return it.cat === 'sunscreen'; })) {
        issues.push({ kind: 'timing', level: 'warn', title: 'Proteksi UV', text: 'Tambahkan Sunscreen sebagai lapisan terakhir di rutinitas pagi.', ids: [] });
        pen += 10;
      }
    }
    var rank = { order: 0, conflict: 1, timing: 2 };
    issues.sort(function (x, y) { return rank[x.kind] - rank[y.kind]; });
    var level = issues.some(function (x) { return x.level === 'danger'; }) ? 'danger' : (issues.length ? 'warn' : 'safe');
    return { issues: issues, level: level, score: Math.max(0, Math.round(100 - pen)) };
  }

  /* ---------- Komponen tampilan ---------- */
  var STEP_LABELS = ['Konteks', 'Pilih Produk', 'Urutkan', 'Try-Out Wajah'];
  /* Step 1 kembali ke halaman tempat simulasi dimulai (tetap diingat setelah refresh) */
  var KEY_FROM = 'glowmix:from';
  function stepOneBack() {
    try {
      var from = sessionStorage.getItem(KEY_FROM);
      return from === 'daftar' ? '#/rutinitas/daftar' : from === 'rutinitas' ? '#/rutinitas' : '#/';
    } catch (e) { return '#/'; }
  }
  function stepbar(n) {
    var back = n === 1 ? stepOneBack() : '#/step/' + (n - 1);
    var pills = STEP_LABELS.map(function (l, i) {
      var k = i + 1, label = k + '. ' + l;
      if (k === n) return '<li class="current" aria-current="step">' + label + '</li>';
      if (k < n) return '<li class="done"><a href="#/step/' + k + '">' + label + '</a></li>';
      return '<li>' + label + '</li>';
    }).join('');
    var dots = [1, 2, 3, 4].map(function (k) { return '<i class="' + (k <= n ? 'on' : '') + '"></i>'; }).join('');
    return '<div class="stepbar"><div class="stepbar-l">' +
      '<a class="btn btn-back" href="' + back + '" aria-label="Kembali">' + I('chevron-left') + '<span>Kembali</span></a>' +
      '<span class="chip-step"><span class="d-only">Step ' + n + ' dari 4</span><span class="m-only">Step ' + n + '/4</span></span></div>' +
      '<ol class="pills" aria-label="Langkah simulasi">' + pills + '</ol><div class="dots" aria-hidden="true">' + dots + '</div></div>' +
      '<div class="progress" aria-hidden="true"><span style="width:' + (n * 25) + '%"></span></div>';
  }

  function viewHome() {
    return '<section class="hero card" aria-labelledby="t-home"><div class="hero-copy">' +
      '<span class="tag-pill"><span class="d-only">GlowMix Lab · Simulasi Layering Skincare</span><span class="m-only">GlowMix Lab · Guest-First</span></span>' +
      '<h1 class="h-display" id="t-home">Halo, selamat datang<br class="d-only"> di GlowMix Lab</h1>' +
      '<p class="lead">Simulasikan urutan dan kombinasi skincare sesuai kondisi kulitmu agar aman, tenang, dan bebas iritasi — langsung dari browser tanpa perlu login.</p>' +
      '<div class="hero-cta"><a class="btn btn-primary btn-lg" href="#/step/1" data-act="new-sim">Mulai Simulasi ' + I('arrow-right') + '</a>' +
      '<a class="btn btn-soft btn-lg btn-explore" href="#/kamus">Jelajahi Kamus Bahan</a></div>' +
      '<ul class="perks"><li>✓ Tanpa login</li><li>✓ Cek bahan bentrok otomatis</li><li>✓ Simpan di perangkat (localStorage)</li></ul>' +
      '</div><div class="hero-art">' + face('safe', true) + '</div></section>';
  }

  function viewStep1() {
    var ok = !!S.time && S.skins.length > 0;
    var hint = ok ? '' : !S.time && !S.skins.length ? 'Pilih waktu pemakaian dan kondisi kulit' : !S.time ? 'Pilih waktu pemakaian' : 'Pilih kondisi kulit';
    var times = [
      { id: 'am', title: 'Pagi', sub: 'Fokus proteksi UV & cerah', icon: 'sun', msub: 'Proteksi UV & cerah' },
      { id: 'pm', title: 'Malam', sub: 'Fokus regenerasi & repair', icon: 'moon', msub: 'Regenerasi & repair' }
    ].map(function (t) {
      return '<button type="button" role="radio" class="choice ' + t.id + '" aria-checked="' + (S.time === t.id) + '" data-act="time" data-v="' + t.id + '">' +
        '<span class="tile">' + I(t.icon) + '</span><span><strong>' + t.title + '</strong><span class="sub"><span class="d-only">' + t.sub + '</span><span class="m-only">' + t.msub + '</span></span></span></button>';
    }).join('');
    var skins = SKINS.map(function (k) {
      var on = S.skins.indexOf(k.id) >= 0;
      return '<button type="button" role="radio" class="skin" aria-checked="' + on + '" data-act="skin" data-v="' + k.id + '"><span class="tick">' + I('check') + '</span>' +
        '<strong>' + k.label + '</strong><span class="sub">' + k.sub + '</span></button>';
    }).join('');
    return stepbar(1) + '<section class="panel card" aria-labelledby="t-s1"><h1 class="h-display" id="t-s1">Kapan &amp; bagaimana kondisi kulitmu?</h1>' +
      '<p class="lead">Kami akan menyesuaikan saran keamanan bahan aktif berdasarkan pilihanmu.</p>' +
      '<div class="two-col"><div><h2 class="eyebrow">Waktu pemakaian</h2><div class="choices" role="radiogroup" aria-label="Waktu pemakaian">' + times + '</div></div>' +
      '<div><h2 class="eyebrow">Kondisi kulit saat ini (pilih satu)</h2><div class="skins" role="radiogroup" aria-label="Kondisi kulit">' + skins + '</div></div></div>' +
      '<div class="actions">' + (hint ? '<span class="hint-small">' + hint + '</span>' : '') +
      '<button type="button" class="btn btn-primary btn-lg" data-act="to2"' + (ok ? '' : ' disabled') + '><span class="d-only">Lanjut ke Pilih Produk</span><span class="m-only">Lanjut</span> ' + I('arrow-right') + '</button></div></section>';
  }

  function catTone(c) { return 'tone-' + c.tone; }
  function viewStep2() {
    var cats = pickedCats(), nIng = S.picked.length, can = cats.length >= 2;
    var cards = CATS.map(function (c) {
      var mine = S.picked.filter(function (id) { return ing(id).cat === c.id; });
      var on = mine.length > 0;
      var warn = mine.some(function (id) { return fitTag(ing(id)) && fitTag(ing(id)).cls === 'warn'; });
      var sub = !on ? c.empty : (mine.length === 1 ? ing(mine[0]).name : ing(mine[0]).short + ' +' + (mine.length - 1));
      if (warn) sub = 'Cek kecocokan';
      var right = !on ? '<span class="plus">' + I('plus') + '</span>'
        : warn ? '<span class="shield">' + I('shield') + '</span>'
        : '<span class="badge safe">' + mine.length + ' bahan</span>';
      return '<button type="button" class="cat' + (warn ? ' caution' : on ? ' on' : '') + '" data-act="open-picker" data-cat="' + c.id + '" aria-label="' + c.name + ': ' + (on ? mine.length + ' bahan dipilih' : 'belum dipilih') + '. Buka pilihan bahan">' +
        '<span class="cat-top"><span class="tile ' + catTone(c) + '">' + I(c.icon) + '</span>' + right + '</span>' +
        '<span><h3>' + c.name + '</h3><span class="cat-sub">' + esc(sub) + '</span></span></button>';
    }).join('');
    var rows = cats.map(function (cid) {
      var names = S.picked.filter(function (id) { return ing(id).cat === cid; }).map(function (id) { return ing(id).short; }).join(', ');
      return '<div><dt>' + catById[cid].name + '</dt><dd>' + esc(names) + '</dd></div>';
    }).join('');
    var summary = '<aside class="summary card" aria-label="Ringkasan pilihan"><span class="eyebrow">Ringkasan pilihanmu</span>' +
      '<h2>' + cats.length + ' Kategori · ' + nIng + ' Bahan</h2><p class="ctx">Konteks: ' + esc(ctxText()) + '</p>' +
      (cats.length ? '<hr class="d-only"><dl class="sum-rows d-only" style="margin:0">' + rows + '</dl>' +
        '<p class="sum-line m-only block">' + cats.map(function (c) { return catById[c].name; }).join(' · ') + (can ? ' siap diurutkan.' : '') + '</p>'
        : '<p class="sum-line">Belum ada bahan dipilih.</p>') +
      (can ? '' : '<p class="hint-small">Pilih minimal 2 kategori untuk lanjut.</p>') +
      '<button type="button" class="btn btn-primary btn-lg btn-block" data-act="to3"' + (can ? '' : ' disabled') + '>Lanjut ke Urutkan Bahan ' + I('arrow-right') + '</button></aside>';
    return stepbar(2) + '<h1 class="h-display page-title" id="t-s2" style="margin-bottom:4px">Pilih produk &amp; bahan aktif</h1>' +
      '<p class="lead"><span class="d-only">Klik kartu kategori untuk membuka modal pemilihan bahan. Minimal pilih 2 kategori untuk lanjut.</span><span class="m-only">Ketuk kartu kategori untuk membuka pop-up lalu tambahkan bahan yang ingin dicoba.</span></p>' +
      '<div class="ctx-chips"><span class="' + (S.time === 'am' ? 'c-am' : 'c-pm') + '">Rutinitas ' + timeLabel(S.time) + '</span><span class="c-skin">' + esc(skinText(S.skins)) + '</span></div>' +
      '<div class="s2" style="margin-top:20px"><div class="cats">' + cards + '</div>' + summary + '</div>';
  }

  function viewStep3() {
    syncOrder();
    var a = analyze(S.order, true), flagged = {};
    a.issues.forEach(function (x) { x.ids.forEach(function (id) { flagged[id] = true; }); });
    var n = S.order.length;
    var rows = S.order.map(function (id, i) {
      var it = ing(id), c = catOf(it);
      return '<li class="layer' + (flagged[id] ? ' flag' : '') + '" data-id="' + id + '"><span class="grip" aria-hidden="true">' + I('grip') + '</span><span class="num">' + (i + 1) + '</span><span class="tile sm ' + catTone(c) + '">' + I(c.icon) + '</span>' +
        '<div class="txt"><h3>' + c.name + '</h3><p>' + esc(it.name) + ' · ' + esc(it.tex) + '</p></div>' +
        '<div class="ops"><button type="button" class="btn-icon" data-act="up" data-id="' + id + '" aria-label="Naikkan ' + esc(it.short) + '"' + (i === 0 ? ' disabled' : '') + '>' + I('chevron-up') + '</button>' +
        '<button type="button" class="btn-icon" data-act="down" data-id="' + id + '" aria-label="Turunkan ' + esc(it.short) + '"' + (i === n - 1 ? ' disabled' : '') + '>' + I('chevron-down') + '</button>' +
        '<button type="button" class="btn-icon del" data-act="remove" data-id="' + id + '" aria-label="Hapus ' + esc(it.short) + '">' + I('trash') + '</button></div></li>';
    }).join('');
    var nConf = a.issues.length;
    var badge = a.level === 'safe' ? '<span class="badge safe">Urutan Aman</span>'
      : '<span class="badge ' + a.level + '">' + nConf + ' Peringatan' + (a.level === 'danger' ? ' Bentrok' : '') + '</span>';
    var panel;
    if (n < 2) {
      panel = '<aside class="analysis card" role="status"><span class="eyebrow accent">Analisis keamanan &amp; urutan</span><h2>Tambahkan Bahan</h2>' +
        '<p>Minimal 2 bahan untuk disimulasikan. Kembali ke langkah Pilih Produk.</p><a class="btn btn-soft btn-block" href="#/step/2">Pilih Produk</a></aside>';
    } else if (a.level === 'safe') {
      panel = '<aside class="analysis safe card" role="status"><span class="eyebrow accent">Analisis keamanan &amp; urutan</span><h2>Kombinasi Aman &amp; Ideal</h2>' +
        '<p style="font-size:13px">Semua lapisan sudah terurut rapi dari cair ke kental (thin-to-thick) tanpa bentrok bahan aktif.</p>' +
        '<button type="button" class="btn btn-primary btn-lg btn-block" data-act="to4">Mulai Simulasi ke Wajah ' + I('arrow-right') + '</button></aside>';
    } else {
      var first = a.issues[0], hasOrder = a.issues.some(function (x) { return x.kind === 'order'; }), hasDanger = a.level === 'danger';
      var title = hasDanger ? a.issues.filter(function (x) { return x.level === 'danger'; })[0].title + ' Bentrok' : first.title;
      var saran = hasOrder && hasDanger ? 'Saran: Tekan "Urutkan Otomatis" atau pisahkan malam pemakaian.'
        : hasOrder ? 'Saran: Tekan "Urutkan Otomatis" untuk merapikan lapisan.'
        : hasDanger ? 'Saran: Pisahkan hari pemakaian (malam A / malam B) atau ganti salah satu bahan.'
        : 'Saran: Perhatikan waktu pemakaian dan pantau reaksi kulitmu.';
      panel = '<aside class="analysis ' + (hasDanger ? '' : 'warn') + ' card" role="status"><span class="eyebrow accent">Analisis keamanan &amp; urutan</span><h2>' + esc(title) + '</h2>' +
        '<ol>' + a.issues.map(function (x, i) { return '<li>' + (i + 1) + '. ' + esc(x.text) + '</li>'; }).join('') + '</ol>' +
        '<p class="saran">' + saran + '</p>' +
        '<button type="button" class="btn btn-primary btn-lg btn-block" data-act="to4">Mulai Simulasi ke Wajah ' + I('arrow-right') + '</button></aside>';
    }
    return stepbar(3) + '<h1 class="h-display" id="t-s3" style="margin-bottom:4px">Urutkan lapisan skincare<span class="d-only"> (thin → thick)</span></h1>' +
      '<p class="lead">Aturan dasar: mulai dari tekstur paling cair ke paling kental. Gunakan tombol Urutkan Otomatis untuk memperbaiki.</p>' +
      '<div class="s3" style="margin-top:20px"><div><div class="toolbar"><button type="button" class="btn btn-soft" data-act="auto-sort">' + I('pencil') + ' Urutkan Otomatis<span class="d-only"> (thin-to-thick)</span></button>' + (n >= 2 ? badge : '') + '</div>' +
      (n ? '<p class="hint-small drag-hint"><span class="d-only">Seret baris untuk mengubah urutan, atau pakai tombol panah.</span><span class="m-only">Seret pegangan ⠿ untuk mengubah urutan, atau pakai tombol panah.</span></p><ol class="layers">' + rows + '</ol>' : '<div class="card empty-note">Belum ada bahan.</div>') + '</div>' + panel + '</div>';
  }

  function viewStep4() {
    syncOrder();
    S.applied = S.applied.filter(function (id) { return S.order.indexOf(id) >= 0; });
    var total = S.order.length, n = S.applied.length, done = n === total;
    var inOrder = function (ids) { return S.order.filter(function (x) { return ids.indexOf(x) >= 0; }); };
    var partial = analyze(inOrder(S.applied), false), full = analyze(S.order, true);
    var level = !n ? 'idle' : done ? full.level : partial.level;
    var bad = {};
    partial.issues.forEach(function (x) { x.ids.forEach(function (id) { if (bad[id] !== 'danger') bad[id] = x.level; }); });
    var prods = S.order.map(function (id, i) {
      var it = ing(id), isApplied = S.applied.indexOf(id) >= 0, cls = 'prod', st;
      if (isApplied) {
        if (bad[id] === 'danger') { cls += ' bad'; st = '! Bentrok'; }
        else if (bad[id] === 'warn') { cls += ' mid'; st = '! Hati-hati'; }
        else { cls += ' ok'; st = '✓ Terap'; }
      } else if (S.selected === id) { cls += ' sel'; st = 'Terpilih'; }
      else { st = 'Ketuk'; }
      return '<button type="button" class="' + cls + '" data-act="prod" data-id="' + id + '" aria-pressed="' + (S.selected === id) + '">' +
        '<span>' + (i + 1) + '. ' + esc(it.short) + '</span><span class="st">' + st + '</span></button>';
    }).join('');
    var worst = partial.issues.filter(function (x) { return x.level === 'danger'; })[0] || (done ? full.issues[0] : partial.issues[0]);
    var cap = level === 'idle' ? 'Belum ada produk yang dioleskan'
      : level === 'safe' ? 'Wajah tenang, cerah & terhidrasi'
      : level === 'danger' ? 'Peringatan: ' + worst.title + ' bentrok!'
      : (worst && worst.kind === 'conflict' ? 'Perhatian: kemerahan ringan terdeteksi' : 'Perhatian: ada hal yang perlu dirapikan');
    var mStatus = '<div class="m-status"><span>Teraplikasi: <b>' + n + '/' + total + '</b> langkah</span>' +
      (level === 'danger' ? '<span class="bad">Ada bentrok bahan!</span>' : level === 'warn' && n ? '<span style="color:var(--warn-ink);font-weight:600">Perlu dicek</span>' : '') + '</div>';
    var faceCard = '<section class="face-card card" aria-label="Area wajah">' +
      '<button type="button" class="dropzone' + (ui.pulse ? ' pulse' : '') + '" data-act="face" aria-label="Area wajah. Klik untuk mengoleskan ' + (S.selected ? esc(ing(S.selected).short) : 'produk berikutnya') + '">' + face(level) + '</button>' +
      '<p class="face-cap ' + level + '" role="status">' + esc(cap) + '</p></section>';

    var side;
    if (done) {
      var f = full, top = f.issues.filter(function (x) { return x.level === 'danger'; })[0] || f.issues[0];
      var heading = f.level === 'safe' ? 'Kombinasi Aman & Ideal' : f.level === 'danger' ? 'Perlu Penyesuaian' : 'Perlu Perhatian';
      var scoreTxt = f.level === 'safe' ? 'Skor Aman · Tidak ada bentrok bahan' : f.level === 'danger' ? 'Skor Aman · ' + top.title + ' bentrok' : 'Skor Aman · ' + f.issues.length + ' hal perlu dicek';
      var notes = f.issues.slice(0, 4).map(function (x) {
        var saran = x.kind === 'conflict' ? (x.level === 'danger' ? 'Saran: Pisahkan hari pemakaian (malam A / malam B).' : 'Saran: Pakai di hari berbeda bila kulit mulai merah.')
          : x.kind === 'order' ? 'Saran: Perbaiki di langkah Urutkan.' : '';
        return '<div class="note ' + (x.level === 'danger' ? '' : 'warn') + '"><b>' + esc(x.kind === 'conflict' ? (x.names || x.title) + (x.level === 'danger' ? ' bentrok!' : ' perlu dicek.') : x.title + ':') + '</b> ' + (x.kind === 'conflict' ? '' : esc(x.text)) + (saran ? '<br>' + saran : '') + '</div>';
      }).join('');
      side = '<aside class="side final card ' + f.level + '" aria-label="Ringkasan akhir"><span class="eyebrow accent">Ringkasan akhir</span><h2>' + heading + '</h2>' +
        '<div class="score ' + f.level + '"><b>' + f.score + '</b><span>' + esc(scoreTxt) + '</span></div>' +
        (notes ? '<div class="notes">' + notes + '</div>' : '') +
        '<div class="ctx-field">' + esc(ctxText().replace('Kulit ', '')) + '</div>' +
        '<button type="button" class="btn btn-primary btn-lg btn-block" data-act="save-open">Simpan ke Rutinitas Saya</button>' +
        '<button type="button" class="btn btn-soft btn-block" data-act="reset-sim">Ulangi Simulasi</button></aside>';
    } else if (partial.issues.length) {
      var p0 = partial.issues[0];
      side = '<aside class="side alert-state card" role="status"><span class="eyebrow accent">Petunjuk simulasi</span><h2>' + (partial.level === 'danger' ? 'Ada Bentrok Bahan' : 'Perlu Hati-hati') + '</h2>' +
        '<p>' + esc(p0.text) + '</p><p>Oleskan semua produk untuk melihat skor akhir (tersisa ' + (total - n) + ').</p>' +
        '<button type="button" class="btn btn-soft btn-block" data-act="reset-sim">Ulangi Simulasi</button></aside>';
    } else {
      side = '<aside class="side card" role="status"><span class="eyebrow accent">Petunjuk simulasi</span><h2>' + (n ? 'Lanjutkan Mengoleskan' : 'Siap Mengoleskan Produk') + '</h2>' +
        '<p>' + (n ? 'Tersisa ' + (total - n) + ' produk. Pilih produk berikutnya lalu klik area wajah, atau klik wajah langsung.' : 'Klik area wajah di tengah untuk melihat reaksi kulit secara langsung (state tenang vs peringatan bentrok).') + '</p></aside>';
    }
    return stepbar(4) + '<h1 class="h-display" id="t-s4" style="margin-bottom:4px">Try-Out ke Wajah</h1>' +
      '<p class="lead"><span class="d-only">Seret produk dari panel kiri ke wajah, atau klik produk lalu klik area wajah.</span><span class="m-only">Seret produk ke wajah, atau ketuk produk lalu ketuk wajah satu per satu.</span></p>' +
      mStatus + '<div class="s4" style="margin-top:20px">' +
      '<section class="prod-panel card" aria-label="Daftar produk"><h2 class="eyebrow">Produk (' + n + '/' + total + ' terap)</h2><div class="prods">' + prods + '</div></section>' +
      faceCard + side + '</div>';
  }

  /* ---------- Kamus bahan ---------- */
  function kamusCards() {
    var q = ui.q.trim().toLowerCase();
    var list = INGS.filter(function (i) {
      if (ui.filter !== 'all' && i.skin.indexOf(ui.filter) < 0) return false;
      if (!q) return true;
      return (i.name + ' ' + i.sub + ' ' + i.desc + ' ' + catOf(i).name).toLowerCase().indexOf(q) >= 0;
    });
    if (!list.length) {
      return '<div class="empty-card card">' + I('search') + '<h3 class="h-3">Tidak ada bahan yang cocok</h3><p>Coba kata kunci lain atau tampilkan semua bahan.</p>' +
        '<button type="button" class="btn btn-soft" data-act="reset-filter">Tampilkan semua</button></div>';
    }
    return list.map(function (i) {
      var c = catOf(i);
      return '<article class="ing card"><div class="ing-head"><span class="tile ' + catTone(c) + '">' + I(c.icon) + '</span><div><h3>' + esc(i.name) + '</h3><p>' + esc(c.name + ' · ' + i.sub.replace(/^[^·]*· /, '')) + '</p></div></div>' +
        '<p>' + esc(i.desc) + '</p><div class="pair"><span class="ok">✓ Aman: ' + esc(i.safe) + '</span><span class="no">! Hindari: ' + esc(i.avoid) + '</span></div></article>';
    }).join('');
  }
  function backHome(to) {
    return '<div class="page-back"><a class="btn btn-back" href="' + (to || '#/') + '" aria-label="Kembali">' + I('chevron-left') + '<span>Kembali</span></a></div>';
  }
  function viewKamus() {
    var chips = [['all', 'Semua (' + INGS.length + ')']].concat(SKINS.map(function (s) { return [s.id, s.label]; })).map(function (c) {
      return '<button type="button" class="fchip" data-act="filter" data-v="' + c[0] + '" aria-pressed="' + (ui.filter === c[0]) + '">' + c[1] + '</button>';
    }).join('');
    return backHome() + '<div class="page-head"><div><h1 class="h-display" id="t-k">Kamus Bahan Aktif (' + INGS.length + ' Bahan)</h1>' +
      '<p class="lead">Cari fungsi, kecocokan kondisi kulit, serta pasangan bahan yang aman atau perlu dihindari.</p></div>' +
      '<label class="search"><span class="sr-only">Cari bahan</span>' + I('search') + '<input type="search" id="q" placeholder="Cari niacinamide, retinol, sunscreen..." value="' + esc(ui.q) + '" autocomplete="off"></label></div>' +
      '<div class="filters" role="group" aria-label="Filter kondisi kulit">' + chips + '</div>' +
      '<div class="ings" id="ings" aria-live="polite">' + kamusCards() + '</div>';
  }

  /* ---------- Rutinitas saya ---------- */
  function fmtDate(iso) {
    try { return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; }
  }
  function viewRutinitas(list) {
    if (!list) {
      var total = routines.length;
      return backHome() + '<h1 class="h-display" id="t-r">Rutinitas Saya</h1>' +
        '<section class="empty-state card"><span class="tile">' + I('heart') + '</span><h2 class="h-2">' +
        (total ? total + ' rutinitas tersimpan' : 'Belum ada rutinitas tersimpan') + '</h2>' +
        '<p>' + (total ? 'Lihat rutinitas yang sudah disimpan, atau mulai simulasi baru.' : 'Selesaikan simulasi pertama untuk menyimpannya di sini.') + '</p>' +
        '<a class="btn btn-primary btn-lg" href="#/step/1" data-act="new-sim">Mulai Simulasi Baru</a>' +
        '<a class="btn btn-soft" href="#/rutinitas/daftar">Lihat Rutinitas Tersimpan</a></section>';
    }
    if (!routines.length) {
      return backHome('#/rutinitas') + '<h1 class="h-display" id="t-r">Rutinitas Tersimpan</h1>' +
        '<section class="empty-state card"><h2 class="h-2">Belum ada rutinitas yang tersimpan di sini</h2>' +
        '<p>Rutinitas yang kamu simpan dari hasil simulasi akan muncul di layar ini.</p></section>';
    }
    var cards = routines.map(function (r) {
      var lvl = r.level || 'safe', lvlText = { safe: 'Aman', warn: 'Hati-hati', danger: 'Bentrok' }[lvl];
      var chips = r.items.filter(function (id) { return byId[id]; }).map(function (id, i) { return '<span class="mini-chip">' + (i + 1) + '. ' + esc(ing(id).chip) + '</span>'; }).join('');
      return '<article class="rt card"><div class="rt-top"><div class="rt-tags"><span class="time-tag ' + r.time + '">' + timeLabel(r.time) + '</span><span class="badge ' + lvl + '">' + lvlText + '</span></div>' +
        '<span class="rt-score ' + lvl + '">Skor ' + r.score + '</span></div><h3>' + esc(r.name) + '</h3>' +
        '<p class="meta">' + esc(skinText(r.skins)) + ' · ' + fmtDate(r.date) + '</p><div class="rt-chips">' + chips + '</div>' +
        '<div class="rt-actions"><button type="button" class="btn btn-primary" data-act="load-routine" data-id="' + esc(r.id) + '">Coba Lagi di Simulasi</button>' +
        '<button type="button" class="btn-round" data-act="del-open" data-id="' + esc(r.id) + '" aria-label="Hapus ' + esc(r.name) + '">' + I('trash') + '</button></div></article>';
    }).join('');
    return backHome('#/rutinitas') + '<div class="page-head"><div><h1 class="h-display" id="t-r">Rutinitas Saya</h1><p class="lead">Semua riwayat simulasi tersimpan lokal di browser (localStorage) tanpa perlu login.</p></div>' +
      '<a class="btn btn-primary btn-lg" href="#/step/1" data-act="new-sim">Mulai Simulasi Baru ' + I('arrow-right') + '</a></div><div class="rts">' + cards + '</div>';
  }

  /* ---------- Modal ---------- */
  function fitTag(i) {
    if (S.time && i.time !== 'both' && i.time !== S.time) return { cls: 'warn', text: 'Ideal: ' + (i.time === 'am' ? 'Pagi' : 'Malam') };
    for (var k = 0; k < i.caution.length; k++) {
      if (S.skins.indexOf(i.caution[k]) >= 0) return { cls: 'warn', text: 'Hati-hati: ' + skinById[i.caution[k]].label.toLowerCase() };
    }
    if (i.skin.some(function (s) { return S.skins.indexOf(s) >= 0; })) return { cls: 'safe', text: 'Cocok' };
    return null;
  }

  function modalHTML(m) {
    if (m.type === 'picker') {
      var c = catById[m.cat], chips = m.temp.map(function (id) {
        return '<span class="picked-chip">' + esc(ing(id).name) + '<button type="button" data-act="pick-remove" data-id="' + id + '" aria-label="Hapus ' + esc(ing(id).name) + '">' + I('x') + '</button></span>';
      }).join('') || '<span class="hint-small">Belum ada bahan dipilih</span>';
      var opts = INGS.filter(function (i) { return i.cat === m.cat; }).map(function (i) {
        var on = m.temp.indexOf(i.id) >= 0, t = fitTag(i);
        return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-act="pick" data-id="' + i.id + '" aria-pressed="' + on + '"><span class="t"><strong>' + esc(i.name) + '</strong><span>' + esc(i.pick) + '</span></span>' +
          '<span class="r">' + (t ? '<span class="tag ' + t.cls + '">' + esc(t.text) + '</span>' : '') + '<span class="tag ' + (on ? 'safe' : 'add') + '">' + (on ? 'Terpilih' : (c.single ? 'Pilih' : '+ Tambah')) + '</span></span></button>';
      }).join('');
      return '<div class="overlay" data-act="overlay"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="m-t">' +
        '<div class="modal-head"><div><h2 id="m-t">Pilih Bahan ' + c.name + '</h2><p>' + esc(c.pickSub) + (c.single ? ' · Pilih salah satu bahan.' : ' · Pilih satu atau lebih bahan.') + '</p></div>' +
        '<button type="button" class="btn-round" data-act="close-modal" aria-label="Tutup">' + I('x') + '</button></div>' +
        '<div class="modal-body"><div class="picked-box"><span class="eyebrow accent">Bahan terpilih (' + m.temp.length + ')</span><div class="chips">' + chips + '</div></div><div class="opts">' + opts + '</div></div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-ghost" data-act="close-modal">Batal</button><button type="button" class="btn btn-primary" data-act="pick-save" data-autofocus>Oke / Simpan (' + m.temp.length + ')</button></div></div></div>';
    }
    if (m.type === 'alert') {
      return '<div class="overlay" data-act="overlay"><div class="modal alert" role="alertdialog" aria-modal="true" aria-labelledby="m-t" aria-describedby="m-d">' +
        '<span class="tile">' + I('alert') + '</span><h2 id="m-t">Ups, kombinasi berisiko!</h2>' +
        '<p id="m-d">Wajahmu menunjukkan tanda kemerahan / iritasi karena bahan aktif ' + esc(m.names) + ' digunakan bersamaan.</p>' +
        '<div class="btns"><button type="button" class="btn btn-soft" data-act="close-modal" data-autofocus>Oke, Mengerti</button><button type="button" class="btn btn-primary" data-act="alert-fix">Perbaiki Urutan</button></div></div></div>';
    }
    if (m.type === 'save') {
      return '<div class="overlay" data-act="overlay"><div class="modal small" role="dialog" aria-modal="true" aria-labelledby="m-t">' +
        '<div class="modal-head"><div><h2 id="m-t">Simpan ke Rutinitas Saya</h2><p>Tersimpan lokal di perangkat tanpa perlu login (localStorage).</p></div>' +
        '<button type="button" class="btn-round" data-act="close-modal" aria-label="Tutup">' + I('x') + '</button></div>' +
        '<div class="modal-body"><div class="field"><label for="rt-name">Nama rutinitas</label><input id="rt-name" maxlength="40" value="' + esc(m.name) + '" data-autofocus></div></div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-ghost" data-act="close-modal">Batal</button><button type="button" class="btn btn-primary" data-act="save-confirm">Simpan</button></div></div></div>';
    }
    if (m.type === 'confirm') {
      return '<div class="overlay" data-act="overlay"><div class="modal alert small" role="alertdialog" aria-modal="true" aria-labelledby="m-t">' +
        '<span class="tile">' + I('trash') + '</span><h2 id="m-t">Hapus rutinitas?</h2><p>“' + esc(m.name) + '” akan dihapus dari perangkat ini dan tidak bisa dikembalikan.</p>' +
        '<div class="btns"><button type="button" class="btn btn-ghost" data-act="close-modal" data-autofocus>Batal</button><button type="button" class="btn btn-danger" data-act="del-confirm" data-id="' + esc(m.id) + '">Hapus</button></div></div></div>';
    }
    return '';
  }

  function renderModal() {
    var root = $('#modal-root'), m = ui.modal;
    if (!m) {
      root.innerHTML = ''; root.dataset.sig = ''; document.body.classList.remove('modal-open');
      var back = ui.restoreFocus; ui.restoreFocus = null;
      if (!ui.focusSel && back && document.contains(back) && back.focus) back.focus({ preventScroll: true });
      return;
    }
    var sig = m.type + (m.cat || '') + (m.id || ''), opening = root.dataset.sig !== sig;
    var body = root.querySelector('.modal-body'), top = body ? body.scrollTop : 0;
    root.innerHTML = modalHTML(m);
    root.dataset.sig = sig;
    document.body.classList.add('modal-open');
    var ov = root.firstChild;
    if (opening) {
      ov.classList.add('enter');
      var first = root.querySelector('[data-autofocus]') || root.querySelector('button');
      if (first) first.focus({ preventScroll: true });
    } else {
      var nb = root.querySelector('.modal-body'); if (nb) nb.scrollTop = top;
    }
  }
  function openModal(m) { ui.restoreFocus = document.activeElement; ui.modal = m; renderModal(); }
  function closeModal() { ui.modal = null; renderModal(); }

  /* ---------- Render utama ---------- */
  function parseRoute() {
    var p = location.hash.replace(/^#\/?/, '').replace(/\/+$/, '').split('/');
    if (p[0] === 'step' && /^[1-4]$/.test(p[1])) return { name: 'step', n: +p[1], key: 'step' + p[1] };
    if (p[0] === 'kamus') return { name: 'kamus', key: 'kamus' };
    if (p[0] === 'rutinitas') return p[1] === 'daftar'
      ? { name: 'rutinitas', list: true, key: 'daftar' }
      : { name: 'rutinitas', key: 'rutinitas' };
    return { name: 'home', key: 'home' };
  }
  function guard(r) {
    if (r.name !== 'step') return null;
    if (r.n >= 2 && (!S.time || !S.skins.length)) return '#/step/1';
    if (r.n >= 3 && pickedCats().length < 2) return '#/step/2';
    return null;
  }
  var TITLES = { home: 'Selamat datang', kamus: 'Kamus Bahan', rutinitas: 'Rutinitas Saya', 1: 'Konteks', 2: 'Pilih Produk', 3: 'Urutkan Bahan', 4: 'Try-Out Wajah' };
  var lastKey = null;

  function render() {
    var r = parseRoute(), g = guard(r);
    if (g) { location.replace(g); return; }
    var html = '';
    if (r.name !== 'step') { try { sessionStorage.setItem(KEY_FROM, r.key); } catch (e) { /* diblokir */ } }
    if (r.name === 'home') html = viewHome();
    else if (r.name === 'kamus') html = viewKamus();
    else if (r.name === 'rutinitas') html = viewRutinitas(r.list);
    else html = [null, viewStep1, viewStep2, viewStep3, viewStep4][r.n]();
    var view = $('#view');
    view.innerHTML = html;
    var tab = r.name === 'kamus' ? 'kamus' : r.name === 'rutinitas' ? 'rutinitas' : 'sim';
    document.querySelectorAll('[data-tab]').forEach(function (a) {
      if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (r.key !== lastKey) {
      window.scrollTo(0, 0);
      view.focus({ preventScroll: true });
      view.classList.remove('enter'); void view.offsetWidth; view.classList.add('enter');
      document.title = (r.name === 'step' ? 'Step ' + r.n + ' · ' + TITLES[r.n] : TITLES[r.name]) + ' — GlowMix Lab';
      lastKey = r.key;
    }
    renderModal();
    if (ui.focusSel) {
      var el = $(ui.focusSel); ui.focusSel = null;
      if (el) el.focus({ preventScroll: true });
    }
    ui.pulse = false;
  }
  var go = function (h) { if (location.hash === h) render(); else location.hash = h; };
  function update(focusSel) { persist(); if (focusSel) ui.focusSel = focusSel; render(); }

  var toastTimer;
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  /* ---------- Aksi ---------- */
  function applyProduct(id) {
    if (S.applied.indexOf(id) >= 0) return;
    S.applied.push(id); S.selected = null; ui.pulse = true;
    var a = analyze(S.order.filter(function (x) { return S.applied.indexOf(x) >= 0; }), false), d = a.issues.filter(function (x) { return x.level === 'danger'; })[0];
    persist();
    if (d && !S.alerted) {
      S.alerted = true; persist();
      render();
      openModal({ type: 'alert', names: d.names });
    } else {
      update('[data-act="face"]');
    }
  }
  function nextUnapplied() {
    for (var i = 0; i < S.order.length; i++) if (S.applied.indexOf(S.order[i]) < 0) return S.order[i];
    return null;
  }
  function move(id, dir) {
    var i = S.order.indexOf(id), j = i + dir;
    if (j < 0 || j >= S.order.length) return;
    var t = S.order[i]; S.order[i] = S.order[j]; S.order[j] = t;
    S.applied = []; S.selected = null; S.alerted = false;
    var sel = '[data-act="' + (dir < 0 ? 'up' : 'down') + '"][data-id="' + id + '"]';
    flip(function () {
      update(j === 0 && dir < 0 ? '[data-act="down"][data-id="' + id + '"]' : j === S.order.length - 1 && dir > 0 ? '[data-act="up"][data-id="' + id + '"]' : sel);
    });
  }
  var NAMES = {
    am: ['Morning Dewy Glow', 'Sunrise Barrier Shield', 'Fresh Start Routine'],
    pm: ['Night Barrier Reset', 'Overnight Calm Layers', 'Moonlight Repair']
  };

  document.addEventListener('click', function (e) {
    if (ui.suppressClick) return;
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.dataset.act, id = el.dataset.id, v = el.dataset.v, m = ui.modal;
    if (act === 'overlay') { if (e.target === el) closeModal(); return; }
    switch (act) {
      case 'time': S.time = v; S.applied = []; update('[data-act="time"][data-v="' + v + '"]'); break;
      case 'skin': S.skins = [v]; update('[data-act="skin"][data-v="' + v + '"]'); break;
      case 'to2': if (S.skins.length) go('#/step/2'); break;
      case 'open-picker': openModal({ type: 'picker', cat: el.dataset.cat, temp: S.picked.filter(function (x) { return ing(x).cat === el.dataset.cat; }) }); break;
      case 'pick':
        var at = m.temp.indexOf(id);
        if (catById[m.cat].single) m.temp = at >= 0 ? [] : [id];
        else if (at >= 0) m.temp.splice(at, 1); else m.temp.push(id);
        ui.focusSel = '[data-act="pick"][data-id="' + id + '"]'; renderModal();
        if (ui.focusSel) { var f = $(ui.focusSel); ui.focusSel = null; if (f) f.focus({ preventScroll: true }); } break;
      case 'pick-remove':
        m.temp.splice(m.temp.indexOf(id), 1); renderModal();
        var nf = $('.picked-chip button') || $('[data-act="pick-save"]'); if (nf) nf.focus({ preventScroll: true }); break;
      case 'pick-save':
        var cat = m.cat, temp = m.temp.slice();
        S.picked = S.picked.filter(function (x) { return ing(x).cat !== cat || temp.indexOf(x) >= 0; })
          .concat(temp.filter(function (x) { return S.picked.indexOf(x) < 0; }));
        S.applied = []; S.alerted = false; syncOrder();
        ui.modal = null; update('.cat[data-cat="' + cat + '"]'); break;
      case 'close-modal': closeModal(); break;
      case 'to3': if (pickedCats().length >= 2) go('#/step/3'); break;
      case 'auto-sort':
        var before = S.order.join();
        S.order = S.order.map(function (x, i) { return { x: x, i: i }; })
          .sort(function (a, b) { return catOf(ing(a.x)).rank - catOf(ing(b.x)).rank || a.i - b.i; }).map(function (o) { return o.x; });
        S.applied = []; S.alerted = false;
        flip(function () { update('[data-act="auto-sort"]'); });
        toast(before === S.order.join() ? 'Urutan sudah thin-to-thick' : 'Lapisan diurutkan dari cair ke kental'); break;
      case 'up': move(id, -1); break;
      case 'down': move(id, 1); break;
      case 'remove':
        S.picked = S.picked.filter(function (x) { return x !== id; }); S.order = S.order.filter(function (x) { return x !== id; });
        S.applied = []; S.alerted = false; flip(function () { update('[data-act="auto-sort"]'); }); toast(ing(id).short + ' dihapus dari urutan'); break;
      case 'to4': if (S.order.length >= 2) { S.applied = []; S.selected = null; S.alerted = false; persist(); go('#/step/4'); } break;
      case 'prod':
        if (S.applied.indexOf(id) >= 0) { S.applied.splice(S.applied.indexOf(id), 1); S.alerted = analyze(S.applied, false).level === 'danger' ? S.alerted : false; update('[data-act="prod"][data-id="' + id + '"]'); }
        else { S.selected = S.selected === id ? null : id; update('[data-act="prod"][data-id="' + id + '"]'); }
        break;
      case 'face':
        var target = S.selected || nextUnapplied();
        if (!target) { toast('Semua produk sudah dioleskan'); break; }
        applyProduct(target); break;
      case 'reset-sim': S.applied = []; S.selected = null; S.alerted = false; update(); break;
      case 'alert-fix': ui.modal = null; renderModal(); go('#/step/3'); break;
      case 'save-open':
        var nm = NAMES[S.time][routines.length % NAMES[S.time].length];
        openModal({ type: 'save', name: nm }); break;
      case 'save-confirm':
        var name = ($('#rt-name').value || '').trim() || 'Rutinitas Baru', res = analyze(S.order, true);
        routines.unshift({ id: 'r' + Date.now(), name: name, time: S.time, skins: S.skins.slice(), items: S.order.slice(), score: res.score, level: res.level, date: new Date().toISOString() });
        persistRt(); S = fresh(); persist(); ui.modal = null; renderModal(); go('#/rutinitas/daftar'); toast('Rutinitas disimpan'); break;
      case 'new-sim': S = fresh(); persist(); break;
      case 'load-routine':
        var rt = routines.filter(function (x) { return x.id === id; })[0]; if (!rt) break;
        S = Object.assign(fresh(), { time: rt.time, skins: rt.skins.slice(), picked: rt.items.slice(), order: rt.items.slice() });
        sanitize(); persist(); go('#/step/3'); break;
      case 'del-open':
        var d = routines.filter(function (x) { return x.id === id; })[0]; if (d) openModal({ type: 'confirm', id: id, name: d.name }); break;
      case 'del-confirm':
        routines = routines.filter(function (x) { return x.id !== id; }); persistRt(); ui.modal = null; render(); toast('Rutinitas dihapus'); break;
      case 'filter': ui.filter = v; render(); ui.focusSel = null; var fb = $('[data-act="filter"][data-v="' + v + '"]'); if (fb) fb.focus({ preventScroll: true }); break;
      case 'reset-filter': ui.filter = 'all'; ui.q = ''; render(); break;
    }
  });

  document.addEventListener('input', function (e) {
    if (e.target.id === 'q') { ui.q = e.target.value; var g = $('#ings'); if (g) g.innerHTML = kamusCards(); }
  });

  /* ---------- Gestur seret (pointer events: mouse, jari, stylus) ---------- */
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var drag = null;

  /* FLIP: animasi halus saat daftar berubah urutan */
  function flip(fn) {
    var before = {};
    document.querySelectorAll('.layer[data-id]').forEach(function (el) { before[el.dataset.id] = el.getBoundingClientRect().top; });
    fn();
    if (reduce) return;
    var moved = [];
    document.querySelectorAll('.layer[data-id]').forEach(function (el) {
      var b = before[el.dataset.id]; if (b == null) return;
      var dy = b - el.getBoundingClientRect().top;
      if (Math.abs(dy) > 1) { el.style.transition = 'none'; el.style.transform = 'translate3d(0,' + dy + 'px,0)'; moved.push(el); }
    });
    if (!moved.length) return;
    void document.body.offsetHeight;
    requestAnimationFrame(function () {
      moved.forEach(function (el) { el.style.transition = 'transform .32s cubic-bezier(.2,.8,.2,1)'; el.style.transform = ''; });
      setTimeout(function () { moved.forEach(function (el) { el.style.transition = ''; }); }, 360);
    });
  }

  var dragDy = function () { return drag.y - drag.startY + (window.scrollY - drag.startScroll); };

  function layoutReorder(dy) {
    var d = drag, r = d.rects[d.from], center = r.top + dy + r.h / 2, to = 0;
    d.rects.forEach(function (rc, i) { if (i !== d.from && rc.top + rc.h / 2 < center) to++; });
    d.to = to;
    var shift = r.h + d.gap;
    d.rows.forEach(function (el, i) {
      if (i === d.from) { el.style.transform = 'translate3d(0,' + dy + 'px,0) scale(1.015)'; return; }
      var t = 0;
      if (d.from < to && i > d.from && i <= to) t = -shift;
      else if (d.from > to && i >= to && i < d.from) t = shift;
      el.style.transform = t ? 'translate3d(0,' + t + 'px,0)' : '';
    });
  }
  function slotOffset(d) {
    var off = 0, i;
    if (d.to > d.from) for (i = d.from + 1; i <= d.to; i++) off += d.rects[i].h + d.gap;
    else for (i = d.to; i < d.from; i++) off -= d.rects[i].h + d.gap;
    return off;
  }
  function autoScroll() {
    var d = drag; if (!d || d.kind !== 'reorder' || !d.active) return;
    var edge = 80, v = 0, h = window.innerHeight;
    if (d.y < edge) v = -Math.ceil((edge - d.y) / 5); else if (d.y > h - edge) v = Math.ceil((d.y - (h - edge)) / 5);
    if (v) { window.scrollBy(0, v); layoutReorder(dragDy()); }
    d.raf = requestAnimationFrame(autoScroll);
  }

  function startReorder(e, row) {
    if (e.target.closest('.ops')) return;
    var onGrip = !!e.target.closest('.grip');
    if (e.pointerType !== 'mouse' && !onGrip) return;      /* sentuhan: hanya lewat pegangan agar halaman tetap bisa di-scroll */
    var rows = Array.prototype.slice.call(row.parentNode.children);
    var rects = rows.map(function (r) { var b = r.getBoundingClientRect(); return { top: b.top + window.scrollY, h: b.height }; });
    var gap = rows.length > 1 ? rects[1].top - (rects[0].top + rects[0].h) : 12;
    var idx = rows.indexOf(row);
    drag = { kind: 'reorder', pid: e.pointerId, row: row, rows: rows, rects: rects, gap: gap, from: idx, to: idx, id: row.dataset.id,
      startY: e.clientY, startScroll: window.scrollY, y: e.clientY, active: false, raf: 0 };
    if (e.pointerType === 'mouse') e.preventDefault();
    try { row.setPointerCapture(e.pointerId); } catch (err) { /* abaikan */ }
  }
  function moveReorder() {
    var dy = dragDy();
    if (!drag.active) {
      if (Math.abs(dy) < 4) return;
      drag.active = true;
      drag.row.classList.add('dragging');
      drag.rows.forEach(function (r) { if (r !== drag.row) r.classList.add('shifting'); });
      document.body.classList.add('is-dragging');
      drag.raf = requestAnimationFrame(autoScroll);
    }
    layoutReorder(dy);
  }
  function endReorder(cancel) {
    var d = drag; drag = null;
    cancelAnimationFrame(d.raf);
    document.body.classList.remove('is-dragging');
    if (!d.active) return;
    ui.suppressClick = true; setTimeout(function () { ui.suppressClick = false; }, 0);
    if (cancel) d.to = d.from;
    d.row.classList.remove('dragging'); d.row.classList.add('settling');
    d.row.style.transform = 'translate3d(0,' + (d.to === d.from ? 0 : slotOffset(d)) + 'px,0)';
    setTimeout(function () {
      if (d.to === d.from) {
        d.rows.forEach(function (r) { r.style.transform = ''; r.classList.remove('shifting', 'settling'); });
        return;
      }
      var moved = S.order.splice(d.from, 1)[0]; S.order.splice(d.to, 0, moved);
      S.applied = []; S.selected = null; S.alerted = false;
      update();
    }, reduce ? 0 : 210);
  }

  /* Seret produk ke wajah (Step 4) */
  function startProdDrag(e, el) {
    if (S.applied.indexOf(el.dataset.id) >= 0) return;
    drag = { kind: 'prod', pid: e.pointerId, el: el, id: el.dataset.id, startX: e.clientX, startY: e.clientY, x: e.clientX, y: e.clientY, active: false, ghost: null, over: false };
    if (e.pointerType === 'mouse') e.preventDefault();
    try { el.setPointerCapture(e.pointerId); } catch (err) { /* abaikan */ }
  }
  function moveProd() {
    var d = drag;
    if (!d.active) {
      if (Math.hypot(d.x - d.startX, d.y - d.startY) < 6) return;
      d.active = true;
      var g = document.createElement('div'); g.className = 'ghost'; g.textContent = ing(d.id).short; document.body.appendChild(g); d.ghost = g;
      d.el.classList.add('drag-src'); document.body.classList.add('is-dragging');
    }
    d.ghost.style.transform = 'translate3d(' + (d.x + 14) + 'px,' + (d.y + 14) + 'px,0)';
    var under = document.elementFromPoint(d.x, d.y), hit = !!(under && under.closest('.face-card'));
    var dz = $('.dropzone'); if (dz) dz.classList.toggle('over', hit);
    d.over = hit;
  }
  function endProd(cancel) {
    var d = drag; drag = null;
    document.body.classList.remove('is-dragging');
    if (d.ghost) d.ghost.remove();
    d.el.classList.remove('drag-src');
    var dz = $('.dropzone'); if (dz) dz.classList.remove('over');
    if (!d.active) return;
    ui.suppressClick = true; setTimeout(function () { ui.suppressClick = false; }, 0);
    if (d.over && !cancel) applyProduct(d.id);
  }

  document.addEventListener('pointerdown', function (e) {
    if (drag || (e.pointerType === 'mouse' && e.button !== 0)) return;
    var t = e.target; if (!t.closest) return;
    var row = t.closest('.layer[data-id]');
    if (row) { startReorder(e, row); return; }
    var prod = t.closest('.prod[data-id]');
    if (prod) startProdDrag(e, prod);
  });
  document.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.pid) return;
    drag.x = e.clientX; drag.y = e.clientY;
    if (drag.kind === 'reorder') moveReorder(); else moveProd();
  });
  var pointerEnd = function (e) {
    if (!drag || e.pointerId !== drag.pid) return;
    var cancel = e.type === 'pointercancel';
    if (drag.kind === 'reorder') endReorder(cancel); else endProd(cancel);
  };
  document.addEventListener('pointerup', pointerEnd);
  document.addEventListener('pointercancel', pointerEnd);
  document.addEventListener('contextmenu', function (e) { if (drag && drag.active) e.preventDefault(); });

  document.addEventListener('keydown', function (e) {
    if (!ui.modal) return;
    if (e.key === 'Escape') { closeModal(); return; }
    if (e.key === 'Enter' && ui.modal.type === 'save' && e.target.id === 'rt-name') { e.preventDefault(); $('[data-act="save-confirm"]').click(); return; }
    if (e.key === 'Tab') {
      var f = Array.prototype.slice.call(document.querySelectorAll('#modal-root button:not([disabled]), #modal-root input'));
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  window.addEventListener('hashchange', render);
  render();
})();