/* 경주 가이드 — 모션
 * 1) 스크롤 등장: 화면에 들어오는 블록이 아래에서 떠오릅니다. 여러 개가 함께 들어오면 차례로 나옵니다.
 * 2) 숫자 카운트업: data-count가 붙은 숫자가 0에서 올라갑니다.
 * 3) 히어로 패럴랙스: 스크롤에 따라 사진이 천천히 밀리고 문구가 옅어집니다.
 * 4) '경주의 하루': 화면에 고정된 무대에서 스크롤에 맞춰 시계가 돌고 장면이 바뀝니다.
 *
 * 움직임 줄이기를 켠 기기와 IntersectionObserver가 없는 브라우저에서는 html에 .motion을 붙이지 않습니다.
 * 그러면 assets/motion.css의 '숨긴 채 시작' 규칙이 적용되지 않아 모든 내용이 처음부터 보이고 움직이지 않습니다.
 */
window.GJ = window.GJ || {};

GJ.motion = (function () {
  'use strict';
  var html = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var on = ('IntersectionObserver' in window) && !(mq && mq.matches);
  if (on) html.classList.add('motion');

  // 스크롤 등장 대상. 겹쳐 있으면 바깥 블록 하나만 움직입니다.
  var RV = ['.sec-head', '.card', '.row-card', '.tile', '.table-wrap', '.chart', '.plan > .eyebrow', '.plan > .h2', '.plan-meta', '.day',
    '.kv > div', '.filter', '.chips', '.empty', '.prose > *', '.bullets', '.video-list', '.plat', '.ring-legend'].join(',');
  var SKIP = '.hero, .phero, .story, .gnav, .lnav, .foot, .map, .sheet';

  var io = null, cio = null;     // 등장용·카운트업용 관찰자
  var frames = [];               // 스크롤할 때마다 부르는 함수
  var timers = [];
  var raf = 0;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  function makeObservers() {
    io = new IntersectionObserver(function (entries) {
      var k = 0;
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var n = e.target, d = Math.min(k++, 6);
        io.unobserve(n);
        n.style.setProperty('--i', d);
        n.classList.add('in');
        // 등장이 끝나면 표시용 클래스를 걷어 내 원래 호버 전환 등이 그대로 동작하게 합니다.
        timers.push(setTimeout(function () { n.classList.remove('rv', 'in'); n.style.removeProperty('--i'); }, 2800 + d * 90));
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.05 });
    cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        cio.unobserve(e.target);
        countUp(e.target);
      });
    }, { threshold: 0.4 });
  }
  if (on) makeObservers();

  /* ── 숫자 카운트업 ── */
  function countUp(n) {
    var to = parseFloat(n.getAttribute('data-count')) || 0;
    var pre = n.getAttribute('data-pre') || '', suf = n.getAttribute('data-suf') || '';
    var dur = 1000 + Math.min(800, Math.log(Math.abs(to) + 1) * 95), t0 = 0;
    function step(t) {
      if (!t0) t0 = t;
      var p = clamp((t - t0) / dur, 0, 1);
      if (p >= 1 || !n.isConnected) { n.textContent = n.__fin; n.style.minWidth = ''; return; }
      n.textContent = pre + Math.round(to * (1 - Math.pow(1 - p, 4))).toLocaleString('en-US') + suf;
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function prepCounts(el, instant) {
    [].forEach.call(el.querySelectorAll('[data-count]'), function (n) {
      if (n.__fin != null) return;
      n.__fin = n.textContent;                       // 끝났을 때 되돌릴 원래 표기
      if (!on || instant) return;
      var w = n.getBoundingClientRect().width;       // 숫자가 바뀌는 동안 옆 글자가 밀리지 않게 자리 고정
      if (w) n.style.minWidth = Math.ceil(w) + 'px';
      n.textContent = (n.getAttribute('data-pre') || '') + '0' + (n.getAttribute('data-suf') || '');
      cio.observe(n);
    });
  }

  /* ── 스크롤 등장 ── */
  function scan(el, opt) {
    if (!el) return;
    var instant = !!(opt && opt.instant);
    prepCounts(el, instant);
    if (!on) return;
    var list = [].slice.call(el.querySelectorAll(RV));
    if (el.matches && el.matches(RV)) list.unshift(el);
    list.forEach(function (n) {
      if (n.__rv) return;
      if (n.closest(SKIP)) return;
      if (n.parentElement && n.parentElement.closest('.rv')) return;
      n.__rv = 1;
      if (instant) return;                           // 언어만 바꿀 때는 다시 숨기지 않습니다.
      n.classList.add('rv');
      io.observe(n);
    });
  }

  /* ── 스크롤 연동 ── */
  function tick() {
    raf = 0;
    var y = window.pageYOffset || 0;
    for (var i = 0; i < frames.length; i++) frames[i](y);
  }
  function onScroll() { if (!raf && frames.length) raf = requestAnimationFrame(tick); }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  function initHero(hero) {
    frames.push(function (y) {
      var h = hero.offsetHeight || 1;
      if (y > h + 80) return;
      hero.style.setProperty('--p', clamp(y / h, 0, 1).toFixed(3));
    });
  }

  function initStory(sec) {
    var stage = sec.querySelector('.story-stage');
    var scenes = [].slice.call(sec.querySelectorAll('.scene'));
    var clock = sec.querySelector('.story-clock');
    var ticks = [].slice.call(sec.querySelectorAll('.story-tick'));
    var n = scenes.length, cur = -1;
    if (!stage || n < 2) return;
    var times = scenes.map(function (s) { return parseFloat(s.getAttribute('data-t')) || 0; });
    sec.classList.add('live');
    frames.push(function () {
      var span = sec.offsetHeight - stage.offsetHeight;
      // sticky 무대가 구간 안에서 내려온 비율 (두 상자의 실제 위치 차이로 계산)
      var p = span > 0 ? clamp((stage.getBoundingClientRect().top - sec.getBoundingClientRect().top) / span, 0, 1) : 0;
      var f = p * n, i = Math.min(n - 1, Math.floor(f)), local = f - i;
      if (i !== cur) {
        cur = i;
        scenes.forEach(function (s, k) { s.classList.toggle('on', k === i); });
        ticks.forEach(function (t, k) { t.classList.toggle('on', k <= i); });
      }
      // 시계: 장면 앞 60%는 그 시각에 머물고, 뒤 40% 동안 다음 장면 시각으로 넘어갑니다.
      var t = times[i];
      if (i < n - 1 && local > 0.6) {
        var q = (local - 0.6) / 0.4;
        q = q * q * (3 - 2 * q);
        t = times[i] + (times[i + 1] - times[i]) * q;
      }
      var hh = Math.floor(t), mm = Math.round((t - hh) * 12) * 5;       // 5분 단위
      if (mm === 60) { hh += 1; mm = 0; }
      var txt = (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
      if (clock && clock.textContent !== txt) clock.textContent = txt;
      sec.style.setProperty('--sp', p.toFixed(4));
    });
  }

  /** 화면을 새로 그린 뒤 한 번: 히어로·스크롤 장면을 연결합니다. */
  function page(root) {
    if (!on || !root) return;
    var hero = root.querySelector('.hero, .phero.photo');
    if (hero) initHero(hero);
    var story = root.querySelector('.story');
    if (story) initStory(story);
    tick();
  }

  /** 화면을 새로 그리기 전에: 이전 화면의 관찰자·타이머를 정리합니다. */
  function reset() {
    frames = [];
    timers.forEach(clearTimeout); timers = [];
    if (io) { io.disconnect(); cio.disconnect(); }
    if (on) makeObservers();
  }

  // 사용 중에 '움직임 줄이기'를 켜면 즉시 멈추고 숨겨 둔 것을 모두 보여 줍니다.
  if (mq) {
    var onPref = function () {
      if (!mq.matches || !on) return;
      on = false; frames = [];
      html.classList.remove('motion');
      [].forEach.call(document.querySelectorAll('.rv'), function (n) { n.classList.remove('rv', 'in'); });
      [].forEach.call(document.querySelectorAll('[data-count]'), function (n) { if (n.__fin != null) n.textContent = n.__fin; });
      [].forEach.call(document.querySelectorAll('.story.live'), function (n) { n.classList.remove('live'); });
    };
    if (mq.addEventListener) mq.addEventListener('change', onPref); else if (mq.addListener) mq.addListener(onPref);
  }

  return {
    get on() { return on; },
    scan: scan,
    page: page,
    reset: reset
  };
})();
