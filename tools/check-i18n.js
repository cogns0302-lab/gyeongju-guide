// 번역 누락 점검
//   node tools/check-i18n.js          → 언어별 누락 개수
//   node tools/check-i18n.js ja       → 일본어에서 번역이 없는 한국어 문구 목록 (en | ja | zh)
// 화면에 나오는 한국어 문구를 data/*.js에서 모아, data/i18n/<언어>.js에 번역이 있는지 확인합니다.
// 한국어 데이터를 고치면 문구가 달라져 번역이 끊기므로, 고친 뒤 한 번 돌려 보세요.
// 누락된 문구는 data/i18n/en.js · ja.js · zh.js의 str 목록에 ["한국어 원문", "번역"] 줄을 추가하면 됩니다.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const show = process.argv[2] || '';
const ctx = { document: { documentElement: {}, createElement() { return {}; }, head: { appendChild() { } } }, localStorage: { getItem() { return null; }, setItem() { } }, navigator: { language: 'ko' }, console };
ctx.window = ctx;
vm.createContext(ctx);
['data/parking.js', 'data/hwangridan.js', 'data/food.js', 'data/ratings.js', 'data/media.js', 'data/stays.js', 'data/attractions.js', 'data/photospots.js', 'data/events.js', 'data/world.js', 'data/courses.js', 'assets/i18n.js', 'data/tr-ui.js', 'data/i18n/en.js', 'data/i18n/ja.js', 'data/i18n/zh.js'].forEach(f => {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
});
const GJ = ctx.GJ, I = GJ.i18n;
const HAN = /[가-힣]/;

/* ── 수집: 화면에 나오는 순서대로, 전역 중복 제거 ── */
const entries = [];            // {s, group, kind}
const seen = { str: new Map(), name: new Map() };
function push(group, kind, s) {
  if (s == null || s === '' || typeof s !== 'string' || !HAN.test(s)) return;
  const pool = kind === 'name' ? seen.name : seen.str;
  if (pool.has(s)) return;
  const e = { s, group, kind }; pool.set(s, e); entries.push(e);
}
const full = (g, s) => push(g, 'full', s), auto = (g, s) => push(g, 'auto', s), name = (g, s) => push(g, 'name', s);
const arr = (g, a, fn) => (a || []).forEach(x => (fn || full)(g, x));

