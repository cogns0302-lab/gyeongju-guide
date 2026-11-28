/* 경주 가이드 — 인포그래픽
 * data/*.js의 값으로 차트 HTML을 만듭니다. 숫자를 따로 적어 두지 않으므로 데이터를 고치면 차트도 함께 바뀝니다.
 * 막대가 자라는 효과 같은 움직임은 assets/motion.css가 맡습니다(스크롤 등장은 assets/motion.js).
 */
window.GJ = window.GJ || {};

GJ.charts = (function () {
  'use strict';
  var I = GJ.i18n;
  var DIM = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  // 축제 분야 색 (data/events.js의 categories id)
  var EV_COLOR = { blossom: '#f08db0', culture: '#0071e3', run: '#1a9e5c', family: '#f2880c', pet: '#a6693a', music: '#7d5bd0', newyear: '#1d1d1f' };
  // 홈 '경주의 하루'에 쓰는 1박 2일 코스 첫날의 정류장(ref)과 사진
  var STORY = [['hw:meal', 'hwangnidan2'], ['daereungwon', 'tumuli'], ['woljeonggyo', 'woljeong'], ['donggung', 'donggung']];
  // 홈 타일의 작은 꽃 달력에 넣는 항목(data/photospots.js calendar의 what)
  var MINI_BLOOM = ['벚꽃', '유채꽃', '연꽃', '핑크뮬리', '은행·단풍'];
  var MINI_STAY = ['hotel', 'hanok', 'pension', 'motel'];

  function T(k, v) { return I.ui(k, v); }
  function ko() { return I.lang === 'ko'; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; });
  }
  function L(s) { if (!s) return ''; return ko() ? s : (I.tx(s) || I.auto(s)); }
  function N(s) { return I.name(s); }
  function f4(n) { return String(Math.round(n * 10000) / 10000); }

  /* 금액 줄여 쓰기: 250000 → 25만 원 · ₩250K · 25万ウォン · 25万韩元 */
  function man(won) { return String(Math.round(won / 1000) / 10); }
  function krw(won) {
    if (I.lang === 'en') return won >= 1000000 ? '₩' + (Math.round(won / 10000) / 100) + 'M' : '₩' + Math.round(won / 1000) + 'K';
    return man(won) + (I.lang === 'ja' ? '万ウォン' : I.lang === 'zh' ? '万韩元' : '만 원');
  }
  function krwRange(a, b) {
    if (I.lang === 'en') return krw(a) + '–' + krw(b);
    return man(a) + '~' + man(b) + (I.lang === 'ja' ? '万ウォン' : I.lang === 'zh' ? '万韩元' : '만 원');
  }

  function fig(cls, title, desc, body) {
    return '<figure class="chart ' + cls + '">' +
      (title ? '<figcaption><h3 class="h4">' + title + '</h3>' + (desc ? '<p>' + desc + '</p>' : '') + '</figcaption>' : '') + body + '</figure>';
  }
  function legend(items) {
    return '<ul class="legend">' + items.map(function (it) { return '<li><i style="--c:' + it[0] + '"></i>' + it[1] + '</li>'; }).join('') + '</ul>';
  }

  /* ───────── 종합 점수 링 (품질 70 + 화제성 30) ───────── */
  function ring(score, q, b) {
    var label = T('c.score') + ' ' + score.toFixed(1) + ' — ' + T('ch.q') + ' ' + q.toFixed(1) + ' + ' + T('ch.b') + ' ' + b.toFixed(1);
    return '<div class="score has-ring"><div class="ring" style="--q:' + q.toFixed(1) + ';--b:' + b.toFixed(1) + '" role="img" aria-label="' + esc(label) + '">' +
      '<svg viewBox="0 0 62 62" aria-hidden="true"><circle class="tr" cx="31" cy="31" r="27"/><circle class="q" cx="31" cy="31" r="27" pathLength="100"/><circle class="b" cx="31" cy="31" r="27" pathLength="100"/></svg>' +
      '<b>' + score.toFixed(1) + '</b></div><span>' + T('c.score') + '</span></div>';
  }
  function ringLegend() {
    return '<p class="ring-legend"><span><i class="q"></i>' + T('ch.q') + ' 70</span><span><i class="b"></i>' + T('ch.b') + ' 30</span></p>';
  }
  function formula() {
    return '<div class="formula"><div class="formula-bar"><span class="q">' + T('ch.q') + ' 70</span><span class="b">' + T('ch.b') + ' 30</span></div>' +
      '<div class="formula-key"><span>' + T('ch.q.d') + '</span><span>' + T('ch.b.d') + '</span></div></div>';
  }

  /* ───────── 권역과 이동 시간 ───────── */
  function zones(mini) {
    var Z = GJ.courses.zones || [];
    if (Z.length < 2) return '';
    var items = Z.map(function (z, i) {
      var last = i === Z.length - 1, dm = last ? 0 : Z[i + 1].min - z.min;
      return '<li class="zone' + (last ? ' last' : '') + '" style="--dm:' + dm + ';--d:' + i + '"><i class="zone-dot"></i>' +
        '<span class="zone-min num">' + (z.min ? T('ch.byCar', { n: '<b data-count="' + z.min + '">' + z.min + '</b>' }) : T('ch.walk')) + '</span>' +
        '<b class="zone-name">' + esc(N(z.name)) + '</b>' +
        (mini ? '' : '<span class="zone-spots">' + z.spots.map(function (s) { return esc(N(s)); }).join(' · ') + '</span>') + '</li>';
    }).join('');
    return '<div class="zones' + (mini ? ' mini' : '') + '"><ol>' + items + '</ol></div>';
  }
  function zonesChart() {
    return fig('zones-chart', T('ch.zones.t'), T('ch.zones.d'), zones(false));
  }

  /* ───────── 일정별 예상 경비 ───────── */
  function budget() {
    var rows = [];
    GJ.courses.plans.forEach(function (p) {
      var m = /(\d+)만?~(\d+)만/.exec(p.budget || '');
      if (m) rows.push({ p: p, a: +m[1] * 10000, b: +m[2] * 10000 });
    });
    if (!rows.length) return '';
    var top = Math.max.apply(null, rows.map(function (r) { return r.b; }));
    var body = rows.map(function (r, i) {
      var month = /숙소/.test(r.p.budget);
      return '<button type="button" class="bar-row is-go" data-plan-go="' + r.p.id + '" style="--d:' + i + '"><span class="bar-label">' + esc(L(r.p.label)) +
        '<small>' + (month ? T('ch.lodgingOnly') : esc(L(r.p.title))) + '</small></span>' +
        '<span class="bar-track"><i class="bar-fill range' + (month ? ' soft' : '') + '" style="--a:' + f4(r.a / top) + ';--b:' + f4(r.b / top) + '"></i></span>' +
        '<span class="bar-val num">' + krwRange(r.a, r.b) + '</span></button>';
    }).join('');
    return fig('budget', T('ch.budget.t'), T('ch.budget.d'), '<div class="bars">' + body + '</div>');
  }

  /* ───────── 숙소 유형별 가격대 ───────── */
  function stayPrices(mini) {
    var S = GJ.stays, rows = [];
    S.types.forEach(function (t) {
      if (mini && MINI_STAY.indexOf(t.id) === -1) return;
      var v = S.items.filter(function (s) { return s.type === t.id && s.ref; }).map(function (s) { return s.ref; }).sort(function (a, b) { return a - b; });
      if (v.length < 2) return;
      var med = v.length % 2 ? v[(v.length - 1) / 2] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2;
      rows.push({ t: t, min: v[0], max: v[v.length - 1], med: med, n: v.length });
    });
    if (!rows.length) return '';
    var top = Math.ceil(Math.max.apply(null, rows.map(function (r) { return r.max; })) / 50000) * 50000;   // 축 끝은 5만 원 단위
    var body = rows.map(function (r, i) {
      return '<div class="bar-row" style="--d:' + i + '"><span class="bar-label">' + esc(L(r.t.label)) + (mini ? '' : '<small>' + T('c.unit.place', { n: r.n }) + '</small>') + '</span>' +
        '<span class="bar-track"><i class="bar-fill range" style="--a:' + f4(r.min / top) + ';--b:' + f4(r.max / top) + '"></i>' + (mini ? '' : '<i class="bar-tick" style="--m:' + f4(r.med / top) + '"></i>') + '</span>' +
        '<span class="bar-val num">' + krwRange(r.min, r.max) + '</span></div>';
    }).join('');
    var axis = '<div class="bar-axis num"><span></span><span class="axis"><i>0</i><i>' + krw(top / 2) + '</i><i>' + krw(top) + '</i></span><span></span></div>';
    if (mini) return '<div class="bars mini">' + body + '</div>';
    return fig('stay-prices', T('ch.stay.t'), T('ch.stay.d'), '<div class="bars">' + body + axis + '</div>' + legend([['var(--ink)', T('ch.range')], ['var(--blue)', T('ch.median')]]));
  }

  /* ───────── 열두 달 달력 (꽃·축제) ───────── */
  function pos(md, end) { var m = md[0], d = md[1]; return (m - 1 + (end ? d : d - 1) / DIM[m - 1]) / 12; }
  function segs(when, color, soft, d) {
    return when.map(function (w) {
      var a = pos(w[0]), b = pos(w[1], true);
      return '<i class="gantt-bar' + (soft ? ' soft' : '') + '" style="--a:' + f4(a) + ';--w:' + f4(b - a) + (color ? ';--c:' + color : '') + ';--d:' + d + '"></i>';
    }).join('');
  }
  function monthHead() {
    var en = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'], nowM = new Date().getMonth() + 1, out = '';
    for (var m = 1; m <= 12; m++) out += '<span' + (m === nowM ? ' class="now"' : '') + '>' + (I.lang === 'en' ? en[m - 1] : m) + '</span>';
    return '<div class="gantt-head"><span class="gantt-unit">' + T('ch.month') + '</span><span class="gantt-months num">' + out + '</span></div>';
  }
  function nowLine() {
    var t = new Date();
    return '<i class="gantt-now" style="--now:' + f4((t.getMonth() + (t.getDate() - 1) / DIM[t.getMonth()]) / 12) + '" data-label="' + esc(T('ch.now')) + '"></i>';
  }
  function bloom(mini) {
    var all = GJ.photospots.calendar.filter(function (c) { return c.when; }), C = all;
    if (mini) { C = all.filter(function (c) { return MINI_BLOOM.indexOf(c.what) !== -1; }); if (C.length < 3) C = all.slice(0, 5); }
    if (!C.length) return '';
    var rows = C.map(function (c, i) {
      return '<div class="gantt-row"><span class="gantt-label"><b>' + esc(L(c.what)) + '</b>' + (mini ? '' : '<small>' + esc(L(c.m)) + '</small>') + '</span>' +
        '<span class="gantt-track">' + segs(c.when, c.color, false, i) + '</span>' +
        (mini ? '' : '<span class="gantt-where">' + esc(L(c.where)) + '</span>') + '</div>';
    }).join('');
    return '<div class="gantt' + (mini ? ' mini' : '') + '">' + monthHead() + rows + nowLine() + '</div>';
  }
  function bloomChart() {
    return fig('bloom', '', '', bloom(false));
  }
  function festivals() {
    var E = GJ.events;
    var items = E.items.filter(function (e) { return e.when; }).slice().sort(function (a, b) {
      return pos(a.when[0][0]) - pos(b.when[0][0]) || pos(a.when[0][1], true) - pos(b.when[0][1], true);
    });
    if (!items.length) return '';
    var rows = items.map(function (e, i) {
      return '<button type="button" class="gantt-row is-go" data-ev-go="' + e.id + '"><span class="gantt-label"><b>' + esc(N(e.name)) + '</b><small>' + esc(L(e.date2026 || e.usual)) + '</small></span>' +
        '<span class="gantt-track">' + segs(e.when, EV_COLOR[e.cat], e.soft, i) + '</span></button>';
    }).join('');
    var used = {}; items.forEach(function (e) { used[e.cat] = 1; });
    var leg = legend(E.categories.filter(function (c) { return used[c.id]; }).map(function (c) { return [EV_COLOR[c.id] || 'var(--ink)', esc(L(c.label))]; }));
    return fig('fest', T('ch.fest.t'), T('ch.fest.d'),
      '<div class="gantt">' + monthHead() + rows + (new Date().getFullYear() === 2026 ? nowLine() : '') + '</div>' + leg);
  }

  /* ───────── 주차장 ───────── */
  function donut(parts, center, sub) {
    var total = parts.reduce(function (a, p) { return a + p.v; }, 0) || 1, o = 0, arcs = '';
    parts.forEach(function (p) {
      var a = p.v / total * 100;
      arcs += '<circle class="arc" cx="60" cy="60" r="50" pathLength="100" style="--a:' + f4(Math.max(0, a - 0.9)) + ';--o:' + f4(o) + ';--c:' + p.c + '"/>';
      o += a;
    });
    return '<div class="donut" role="img" aria-label="' + esc(parts.map(function (p) { return p.label + ' ' + p.v; }).join(', ')) + '">' +
      '<svg viewBox="0 0 120 120" aria-hidden="true"><circle class="tr" cx="60" cy="60" r="50"/>' + arcs + '</svg>' +
      '<div class="donut-c"><b class="num" data-count="' + center + '">' + center + '</b><span>' + sub + '</span></div></div>';
  }
  function parkingMix() {
    var lots = GJ.parking.lots, free = lots.filter(function (l) { return !l.paid; }).length, paid = lots.length - free;
    var big = lots.filter(function (l) { return l.spaces; }).sort(function (a, b) { return b.spaces - a.spaces; })[0];
    return '<div class="mix">' + donut([{ v: free, c: 'var(--ok)', label: T('c.free') }, { v: paid, c: '#c2410c', label: T('c.paid') }], lots.length, T('nav.parking')) +
      '<dl class="mix-key"><div><dt><i style="--c:var(--ok)"></i>' + T('c.free') + '</dt><dd class="num">' + free + '</dd></div>' +
      '<div><dt><i style="--c:#c2410c"></i>' + T('c.paid') + '</dt><dd class="num">' + paid + '</dd></div>' +
      (big ? '<div class="mix-big"><dt>' + esc(N(big.name)) + '</dt><dd class="num">' + T('pk.spaces', { n: '<span data-count="' + big.spaces + '">' + I.num(big.spaces) + '</span>' }) + '</dd></div>' : '') +
      '</dl></div>';
  }
  function capacity(n) {
    var lots = GJ.parking.lots.filter(function (l) { return l.spaces; }).slice().sort(function (a, b) { return b.spaces - a.spaces; }).slice(0, n || 10);
    if (!lots.length) return '';
    var max = lots[0].spaces;
    var rows = lots.map(function (l, i) {
      return '<button type="button" class="bar-row is-go" data-lot-go="' + l.id + '" style="--v:' + f4(l.spaces / max) + ';--d:' + i + '"><span class="bar-label">' + esc(N(l.name)) + '<small>' + esc(N(l.area)) + '</small></span>' +
        '<span class="bar-track"><i class="bar-fill ' + (l.paid ? 'paid' : 'free') + '"></i></span><span class="bar-val num">' + T('pk.spaces', { n: I.num(l.spaces) }) + '</span></button>';
    }).join('');
    return fig('cap', T('ch.cap.t'), T('ch.cap.d'), '<div class="bars">' + rows + '</div>' + legend([['var(--ok)', T('c.free')], ['#c2410c', T('c.paid')]]));
  }

  /* ───────── 관광지 무료·유료 ───────── */
  function sightMix() {
    var A = GJ.attractions, rows = [], max = 1;
    A.categories.forEach(function (c) {
      var its = A.items.filter(function (a) { return a.cat === c.id; });
      var paid = its.filter(function (a) { return a.fee; }).length;
      var free = its.filter(function (a) { return !a.fee && /^무료/.test(a.feeText || ''); }).length;
      rows.push({ c: c, free: free, paid: paid, etc: its.length - free - paid });
      max = Math.max(max, its.length);
    });
    function seg(cls, n) { return n ? '<i class="seg ' + cls + '" style="--w:' + f4(n / max) + '"></i>' : ''; }
    var body = rows.map(function (r, i) {
      var val = [r.free ? T('c.free') + ' ' + r.free : '', r.paid ? T('c.paid') + ' ' + r.paid : '', r.etc ? T('ch.varies') + ' ' + r.etc : ''].filter(Boolean).join(' · ');
      return '<button type="button" class="bar-row is-go wide-val" data-scat-go="' + r.c.id + '" style="--d:' + i + '"><span class="bar-label">' + esc(L(r.c.label)) + '</span>' +
        '<span class="bar-track stack">' + seg('free', r.free) + seg('paid', r.paid) + seg('etc', r.etc) + '</span><span class="bar-val num">' + val + '</span></button>';
    }).join('');
    return fig('sight-mix', T('ch.fee.t'), T('ch.fee.d'), '<div class="bars">' + body + '</div>' +
      legend([['var(--ok)', T('c.free')], ['var(--ink)', T('c.paid')], ['var(--hair)', T('ch.varies')]]));
  }
  /** 입장료 표의 칸 안에 넣는 가는 막대 */
  function feeBar(v) { return '<span class="feebar" style="--v:' + f4(Math.max(0.02, Math.min(1, v))) + '"><i class="bar-fill"></i></span>'; }

  /* ───────── 경주월드 ───────── */
  function worldPrices() {
    var P = GJ.world.park, full = P.tickets[0].adult;
    var rows = [{ label: L(P.tickets[0].name), sub: T('ch.full'), price: full, cls: '' }];
    if (P.tickets[1]) rows.push({ label: L(P.tickets[1].name), sub: '', price: P.tickets[1].adult, cls: 'blue' });
    P.discounts.forEach(function (d) {
      var m = /([\d,]+)원/.exec(d.price), pc = /(\d+)\s*%/.exec(d.price), price = null;
      if (m) price = +m[1].replace(/,/g, '');
      else if (pc) price = Math.round(full * (/할인/.test(d.price) ? 100 - +pc[1] : +pc[1]) / 100);   // "30% 할인" · "종일권 50%"
      if (price == null) return;
      rows.push({ label: L(d.who), sub: L(d.note), price: price, cls: /한정/.test(d.note) ? 'blue soft' : 'blue' });
    });
    rows.sort(function (a, b) { return b.price - a.price; });
    var body = rows.map(function (r, i) {
      return '<div class="bar-row" style="--v:' + f4(r.price / full) + ';--d:' + i + '"><span class="bar-label">' + esc(r.label) + (r.sub ? '<small>' + esc(r.sub) + '</small>' : '') + '</span>' +
        '<span class="bar-track"><i class="bar-fill ' + r.cls + '"></i></span><span class="bar-val num">' + I.won(r.price) + '</span></div>';
    }).join('');
    return fig('world-prices', T('ch.world.t'), T('ch.world.d'), '<div class="bars">' + body + '</div>' +
      legend([['var(--ink)', T('ch.full')], ['var(--blue)', T('wo.discounts')], ['repeating-linear-gradient(135deg, var(--blue) 0 4px, #6fb1f5 4px 8px)', T('ch.limited')]]));
  }
  function rideSpecs() {
    var out = '';
    GJ.world.park.rides.forEach(function (r) {
      (r.spec || []).forEach(function (s) {
        out += '<div><b class="num"><span data-count="' + s.v + '">' + s.v + '</span>' + esc(s.unit) + '</b><span>' + esc(N(r.name)) + ' · ' + T('ch.' + s.k) + '</span></div>';
      });
    });
    return out ? '<div class="specs">' + out + '</div>' : '';
  }

  /* ───────── 홈: 경주의 하루 ───────── */
  function story(o) {
    var plan = GJ.courses.plans[0];
    if (!plan || !plan.days || !plan.days[0]) return '';
    var stops = plan.days[0].stops, scenes = [];
    STORY.forEach(function (s) {
      var st = stops.filter(function (x) { return x.ref === s[0]; })[0];
      if (st) scenes.push({ st: st, photo: s[1] });
    });
    if (scenes.length < 2) return '';
    var html = scenes.map(function (sc, i) {
      var t = String(sc.st.t).split(':'), dec = +t[0] + (+t[1] || 0) / 60, href = o.link(sc.st.ref), last = i === scenes.length - 1;
      return '<article class="scene' + (i === 0 ? ' on' : '') + '" data-t="' + f4(dec) + '"><img src="' + o.photo(sc.photo) + '" alt="" loading="lazy" decoding="async">' +
        '<div class="scene-copy"><p class="scene-time num" style="--k:0">' + esc(sc.st.t) + '</p><h3 class="h1" style="--k:1">' + esc(L(sc.st.name)) + '</h3>' +
        '<p class="lead" style="--k:2">' + esc(L(sc.st.note)) + '</p><div class="btn-row" style="--k:3">' +
        (last ? '<a class="btn light sm" href="#/courses?id=' + plan.id + '">' + T('ch.day.cta') + '</a>' : '') +
        (href ? '<a class="go light" href="' + href + '">' + T('ch.see') + '</a>' : '') + '</div></div></article>';
    }).join('');
    var ticks = scenes.map(function (sc, i) { return '<li class="story-tick num' + (i === 0 ? ' on' : '') + '">' + esc(sc.st.t) + '</li>'; }).join('');
    return '<section class="story" style="--n:' + scenes.length + '"><h2 class="story-head">' + T('ch.day') + '</h2><div class="story-stage">' + html +
      '<div class="story-hud" aria-hidden="true"><div class="story-top"><p class="story-eyebrow">' + T('ch.day') + '</p><p class="story-clock num">' + esc(scenes[0].st.t) + '</p></div>' +
      '<div class="story-rail"><div class="rail"><i></i></div><ol class="story-ticks">' + ticks + '</ol></div></div></div></section>';
  }

  return {
    ring: ring, ringLegend: ringLegend, formula: formula,
    zones: zones, zonesChart: zonesChart, budget: budget,
    stayPrices: stayPrices, bloom: bloom, bloomChart: bloomChart, festivals: festivals,
    parkingMix: parkingMix, capacity: capacity, sightMix: sightMix, feeBar: feeBar,
    worldPrices: worldPrices, rideSpecs: rideSpecs, story: story
  };
})();
