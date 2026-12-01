/* 경주 가이드 — 화면 로직 (해시 라우터 + 렌더러) */
(function () {
  'use strict';
  var GJ = window.GJ, I = GJ.i18n, CH = GJ.charts, MO = GJ.motion;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var T = function (k, v) { return I.ui(k, v); };
  var ko = function () { return I.lang === 'ko'; };
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; });
  }
  var DATA_DATE = '2026-11-28';
  var QUIET = false;                 // 언어만 바꿔 다시 그릴 때는 등장 효과를 생략
  function mo(el) { MO.scan(el, { instant: QUIET }); }
  /* 카운트업이 되는 금액 표기 */
  function wonCount(n) {
    var t = I.won(n), m = /^(\D*)[\d,]+(\D*)$/.exec(t) || [];
    return '<span data-count="' + n + '" data-pre="' + esc(m[1] || '') + '" data-suf="' + esc(m[2] || '') + '">' + t + '</span>';
  }

  /* ───────── 사진 (Wikimedia Commons) ───────── */
  var PHOTOS = {
    donggung: { p: 'a/a7/Water_reflection_of_Donggung_Palace_in_Wolji_Pond_at_blue_hour_in_Gyeongju_South_Korea.jpg', by: 'Basile Morin', lic: 'CC BY-SA 4.0' },
    bulguksa: { p: 'e/ed/Bulguksa_temple_entrance_gate_stairs_flower_bed_and_blue_sky_in_Gyeongju_South_Korea.jpg', by: 'Basile Morin', lic: 'CC BY-SA 4.0' },
    lanterns: { p: 'e/e6/Courtyard_of_colorful_paper_lanterns_and_shadow_patterns_at_Bulguksa_temple_Gyeongju_South_Korea.jpg', by: 'Basile Morin', lic: 'CC BY-SA 4.0' },
    tumuli: { p: 'd/d7/Trees_surrounded_by_grassy_tumuli_at_sunset_in_Daereungwon_Tomb_Complex_of_Gyeongju_in_South_Korea.jpg', by: 'Basile Morin', lic: 'CC BY-SA 4.0' },
    woljeong: { p: '0/02/Illuminated_Woljeonggyo_Bridge_at_blue_hour_in_Gyeongju_South_Korea.jpg', by: 'Basile Morin', lic: 'CC BY-SA 4.0' },
    hwangnidan: { p: 'c/c2/Hwangnidan-gil_02.jpg', by: 'Seefooddiet', lic: 'CC BY-SA 4.0' },
    hwangnidan2: { p: '2/2c/Hwangnidan-gil_01.jpg', by: 'Seefooddiet', lic: 'CC BY-SA 4.0' },
    draken: { p: '1/17/Draken_%28Gyeongju_World%29.jpg', by: 'Christophe95', lic: 'CC BY-SA 4.0' },
    world: { p: '7/7b/Entrance_of_Gyeongju_World_and_Draken.jpg', by: 'Christophe95', lic: 'CC BY-SA 4.0' }
  };
  // 사진 파일은 assets/img/<이름>.jpg (위키미디어 공용 1920px 판). 원본 주소와 저작자는 PHOTOS의 p·by·lic로 조사 기준 페이지에 표시합니다.
  function photo(key) {
    return PHOTOS[key] ? 'assets/img/' + key + '.jpg' : '';
  }
  function imgTag(key, w, eager) {
    return '<img src="' + photo(key, w) + '" alt="" ' + (eager ? 'fetchpriority="high"' : 'loading="lazy"') + ' decoding="async">';
  }

  /* ───────── 장소 색인 ───────── */
  var PLACES = {};
  function hwCat(id) { return GJ.hwangridan.categories.filter(function (c) { return c.id === id; })[0]; }
  GJ.hwangridan.categories.forEach(function (c) {
    c.items.forEach(function (p) { p._hw = c.id; if (p.kid) PLACES[p.kid] = p; });
  });
  GJ.food.places.forEach(function (p) {
    PLACES[p.kid] = p;
    if (p.hw) {
      var c = hwCat(p.hw);
      p._hw = p.hw;
      if (c && !c.items.some(function (x) { return x.kid === p.kid; })) c.items.push(p);
    }
  });
  var SIGHTS = {}; GJ.attractions.items.forEach(function (a) { SIGHTS[a.id] = a; });
  var SPOTS = {}; GJ.photospots.items.forEach(function (a) { SPOTS[a.id] = a; });

  /* ───────── 점수 ───────── */
  function bayes(r, n, prior, m) { return (r * n + prior * m) / (n + m); }
  function avg(a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; }
  function clamp(v) { return Math.max(0, Math.min(5, v)); }
  function scorePlace(p) {
    if (p._score != null) return p._score;
    var k = (p.k && p.k[0] != null && p.k[1] > 0) ? p.k : null;
    var g = p.kid ? GJ.google.byKid[p.kid] : null;
    var q = [];
    if (k) q.push(bayes(k[0], k[1], 4.0, 30) - 4.0 + 4.2);
    if (g) q.push(bayes(g[0], g[1], 4.4, 50) - 4.4 + 4.2);
    var quality = q.length ? clamp(avg(q)) : 3.9;
    var vol = (k ? k[1] : 0) + (g ? g[1] : 0) + (p.blog || 0) * 0.5;
    var buzz = Math.min(1, Math.log(1 + vol) / Math.LN10 / 3.7);
    p._q = quality / 5 * 70;           // 품질 70점
    p._b = buzz * 30;                  // 화제성 30점
    p._score = Math.round((p._q + p._b) * 10) / 10;
    return p._score;
  }
  var STAY_CFG = { yg: [2, 4.5, 80], ag: [2, 4.3, 80], g: [1, 4.1, 100], k: [1, 3.8, 30], ab: [1, 4.8, 30] };
  function scoreStay(s) {
    if (s._score != null) return s._score;
    var q = [], vol = 0;
    Object.keys(s.r || {}).forEach(function (key) {
      var v = s.r[key], c = STAY_CFG[key]; if (!v || !c) return;
      q.push(bayes(v[0] / c[0], v[1], c[1], c[2]) - c[1] + 4.3); vol += v[1];
    });
    var quality = q.length ? clamp(avg(q)) : 4.0;
    var buzz = Math.min(1, Math.log(1 + vol) / Math.LN10 / 4.2);
    s._q = quality / 5 * 70;
    s._b = buzz * 30;
    s._score = Math.round((s._q + s._b) * 10) / 10;
    return s._score;
  }
  function byScore(list, fn) { return list.slice().sort(function (a, b) { return fn(b) - fn(a); }); }

  /* ───────── 공통 표시 ───────── */
  function dispName(name) {
    if (ko()) return { main: name, sub: '' };
    var m = I.name(name);
    return { main: m, sub: m !== name ? name : '' };
  }
  function nameHtml(name, cls) {
    var d = dispName(name);
    return '<h3 class="' + (cls || 'h3') + ' card-name">' + esc(d.main) + (d.sub ? '<span class="ko" lang="ko">' + esc(d.sub) + '</span>' : '') + '</h3>';
  }
  function txt(s) { // 번역문이 없으면 원문을 한국어 표시와 함께
    if (!s) return '';
    if (ko()) return esc(s);
    var t = I.tx(s);
    return t ? esc(t) : '<span lang="ko">' + esc(s) + '</span>';
  }
  function txOnly(s) { if (!s) return ''; if (ko()) return s; return I.tx(s) || ''; }
  function mapLinks(name, kid, lat, lng) {
    var q = encodeURIComponent('경주 ' + name);
    var kakao = kid ? 'https://place.map.kakao.com/' + kid : 'https://map.kakao.com/?q=' + q;
    var google = 'https://www.google.com/maps/search/?api=1&query=' + (lat && lng ? lat + ',' + lng : q);
    if (lat && lng && !kid) google = 'https://www.google.com/maps/search/?api=1&query=' + q;
    return '<a href="https://map.naver.com/p/search/' + q + '" target="_blank" rel="noopener">' + T('c.naver') + '</a>' +
      '<a href="' + kakao + '" target="_blank" rel="noopener">' + T('c.kakao') + '</a>' +
      '<a href="' + google + '" target="_blank" rel="noopener">' + T('c.google') + '</a>';
  }
  function parkingText(p) {
    if (ko()) return p.parking || '';
    var s = p.parking || '';
    var t = I.tx(s); if (t) return t;
    if (/없음|불가/.test(s)) return T('pk.s.none');
    if (/주차 가능|전용 주차장|주차장 무료|무료|주차$|주차장$|주차장\(/.test(s)) return T('pk.s.yes');
    return T('pk.s.check');
  }
  function menuText(p) {
    if (!p.menu || !p.menu.length) return '';
    return p.menu.map(function (m) {
      var price = m[1] ? ' <span class="num muted">' + I.won(m[1]) + '</span>' : '';
      if (ko()) return esc(m[0]) + price;
      // 번역 이름 뒤에 메뉴판에 적힌 한국어 이름을 작게 붙입니다(주문할 때 가리킬 수 있도록).
      var t = I.tx(m[0]);
      return (t ? esc(t) + ' ' : '') + '<span class="menu-ko" lang="ko">' + esc(m[0]) + '</span>' + price;
    }).join('<br>');
  }
  /* 조회수: 원문은 "84만"처럼 만 단위 */
  function viewsText(v) {
    if (ko() || !v) return v;
    var m = /^([\d.]+)만$/.exec(v);
    if (!m) return v;
    if (I.lang !== 'en') return m[1] + '万';
    var n = parseFloat(m[1]) * 10000;
    return n >= 1000000 ? (Math.round(n / 10000) / 100) + 'M' : Math.round(n / 1000) + 'K';
  }
  function srcText(s) { return ko() ? s : (I.tx(s) || s); }
  function fact(label, html) { return html ? '<div><dt>' + label + '</dt><dd>' + html + '</dd></div>' : ''; }
  function ratingBadges(p) {
    var out = '';
    if (p.k && p.k[0] != null && p.k[1] > 0) out += '<span class="badge k">' + T('c.kakao') + ' ' + p.k[0].toFixed(1) + ' <span class="num">(' + I.num(p.k[1]) + ')</span></span>';
    var g = p.kid ? GJ.google.byKid[p.kid] : null;
    if (g) out += '<span class="badge g">Google ' + g[0].toFixed(1) + ' <span class="num">(' + I.num(g[1]) + ')</span></span>';
    if (p.blog) out += '<span class="badge">' + T('c.blog', { n: I.num(p.blog) }) + '</span>';
    return out;
  }
  function mediaHtml(p) {
    var out = '';
    var list = p.kid ? (GJ.media.byKid[p.kid] || []) : [];
    list.forEach(function (m) { out += mediaLink(m); });
    var men = p.kid ? GJ.media.mentions[p.kid] : null;
    if (men) {
      men.forEach(function (show) {
        out += '<a href="https://www.youtube.com/results?search_query=' + encodeURIComponent(p.name + ' ' + show) + '" target="_blank" rel="noopener"><i class="play" aria-hidden="true"></i><span><b>' + T('c.mention') + ' · ' + esc(srcText(show)) + '</b><span>' + T('c.mentionNote') + '</span></span></a>';
      });
    }
    return out ? '<div class="media">' + out + '</div>' : '';
  }
  function mediaLink(m) {
    var meta = [srcText(m.who), m.date, m.views ? T('c.views', { n: viewsText(m.views) }) : ''].filter(Boolean).join(' · ');
    var note = txOnly(m.note);
    var flags = (m.sponsored ? ' · ' + T('c.sponsored') : '') + (m.unconfirmed ? ' · ' + T('c.unconfirmed') : '');
    return '<a href="' + m.url + '" target="_blank" rel="noopener"><i class="play" aria-hidden="true"></i><span><b>' + esc(ko() ? m.show : (I.tx(m.show) || m.show)) + '</b><span>' + esc(meta) + esc(flags) + (note ? '<br>' + esc(note) : '') + '</span></span></a>';
  }

  /* 블루리본 서베이: blue = 리본 개수, bluer = 선정 연도(전국판), red = 레드리본 선정 */
  function ribbonBadges(p) {
    var b = '';
    if (p.blue) b += '<span class="badge blue-ribbon">' + (p.bluer ? T('dt.blueEd', { n: p.blue, y: p.bluer }) : T('dt.blue', { n: p.blue })) + '</span>';
    else if (p.bluer) b += '<span class="badge blue-ribbon">' + T('dt.blueSel', { y: p.bluer }) + '</span>';
    if (p.red) b += '<span class="badge red-ribbon">' + T('dt.red') + '</span>';
    return b;
  }

  /* 맛집·가게 카드 */
  function placeCard(p, rank, opt) {
    opt = opt || {};
    var key = placeKey(p);
    var sc = scorePlace(p);
    var badges = ratingBadges(p);
    badges += ribbonBadges(p);
    if (p.kakaoRank) badges += '<span class="badge dark">' + T('c.kakaoRank', { n: p.kakaoRank }) + '</span>';
    if (p.local) badges += '<span class="badge ok">' + T('c.local') + '</span>';
    if (p.official) badges += '<span class="badge ok">' + T('c.official') + '</span>';
    if ((GJ.media.byKid[p.kid] || []).length || GJ.media.mentions[p.kid]) badges += '<span class="badge tv">' + T('dt.tvBadge') + '</span>';
    var sub = ko() ? [p.sub, p.area && opt.area ? p.area : ''].filter(Boolean).join(' · ') : (opt.catLabel || '') + (p.area && opt.area ? ' · ' + I.name(p.area) : '');
    var sig = p.menu && p.menu[0] ? (ko() ? p.menu[0][0] : (I.tx(p.menu[0][0]) || p.menu[0][0])) + (p.menu[0][1] ? ' ' + I.won(p.menu[0][1]) : '') : '';
    return '<article class="card has-photo" data-id="' + (p.kid || p.id) + '">' + photoBtn(key, p, p.name) +
      '<div class="card-top">' + (rank ? '<div class="rank">' + rank + '</div>' : '<div></div>') +
      ((p.kid || p.k) ? CH.ring(sc, p._q, p._b) : '') + '</div>' +
      titleBtn(key, p.name) +
      (sub ? '<p class="card-sub">' + esc(sub) + '</p>' : '') +
      '<p class="card-feat">' + txt(p.feat) + '</p>' +
      '<div class="badges">' + badges + '</div>' +
      '<dl class="facts">' +
      fact(T('dt.sig'), sig ? esc(sig) : '') +
      fact(T('c.hours'), esc(I.auto(p.hours))) +
      fact(T('c.parking'), esc(parkingText(p))) +
      '</dl>' + moreBtn(key) +
      '</article>';
  }
  function placeRow(p, rank) {
    var sc = scorePlace(p), key = placeKey(p);
    var d = dispName(p.name);
    return '<article class="row-card" data-id="' + (p.kid || p.id) + '">' +
      '<div class="rank">' + rank + '</div>' +
      '<div><h3 class="h4"><button type="button" class="name-btn" data-open="' + key + '">' + esc(d.main) + '</button></h3>' + (d.sub ? '<div class="tiny" lang="ko">' + esc(d.sub) + '</div>' : '') +
      '<div class="badges">' + ratingBadges(p) + ribbonBadges(p) + '</div></div>' +
      '<div class="row-info"><b>' + txt(p.feat) + '</b><br>' + esc(I.auto(p.hours)) + '<br>' + esc(parkingText(p)) +
      '<div style="padding-top:6px">' + moreBtn(key) + '</div></div>' +
      '<div class="score"><b>' + sc.toFixed(1) + '</b><span>' + T('c.score') + '</span></div>' +
      '</article>';
  }
  function rankBlock(items, topN, opt) {
    var sorted = byScore(items, scorePlace);
    var top = sorted.slice(0, topN), rest = sorted.slice(topN);
    var html = '<div class="grid c3">' + top.map(function (p, i) { return placeCard(p, i + 1, opt); }).join('') + '</div>';
    if (rest.length) {
      html += '<div class="more-wrap" hidden>' + rest.map(function (p, i) { return placeRow(p, topN + i + 1); }).join('') + '</div>' +
        '<div class="center"><button class="btn ghost sm js-more" data-n="' + rest.length + '" aria-expanded="false">' + T('c.showMore', { n: rest.length }) + '</button></div>';
    }
    return html;
  }
  function bindMore(root) {
    $$('.js-more', root).forEach(function (b) {
      b.addEventListener('click', function () {
        var wrap = b.parentElement.previousElementSibling;
        var open = wrap.hidden;
        wrap.hidden = !open;
        if (open) mo(wrap);
        b.setAttribute('aria-expanded', String(open));
        b.textContent = open ? T('c.showLess') : T('c.showMore', { n: b.dataset.n });
      });
    });
  }
  function chipsHtml(items, active, attr) {
    return '<div class="chips" role="tablist">' + items.map(function (it) {
      return '<button class="chip" role="tab" data-' + attr + '="' + it.id + '" aria-selected="' + (it.id === active) + '">' + esc(it.label) + '</button>';
    }).join('') + '</div>';
  }
  function bindChips(root, attr, cb) {
    $$('[data-' + attr + ']', root).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('[data-' + attr + ']', root).forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
        cb(b.getAttribute('data-' + attr));
      });
    });
  }
  function pageHero(title, lead, photoKey, meta) {
    return '<section class="phero' + (photoKey ? ' photo' : '') + '">' + (photoKey ? imgTag(photoKey, 1920, true) : '') +
      '<div class="wrap"><h1 class="h1">' + esc(title) + '</h1><p class="lead">' + lead + '</p>' +
      (meta ? '<p class="meta">' + meta + '</p>' : '') + '</div></section>';
  }
  function L(s) { return ko() ? s : (I.tx(s) || I.auto(s)); }     // 라벨류: 번역 → 사전
  function Lx(s) { return ko() ? esc(s) : txt(s); }

  /* ───────── 링크 해석 (코스 등에서 다른 페이지로) ───────── */
  function refLink(ref) {
    if (ref == null || ref === '') return '';
    if (typeof ref === 'number') return (PLACES[ref] && PLACES[ref]._hw) ? '#/hwangridan?cat=' + PLACES[ref]._hw + '&id=' + ref : '#/food?id=' + ref;
    if (ref.indexOf('hw:') === 0) return '#/hwangridan?cat=' + ref.slice(3);
    if (ref.indexOf('st:') === 0) return '#/stays?sec=' + ref.slice(3);
    if (ref.indexOf('pk:') === 0) return '#/parking';
    if (ref === 'food:local') return '#/food?local=1';
    if (ref === 'ev') return '#/events';
    if (/^c\d+$/.test(ref)) return '#/courses?id=' + ref;
    if (ref.indexOf('p-') === 0) return '#/photo?id=' + ref;
    if (SIGHTS[ref]) return '#/sights?id=' + ref;
    return '';
  }

  /* ═════════ 사진 · 상세 정보창 ═════════
   * 모든 카드: 사진과 이름을 누르면 상세 정보창이 열립니다. 키 = '종류:id'
   *   f 맛집·가게(PLACES) · s 숙소 · a 관광지 · p 포토스팟 · e 축제 · k 주차장 · w 워터파크(순번)
   */
  var PH = GJ.photos || { own: {}, list: {} };
  function areaKey(a) {
    a = a || '';
    if (/황리단|교촌|황남|첨성대|쪽샘|오릉|봉황대|대릉원/.test(a)) return 'area:hwangnidan';
    if (/보문|천북|천군|북군/.test(a)) return 'area:bomun';
    if (/불국사|토함산/.test(a)) return 'area:bulguksa';
    if (/감포|양남|동해/.test(a)) return 'area:gampo';
    if (/남산|내남/.test(a)) return 'area:namsan';
    if (/동궁|박물관/.test(a)) return 'area:donggung';
    if (/기차역|건천/.test(a)) return 'area:station';
    return 'area:downtown';
  }
  function km(a, b) {
    if (!a || !b || a.lat == null || b.lat == null) return Infinity;
    var r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
    var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 6371 * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  }
  function kmText(d) { return d < 1 ? Math.round(d * 1000 / 10) * 10 + 'm' : (Math.round(d * 10) / 10) + 'km'; }
  function photoSrc(p, kind) {
    if (!p) return null;
    if (p.local) {
      var L0 = PHOTOS[p.local];
      return { u: photo(p.local), by: L0.by, lic: L0.lic, file: decodeURIComponent(L0.p.split('/').pop()), k: kind || p.k };
    }
    return { u: p.u, by: p.by, lic: p.lic, file: p.t, k: kind || p.k, own: p.own };
  }
  function photoOf(key, o) {
    var own = PH.own[key];
    if (own) return { u: own.u, by: own.by, lic: own.lic, k: 'p', own: true };
    var p = PH.list[key];
    if (p) return photoSrc(p);
    if (!o) return null;
    // AI 생성 예시 이미지(data/ai-photos.js): 맛집·황리단길 가게는 kid, 숙소는 's:' + id
    // 주차장은 'k:' + id
    var ai = PH.ai && ((o.kid && PH.ai[o.kid]) || (o.id && PH.ai[key.charAt(0) + ':' + o.id]));
    if (ai) return { u: ai.u, by: T('dt.aiEx') + ' · Google Gemini', k: 'g', own: true };
    if (key.charAt(0) === 'k') {                       // 주차장: 가까운 관광지·포토스팟 사진
      var best = null, bd = 1.6;
      GJ.attractions.items.forEach(function (a) { var d = km(o, a); if (d < bd && PH.list['a:' + a.id]) { bd = d; best = PH.list['a:' + a.id]; } });
      GJ.photospots.items.forEach(function (a) { var d = km(o, a); if (d < bd && PH.list['p:' + a.id]) { bd = d; best = PH.list['p:' + a.id]; } });
      return photoSrc(best || PH.list[areaKey(o.area)], 'a');
    }
    if (key.charAt(0) === 'f' && PH.menu && PH.dish) {
      // 맛집: 대표 메뉴와 같은 종류 음식 사진(메뉴 예시). 같은 메뉴 가게끼리 다른 사진이 되도록 돌려 씁니다.
      var dk = PH.menu[o.kid || o.id], dl = dk && PH.dish[dk];
      if (dl && dl.length) {
        if (DISH_PICK[key] == null) { DISH_SEQ[dk] = (DISH_SEQ[dk] || 0) + 1; DISH_PICK[key] = DISH_SEQ[dk] - 1; }
        return photoSrc(dl[DISH_PICK[key] % dl.length], 'm');
      }
    }
    if (key.charAt(0) === 'f' || key.charAt(0) === 's') {
      // 같은 권역 가게가 모두 같은 사진이 되지 않도록 권역 풍경 몇 장을 id에 따라 나눠 씁니다.
      // 처음 보이는 순서대로 돌려 써서 나란히 놓인 카드끼리 겹치지 않게 하고, 한 번 정한 사진은 상세 정보창에서도 그대로 씁니다.
      var ak = areaKey(o.area || (o._hw ? '황리단길' : '')), pool = AREA_POOL[ak] || [];
      if (AREA_PICK[key] == null) { AREA_SEQ[ak] = (AREA_SEQ[ak] || 0) + 1; AREA_PICK[key] = AREA_SEQ[ak] - 1; }
      var pick = pool.length ? pool[AREA_PICK[key] % pool.length] : null;
      if (pick) return photoSrc(pick.indexOf('L:') === 0 ? { local: pick.slice(2) } : PH.list[pick], 'a');
    }
    return null;
  }
  var AREA_PICK = {}, AREA_SEQ = {}, DISH_PICK = {}, DISH_SEQ = {};
  function phTag(k) { return k === 'a' ? '<span class="ph-tag">' + T('dt.area') + '</span>' : k === 'm' ? '<span class="ph-tag">' + T('dt.menuEx') + '</span>' : k === 'g' ? '<span class="ph-tag">' + T('dt.aiEx') + '</span>' : ''; }
  // 권역 중심 좌표(어림값): 좌표가 없는 숙소의 '가까운 곳'을 찾을 때만 씁니다.
  var AREA_CENTER = {
    'area:hwangnidan': { lat: 35.8357, lng: 129.2110 }, 'area:bomun': { lat: 35.8420, lng: 129.2830 }, 'area:bulguksa': { lat: 35.7900, lng: 129.3320 },
    'area:gampo': { lat: 35.7600, lng: 129.4950 }, 'area:namsan': { lat: 35.8010, lng: 129.2170 }, 'area:donggung': { lat: 35.8346, lng: 129.2265 },
    'area:station': { lat: 35.7980, lng: 129.1390 }, 'area:downtown': { lat: 35.8440, lng: 129.2130 }
  };
  var AREA_POOL = {
    'area:hwangnidan': ['L:hwangnidan2', 'L:hwangnidan', 'L:tumuli', 'p:p-neungview', 'a:gyochon', 'p:p-doldam', 'p:p-gyochon'],
    'area:bomun': ['area:bomun', 'p:p-bomun', 'e:e-walk', 'a:wonderspace'],
    'area:bulguksa': ['L:bulguksa', 'L:lanterns', 'p:p-bulguksa', 'a:seokguram'],
    'area:gampo': ['area:gampo', 'a:munmu', 'a:jusangjeolli', 'p:p-munmu'],
    'area:namsan': ['area:namsan', 'a:oreung', 'a:poseokjeong'],
    'area:donggung': ['L:donggung', 'a:cheomseongdae', 'a:woljeonggyo'],
    'area:station': ['area:station', 'e:e-moonlight'],
    'area:downtown': ['area:downtown', 'a:hwangseong', 'L:tumuli', 'p:p-neungview', 'a:bunhwangsa']
  };
  function photoBtn(key, o, name) {
    var ph = photoOf(key, o), d = dispName(name);
    return '<button type="button" class="card-photo" data-open="' + key + '" aria-label="' + esc(T('dt.open', { n: d.main })) + '">' +
      (ph ? '<img src="' + esc(ph.u) + '" alt="" loading="lazy" decoding="async">' + phTag(ph.k)
        : '<span class="ph-none" aria-hidden="true">' + esc(d.main.slice(0, 1)) + '</span>') + '</button>';
  }
  function titleBtn(key, name, cls) {
    var d = dispName(name);
    return '<h3 class="' + (cls || 'h3') + ' card-name"><button type="button" class="name-btn" data-open="' + key + '">' + esc(d.main) + '</button>' +
      (d.sub ? '<span class="ko" lang="ko">' + esc(d.sub) + '</span>' : '') + '</h3>';
  }
  function moreBtn(key) { return '<button type="button" class="go sm more-btn" data-open="' + key + '">' + T('dt.more') + '</button>'; }

  function findItem(key) {
    var k = key.charAt(0), id = key.slice(2);
    if (k === 'f') {
      if (PLACES[id]) return PLACES[id];
      var hit = null;
      GJ.hwangridan.categories.forEach(function (c) { c.items.forEach(function (p) { if (String(p.id) === id) hit = p; }); });
      return hit;
    }
    if (k === 's') return GJ.stays.items.filter(function (s) { return s.id === id; })[0];
    if (k === 'a') return SIGHTS[id];
    if (k === 'p') return SPOTS[id];
    if (k === 'e') return GJ.events.items.filter(function (e) { return e.id === id; })[0];
    if (k === 'k') return GJ.parking.lots.filter(function (l) { return l.id === id; })[0];
    if (k === 'w') return GJ.world.water[+id];
    return null;
  }
  function placeKey(p) { return 'f:' + (p.kid || p.id); }

  /* 가까운 곳 목록 */
  function nearList(o, opt) {
    var out = [];
    if (opt.food) Object.keys(PLACES).forEach(function (k) {
      var p = PLACES[k]; if (p === o || p.lat == null) return;
      var d = km(o, p); if (d <= (opt.food === 1 && opt.far ? opt.far : 1.2)) out.push({ key: placeKey(p), o: p, name: p.name, d: d, sub: p.sub, s: scorePlace(p) });
    });
    if (opt.spot) {
      GJ.photospots.items.forEach(function (p) { if (p === o) return; var d = km(o, p); if (d <= (opt.far || 2)) out.push({ key: 'p:' + p.id, o: p, name: p.name, d: d, sub: T('nav.photo') }); });
      GJ.attractions.items.forEach(function (a) { if (a === o) return; var d = km(o, a); if (d <= (opt.far || 2)) out.push({ key: 'a:' + a.id, o: a, name: a.name, d: d, sub: T('nav.sights') }); });
    }
    if (opt.park) GJ.parking.lots.forEach(function (l) { if (l === o) return; var d = km(o, l); if (d <= 1.5) out.push({ key: 'k:' + l.id, o: l, name: l.name, d: d, sub: I.auto(l.feeLabel) }); });
    out.sort(opt.food ? function (a, b) { return (b.s || 0) - (a.s || 0) || a.d - b.d; } : function (a, b) { return a.d - b.d; });
    var seen = {};
    out = out.filter(function (x) { if (seen[x.name]) return false; seen[x.name] = 1; return true; }).slice(0, opt.n || 3);
    if (!out.length) return '';
    return '<ul class="near">' + out.map(function (x) {
      var ph = photoOf(x.key, x.o);
      return '<li><button type="button" data-open="' + x.key + '">' + (ph ? '<img src="' + esc(ph.u) + '" alt="" loading="lazy">' : '<span class="ph-none"></span>') +
        '<span><b>' + esc(dispName(x.name).main) + '</b><small>' + esc(L(x.sub || '')) + '</small></span><em class="num">' + kmText(x.d) + '</em></button></li>';
    }).join('') + '</ul>';
  }
  function dsec(title, inner, cls) { return inner ? '<section class="dt-sec' + (cls ? ' ' + cls : '') + '"><h3>' + title + '</h3>' + inner + '</section>' : ''; }
  function rbar(label, val, max, text, count, cls) {
    return '<div class="bar-row"><span class="bar-label">' + esc(label) + '</span><span class="bar-track"><i class="bar-fill ' + (cls || '') + '" style="--v:' + Math.max(0, Math.min(1, val / max)).toFixed(4) + '"></i></span>' +
      '<span class="bar-val num">' + text + (count ? ' <small>(' + I.num(count) + ')</small>' : '') + '</span></div>';
  }
  function listLi(arr) {
    var li = (arr || []).map(function (s) { var t = txOnly(s); return t ? '<li>' + esc(t) + '</li>' : ''; }).join('');
    return li ? '<ul class="pros">' + li + '</ul>' : '';
  }
  function linksRow(items) { return '<div class="dt-links">' + items.filter(Boolean).join('') + '</div>'; }
  function ext(href, label) { return '<a class="btn ghost sm" href="' + esc(href) + '" target="_blank" rel="noopener">' + label + '</a>'; }

  function detailHtml(key) {
    var o = findItem(key); if (!o) return '';
    var k = key.charAt(0), ph = photoOf(key, o), d = dispName(o.name), html = '';
    // 사진
    if (ph) {
      var credit = ph.own ? esc(ph.by || '') : (ph.by ? esc(ph.by) + ' · ' : '') + esc(ph.lic || '') + ' · <a href="https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(String(ph.file || '').replace(/ /g, '_')) + '" target="_blank" rel="noopener">Wikimedia Commons</a>';
      html += '<figure class="dt-photo"><img src="' + esc(ph.u) + '" alt="">' + phTag(ph.k) +
        '<figcaption>' + T('dt.photoBy') + ': ' + credit + (ph.k === 'a' && (k === 'f' || k === 's') ? ' · ' + T('dt.areaNote') : ph.k === 'm' ? ' · ' + T('dt.menuNote') : '') + '</figcaption></figure>';
    }
    // 머리
    var eyebrow = '', ring = '';
    if (k === 'f') { eyebrow = ko() ? (o.sub || '') : (o._hw ? L(hwCat(o._hw).label) : ''); if (o.kid || o.k) ring = CH.ring(scorePlace(o), o._q, o._b); }
    if (k === 's') { eyebrow = I.auto(o.cls) + ' · ' + I.name(o.area); ring = CH.ring(scoreStay(o), o._q, o._b); }
    if (k === 'a') eyebrow = I.name(o.area);
    if (k === 'p') eyebrow = T('nav.photo');
    if (k === 'e') eyebrow = T('ev.title') + ' · ' + T('ev.month', { m: ko() || I.lang !== 'en' ? o.month : ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][o.month] });
    if (k === 'k') eyebrow = T('nav.parking') + ' · ' + I.name(o.area);
    if (k === 'w') eyebrow = L(o.kind);
    var feat = o.feat || o.desc || '';
    html += '<header class="dt-head"><div><p class="eyebrow">' + esc(eyebrow) + '</p><h2 class="h2" id="dt-title">' + esc(d.main) + '</h2>' +
      (d.sub ? '<p class="tiny" lang="ko">' + esc(d.sub) + '</p>' : '') + '</div>' + ring + '</header>' +
      (feat ? '<p class="dt-lead">' + txt(feat) + '</p>' : '');
    var q = encodeURIComponent('경주 ' + o.name);

    if (k === 'f') {
      var badges = '';
      badges += ribbonBadges(o);
      if (o.kakaoRank) badges += '<span class="badge dark">' + T('c.kakaoRank', { n: o.kakaoRank }) + '</span>';
      if (o.local) badges += '<span class="badge ok">' + T('c.local') + '</span>';
      if (o.official) badges += '<span class="badge ok">' + T('c.official') + '</span>';
      if (o.award) badges += '<span class="badge">' + esc(L(o.award)) + '</span>';
      if (badges) html += '<div class="badges dt-badges">' + badges + '</div>';
      // 대표 메뉴 + 방문자 후기 요약을 맨 위에(data/reviews.js)
      var RV = (GJ.reviews || {})[o.kid], menuSrc = RV && RV.menu && RV.menu.length ? RV.menu : (o.menu || []);
      var mName = function (n) { return ko() ? esc(n) : (I.tx(n) ? esc(I.tx(n)) + ' <span class="menu-ko" lang="ko">' + esc(n) + '</span>' : '<span lang="ko">' + esc(n) + '</span>'); };
      if (menuSrc.length) {
        var s0 = menuSrc[0];
        html += '<section class="dt-sig"><p class="eyebrow">' + T('dt.sigMenu') + '</p><div class="dt-sig-row"><b class="dt-sig-name">' + mName(s0[0]) + '</b>' +
          (s0[1] ? '<b class="num">' + I.won(s0[1]) + '</b>' : '') + '</div>' + (s0[2] && ko() ? '<p class="tiny">' + esc(s0[2]) + '</p>' : '') + '</section>';
      }
      if (RV && RV.rv && RV.rv.length) {
        var tot = (RV.st || []).reduce(function (a, x) { return Math.max(a, x[1]); }, 1);
        html += dsec(T('dt.rvSum'),
          '<ul class="dt-rv" lang="ko">' + RV.rv.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
          (RV.st && RV.st.length ? '<p class="tiny dt-sub">' + T('dt.likes') + '</p><div class="dt-likes">' + RV.st.map(function (x) {
            return '<div class="dt-like"><span>' + esc(I.auto(x[0])) + '</span><i style="--w:' + Math.round(x[1] / tot * 100) + '%"></i><b class="num">' + I.num(x[1]) + '</b></div>';
          }).join('') + '</div>' : '') +
          (RV.kw && RV.kw.length ? '<div class="badges dt-kw" lang="ko">' + RV.kw.map(function (k2) { return '<span class="badge">' + esc(k2) + '</span>'; }).join('') + '</div>' : '') +
          '<p class="tiny">' + T('dt.rvSrc') + '</p>');
      }
      var g = o.kid ? GJ.google.byKid[o.kid] : null, rb = '';
      if (o.k && o.k[0] != null && o.k[1] > 0) rb += rbar(T('c.kakao'), o.k[0], 5, o.k[0].toFixed(1), o.k[1]);
      if (g) rb += rbar('Google', g[0], 5, g[0].toFixed(1), g[1], 'blue');
      if (o.blog) rb += '<p class="tiny">' + T('c.blog', { n: I.num(o.blog) }) + '</p>';
      html += dsec(T('dt.ratings'), rb ? '<div class="bars">' + rb + '</div>' : '');
      if (menuSrc.length) {
        html += dsec(T('dt.menuBoard'), '<ul class="dt-menu">' + menuSrc.map(function (m, i) {
          return '<li><span>' + (i === 0 ? '<span class="badge dark">' + T('dt.sig') + '</span> ' : '') + mName(m[0]) +
            (m[2] && ko() ? '<small class="tiny dt-mdesc">' + esc(m[2]) + '</small>' : '') + '</span><b class="num">' + (m[1] ? I.won(m[1]) : '') + '</b></li>';
        }).join('') + '</ul>');
      }
      html += dsec(T('dt.good'), listLi(o.pros) + ((o.tags || []).length ? '<div class="badges">' + o.tags.map(function (t) { return '<span class="badge">' + esc(I.auto(t)) + '</span>'; }).join('') + '</div>' : ''));
      html += dsec(T('dt.tv'), mediaHtml(o));
      html += dsec(T('dt.info'), '<dl class="facts">' + fact(T('c.hours'), esc(I.auto(o.hours))) + fact(T('c.parking'), esc(parkingText(o))) +
        fact(T('c.price'), o.price ? esc(o.price) : '') + fact(T('c.addr'), o.addr ? '<span lang="ko">' + esc(o.addr) + '</span>' : '') +
        fact(T('c.tel'), o.tel ? '<a href="tel:' + esc(o.tel) + '">' + esc(o.tel) + '</a>' : '') + '</dl>' + (o.caution ? '<p class="note caution">' + esc(txOnly(o.caution)) + '</p>' : ''));
      html += dsec(T('dt.reviews'), linksRow([
        o.kid ? ext('https://place.map.kakao.com/' + o.kid, T('dt.kakaoRv')) : ext('https://map.kakao.com/?q=' + q, T('dt.kakaoRv')),
        ext('https://search.naver.com/search.naver?where=blog&query=' + encodeURIComponent('경주 ' + o.name + ' 후기'), T('dt.naverRv')),
        ext('https://www.google.com/maps/search/?api=1&query=' + q, T('dt.googleRv')),
        ext('https://www.youtube.com/results?search_query=' + q, 'YouTube')]) + '<p class="tiny">' + T('dt.reviewNote') + '</p>');
      html += dsec(T('dt.nearSpot'), nearList(o, { spot: 1, far: 1.5 }));
      html += dsec(T('dt.nearPark'), nearList(o, { park: 1, n: 2 }));
    }

    if (k === 's') {
      var mNameS = function (n) { return ko() ? esc(n) : '<span lang="ko">' + esc(n) + '</span>'; };
      var S = GJ.stays, plats = {}; S.platforms.forEach(function (p) { plats[p.id] = p; });
      var tier = S.tiers.filter(function (t) { return t.id === o.tier; })[0], type = S.types.filter(function (t) { return t.id === o.type; })[0];
      var rb2 = Object.keys(o.r || {}).map(function (pk) {
        var v = o.r[pk], p = plats[pk], sc = p.scale || 5;
        return rbar(L(p.name), v[0], sc, v[0] + '/' + sc, v[1], pk === 'g' || pk === 'k' ? 'blue' : '');
      }).join('');
      // 객실 종류·가격·편의시설(data/rooms.js)
      var RM = (GJ.rooms || {})[o.id];
      if (RM) {
        var rl = (RM.rooms || []).map(function (r) {
          return '<li><span>' + mNameS(r[0]) + '<small class="tiny dt-mdesc">' + esc(I.auto(r[1])) + '</small></span><b class="num">' + (r[2] ? I.won(r[2]) + '~' : '<span class="tiny">' + T('dt.roomAsk') + '</span>') + '</b></li>';
        }).join('');
        html += dsec(T('dt.rooms'), (rl ? '<ul class="dt-menu">' + rl + '</ul>' : '') +
          (RM.ci ? '<p class="tiny">' + esc(I.auto(RM.ci)) + '</p>' : '') +
          (RM.am ? '<div class="badges dt-kw">' + RM.am.split('·').map(function (a) { return '<span class="badge">' + esc(I.auto(a)) + '</span>'; }).join('') + '</div>' : '') +
          '<p class="tiny">' + T('dt.roomSrc') + ' ' + (RM.y ? '<a href="https://www.yeogi.com/domestic-accommodations/' + RM.y + '" target="_blank" rel="noopener">' + T('dt.roomLink') + '</a>' : '') + '</p>');
      }
      html += dsec(T('dt.ratings'), rb2 ? '<div class="bars">' + rb2 + '</div>' : '');
      html += dsec(T('dt.good'), listLi(o.pros) + (o.note ? '<p class="note">' + esc(txOnly(o.note)) + '</p>' : '') + (o.caution ? '<p class="note caution">' + esc(txOnly(o.caution)) + '</p>' : ''));
      html += dsec(T('dt.info'), '<dl class="facts">' + fact(T('c.price'), (o.ref ? esc(T('st.ref', { p: I.won(o.ref) })) + ' · ' : '') + esc(L(tier.label))) +
        fact(T('st.type'), esc(L(type.label)) + ' · ' + esc(I.auto(o.cls))) + fact(T('st.area'), esc(I.name(o.area))) + fact(T('c.parking'), esc(parkingText(o))) + '</dl>');
      // 좌표가 없는 숙소는 권역 중심에서 가까운 곳을 보여 줍니다.
      var at = o.lat != null ? o : AREA_CENTER[areaKey(o.area)];
      html += dsec(T('dt.nearSpot') + (o.lat != null ? '' : ' <small class="tiny">' + T('dt.byArea') + '</small>'), at ? nearList(at, { spot: 1, far: 3, n: 4 }) : '');
      html += dsec(T('dt.nearFood') + (o.lat != null ? '' : ' <small class="tiny">' + T('dt.byArea') + '</small>'), at ? nearList(at, { food: 1, far: 2 }) : '');
      var links = o.url ? [ext(o.url, T('st.book') + ' (Airbnb)')] : S.platforms.filter(function (p) { return p.q; }).map(function (p) { return ext(p.q + encodeURIComponent((p.id === 'nv' || p.id === 'k' ? '경주 ' : '') + o.name), L(p.name)); });
      html += dsec(T('dt.bookRv'), linksRow(links) + '<p class="tiny">' + T('dt.reviewNote') + '</p>');
    }

    if (k === 'a') {
      html += dsec(T('dt.info'), '<dl class="facts">' + fact(T('c.open'), esc(L(o.hours))) + fact(T('c.closed'), o.closed ? esc(L(o.closed)) : '') +
        fact(T('c.fee'), esc(feeText(o)) + (o.fee && o.feeText ? '<br><span class="muted">' + esc(txOnly(o.feeText)) + '</span>' : '')) +
        fact(T('c.discount'), o.discount ? esc(txOnly(o.discount) || (ko() ? o.discount : '')) : '') + fact(T('c.parking'), esc(L(o.parking))) +
        fact(T('c.stay'), esc(I.auto(o.stay))) + fact(T('c.tel'), o.tel ? '<a href="tel:' + o.tel + '">' + o.tel + '</a>' : '') + '</dl>');
      html += dsec(T('dt.good'), listLi(o.pros) + (o.tips ? '<p class="note">' + esc(txOnly(o.tips)) + '</p>' : ''));
      html += dsec(T('dt.nearFood'), nearList(o, { food: 1 }));
      html += dsec(T('dt.nearPark'), nearList(o, { park: 1, n: 2 }));
      html += dsec(T('dt.reviews'), linksRow([ext(o.kid ? 'https://place.map.kakao.com/' + o.kid : 'https://map.kakao.com/?q=' + q, T('dt.kakaoRv')), ext('https://search.naver.com/search.naver?where=blog&query=' + encodeURIComponent('경주 ' + o.name + ' 후기'), T('dt.naverRv')), ext('https://www.google.com/maps/search/?api=1&query=' + q, T('dt.googleRv'))]));
    }

    if (k === 'p') {
      html += dsec(T('dt.info'), '<dl class="facts">' + fact(T('c.best'), esc(L(o.best))) + fact(T('c.season'), esc(L(o.season))) + fact(T('c.spot'), esc(txOnly(o.spot))) +
        fact(T('c.fee'), esc(L(o.fee))) + fact(T('c.open'), esc(L(o.hours))) + fact(T('c.parking'), esc(L(o.parking))) + '</dl>');
      html += dsec(T('dt.good'), listLi(o.pros) + (o.tips ? '<p class="note">' + esc(txOnly(o.tips)) + '</p>' : '') + (o.approx ? '<p class="note">' + T('c.approx') + '</p>' : ''));
      html += dsec(T('dt.nearFood'), nearList(o, { food: 1 }));
      html += dsec(T('dt.nearPark'), nearList(o, { park: 1, n: 2 }));
      html += dsec(T('dt.reviews'), linksRow([ext('https://search.naver.com/search.naver?where=blog&query=' + encodeURIComponent('경주 ' + o.name), T('dt.naverRv')), ext('https://www.google.com/maps/search/?api=1&query=' + q, T('dt.googleRv')), ext('https://www.youtube.com/results?search_query=' + q, 'YouTube')]));
    }

    if (k === 'e') {
      html += dsec(T('dt.info'), '<dl class="facts">' + fact(T('c.when'), o.date2026 ? esc(L(o.date2026)) : '') + fact(T('c.usual'), esc(L(o.usual))) + fact(T('c.place'), Lx(o.place)) +
        fact(T('c.fee'), Lx(o.fee)) + fact(T('c.parking'), o.parking ? esc(L(o.parking)) : '') + '</dl>');
      html += dsec(T('ev.review'), o.review ? '<p class="dt-text">' + esc(txOnly(o.review) || o.review) + '</p><p class="tiny">' + T('c.src') + ': ' + esc(srcText(o.src)) + '</p>' : '');
      html += dsec(T('dt.tips'), o.tips ? '<p class="note">' + esc(txOnly(o.tips)) + '</p>' : '');
      html += dsec(T('dt.nearPark'), nearList(o, { park: 1, n: 2 }));
      var eq = encodeURIComponent(o.name + ' 후기');
      html += dsec(T('dt.reviews'), linksRow([o.link ? ext(o.link, T('c.site')) : '', ext('https://search.naver.com/search.naver?where=blog&query=' + eq, T('ev.find')), ext('https://www.youtube.com/results?search_query=' + eq, 'YouTube')]));
    }

    if (k === 'k') {
      html += dsec(T('dt.info'), '<dl class="facts">' + fact(T('pk.fee'), esc(txOnly(o.fee) || I.auto(o.feeLabel))) + fact(T('c.open'), esc(I.auto(o.hours))) +
        fact(T('pk.spaces', { n: '' }).replace(/\s*$/, ''), o.spaces ? I.num(o.spaces) : '') + fact(T('pk.pay'), o.pay && o.pay !== '-' ? esc(I.auto(o.pay)) : '') +
        fact(T('pk.height'), esc(I.auto(o.height))) + fact(T('pk.ev'), esc(T('pk.evEntry', { v: I.auto(o.evEntry) }) + ' · ' + T('pk.evCharger', { v: I.auto(o.evCharger) }))) +
        fact(T('c.addr'), '<span lang="ko">' + esc(o.addr) + '</span>') + '</dl>');
      html += dsec(T('dt.good'), listLi(o.pros) + (o.note ? '<p class="note">' + esc(txOnly(o.note)) + '</p>' : ''));
      html += dsec(T('dt.nearSpot'), nearList(o, { spot: 1, far: 1.2 }));
      html += dsec(T('dt.route'), linksRow([ext('https://map.kakao.com/link/to/' + encodeURIComponent(o.name) + ',' + o.lat + ',' + o.lng, T('c.kakao') + ' ' + T('c.route')),
        ext('https://www.google.com/maps/dir/?api=1&destination=' + o.lat + ',' + o.lng, T('c.google') + ' ' + T('c.route'))]) + '<p class="tiny">' + T('c.src') + ': ' + esc(srcText(o.src)) + ' · ' + esc(o.upd) + '</p>');
    }

    if (k === 'w') {
      html += dsec(T('wo.th.price'), '<dl class="facts">' + o.prices.map(function (p) { return fact(Lx(p.name), T('c.adult') + ' ' + I.won(p.adult) + (p.child ? ' · ' + T('c.child') + ' ' + I.won(p.child) : '')); }).join('') + '</dl>');
      html += dsec(T('dt.info'), '<dl class="facts">' + fact(T('wo.season'), Lx(o.season)) + fact(T('c.parking'), Lx(o.parking)) + fact(T('c.tel'), o.tel) + '</dl>');
      html += dsec(T('dt.good'), listLi(o.pros) + (o.tips ? '<p class="note">' + esc(txOnly(o.tips)) + '</p>' : ''));
      html += dsec(T('dt.reviews'), linksRow([ext(o.url, T('c.site')), ext('https://search.naver.com/search.naver?where=blog&query=' + encodeURIComponent(o.name + ' 후기'), T('dt.naverRv'))]));
    }
    html += '<div class="dt-links dt-map">' + mapLinks(o.name, o.kid, o.lat, o.lng) + '</div>';
    return html;
  }

  var DLG = null, DLG_KEY = '';
  function openDetail(key) {
    var html = detailHtml(key); if (!html) return;
    if (!DLG) {
      DLG = document.createElement('dialog');
      DLG.className = 'detail';
      DLG.setAttribute('aria-labelledby', 'dt-title');
      document.body.appendChild(DLG);
      DLG.addEventListener('click', function (e) {
        if (e.target === DLG || e.target.closest('.dt-close')) DLG.close();       // 바깥 어두운 곳 또는 닫기 버튼
      });
      DLG.addEventListener('close', function () { document.documentElement.classList.remove('dt-open'); DLG_KEY = ''; });
    }
    DLG_KEY = key;
    DLG.innerHTML = '<button type="button" class="icon-btn dt-close" aria-label="' + T('nav.close') + '">' + ICON.close + '</button><div class="dt-body">' + html + '</div>';
    if (!DLG.open) { DLG.showModal(); document.documentElement.classList.add('dt-open'); }
    DLG.scrollTop = 0;
    var c = $('.dt-close', DLG); if (c) c.focus();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-open]');
    if (!b) {
      // 카드·목록 줄의 빈 곳을 눌러도 상세 정보창을 엽니다(링크·버튼·지도 카드는 제외).
      if (!e.target.closest || e.target.closest('a, button, input, select, label, summary, .lot')) return;
      var card = e.target.closest('article.card, article.row-card');
      b = card && card.querySelector('[data-open]');
      if (!b) return;
    }
    e.preventDefault();
    e.stopPropagation();
    openDetail(b.getAttribute('data-open'));
  });

  /* ═════════ 페이지: 홈 ═════════ */
  function countPlaces() {
    var n = Object.keys(PLACES).length + GJ.attractions.items.length + GJ.photospots.items.length + GJ.stays.items.length + GJ.events.items.length;
    return n;
  }
  function tile(key, href, cta, cls, photoKey, extra) {
    return '<section class="tile ' + (cls || '') + (photoKey ? ' photo' : '') + '">' + (photoKey ? imgTag(photoKey, 1280) : '') +
      '<h2 class="h2">' + T('home.' + key + '.t') + '</h2><p>' + T('home.' + key + '.d') + '</p>' +
      '<div class="btn-row"><a class="btn sm' + (photoKey || cls === 'dark' ? ' light' : '') + '" href="' + href + '">' + cta + '</a></div>' + (extra || '') + '</section>';
  }
  function art(html) { return html ? '<div class="tile-art">' + html + '</div>' : ''; }
  function pageHome() {
    var cnt = function (n) { return '<span data-count="' + n + '">' + I.num(n) + '</span>'; };
    var html = '<section class="hero">' + imgTag('donggung', 1920, true) +
      '<div><p class="eyebrow">' + T('home.eyebrow') + '</p><h1 class="display">' + T('home.title') + '</h1>' +
      '<p class="lead">' + T('home.lead') + '</p>' +
      '<div class="btn-row"><a class="btn light" href="#/courses">' + T('home.cta1') + '</a><a class="btn ghost light" href="#/hwangridan">' + T('home.cta2') + '</a></div></div>' +
      '<p class="hero-facts"><span><b>' + T('home.fact1', { n: cnt(countPlaces()) }) + '</b></span><span><b>' + T('home.fact2', { n: cnt(GJ.parking.lots.length) }) + '</b></span><span>' + T('home.fact3', { d: DATA_DATE }) + '</span></p></section>';

    // 경주의 하루: 1박 2일 코스 첫날을 스크롤 장면으로
    html += CH.story({ link: refLink, photo: photo });

    html += '<div class="tiles">' +
      '<section class="tile wide photo">' + imgTag('hwangnidan', 1920) + '<h2 class="h1">' + T('home.hw.t') + '</h2><p>' + T('home.hw.d') + '</p>' +
      '<div class="btn-row"><a class="btn light" href="#/hwangridan">' + T('home.hw.c1') + '</a><a class="btn ghost light" href="#/parking">' + T('home.hw.c2') + '</a></div></section></div>';

    // 타일 아래 그림은 모두 data/*.js 값으로 그립니다 (assets/charts.js)
    html += '<div class="tiles two">' +
      tile('stays', '#/stays', T('home.stays.c'), '', null, art(CH.stayPrices(true))) +
      tile('food', '#/food', T('home.food.c'), 'dark', null, art(CH.formula())) +
      tile('photo', '#/photo', T('home.photo.c'), '', null, art(CH.bloom(true))) +
      tile('sights', '#/sights', T('home.sights.c'), '', 'bulguksa') +
      tile('events', '#/events', T('home.events.c'), '', 'lanterns') +
      tile('world', '#/world', T('home.world.c'), '', 'draken') +
      tile('parking', '#/parking', T('home.parking.c'), '', null, art(CH.parkingMix())) +
      tile('courses', '#/courses', T('home.courses.c'), 'dark', null, art(CH.zones(true))) +
      '</div>';

    html += '<section class="sec"><div class="wrap"><div class="sec-head"><h2 class="h2">' + T('home.news.t') + '</h2></div><div class="callout">' +
      [1, 2, 3].map(function (n) { return '<div class="card"><span class="badge dark" style="align-self:flex-start">2026</span><h3 class="h4">' + T('home.n' + n + '.t') + '</h3><p>' + T('home.n' + n + '.d') + '</p></div>'; }).join('') +
      '</div></div></section>';

    html += '<section class="sec alt"><div class="wrap"><div class="sec-head"><h2 class="h2">' + T('home.method.t') + '</h2><p>' + T('home.method.d') + '</p></div><a class="go" href="#/about">' + T('home.method.c') + '</a></div></section>';
    return { html: html };
  }

  /* ═════════ 페이지: 황리단길 ═════════ */
  function pageHw(q) {
    var cats = GJ.hwangridan.categories;
    var active = q.cat && hwCat(q.cat) ? q.cat : 'meal';
    var total = cats.reduce(function (a, c) { return a + c.items.length; }, 0);
    var chipItems = cats.map(function (c) { return { id: c.id, label: L(c.label) }; });
    var spot = q.id && PLACES[q.id] ? '<section class="sec alt" style="padding-bottom:0"><div class="wrap"><div class="grid c2">' + placeCard(PLACES[q.id], 0, { catLabel: L(hwCat(PLACES[q.id]._hw).label) }) + '</div></div></section>' : '';
    var html = pageHero(T('hw.title'), Lx(GJ.hwangridan.intro), 'hwangnidan2', T('hw.count', { n: total }) + ' · ' + T('c.asOf', { d: GJ.hwangridan.updated })) + spot +
      '<section class="sec" id="rank"><div class="wrap-wide"><div class="sec-head row"><div><h2 class="h2">' + T('hw.cat') + '</h2></div><a class="go sm" href="#/about">' + T('c.rankBasis') + '</a></div>' +
      chipsHtml(chipItems, active, 'cat') + CH.ringLegend() + '<div id="hw-body"></div></div></section>' +
      '<section class="sec alt" id="park"><div class="wrap"><div class="sec-head"><h2 class="h2">' + T('hw.park') + '</h2><p>' + Lx(GJ.hwangridan.parkingTip) + '</p></div><a class="btn" href="#/parking">' + T('home.parking.c') + '</a></div></section>';
    function body(id) {
      var c = hwCat(id);
      var vids = (GJ.media.byCategory['hw:' + id] || []).map(mediaLink).join('');
      $('#hw-body').innerHTML = '<p class="muted small" style="margin:6px 0 18px">' + Lx(c.note) + '</p>' +
        rankBlock(c.items, 3, { catLabel: L(c.label) }) + (vids ? '<div class="media" style="max-width:640px;margin-top:22px">' + vids + '</div>' : '');
      bindMore($('#hw-body'));
      mo($('#hw-body'));
    }
    return {
      html: html,
      lnav: { title: T('hw.title'), href: '#/hwangridan', links: [['#rank', T('hw.cat')], ['#park', T('hw.park')]] },
      mount: function (root) { body(active); bindChips(root, 'cat', body); }
    };
  }

  /* ═════════ 페이지: 맛집 ═════════ */
  function pageFood(q) {
    var cats = GJ.food.categories;
    var all = [];
    cats.forEach(function (c) { c.kids.forEach(function (k) { if (PLACES[k] && all.indexOf(PLACES[k]) === -1) all.push(PLACES[k]); }); });
    var mealCats = cats.filter(function (c) { return c.id !== 'snack'; });
    var mealAll = [];
    mealCats.forEach(function (c) { c.kids.forEach(function (k) { if (PLACES[k] && mealAll.indexOf(PLACES[k]) === -1) mealAll.push(PLACES[k]); }); });
    var top5 = byScore(mealAll, scorePlace).slice(0, 5);
    var active = q.cat || 'meat';
    var localOnly = q.local === '1';
    var chipItems = cats.map(function (c) { return { id: c.id, label: L(c.label) }; });
    var spot = q.id && PLACES[q.id] ? '<section class="sec alt" style="padding-bottom:0"><div class="wrap"><div class="grid c2">' + placeCard(PLACES[q.id], 0, { area: true }) + '</div></div></section>' : '';
    var html = pageHero(T('fo.title'), T('fo.lead'), null, T('c.unit.place', { n: all.length }) + ' · ' + T('c.asOf', { d: GJ.food.updated })) + spot +
      '<section class="sec" id="top5"><div class="wrap-wide"><div class="sec-head row"><h2 class="h2">' + T('fo.top5') + '</h2><a class="go sm" href="#/about">' + T('c.rankBasis') + '</a></div>' + CH.ringLegend() +
      '<div class="grid c3">' + top5.slice(0, 3).map(function (p, i) { return placeCard(p, i + 1, { area: true }); }).join('') + '</div>' +
      '<div class="more-wrap">' + top5.slice(3).map(function (p, i) { return placeRow(p, i + 4); }).join('') + '</div></div></section>' +
      '<section class="sec alt" id="cat"><div class="wrap-wide"><div class="sec-head"><h2 class="h2">' + T('fo.byCat') + '</h2></div>' +
      chipsHtml(chipItems, active, 'fcat') +
      '<div class="chips" style="padding-top:0"><button class="chip" id="local-toggle" aria-pressed="' + localOnly + '">' + T('c.local') + '</button></div>' +
      '<div id="food-body"></div><p class="note" style="margin-top:20px">' + T('fo.naverNote') + '</p></div></section>' +
      '<section class="sec" id="video"><div class="wrap"><div class="sec-head"><h2 class="h2">' + T('fo.videos') + '</h2><p>' + T('fo.videosLead') + '</p></div><div class="media video-list">' + GJ.media.videos.map(mediaLink).join('') + '</div></div></section>';
    function body() {
      var c = cats.filter(function (x) { return x.id === active; })[0] || cats[0];
      var items = c.kids.map(function (k) { return PLACES[k]; }).filter(Boolean);
      if (localOnly) items = items.filter(function (p) { return p.local; });
      $('#food-body').innerHTML = '<p class="muted small" style="margin:6px 0 18px">' + Lx(c.note) + (localOnly ? ' · ' + Lx(GJ.food.localNote) : '') + '</p>' +
        (items.length ? rankBlock(items, 3, { area: true, catLabel: L(c.label) }) : '<p class="empty">' + T('st.none') + '</p>');
      bindMore($('#food-body'));
      mo($('#food-body'));
    }
    return {
      html: html,
      lnav: { title: T('fo.title'), href: '#/food', links: [['#top5', T('fo.top5')], ['#cat', T('fo.byCat')], ['#video', T('fo.videos')]] },
      mount: function (root) {
        body();
        bindChips(root, 'fcat', function (id) { active = id; body(); });
        $('#local-toggle').addEventListener('click', function () { localOnly = !localOnly; this.setAttribute('aria-pressed', String(localOnly)); body(); });
      }
    };
  }

  /* ═════════ 페이지: 숙소 ═════════ */
  function stayCard(s, rank) {
    var S = GJ.stays, key = 's:' + s.id;
    var plats = {}; S.platforms.forEach(function (p) { plats[p.id] = p; });
    var cls = { yg: 'y', ag: 'a', g: 'g', k: 'k', ab: 'b' };
    var badges = Object.keys(s.r || {}).map(function (pk) {
      var v = s.r[pk]; var p = plats[pk];
      return '<span class="badge ' + cls[pk] + '">' + esc(L(p.name)) + ' ' + v[0] + (p.scale === 10 ? '/10' : '') + ' <span class="num">(' + I.num(v[1]) + ')</span></span>';
    }).join('');
    var type = S.types.filter(function (t) { return t.id === s.type; })[0];
    var tier = S.tiers.filter(function (t) { return t.id === s.tier; })[0];
    return '<article class="card has-photo" data-id="' + s.id + '">' + photoBtn(key, s, s.name) +
      '<div class="card-top">' + (rank ? '<div class="rank">' + rank + '</div>' : '<div></div>') + CH.ring(scoreStay(s), s._q, s._b) + '</div>' +
      titleBtn(key, s.name) +
      '<p class="card-sub">' + esc(I.auto(s.cls)) + ' · ' + esc(I.name(s.area)) + '</p>' +
      '<p class="card-feat">' + txt(s.feat) + '</p>' +
      '<div class="badges">' + badges + (s.official ? '<span class="badge ok">' + T('c.official') + '</span>' : '') + '</div>' +
      '<dl class="facts">' +
      fact(T('c.price'), s.ref ? esc(T('st.ref', { p: I.won(s.ref) })) + ' <span class="badge" style="margin-left:4px">' + esc(L(tier.label)) + '</span>' : esc(L(tier.label))) +
      fact(T('st.type'), esc(L(type.label))) +
      '</dl>' + moreBtn(key) + '</article>';
  }
  function stayRow(s, rank) {
    var d = dispName(s.name), key = 's:' + s.id;
    return '<article class="row-card" data-id="' + s.id + '"><div class="rank">' + rank + '</div>' +
      '<div><h3 class="h4"><button type="button" class="name-btn" data-open="' + key + '">' + esc(d.main) + '</button></h3>' + (d.sub ? '<div class="tiny" lang="ko">' + esc(d.sub) + '</div>' : '') + '<div class="tiny">' + esc(I.auto(s.cls)) + ' · ' + esc(I.name(s.area)) + '</div></div>' +
      '<div class="row-info"><b>' + txt(s.feat) + '</b><br>' + (s.ref ? esc(T('st.ref', { p: I.won(s.ref) })) : '') + '<div style="padding-top:6px">' + moreBtn(key) + '</div></div>' +
      '<div class="score"><b>' + scoreStay(s).toFixed(1) + '</b><span>' + T('c.score') + '</span></div></article>';
  }
  function pageStays(q) {
    var S = GJ.stays;
    var st = { group: 'couple', tier: 'mid', type: 'all', plat: 'yg' };
    var groups = S.groups.map(function (g) { return { id: g.id, label: L(g.label) }; });
    var tiers = S.tiers.map(function (t) { return { id: t.id, label: L(t.label) }; });
    var types = [{ id: 'all', label: T('c.all') }].concat(S.types.filter(function (t) { return t.id !== 'month'; }).map(function (t) { return { id: t.id, label: L(t.label) }; }));
    var plats = S.platforms.filter(function (p) { return S.ranks[p.id] && S.ranks[p.id].lists; }).map(function (p) { return { id: p.id, label: L(p.name) }; });
    var html = pageHero(T('st.title'), T('st.lead'), null, T('c.unit.place', { n: S.items.length }) + ' · ' + T('c.asOf', { d: S.updated })) +
      '<section class="sec" id="top"><div class="wrap-wide"><div class="sec-head row"><h2 class="h2">' + T('st.top') + '</h2><a class="go sm" href="#/about">' + T('c.rankBasis') + '</a></div>' +
      '<div class="filter"><span class="filter-label">' + T('st.who') + '</span>' + chipsHtml(groups, st.group, 'grp') + '</div>' +
      '<div class="filter"><span class="filter-label">' + T('st.tier') + '</span>' + chipsHtml(tiers, st.tier, 'tier') + '</div>' +
      '<div class="filter"><span class="filter-label">' + T('st.type') + '</span>' + chipsHtml(types, st.type, 'type') + '</div>' +
      CH.ringLegend() + '<div id="stay-body"></div><p class="note" style="margin-top:20px">' + Lx(S.refNote) + '</p></div></section>' +
      '<section class="sec alt" id="plat"><div class="wrap"><div class="sec-head"><h2 class="h2">' + T('st.platTitle') + '</h2><p>' + T('st.platLead') + '</p></div>' +
      chipsHtml(plats, st.plat, 'plat') + '<div id="plat-body"></div>' +
      '<div class="sec-head" style="margin-top:36px;margin-bottom:14px"><h3 class="h3">' + T('st.links') + '</h3></div><div class="plat">' +
      '<a class="btn sm" href="' + S.agodaScannerUrl + '" target="_blank" rel="noopener">' + T('st.scanner') + '</a>' +
      S.platforms.map(function (p) { return '<a class="btn ghost sm" href="' + p.url + '" target="_blank" rel="noopener">' + esc(L(p.name)) + '</a>'; }).join('') +
      '</div><p class="note">' + esc(L('네이버')) + ' · ' + esc(L('NOL(구 야놀자)')) + ': ' + T('st.linkOnly') + '</p></div></section>' +
      '<section class="sec" id="month"><div class="wrap"><div class="sec-head"><h2 class="h2">' + T('st.month') + '</h2><p>' + Lx(S.ranks.m33.note) + '</p></div>' +
      '<div class="table-wrap"><table><thead><tr><th>' + T('st.area') + '</th><th>' + T('st.type') + '</th><th class="r">' + T('st.week') + '</th><th class="r">' + T('st.fourweeks') + '</th></tr></thead><tbody>' +
      S.ranks.m33.monthly.map(function (m) { return '<tr><th>' + esc(I.name(m.area)) + '</th><td>' + (ko() ? esc(m.name) : '<span lang="ko">' + esc(m.name) + '</span>') + '</td><td class="r">' + I.won(m.week) + '</td><td class="r">' + I.won(m.week * 4) + '</td></tr>'; }).join('') +
      '</tbody></table></div><div class="btn-row" style="margin-top:18px"><a class="btn ghost sm" href="' + S.platforms.filter(function (p) { return p.id === 'm33'; })[0].url + '" target="_blank" rel="noopener">' + T('st.open', { p: L('삼삼엠투') }) + '</a><a class="go sm" href="#/courses?id=c30">' + T('home.courses.c') + '</a></div></div></section>' +
      '<section class="sec alt" id="types"><div class="wrap"><div class="sec-head"><h2 class="h2">' + T('st.typesTitle') + '</h2></div>' + CH.stayPrices() + '<div class="grid c3">' +
      S.types.map(function (t) { return '<div class="card"><h3 class="h4">' + esc(L(t.label)) + '</h3><p class="card-feat">' + Lx(t.note) + '</p></div>'; }).join('') + '</div></div></section>';
    function body() {
      var items = S.items.filter(function (s) { return s.groups.indexOf(st.group) !== -1 && s.tier === st.tier && (st.type === 'all' || s.type === st.type); });
      var sorted = byScore(items, scoreStay);
      var top = sorted.slice(0, 3), rest = sorted.slice(3);
      $('#stay-body').innerHTML = !sorted.length ? '<p class="empty">' + T('st.none') + '</p>' :
        '<div class="grid c3">' + top.map(function (s, i) { return stayCard(s, i + 1); }).join('') + '</div>' +
        (rest.length ? '<div class="more-wrap" hidden>' + rest.map(function (s, i) { return stayRow(s, i + 4); }).join('') + '</div><div class="center"><button class="btn ghost sm js-more" data-n="' + rest.length + '" aria-expanded="false">' + T('c.showMore', { n: rest.length }) + '</button></div>' : '');
      bindMore($('#stay-body'));
      mo($('#stay-body'));
    }
    function platBody() {
      var r = S.ranks[st.plat]; var p = S.platforms.filter(function (x) { return x.id === st.plat; })[0];
      $('#plat-body').innerHTML = '<p class="muted small" style="margin:6px 0 16px">' + Lx(r.basis) + '</p><div class="grid c2">' +
        r.lists.map(function (l) {
          return '<div class="table-wrap"><table><thead><tr><th>' + T('st.rank') + '</th><th>' + esc(L(l.label)) + '</th><th class="r">' + T('st.rating') + '</th><th class="r">' + T('st.count') + '</th></tr></thead><tbody>' +
            l.rows.map(function (row, i) { var d = dispName(row[0]); return '<tr><td class="r">' + (i + 1) + '</td><th>' + esc(d.main) + (d.sub ? '<div class="tiny" lang="ko">' + esc(d.sub) + '</div>' : '') + '</th><td class="r">' + row[1] + '</td><td class="r">' + row[2] + '</td></tr>'; }).join('') +
            '</tbody></table></div>';
        }).join('') + '</div><div class="btn-row" style="margin-top:16px"><a class="btn ghost sm" href="' + p.url + '" target="_blank" rel="noopener">' + T('st.open', { p: L(p.name) }) + '</a></div>';
      mo($('#plat-body'));
    }
    return {
      html: html,
      lnav: { title: T('st.title'), href: '#/stays', links: [['#top', T('st.top')], ['#plat', T('st.platTitle')], ['#month', T('st.month')], ['#types', T('st.typesTitle')]] },
      mount: function (root) {
        body(); platBody();
        bindChips($('#top'), 'grp', function (id) { st.group = id; body(); });
        bindChips($('#top'), 'tier', function (id) { st.tier = id; body(); });
        bindChips($('#top'), 'type', function (id) { st.type = id; body(); });
        bindChips($('#plat'), 'plat', function (id) { st.plat = id; platBody(); });
        if (q.sec === 'month') setTimeout(function () { var el = $('#month'); if (el) el.scrollIntoView(); }, 60);
      }
    };
  }

  /* ═════════ 페이지: 관광지 ═════════ */
  function feeText(a) {
    if (!a.fee) return L(a.feeText);
    var f = a.fee, parts = [];
    if (f[0] != null) parts.push(T('c.adult') + ' ' + I.won(f[0]));
    if (f[1] != null) parts.push(T('c.teen') + ' ' + I.won(f[1]));
    if (f[2] != null) parts.push(T('c.child') + ' ' + I.won(f[2]));
    return parts.join(' · ');
  }
  function sightCard(a) {
    var key = 'a:' + a.id, badges = '';
    if (a.k) badges += '<span class="badge k">' + T('c.kakao') + ' ' + a.k[0].toFixed(1) + ' <span class="num">(' + I.num(a.k[1]) + ')</span></span>';
    badges += a.fee ? '<span class="badge warn">' + T('c.paid') + '</span>' : (/무료/.test(a.feeText || '') ? '<span class="badge ok">' + T('c.free') + '</span>' : '');
    return '<article class="card has-photo" data-id="' + a.id + '" id="s-' + a.id + '">' + photoBtn(key, a, a.name) + titleBtn(key, a.name) +
      '<p class="card-sub">' + esc(I.name(a.area)) + '</p><p class="card-feat">' + txt(a.feat) + '</p>' +
      '<div class="badges">' + badges + '</div><dl class="facts">' +
      fact(T('c.open'), esc(L(a.hours))) +
      fact(T('c.fee'), esc(feeText(a))) +
      fact(T('c.parking'), esc(L(a.parking))) +
      '</dl>' + moreBtn(key) + '</article>';
  }
  function pageSights(q) {
    var A = GJ.attractions, D = A.discounts;
    var active = (q.id && SIGHTS[q.id]) ? SIGHTS[q.id].cat : 'heritage';
    var chipItems = A.categories.map(function (c) { return { id: c.id, label: L(c.label) }; });
    var paid = A.items.filter(function (a) { return a.fee; });
    var maxFee = Math.max.apply(null, paid.map(function (a) { return a.fee[0] || 0; })) || 1;
    var li = function (arr) { return '<ul class="bullets">' + arr.map(function (s) { return '<li>' + Lx(s) + '</li>'; }).join('') + '</ul>'; };
    var html = pageHero(T('si.title'), T('si.lead'), 'bulguksa', T('c.unit.place', { n: A.items.length }) + ' · ' + T('c.asOf', { d: A.updated })) +
      '<section class="sec" id="disc"><div class="wrap"><div class="sec-head"><h2 class="h2">' + Lx(D.title) + '</h2><p>' + T('si.applies') + ': ' + Lx(D.sites) + '</p></div>' +
      '<div class="grid c3"><div class="card"><h3 class="h4">' + T('si.freeWho') + '</h3><div style="margin-top:12px">' + li(D.free) + '</div></div>' +
      '<div class="card"><h3 class="h4">' + T('si.cut') + '</h3><div style="margin-top:12px">' + li(D.cut) + '</div><p class="note">' + Lx(D.ages) + '</p></div>' +
      '<div class="card"><h3 class="h4">' + T('si.freeSites') + '</h3><div class="badges" style="margin-top:14px">' + D.freeSites.map(function (s) { return '<span class="badge ok">' + esc(I.name(s)) + '</span>'; }).join('') + '</div></div></div>' + CH.sightMix() + '</div></section>' +
      '<section class="sec alt" id="table"><div class="wrap"><div class="sec-head"><h2 class="h2">' + T('si.table') + '</h2></div><div class="table-wrap"><table><thead><tr><th>' + T('si.th.name') + '</th><th class="r">' + T('si.th.fee') + '</th><th>' + T('c.open') + '</th><th>' + T('c.parking') + '</th></tr></thead><tbody>' +
      paid.map(function (a) { return '<tr><th><a href="#/sights?id=' + a.id + '">' + esc(I.name(a.name)) + '</a></th><td class="r">' + a.fee.map(function (v) { return v == null ? '–' : I.num(v); }).join(' / ') + CH.feeBar((a.fee[0] || 0) / maxFee) + '</td><td>' + esc(L(a.hours)) + '</td><td>' + esc(L(a.parking)) + '</td></tr>'; }).join('') +
      '</tbody></table></div></div></section>' +
      '<section class="sec" id="list"><div class="wrap-wide"><div class="sec-head"><h2 class="h2">' + T('si.list') + '</h2></div>' + chipsHtml(chipItems, active, 'scat') + '<div id="sight-body" class="grid c3"></div></div></section>';
    function body(id) {
      $('#sight-body').innerHTML = A.items.filter(function (a) { return a.cat === id; }).map(sightCard).join('');
      mo($('#sight-body'));
    }
    return {
      html: html,
      lnav: { title: T('si.title'), href: '#/sights', links: [['#disc', T('c.discount')], ['#table', T('si.table')], ['#list', T('si.list')]] },
      mount: function (root) {
        body(active); bindChips(root, 'scat', body);
        // 차트의 분야 줄을 누르면 아래 목록을 그 분야로 바꾸고 이동
        $$('[data-scat-go]', root).forEach(function (b) {
          b.addEventListener('click', function () {
            var chip = $('[data-scat="' + b.getAttribute('data-scat-go') + '"]', root);
            if (chip) chip.click();
            $('#list').scrollIntoView({ behavior: 'smooth' });
          });
        });
        if (q.id) setTimeout(function () { var el = $('#s-' + q.id); if (el) { el.scrollIntoView({ block: 'center' }); el.classList.add('lot', 'active'); } }, 80);
      }
    };
  }

  /* ═════════ 페이지: 포토스팟 ═════════ */
  function spotCard(s) {
    var key = 'p:' + s.id;
    return '<article class="card has-photo" data-id="' + s.id + '" id="s-' + s.id + '">' + photoBtn(key, s, s.name) + titleBtn(key, s.name) +
      '<p class="card-feat">' + txt(s.feat) + '</p><dl class="facts">' +
      fact(T('c.best'), esc(L(s.best))) + fact(T('c.season'), esc(L(s.season))) + fact(T('c.fee'), esc(L(s.fee))) +
      '</dl>' + moreBtn(key) + '</article>';
  }
  function pagePhoto(q) {
    var P = GJ.photospots;
    var active = (q.id && SPOTS[q.id]) ? SPOTS[q.id].cat : 'night';
    var chipItems = P.categories.map(function (c) { return { id: c.id, label: L(c.label) }; });
    var html = pageHero(T('ph.title'), T('ph.lead'), 'woljeong', T('c.unit.place', { n: P.items.length }) + ' · ' + T('c.asOf', { d: P.updated })) +
      '<section class="sec" id="cal"><div class="wrap"><div class="sec-head"><h2 class="h2">' + T('ph.cal') + '</h2><p>' + T('ch.bloom.d') + '</p></div>' + CH.bloomChart() + '</div></section>' +
      '<section class="sec alt" id="list"><div class="wrap-wide"><div class="sec-head"><h2 class="h2">' + T('ph.title') + '</h2></div>' + chipsHtml(chipItems, active, 'pcat') + '<div id="spot-body" class="grid c3"></div></div></section>';
    function body(id) { $('#spot-body').innerHTML = P.items.filter(function (s) { return s.cat === id; }).map(spotCard).join(''); mo($('#spot-body')); }
    return {
      html: html,
      lnav: { title: T('ph.title'), href: '#/photo', links: [['#cal', T('ph.cal')], ['#list', T('ph.title')]] },
      mount: function (root) {
        body(active); bindChips(root, 'pcat', body);
        if (q.id) setTimeout(function () { var el = $('#s-' + q.id); if (el) { el.scrollIntoView({ block: 'center' }); el.classList.add('lot', 'active'); } }, 80);
      }
    };
  }

  /* ═════════ 페이지: 행사·축제 ═════════ */
  function eventCard(e, catLabel) {
    var key = 'e:' + e.id;
    return '<article class="card has-photo" data-id="' + e.id + '">' + photoBtn(key, e, e.name) +
      '<div class="badges" style="margin-top:0"><span class="badge dark">' + T('ev.month', { m: ko() || I.lang !== 'en' ? e.month : ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][e.month] }) + '</span><span class="badge">' + esc(catLabel) + '</span>' +
      (/무료/.test(e.fee) ? '<span class="badge ok">' + T('c.free') + '</span>' : '') + '</div>' + titleBtn(key, e.name) +
      '<p class="card-feat">' + txt(e.desc) + '</p><dl class="facts">' +
      fact(T('c.when'), e.date2026 ? esc(L(e.date2026)) : esc(L(e.usual))) + fact(T('c.place'), Lx(e.place)) +
      '</dl>' + moreBtn(key) + '</article>';
  }
  function pageEvents() {
    var E = GJ.events;
    var cats = [{ id: 'all', label: T('c.all') }].concat(E.categories.map(function (c) { return { id: c.id, label: L(c.label) }; }));
    var label = {}; E.categories.forEach(function (c) { label[c.id] = L(c.label); });
    var html = pageHero(T('ev.title'), Lx(E.note), 'lanterns', T('c.asOf', { d: E.updated })) +
      '<section class="sec" id="cal"><div class="wrap">' + CH.festivals() + '</div></section>' +
      '<section class="sec alt" id="list"><div class="wrap-wide">' + chipsHtml(cats, 'all', 'ecat') + '<div id="event-body" class="grid c3" style="margin-top:10px"></div></div></section>';
    function body(id) {
      var items = E.items.filter(function (e) { return id === 'all' || e.cat === id; }).sort(function (a, b) { return a.month - b.month; });
      $('#event-body').innerHTML = items.map(function (e) { return eventCard(e, label[e.cat]); }).join('');
      mo($('#event-body'));
    }
    return {
      html: html,
      lnav: { title: T('ev.title'), href: '#/events', links: [['#cal', T('ch.fest.t')], ['#list', T('ch.fest.list')]] },
      mount: function (root) {
        body('all'); bindChips(root, 'ecat', body);
        // 달력의 줄을 누르면 해당 행사 카드로 이동 (다른 분야로 걸러져 있으면 전체로 되돌림)
        $$('[data-ev-go]', root).forEach(function (b) {
          b.addEventListener('click', function () {
            var id = b.getAttribute('data-ev-go');
            if (!$('.card[data-id="' + id + '"]', root)) $('[data-ecat="all"]', root).click();
            var card = $('.card[data-id="' + id + '"]', root);
            if (!card) return;
            $$('.card.lot.active', root).forEach(function (c) { c.classList.remove('lot', 'active'); });
            card.classList.add('lot', 'active');
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          });
        });
      }
    };
  }

  /* ═════════ 페이지: 경주월드 ═════════ */
  function pageWorld() {
    var W = GJ.world, P = W.park;
    var li = function (arr) { return '<ul class="bullets">' + arr.map(function (s) { return '<li>' + Lx(s) + '</li>'; }).join('') + '</ul>'; };
    var html = '<section class="phero photo">' + imgTag('world', 1920, true) + '<div class="wrap"><h1 class="h1">' + T('wo.title') + '</h1><p class="lead">' + Lx(P.intro) + '</p>' +
      '<div class="btn-row" style="justify-content:center;margin-top:20px"><a class="btn light" href="' + P.url + '" target="_blank" rel="noopener">' + T('wo.official') + '</a></div></div></section>' +
      '<section class="sec" id="fee"><div class="wrap"><div class="sec-head"><h2 class="h2">' + T('wo.tickets') + '</h2><p>' + Lx(P.ages) + '</p></div>' +
      '<div class="kv">' + [['c.adult', P.tickets[0].adult], ['c.teen', P.tickets[0].teen], ['c.child', P.tickets[0].child]].map(function (x) { return '<div><b>' + wonCount(x[1]) + '</b><span>' + T(x[0]) + ' · ' + esc(L(P.tickets[0].name)) + '</span></div>'; }).join('') + '</div>' +
      '<div class="table-wrap" style="margin-top:12px"><table><thead><tr><th>' + T('wo.th.type') + '</th><th class="r">' + T('c.adult') + '</th><th class="r">' + T('c.teen') + '</th><th class="r">' + T('c.child') + '</th></tr></thead><tbody>' +
      P.tickets.map(function (t) { return '<tr><th>' + Lx(t.name) + '</th><td class="r">' + I.won(t.adult) + '</td><td class="r">' + I.won(t.teen) + '</td><td class="r">' + I.won(t.child) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<div class="sec-head" style="margin-top:40px"><h3 class="h3">' + T('wo.discounts') + '</h3><p>' + Lx(P.discountNote) + '</p></div>' + CH.worldPrices() +
      '<div class="table-wrap"><table><thead><tr><th>' + T('wo.th.who') + '</th><th class="r">' + T('wo.th.price') + '</th><th>' + T('wo.th.note') + '</th></tr></thead><tbody>' +
      P.discounts.map(function (d) { return '<tr><th>' + Lx(d.who) + '</th><td class="r">' + esc(L(d.price)) + '</td><td>' + Lx(d.note) + '</td></tr>'; }).join('') + '</tbody></table></div></div></section>' +
      '<section class="sec alt" id="info"><div class="wrap"><div class="grid c2">' +
      '<div class="card"><h3 class="h4">' + T('wo.hours') + '</h3><p class="card-feat">' + Lx(P.hours.rule) + '</p><p class="note">' + Lx(P.hours.pm) + '</p><p class="note">' + Lx(P.hours.winter) + '</p><div class="card-links"><a href="' + P.hours.link + '" target="_blank" rel="noopener">' + T('wo.official') + '</a></div></div>' +
      '<div class="card"><h3 class="h4">' + T('c.parking') + '</h3><p class="card-feat">' + Lx(P.parking) + '</p><div class="card-links"><a href="#/parking">' + T('home.parking.c') + '</a></div></div>' +
      '<div class="card"><h3 class="h4">' + T('wo.rides') + '</h3>' + CH.rideSpecs() + '<dl class="facts">' + P.rides.map(function (r) { return fact(esc(I.name(r.name)), Lx(r.desc)); }).join('') + '</dl><p class="note">' + Lx(P.ridesNote) + '</p></div>' +
      '<div class="card"><h3 class="h4">' + T('wo.transit') + '</h3><div style="margin-top:12px">' + li(P.transit) + '</div></div>' +
      '<div class="card"><h3 class="h4">' + T('wo.tips') + '</h3><div style="margin-top:12px">' + li(P.tips) + '</div></div>' +
      '<div class="card"><h3 class="h4">' + T('wo.near') + '</h3><div class="badges" style="margin-top:14px">' + W.nearby.map(function (id) { return SIGHTS[id] ? '<a class="badge" href="#/sights?id=' + id + '">' + esc(I.name(SIGHTS[id].name)) + '</a>' : ''; }).join('') + '</div></div>' +
      '</div></div></section>' +
      '<section class="sec" id="water"><div class="wrap-wide"><div class="sec-head"><h2 class="h2">' + T('wo.water') + '</h2></div><div class="grid c3">' +
      W.water.map(function (w, wi) {
        var pros = (w.pros || []).map(function (x) { var t = txOnly(x); return t ? '<li>' + esc(t) + '</li>' : ''; }).join('');
        var tips = txOnly(w.tips);
        return '<article class="card has-photo">' + photoBtn('w:' + wi, w, w.name) + titleBtn('w:' + wi, w.name) + '<p class="card-sub">' + Lx(w.kind) + '</p><p class="card-feat">' + txt(w.feat) + '</p><dl class="facts">' +
          fact(T('wo.season'), Lx(w.season)) +
          fact(T('wo.th.price'), w.prices.map(function (p) { return Lx(p.name) + ' — ' + T('c.adult') + ' ' + I.won(p.adult) + (p.child ? ' · ' + T('c.child') + ' ' + I.won(p.child) : ''); }).join('<br>')) +
          fact(T('c.parking'), Lx(w.parking)) + fact(T('c.tel'), w.tel) + '</dl>' + (pros ? '<ul class="pros">' + pros + '</ul>' : '') + (tips ? '<p class="note">' + esc(tips) + '</p>' : '') +
          '<div class="card-links"><a href="' + w.url + '" target="_blank" rel="noopener">' + T('c.site') + '</a>' + mapLinks(w.name, null, w.lat, w.lng) + '</div></article>';
      }).join('') + '</div></div></section>';
    return { html: html, lnav: { title: T('wo.title'), href: '#/world', links: [['#fee', T('wo.tickets')], ['#info', T('wo.hours')], ['#water', T('wo.water')]] } };
  }

  /* ═════════ 페이지: 주차장 ═════════ */
  function lotCard(l) {
    var pros = (l.pros || []).map(function (x) { var t = txOnly(x); return t ? '<li>' + esc(t) + '</li>' : ''; }).join('');
    var note = txOnly(l.note), fee = txOnly(l.fee);
    return '<article class="card lot has-photo" data-lot="' + l.id + '" tabindex="0">' + photoBtn('k:' + l.id, l, l.name) +
      '<div class="badges" style="margin-top:0"><span class="badge ' + (l.paid ? 'warn' : 'ok') + '">' + esc(I.auto(l.feeLabel)) + '</span>' +
      (l.spaces ? '<span class="badge">' + T('pk.spaces', { n: I.num(l.spaces) }) + '</span>' : '') + '<span class="badge">' + esc(I.name(l.area)) + '</span></div>' +
      titleBtn('k:' + l.id, l.name, 'h4') + '<dl class="facts">' +
      fact(T('c.open'), esc(I.auto(l.hours))) +
      fact(T('pk.fee'), fee ? esc(fee) : esc(I.auto(l.feeLabel))) +
      fact(T('pk.pay'), l.pay && l.pay !== '-' ? esc(I.auto(l.pay)) : '') +
      fact(T('pk.height'), esc(I.auto(l.height))) +
      fact(T('pk.ev'), esc(T('pk.evEntry', { v: I.auto(l.evEntry) }) + ' · ' + T('pk.evCharger', { v: I.auto(l.evCharger) }))) +
      fact(T('pk.near'), ko() ? esc(l.near.join(' · ')) : esc(l.near.map(function (n) { return I.tx(n) || I.auto(n); }).join(' · '))) +
      fact(T('c.addr'), '<span lang="ko">' + esc(l.addr) + '</span>') +
      '</dl>' + (pros ? '<ul class="pros">' + pros + '</ul>' : '') + (note ? '<p class="note">' + esc(note) + '</p>' : '') + (l.approx ? '<p class="note">' + T('c.approx') + '</p>' : '') +
      '<div class="card-links"><a href="https://map.kakao.com/link/to/' + encodeURIComponent(l.name) + ',' + l.lat + ',' + l.lng + '" target="_blank" rel="noopener">' + T('c.kakao') + ' ' + T('c.route') + '</a>' +
      '<a href="https://map.naver.com/p/search/' + encodeURIComponent('경주 ' + l.name) + '" target="_blank" rel="noopener">' + T('c.naver') + '</a>' +
      '<a href="https://www.google.com/maps/dir/?api=1&destination=' + l.lat + ',' + l.lng + '" target="_blank" rel="noopener">' + T('c.google') + ' ' + T('c.route') + '</a>' +
      '<span class="tiny">' + T('c.src') + ': ' + esc(srcText(l.src)) + ' · ' + esc(l.upd) + '</span></div></article>';
  }
  function pageParking() {
    var K = GJ.parking;
    var st = { area: 'all', kind: 'all' };
    var areas = [{ id: 'all', label: T('c.all') }].concat(K.areas.map(function (a) { return { id: a, label: I.name(a) }; }));
    var kinds = [{ id: 'all', label: T('c.all') }, { id: 'free', label: T('c.free') }, { id: 'paid', label: T('c.paid') }];
    var map, markers = {};
    var html = pageHero(T('pk.title'), T('pk.lead'), null, T('pk.count', { n: K.lots.length }) + ' · ' + T('c.asOf', { d: K.updated })) +
      '<section class="sec" id="map"><div class="wrap-wide">' +
      '<div class="filter"><span class="filter-label">' + T('pk.area') + '</span>' + chipsHtml(areas, 'all', 'parea') + '</div>' +
      '<div class="filter"><span class="filter-label">' + T('pk.kind') + '</span>' + chipsHtml(kinds, 'all', 'pkind') + '</div>' +
      '<div class="split"><div class="list" id="lot-list"></div><div class="map" id="lot-map" role="application" aria-label="' + T('pk.title') + '"></div></div></div></section>' +
      '<section class="sec alt" id="stats"><div class="wrap"><div class="sec-head"><h2 class="h2">' + T('ch.pk.t') + '</h2></div><figure class="chart">' + CH.parkingMix() + '</figure>' + CH.capacity(10) + '</div></section>' +
      '<section class="sec" id="rules"><div class="wrap"><div class="sec-head"><h2 class="h2">' + T('pk.common') + '</h2><p>' + Lx(K.common.baseFee) + '</p></div><div class="grid c3">' +
      '<div class="card"><h3 class="h4">' + T('pk.disc50') + '</h3><div class="badges" style="margin-top:14px">' + K.common.discount50.map(function (s) { return '<span class="badge">' + Lx(s) + '</span>'; }).join('') + '</div></div>' +
      '<div class="card"><h3 class="h4">' + T('pk.height') + '</h3><p class="card-feat">' + Lx(K.common.height) + '</p></div>' +
      '<div class="card"><h3 class="h4">' + T('pk.ev') + '</h3><p class="card-feat">' + Lx(K.common.ev) + '</p></div></div>' +
      '<div class="sec-head" style="margin-top:36px;margin-bottom:14px"><h3 class="h3">' + T('pk.freeSites') + '</h3></div><div class="badges">' +
      K.freeAtSites.map(function (f) { return '<span class="badge ok">' + esc(I.name(f.name)) + ' · ' + esc(I.auto(f.detail)) + '</span>'; }).join('') + '</div>' +
      '<div class="card-links">' + K.common.sources.map(function (s) { return '<a href="' + s.url + '" target="_blank" rel="noopener">' + Lx(s.label) + '</a>'; }).join('') + '</div></div></section>';
    function visible() {
      return K.lots.filter(function (l) { return (st.area === 'all' || l.area === st.area) && (st.kind === 'all' || (st.kind === 'free') === !l.paid); });
    }
    function select(id, fromMap) {
      if (map && currentMap !== map) return;        // 다른 화면으로 넘어간 뒤 늦게 불린 경우(지도는 이미 정리됨)
      $$('.lot', $('#lot-list')).forEach(function (c) { c.classList.toggle('active', c.dataset.lot === id); });
      var m = markers[id];
      if (m && map) { if (!fromMap) map.flyTo(m.getLatLng(), 16, { duration: .6 }); m.openPopup(); }
      if (fromMap) { var el = $('.lot[data-lot="' + id + '"]'); if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    }
    function draw() {
      var lots = visible();
      $('#lot-list').innerHTML = lots.length ? lots.map(lotCard).join('') : '<p class="empty">' + T('st.none') + '</p>';
      mo($('#lot-list'));
      $$('.lot', $('#lot-list')).forEach(function (c) {
        c.addEventListener('click', function (e) { if (e.target.closest('a, [data-open]')) return; select(c.dataset.lot); });
        c.addEventListener('keydown', function (e) { if (e.key === 'Enter') select(c.dataset.lot); });
      });
      if (!map) return;
      Object.keys(markers).forEach(function (k) { map.removeLayer(markers[k]); }); markers = {};
      var pts = [];
      lots.forEach(function (l, li) {
        var icon = L_.divIcon({ className: '', html: '<div class="pin ' + (l.paid ? 'paid' : 'free') + '" style="--i:' + li + '"><span>P</span></div>', iconSize: [30, 30], iconAnchor: [15, 30], popupAnchor: [0, -28] });
        var m = L_.marker([l.lat, l.lng], { icon: icon, title: l.name }).addTo(map);
        m.bindPopup('<b>' + esc(I.name(l.name)) + '</b>' + esc(I.auto(l.feeLabel)) + '<br>' + esc(I.auto(l.hours)));
        m.on('click', function () { select(l.id, true); });
        markers[l.id] = m; pts.push([l.lat, l.lng]);
      });
      if (pts.length) map.fitBounds(pts, { padding: [36, 36], maxZoom: 15, animate: false });
    }
    var L_ = window.L;
    return {
      html: html,
      lnav: { title: T('pk.title'), href: '#/parking', links: [['#map', T('c.all')], ['#stats', T('ch.pk.t')], ['#rules', T('pk.common')]] },
      mount: function (root) {
        if (L_) {
          map = L_.map('lot-map', { scrollWheelZoom: false, zoomControl: true }).setView([35.8375, 129.2125], 14);
          var tiles = L_.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map);
          var tileFail = 0, tileOk = 0, mapEl = $('#lot-map');
          tiles.on('tileload', function () { tileOk++; });
          tiles.on('tileerror', function () {
            tileFail++;
            // 배경 타일이 하나도 안 뜨고 여러 번 실패하면(접속 차단 등) 안내 문구를 붙입니다. 마커와 길찾기 링크는 그대로 동작합니다.
            if (tileFail >= 4 && !tileOk && mapEl && !mapEl.querySelector('.map-note')) {
              var n = document.createElement('div'); n.className = 'map-note'; n.textContent = T('pk.noTiles');
              mapEl.appendChild(n);
            }
          });
          currentMap = map;
        } else { $('#lot-map').innerHTML = '<p class="empty">Map unavailable</p>'; }
        draw();
        bindChips(root, 'parea', function (id) { st.area = id; draw(); });
        bindChips(root, 'pkind', function (id) { st.kind = id; draw(); });
        // 면수 차트의 줄을 누르면 걸러 둔 조건을 풀고 지도에서 그 주차장을 보여 줍니다.
        $$('[data-lot-go]', root).forEach(function (b) {
          b.addEventListener('click', function () {
            var id = b.getAttribute('data-lot-go');
            if (st.area !== 'all') $('[data-parea="all"]', root).click();
            if (st.kind !== 'all') $('[data-pkind="all"]', root).click();
            $('#map').scrollIntoView({ behavior: 'smooth' });
            setTimeout(function () { select(id); var el = $('.lot[data-lot="' + id + '"]', root); if (el) el.scrollIntoView({ block: 'nearest' }); }, 450);
          });
        });
      }
    };
  }

  /* ═════════ 페이지: 코스 ═════════ */
  /* 코스 맞춤: 여행 기간 + 누구와 + 인원을 고르면 경비·숙소·이동·식사 안내와 정류장 메모, 추천 숙소·식당이 바뀝니다.
   * 경비는 data/courses.js의 '2인 약 a~b만 원'을 1인 몫으로 나눈 뒤 일행에 맞게 다시 곱한 어림값입니다. */
  var CO_WHO = ['solo', 'couple', 'friends', 'family', 'group'];
  var CO_N = { solo: [1, 1, 1], couple: [2, 2, 2], friends: [2, 11, 3], family: [2, 11, 4], group: [2, 11, 10] };   // [최소, 최대, 기본] · 11 = 10명 이상
  var CO_FACTOR = { solo: 1.4, couple: 1, friends: 0.9, family: 0.8, group: 0.85 };   // 1인 경비 계수: 혼자는 방값을 나누지 못하고, 가족은 아이 요금이 낮습니다.
  var CO_AREAS = {   // 일정별로 숙소·식당을 고를 때 먼저 보는 권역 (areaKey)
    c1: ['area:hwangnidan', 'area:downtown'],
    c2: ['area:hwangnidan', 'area:bomun', 'area:downtown'],
    c3: ['area:hwangnidan', 'area:gampo', 'area:downtown'],
    c4: ['area:hwangnidan', 'area:bomun', 'area:downtown'],
    c30: ['area:hwangnidan', 'area:downtown']
  };
  // 정류장 맞춤 (stop.ref 기준). n: 바꿀 이름 · h: 바꿀 링크('' = 링크 없음) · k: 이름을 바꿔도 원래 메모 유지 · a: 덧붙일 메모
  var CO_STOP = {
    solo: { 'hw:meal': { a: 'co.s.soloMeal' }, bulguksa: { a: 'co.s.soloBus' }, 'hw:bar': { a: 'co.s.soloBar' } },
    couple: { 'hw:cafe': { n: 'co.s.hanbokCafe', h: '#/hwangridan?cat=hanbok', k: 1 }, woljeonggyo: { a: 'co.s.couplePhoto' }, donggung: { a: 'co.s.coupleNight' } },
    friends: { 'hw:cafe': { n: 'co.s.hanbokCafe', h: '#/hwangridan?cat=hanbok', k: 1 }, birdpark: { n: 'co.s.world', a: 'co.s.worldNote', h: '#/world' }, 'hw:bar': { a: 'co.s.friendsBar' } },
    family: { 'hw:meal': { a: 'co.s.famMeal' }, 'hw:bar': { n: 'co.s.famRest', a: 'co.s.famRestNote', h: '' }, birdpark: { a: 'co.s.famBird' }, museum: { a: 'co.s.famMuseum' }, donggung: { a: 'co.s.famNight' } },
    group: { 'hw:cafe': { n: 'co.s.grpCafe', h: '#/hwangridan?cat=cafe&id=1526605585' }, 'hw:hanbok': { a: 'co.s.grpHanbok' }, 'hw:bar': { n: 'co.s.grpBar', a: 'co.s.grpBarNote', h: '' } },
    big5: { 'hw:meal': { a: 'co.s.grpMeal' } },                    // 5명 이상
    big10: {                                                        // 10명 이상 (전세버스)
      'hw:cafe': { n: 'co.s.grpCafe', h: '#/hwangridan?cat=cafe&id=1526605585' }, 'hw:bar': { n: 'co.s.grpBar', a: 'co.s.grpBarNote', h: '' },
      daereungwon: { a: 'co.s.busDaereungwon' }, bulguksa: { a: 'co.s.busBulguksa' }, seokguram: { a: 'co.s.busSeokguram' }
    }
  };
  var FOOD_CAT = {};
  GJ.food.categories.forEach(function (c) { (c.kids || []).forEach(function (k) { FOOD_CAT[k] = c.id; }); });
  // 고른 값은 이 화면을 다시 그려도(언어 변경) 유지하고, 다음 방문을 위해 브라우저에 저장합니다.
  var CO = { plan: 'c1', who: 'couple', n: 2 };
  try {
    var coSaved = JSON.parse(localStorage.getItem('gj-course') || 'null');
    if (coSaved && CO_N[coSaved.who]) { CO.who = coSaved.who; CO.n = +coSaved.n || 0; if (typeof coSaved.plan === 'string') CO.plan = coSaved.plan; }
  } catch (e) { /* 저장할 수 없는 환경은 기본값으로 */ }
  function coSave() { try { localStorage.setItem('gj-course', JSON.stringify(CO)); } catch (e) { /* 저장 불가 환경 무시 */ } }
  function coFix() { var r = CO_N[CO.who]; CO.n = Math.max(r[0], Math.min(r[1], CO.n || r[2])); }
  function coNLabel(n) { return n >= 11 ? T('co.n.max') : n === 1 ? T('co.n.one') : T('co.n', { n: n }); }
  function coRange(a, b) {   // 원 → 25~40만 원 · ₩250K–₩400K · 25~40万ウォン · 25~40万韩元
    var m = function (w) { return String(Math.round(w / 1000) / 10); };
    if (I.lang === 'en') {
      var k = function (w) { return w >= 1000000 ? '₩' + (Math.round(w / 10000) / 100) + 'M' : '₩' + Math.round(w / 1000) + 'K'; };
      return k(a) + '–' + k(b);
    }
    return m(a) + '~' + m(b) + (I.lang === 'ja' ? '万ウォン' : I.lang === 'zh' ? '万韩元' : '만 원');
  }
  function coBudget(p) {
    var m = /2인 약 (\d+)~(\d+)만/.exec(p.budget || '');
    if (!m) return Lx(p.budget);
    var n = Math.min(CO.n, 10), f = CO_FACTOR[CO.who] * (n >= 10 ? 0.85 : n >= 5 ? 0.92 : 1);
    var lo = +m[1] * 5000 * f, hi = +m[2] * 5000 * f;                 // 1인 몫 (2인 금액의 절반 × 계수)
    var plo = Math.round(lo / 5000) * 5000, phi = Math.round(hi / 5000) * 5000;
    var U = 50000, tlo = Math.max(U, Math.floor(lo * n / U) * U), thi = Math.max(tlo + U, Math.ceil(hi * n / U) * U);   // 합계는 5만 원 단위
    var main = n === 1 ? T('co.pl.budget1', { total: coRange(plo, phi) }) :
      T('co.pl.budget', { n: CO.n >= 11 ? T('co.n.base10') : coNLabel(n), total: coRange(tlo, thi), per: coRange(plo, phi) });
    return esc(main) + '<small>' + T('co.pl.budgetNote') + '</small>';
  }
  function coRooms(p) {
    var n = Math.min(CO.n, 10);
    if (p.id === 'c30') return T('co.r.month', { k: n <= 2 ? 1 : n <= 4 ? 2 : 3 });
    if (CO.who === 'solo') return T('co.r.solo');
    if (n === 2) return T(CO.who === 'couple' ? 'co.r.couple' : 'co.r.twin');
    if (n <= 4) return T(CO.who === 'family' ? 'co.r.fam4' : 'co.r.four');
    if (n <= 9) return T('co.r.mid', { k: Math.ceil(n / 4) });
    return T('co.r.big');
  }
  function coMove() {
    var n = Math.min(CO.n, 10);
    if (CO.who === 'solo') return T('co.m.solo');
    if (n <= 4) return T('co.m.car');
    if (n <= 9) return T('co.m.van', { k: Math.ceil(n / 8), c: Math.ceil(n / 4) });
    return T('co.m.bus');
  }
  function coMeal() {
    var n = Math.min(CO.n, 10);
    if (CO.who === 'solo') return T('co.f.solo');
    if (n <= 4) return T(CO.who === 'family' ? 'co.f.family' : 'co.f.small');
    if (n <= 9) return T('co.f.mid');
    return T('co.f.big');
  }
  function coTips() {
    return [T('co.t.' + CO.who + '1'), T('co.t.' + CO.who + '2')].concat(CO.n >= 10 ? [T('co.t.big')] : []);
  }
  function coRules(p) {
    var out = {};
    if (p.id === 'c30') return out;          // 한 달 살기는 생활 동선이라 그대로 둡니다.
    function add(src) {
      Object.keys(src || {}).forEach(function (ref) {
        var r = src[ref], o = out[ref] || (out[ref] = { a: [] });
        if (r.n) { o.n = r.n; o.h = r.h; o.k = r.k; o.a = []; }
        if (r.a && o.a.indexOf(r.a) === -1) o.a.push(r.a);
      });
    }
    add(CO_STOP[CO.who]);
    if (CO.n >= 5) add(CO_STOP.big5);
    if (CO.n >= 10) add(CO_STOP.big10);
    return out;
  }
  function coStop(s, rules, seen) {
    var key = String(s.ref), r = rules[key] || null;
    if (r && seen[key]) r = r.n ? { n: r.n, h: r.h, k: r.k, a: [] } : null;   // 같은 장소가 다시 나오면 메모는 한 번만
    seen[key] = 1;
    var tuned = !!(r && (r.n || r.a.length));
    var href = r && r.n ? r.h : refLink(s.ref);
    var nm = r && r.n ? esc(T(r.n)) : Lx(s.name);
    var notes = (s.note && !(r && r.n && !r.k) ? '<p>' + Lx(s.note) + '</p>' : '') +
      (r ? r.a.map(function (k) { return '<p class="co-note">' + esc(T(k)) + '</p>'; }).join('') : '');
    return '<div class="stop' + (tuned ? ' tuned' : '') + '"><span class="t">' + esc(L(s.t)) + '</span><div><b>' + (href ? '<a href="' + href + '">' + nm + '</a>' : nm) + '</b>' +
      (tuned ? ' <span class="co-badge">' + T('co.pl.tuned') + '</span>' : '') + notes + '</div></div>';
  }
  function coStays(p) {
    var who = CO.who, n = Math.min(CO.n, 10), pref = CO_AREAS[p.id] || [];
    return GJ.stays.items.map(function (s) {
      var g = s.groups || [], b = 0;
      if (who === 'solo') b += /게스트하우스|호스텔/.test(s.cls) ? 14 : /미니호텔|모텔|비즈니스/.test(s.cls) ? 8 : -30;
      else b += g.indexOf(who) !== -1 ? 10 : -30;
      if (n >= 5) b += (s.type === 'home' || /가족|리조트|콘도|호스텔|독채/.test(s.cls)) ? 8 : -12;
      if (n >= 10) b += g.indexOf('group') !== -1 ? 12 : -20;
      if (s.area !== '경주' && pref.indexOf(areaKey(s.area)) !== -1) b += 12;  // 일정의 숙소 권역을 우선. 위치가 '경주'로만 적힌 곳은 권역을 모릅니다.
      return { s: s, v: scoreStay(s) + b };
    }).sort(function (a, b) { return b.v - a.v; }).slice(0, 3).map(function (o) { return o.s; });
  }
  function coFood(p) {
    var who = CO.who, n = CO.n, pref = CO_AREAS[p.id] || [];
    var need = who === 'solo' ? '혼밥' : (n >= 5 || who === 'group') ? '단체석' : who === 'family' ? '유아 의자' : '예약 가능';
    var items = Object.keys(PLACES).map(function (k) { return PLACES[k]; }).filter(function (x) {
      var cat = FOOD_CAT[x.kid], tags = x.tags || [];
      var meal = cat ? cat !== 'snack' : (x._hw === 'meal' || x._hw === 'bunsik');
      if (!meal || tags.indexOf(need) === -1) return false;
      return !(who === 'family' && (tags.indexOf('노키즈존') !== -1 || tags.indexOf('부분 노키즈존') !== -1));
    }).map(function (x) {
      var b = pref.indexOf(areaKey(x.area || (x._hw ? '황리단길' : ''))) !== -1 ? 4 : 0;
      if (who === 'family' && (x.tags || []).indexOf('유아 의자') !== -1) b += 3;
      return { x: x, v: scorePlace(x) + b };
    }).sort(function (a, b) { return b.v - a.v; }).slice(0, 3).map(function (o) { return o.x; });
    return { need: need, items: items };
  }
  function coFoodSub(x) {   // 다른 언어에서는 번역된 설명이 없으면 분야 이름으로
    if (ko()) return x.sub || '';
    var t = x.sub && I.tx(x.sub);
    if (t) return t;
    var c = FOOD_CAT[x.kid] ? GJ.food.categories.filter(function (k) { return k.id === FOOD_CAT[x.kid]; })[0] : (x._hw ? hwCat(x._hw) : null);
    return c ? L(c.label) : '';
  }
  function coList(rows) {   // 사진 · 이름 · 설명 · 오른쪽 값. 누르면 상세 정보창
    if (!rows.length) return '';
    return '<ul class="near">' + rows.map(function (x) {
      var ph = photoOf(x.key, x.o);
      return '<li><button type="button" data-open="' + x.key + '">' + (ph ? '<img src="' + esc(ph.u) + '" alt="" loading="lazy">' : '<span class="ph-none"></span>') +
        '<span><b>' + esc(dispName(x.name).main) + '</b><small>' + esc(x.sub || '') + '</small></span><em class="num">' + esc(x.right || '') + '</em></button></li>';
    }).join('') + '</ul>';
  }

  function pageCourses(q) {
    var C = GJ.courses;
    var has = function (id) { return C.plans.some(function (p) { return p.id === id; }); };
    if (q.id && !QUIET && has(q.id)) CO.plan = q.id;      // 다른 화면의 링크로 들어오면 그 일정 (언어만 바꿀 때는 고른 값 유지)
    if (!has(CO.plan)) CO.plan = 'c1';
    coFix();
    var chipItems = C.plans.map(function (p) { return { id: p.id, label: L(p.label) }; });
    var whoItems = CO_WHO.map(function (w) { return { id: w, label: T('co.who.' + w) }; });
    var html = pageHero(T('co.title'), T('co.lead'), 'tumuli', T('c.asOf', { d: C.updated })) +
      '<section class="sec" id="plan"><div class="wrap-wide"><div class="planner">' +
      '<div class="filter"><span class="filter-label">' + T('co.pl.len') + '</span>' + chipsHtml(chipItems, CO.plan, 'plan') + '</div>' +
      '<div class="filter"><span class="filter-label">' + T('co.pl.who') + '</span>' + chipsHtml(whoItems, CO.who, 'who') + '</div>' +
      '<div class="filter"><span class="filter-label">' + T('co.pl.size') + '</span><div id="co-size"></div></div>' +
      '</div><div id="plan-body"></div></div></section>' +
      '<section class="sec alt" id="basics"><div class="wrap"><div class="sec-head"><h2 class="h2">' + T('co.basics') + '</h2></div>' + CH.zonesChart() + CH.budget() + '<ul class="bullets">' + C.basics.map(function (b) { return '<li>' + Lx(b) + '</li>'; }).join('') + '</ul></div></section>';
    function sizeChips() {
      var r = CO_N[CO.who], items = [];
      for (var i = r[0]; i <= r[1]; i++) items.push({ id: String(i), label: coNLabel(i) });
      $('#co-size').innerHTML = chipsHtml(items, String(CO.n), 'size') + (r[0] === r[1] ? '<p class="tiny co-hint">' + T('co.n.hint') + '</p>' : '');
      bindChips($('#co-size'), 'size', function (id) { CO.n = +id; coSave(); body(); });
      // 좁은 화면에서 고른 칩이 가로 스크롤 밖에 있으면 보이게 (세로 스크롤은 건드리지 않음)
      var sel = $('#co-size [aria-selected="true"]'), row = sel && sel.parentNode;
      if (row && row.scrollWidth > row.clientWidth) row.scrollLeft += sel.getBoundingClientRect().left - row.getBoundingClientRect().left - 16;
    }
    function body() {
      var p = C.plans.filter(function (x) { return x.id === CO.plan; })[0];
      var month = p.id === 'c30', rules = coRules(p), seen = {};
      var party = CO.who === 'solo' ? T('co.who.solo') : T('co.who.' + CO.who) + ' · ' + coNLabel(CO.n);
      var fd = coFood(p), stays = month ? [] : coStays(p);
      $('#plan-body').innerHTML = '<div class="plan"><p class="eyebrow">' + esc(L(p.label)) + ' · ' + esc(party) + '</p><h2 class="h2">' + Lx(p.title) + '</h2>' +
        '<div class="plan-meta">' +
        '<div><span>' + T('co.who') + '</span>' + Lx(p.who) + '</div>' +
        '<div><span>' + T('co.budget') + '</span>' + (month ? Lx(p.budget) : coBudget(p)) + '</div>' +
        '<div><span>' + T('co.stayArea') + '</span>' + Lx(p.stay) + '<small>' + esc(coRooms(p)) + '</small></div>' +
        '<div><span>' + T('co.pl.move') + '</span>' + esc(coMove()) + '</div>' +
        '<div><span>' + T('co.pl.meal') + '</span>' + esc(coMeal()) + '</div>' +
        '</div>' +
        '<div class="days">' + p.days.map(function (d) {
          return '<div class="day"><h3 class="h4">' + Lx(d.title) + '</h3>' + d.stops.map(function (s) { return coStop(s, rules, seen); }).join('') + '</div>';
        }).join('') + '</div>' +
        '<div class="co-recs">' +
        '<section class="co-rec"><h3 class="h4">' + T('co.pl.stays') + '</h3>' + (month ?
          '<p class="tiny">' + T('co.pl.monthStay') + '</p><a class="go sm" href="#/stays?sec=month">' + T('st.month') + '</a>' :
          '<p class="tiny">' + T('co.pl.staysNote') + '</p>' + coList(stays.map(function (s) {
            return { key: 's:' + s.id, o: s, name: s.name, sub: I.auto(s.cls) + ' · ' + I.name(s.area), right: s.ref ? I.won(s.ref) : '' };
          }))) + '</section>' +
        '<section class="co-rec"><h3 class="h4">' + T('co.pl.food') + '</h3><p class="tiny">' + T('co.pl.foodNote', { tag: esc(I.auto(fd.need)) }) + '</p>' +
        coList(fd.items.map(function (x) { return { key: placeKey(x), o: x, name: x.name, sub: coFoodSub(x), right: scorePlace(x).toFixed(1) }; })) + '</section>' +
        '</div>' +
        '<div class="co-tips"><h3 class="h4">' + T('co.pl.tips') + '</h3><ul class="bullets">' + coTips().map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
        (p.tips ? '<div class="sec-head" style="margin-top:28px;margin-bottom:12px"><h3 class="h4">' + T('co.tips') + '</h3></div><ul class="bullets">' + p.tips.map(function (t) { return '<li>' + Lx(t) + '</li>'; }).join('') + '</ul>' : '') +
        '</div>';
      mo($('#plan-body'));
    }
    return {
      html: html,
      lnav: { title: T('co.title'), href: '#/courses', links: [['#plan', T('nav.courses')], ['#basics', T('co.basics')]] },
      mount: function (root) {
        sizeChips(); body();
        bindChips(root, 'plan', function (id) { CO.plan = id; coSave(); body(); });
        bindChips(root, 'who', function (id) {
          var r = CO_N[CO.who];
          if (r[0] === r[1]) CO.n = 0;            // 혼자·커플에서 바꾸면 새 동행의 기본 인원으로
          CO.who = id; coFix(); coSave(); sizeChips(); body();
        });
        // 경비 차트의 줄을 누르면 그 일정으로 바꾸고 이동
        $$('[data-plan-go]', root).forEach(function (b) {
          b.addEventListener('click', function () {
            var chip = $('[data-plan="' + b.getAttribute('data-plan-go') + '"]', root);
            if (chip) chip.click();
            $('#plan').scrollIntoView({ behavior: 'smooth' });
          });
        });
      }
    };
  }

  /* ═════════ 페이지: 조사 기준 ═════════ */
  function pageAbout() {
    var srcs = [
      ['경주시시설관리공단 — 공영주차장·사적지 운영 안내', 'https://www.gjfmc.or.kr/'],
      ['경주문화관광 — 입장료, 축제, 포토스팟, 꽃달력', 'https://www.gyeongju.go.kr/tour/index.do'],
      ['경주월드 공식 누리집 — 요금·운영시간·교통', 'https://www.gjw.co.kr/'],
      ['경주APEC기념공원 공식 누리집 — 이용 요금', 'http://www.cultureexpo.or.kr/'],
      ['카카오맵 — 장소 정보, 평점, 길찾기 랭킹', 'https://map.kakao.com/'],
      ['구글 지도 — 평점·리뷰 수', 'https://www.google.com/maps'],
      ['여기어때 · 아고다 · 에어비앤비 · 삼삼엠투 — 숙소 평점·가격', 'https://www.yeogi.com/'],
      ['유튜브 — 방송·먹방 영상 제목과 설명', 'https://www.youtube.com/'],
      ['경북매일 · 쿠키뉴스 · 뉴시스 · 문화일보 등 2026년 보도', 'https://kbmaeil.com/']
    ];
    var html = pageHero(T('ab.title'), T('ab.lead'), null, T('c.asOf', { d: DATA_DATE })) +
      '<section class="sec"><div class="wrap"><div class="prose"><h2 class="h3">' + T('ab.rank.t') + '</h2><p>' + T('ab.rank.1') + '</p><p>' + T('ab.rank.2') + '</p>' + CH.formula() + '<p>' + T('ab.rank.3') + '</p>' +
      '<h2 class="h3">' + T('ab.src.t') + '</h2><ul class="bullets">' + srcs.map(function (s) { return '<li><a href="' + s[1] + '" target="_blank" rel="noopener">' + Lx(s[0]) + '</a></li>'; }).join('') + '</ul>' +
      '<h2 class="h3">' + T('ab.limit.t') + '</h2><ul class="bullets"><li>' + T('ab.limit.1') + '</li><li>' + T('ab.limit.2') + '</li><li>' + T('ab.limit.3') + '</li><li>' + T('ab.limit.4') + '</li></ul>' +
      '<h2 class="h3" id="credits">' + T('ab.photo.t') + '</h2><ul class="bullets">' + Object.keys(PHOTOS).map(function (k) {
        var ph = PHOTOS[k]; var file = decodeURIComponent(ph.p.split('/').pop());
        return '<li><a href="https://commons.wikimedia.org/wiki/File:' + ph.p.split('/').pop() + '" target="_blank" rel="noopener">' + esc(file.replace(/_/g, ' ')) + '</a> — ' + esc(ph.by) + ', ' + esc(ph.lic) + '</li>';
      }).join('') + (function () {
        // 카드·상세 정보창 사진 (data/photos.js). 같은 파일은 한 번만 적습니다.
        var seen = {}, out = '';
        var all = Object.keys(PH.list).map(function (k) { return PH.list[k]; });
        Object.keys(PH.dish || {}).forEach(function (k) { all = all.concat(PH.dish[k]); });
        all.forEach(function (p) {
          if (p.local || !p.t || seen[p.t]) return;
          seen[p.t] = 1;
          out += '<li><a href="https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.t.replace(/ /g, '_')) + '" target="_blank" rel="noopener">' + esc(p.t) + '</a> — ' + esc(p.by || '') + ', ' + esc(p.lic) + '</li>';
        });
        return out;
      })() + '</ul></div></div></section>';
    return { html: html, lnav: { title: T('ab.title'), href: '#/about', links: [] } };
  }

  /* ───────── 내비·푸터 ───────── */
  var NAV = [['courses', '#/courses'], ['stays', '#/stays'], ['hw', '#/hwangridan'], ['photo', '#/photo'], ['sights', '#/sights'], ['food', '#/food'], ['events', '#/events'], ['world', '#/world'], ['parking', '#/parking']];
  var ICON = {
    brand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 18c3-9 15-9 18 0"/><circle cx="12" cy="6.5" r="2" fill="currentColor" stroke="none"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };
  function langButtons(cls) {
    return I.LANGS.map(function (l) { return '<button data-lang="' + l + '" class="' + (cls || '') + '" ' + (cls ? 'aria-current="' + (l === I.lang) + '"' : 'role="menuitemradio" aria-checked="' + (l === I.lang) + '"') + '>' + I.LABEL[l] + '</button>'; }).join('');
  }
  function renderNav(route) {
    var g = $('#gnav');
    g.innerHTML = '<div class="gnav-in"><a class="brand" href="#/" aria-label="' + T('brand') + '">' + ICON.brand + '<span>' + T('brand') + '</span></a>' +
      '<nav class="gnav-links" aria-label="' + T('nav.menu') + '">' + NAV.map(function (n) { return '<a href="' + n[1] + '"' + (route === n[1].slice(2) ? ' aria-current="page"' : '') + '>' + T('nav.' + n[0]) + '</a>'; }).join('') + '</nav>' +
      '<div class="gnav-tools"><button class="icon-btn lang-btn" id="lang-btn" aria-haspopup="true" aria-expanded="false" aria-label="' + T('nav.lang') + '">' + ICON.globe + '<span class="lang-label">' + I.LABEL[I.lang] + '</span></button>' +
      '<button class="icon-btn menu-btn" id="menu-btn" aria-label="' + T('nav.menu') + '">' + ICON.menu + '</button></div></div>' +
      '<div class="lang-menu" id="lang-menu" role="menu" hidden>' + langButtons() + '</div>';
    $('#lang-btn').addEventListener('click', function (e) {
      e.stopPropagation();
      var m = $('#lang-menu'); m.hidden = !m.hidden; this.setAttribute('aria-expanded', String(!m.hidden));
    });
    $('#menu-btn').addEventListener('click', openSheet);
    $$('[data-lang]', g).forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });
    $('.skip').textContent = T('nav.skip');
    document.title = T('brand') + ' — ' + NAV.map(function (n) { return T('nav.' + n[0]); }).slice(0, 5).join(' · ');
  }
  function openSheet() {
    var s = document.createElement('div');
    s.className = 'sheet'; s.id = 'sheet'; s.setAttribute('role', 'dialog'); s.setAttribute('aria-modal', 'true'); s.setAttribute('aria-label', T('nav.menu'));
    s.innerHTML = '<button class="icon-btn sheet-close" aria-label="' + T('nav.close') + '">' + ICON.close + '</button><nav>' +
      NAV.map(function (n) { return '<a href="' + n[1] + '">' + T('nav.' + n[0]) + '</a>'; }).join('') + '<a href="#/about">' + T('nav.about') + '</a></nav>' +
      '<div class="sheet-langs">' + I.LANGS.map(function (l) { return '<button class="chip" data-lang="' + l + '" aria-pressed="' + (l === I.lang) + '">' + I.LABEL[l] + '</button>'; }).join('') + '</div>';
    document.body.appendChild(s);
    document.body.style.overflow = 'hidden';
    function close() { s.remove(); document.body.style.overflow = ''; }
    $('.sheet-close', s).addEventListener('click', close);
    $$('a', s).forEach(function (a) { a.addEventListener('click', close); });
    $$('[data-lang]', s).forEach(function (b) { b.addEventListener('click', function () { close(); setLang(b.dataset.lang); }); });
    s.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    $('.sheet-close', s).focus();
  }
  function renderFoot() {
    $('#foot').innerHTML = '<div class="wrap"><p>' + T('foot.note') + '</p>' +
      '<p>' + T('foot.data', { d: DATA_DATE }) + '</p>' +
      '<p>' + T('foot.photo') + ' · <a href="#/about">' + T('foot.credits') + '</a></p>' +
      '<div class="foot-nav">' + NAV.map(function (n) { return '<a href="' + n[1] + '">' + T('nav.' + n[0]) + '</a>'; }).join('') + '<a href="#/about">' + T('nav.about') + '</a></div>' +
      '<div class="foot-langs">' + langButtons('fl') + '</div>' +
      '<p>' + T('foot.indep') + '</p></div>';
    $$('#foot [data-lang]').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });
  }
  function renderLnav(l) {
    var el = $('#lnav');
    if (!l) { el.hidden = true; el.innerHTML = ''; return; }
    el.hidden = false;
    el.innerHTML = '<div class="lnav-in"><a class="lnav-title" href="' + l.href + '">' + esc(l.title) + '</a><div class="lnav-links">' +
      l.links.map(function (x) { return '<a href="' + x[0] + '" data-anchor="' + x[0] + '">' + esc(x[1]) + '</a>'; }).join('') + '</div></div>';
    $$('[data-anchor]', el).forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); var t = $(a.dataset.anchor); if (t) t.scrollIntoView({ behavior: 'smooth' }); });
    });
  }

  /* ───────── 라우터 ───────── */
  var ROUTES = { '': pageHome, courses: pageCourses, stays: pageStays, hwangridan: pageHw, photo: pagePhoto, sights: pageSights, food: pageFood, events: pageEvents, world: pageWorld, parking: pageParking, about: pageAbout };
  var currentMap = null;
  function parseHash() {
    var h = location.hash.replace(/^#\/?/, '');
    var parts = h.split('?');
    var q = {};
    (parts[1] || '').split('&').forEach(function (kv) { if (!kv) return; var p = kv.split('='); q[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ''); });
    return { route: parts[0] || '', q: q };
  }
  function render(keepScroll) {
    var r = parseHash();
    var fn = ROUTES[r.route] || pageHome;
    if (currentMap) {
      // 이동·확대 애니메이션이 끝나기 전에 지도를 없애면 Leaflet이 뒤늦게 오류를 내므로 먼저 멈춥니다.
      // (_animatingZoom은 Leaflet 내부 값: 확대 전환이 끝났다고 표시해 0.25초 뒤의 후처리를 건너뛰게 합니다.)
      try { currentMap.stop(); currentMap._animatingZoom = false; currentMap.remove(); } catch (e) { /* 이미 정리된 지도 */ }
      currentMap = null;
    }
    if (DLG && DLG.open) DLG.close();
    MO.reset();
    QUIET = !!keepScroll;
    var page = fn(r.q);
    var app = $('#app');
    app.innerHTML = page.html;
    renderNav(r.route);
    renderLnav(page.lnav);
    renderFoot();
    if (page.mount) page.mount(app);
    if (!keepScroll) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    mo(app);
    MO.page(app);
    QUIET = false;
  }
  function setLang(l) {
    I.set(l);
    I.load(l, function () { if (I.lang === l) { render(true); if (DLG && DLG.open && DLG_KEY) openDetail(DLG_KEY); } });
  }

  document.addEventListener('click', function (e) {
    var m = $('#lang-menu');
    if (m && !m.hidden && !e.target.closest('#lang-menu')) { m.hidden = true; var b = $('#lang-btn'); if (b) b.setAttribute('aria-expanded', 'false'); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var m = $('#lang-menu'); if (m) m.hidden = true; } });
  window.addEventListener('hashchange', function () { render(false); });
  var skip = $('.skip');
  if (skip) skip.addEventListener('click', function (e) { e.preventDefault(); $('#app').focus(); });

  I.set(I.detect());
  I.load(I.lang, function () { render(false); });
})();