function place(g, p) {
  name(g, p.name); full(g, p.feat); arr(g, p.pros); full(g, p.caution); auto(g, p.parking); auto(g, p.hours); arr(g, p.tags, auto);
}
const H = GJ.hwangridan;
full('meta', H.intro); full('meta', H.parkingTip);
H.categories.forEach(c => { full('meta', c.label); full('meta', c.note); });
const F = GJ.food;
full('meta', F.localNote);
F.categories.forEach(c => { full('meta', c.label); full('meta', c.note); });
const M = GJ.media;
Object.values(M.byKid).flat().concat(Object.values(M.byCategory).flat(), M.videos).forEach(m => { full('meta', m.show); full('meta', m.note); });
Object.values(M.mentions).flat().forEach(s => full('meta', s));
const hwA = ['meal', 'bunsik', 'cafe', 'dessert'];
H.categories.forEach(c => c.items.forEach(p => place(hwA.indexOf(c.id) !== -1 ? 'hw-a' : 'hw-b', p)));
F.places.forEach(p => { place('food', p); name('food', p.area); });
const St = GJ.stays;
full('stays-meta', St.refNote);
St.types.forEach(t => { full('stays-meta', t.label); full('stays-meta', t.note); });
St.groups.forEach(t => full('stays-meta', t.label)); St.tiers.forEach(t => full('stays-meta', t.label));
St.platforms.forEach(p => full('stays-meta', p.name));
Object.keys(St.ranks).forEach(k => { const r = St.ranks[k]; full('stays-meta', r.basis); full('stays-meta', r.note); (r.lists || []).forEach(l => full('stays-meta', l.label)); });
St.items.forEach(s => auto('stays-meta', s.cls));
St.items.forEach(s => auto('stays-meta', s.parking));
St.items.forEach(s => { name('stays', s.name); name('stays', s.area); full('stays', s.feat); arr('stays', s.pros); full('stays', s.note); full('stays', s.caution); });
Object.keys(St.ranks).forEach(k => { const r = St.ranks[k]; (r.lists || []).forEach(l => l.rows.forEach(row => name('stays', row[0]))); (r.monthly || []).forEach(m => name('stays', m.area)); });
const A = GJ.attractions, D = A.discounts;
full('sights', D.title); full('sights', D.sites); arr('sights', D.free); arr('sights', D.cut); full('sights', D.ages); arr('sights', D.freeSites, name);
A.categories.forEach(c => full('sights', c.label));
A.items.forEach(a => { const g = 'sights'; name(g, a.name); name(g, a.area); full(g, a.feat); arr(g, a.pros); full(g, a.tips); full(g, a.hours); full(g, a.closed); full(g, a.feeText); full(g, a.discount); full(g, a.parking); auto(g, a.stay); });
const P = GJ.photospots;
P.calendar.forEach(c => { full('photo', c.m); full('photo', c.what); full('photo', c.where); });
P.categories.forEach(c => full('photo', c.label));
P.items.forEach(s => { const g = 'photo'; name(g, s.name); full(g, s.feat); full(g, s.spot); arr(g, s.pros); full(g, s.tips); full(g, s.best); full(g, s.season); full(g, s.fee); full(g, s.hours); full(g, s.parking); });
const E = GJ.events;
full('events', E.note); E.categories.forEach(c => full('events', c.label));
E.items.forEach(e => { const g = 'events'; name(g, e.name); full(g, e.desc); full(g, e.review); full(g, e.tips); full(g, e.date2026); full(g, e.usual); full(g, e.place); full(g, e.fee); full(g, e.parking); });
const W = GJ.world, K = W.park;
(function () {
  const g = 'world';
  full(g, K.intro); full(g, K.ages); K.tickets.forEach(t => full(g, t.name)); full(g, K.discountNote);
  K.discounts.forEach(d => { full(g, d.who); full(g, d.price); full(g, d.note); });
  full(g, K.hours.rule); full(g, K.hours.pm); full(g, K.hours.winter); full(g, K.parking);
  K.rides.forEach(r => full(g, r.desc)); full(g, K.ridesNote); arr(g, K.transit); arr(g, K.tips);
  W.water.forEach(w => { name(g, w.name); full(g, w.kind); full(g, w.feat); full(g, w.season); w.prices.forEach(p => full(g, p.name)); full(g, w.parking); arr(g, w.pros); full(g, w.tips); });
})();
const PK = GJ.parking;
(function () {
  const g = 'parking';
  full(g, PK.common.baseFee); arr(g, PK.common.discount50); full(g, PK.common.height); full(g, PK.common.ev);
  PK.common.sources.forEach(s => full(g, s.label));
  PK.areas.forEach(a => name(g, a));
  PK.freeAtSites.forEach(f => { name(g, f.name); auto(g, f.detail); });
  PK.lots.forEach(l => { name(g, l.name); auto(g, l.feeLabel); auto(g, l.hours); full(g, l.fee); auto(g, l.pay); auto(g, l.height); auto(g, l.evEntry); auto(g, l.evCharger); arr(g, l.near, auto); arr(g, l.pros); full(g, l.note); });
})();
const C = GJ.courses;
arr('courses', C.basics);
// 차트에 쓰는 이름: 권역·대표 장소(코스), 놀이기구(경주월드)
(C.zones || []).forEach(z => { name('courses', z.name); (z.spots || []).forEach(s => name('courses', s)); });
K.rides.forEach(r => name('world', r.name));
C.plans.forEach(p => { const g = 'courses'; full(g, p.label); full(g, p.title); full(g, p.who); full(g, p.budget); full(g, p.stay); p.days.forEach(d => { full(g, d.title); d.stops.forEach(s => { full(g, s.t); full(g, s.name); full(g, s.note); }); }); arr(g, p.tips); });
// 조사 기준 페이지의 출처 목록 (app.js 안에 있는 문구)
['경주시시설관리공단 — 공영주차장·사적지 운영 안내', '경주문화관광 — 입장료, 축제, 포토스팟, 꽃달력', '경주월드 공식 누리집 — 요금·운영시간·교통', '경주APEC기념공원 공식 누리집 — 이용 요금', '카카오맵 — 장소 정보, 평점, 길찾기 랭킹', '구글 지도 — 평점·리뷰 수', '여기어때 · 아고다 · 에어비앤비 · 삼삼엠투 — 숙소 평점·가격', '유튜브 — 방송·먹방 영상 제목과 설명', '경북매일 · 쿠키뉴스 · 뉴시스 · 문화일보 등 2026년 보도'].forEach(s => full('courses', s));

// 메뉴 이름, 영상 출연자·채널, 출처 표기
H.categories.forEach(c => c.items.forEach(p => (p.menu || []).forEach(m => full('menu', m[0]))));
F.places.forEach(p => (p.menu || []).forEach(m => full('menu', m[0])));
Object.values(M.byKid).flat().concat(Object.values(M.byCategory).flat(), M.videos).forEach(m => full('misc', m.who));
E.items.forEach(e => full('misc', e.src));
PK.lots.forEach(l => full('misc', l.src));


/* ── 판정 ── */
const LANGS = ['en', 'ja', 'zh'];
const miss = { en: [], ja: [], zh: [] }, romanized = { en: 0, ja: 0, zh: 0 };
entries.forEach(e => {
  I.set('ja'); const dictOk = !HAN.test(I.auto(e.s));          // 용어 사전만으로 바뀌는 문구(영업시간 등)
  LANGS.forEach(l => {
    I.set(l);
    if (e.kind === 'name') { if (!I.hasName(e.s)) romanized[l]++; return; }
    if (!I.tx(e.s) && !dictOk) miss[l].push(e);
  });
});
LANGS.forEach(l => console.log(l, '번역 누락', miss[l].length, '건 · 이름 로마자 대체', romanized[l], '건'));
if (miss[show]) miss[show].forEach(e => console.log('[' + e.group + '] ' + e.s));
process.exitCode = LANGS.some(l => miss[l].length) ? 1 : 0;
