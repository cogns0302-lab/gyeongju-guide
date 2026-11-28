/* 다국어 엔진 (한국어·English·日本語·中文)
 * - ui(key): 화면 문구
 * - tx(str): 한국어 원문 → 번역문 (data/tr-*.js에 등록된 문장)
 * - auto(str): 영업시간·주차·태그처럼 틀이 정해진 문구를 용어 사전으로 변환
 * - name(str): 고유명사. 등록된 이름이 없으면 로마자 표기로 바꿉니다.
 * - load(lang, cb): 장소·안내문 번역 묶음(data/i18n/en.js, ja.js, zh.js)을 필요할 때만 불러옵니다.
 */
window.GJ = window.GJ || {};

GJ.i18n = (function () {
  'use strict';
  var LANGS = ['ko', 'en', 'ja', 'zh'];
  var IDX = { ko: 0, en: 1, ja: 2, zh: 3 };
  var LABEL = { ko: '한국어', en: 'English', ja: '日本語', zh: '中文' };
  var HTML_LANG = { ko: 'ko', en: 'en', ja: 'ja', zh: 'zh-Hans' };
  var lang = 'ko';

  var uiRows = {};          // key -> [ko, en, ja, zh]
  var strRows = new Map();  // ko -> [ko, en, ja, zh]
  var nameRows = new Map(); // ko -> [ko, en, ja, zh]
  var termRows = [];        // [ko(string|RegExp), en, ja, zh]
  var termsSorted = false;
  var loaded = {};          // 언어 -> 번역 묶음을 불러왔는지
  var pending = {};         // 언어 -> 불러오는 동안 기다리는 콜백

  var DAY = {
    en: { '월': 'Mon', '화': 'Tue', '수': 'Wed', '목': 'Thu', '금': 'Fri', '토': 'Sat', '일': 'Sun' },
    ja: { '월': '月', '화': '火', '수': '水', '목': '木', '금': '金', '토': '土', '일': '日' },
    zh: { '월': '周一', '화': '周二', '수': '周三', '목': '周四', '금': '周五', '토': '周六', '일': '周日' }
  };

  /* ── 로마자 표기 (국어의 로마자 표기법 기반, 간이) ── */
  var INI = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h'];
  var MED = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'];
  var FIN = ['', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'k', 'm', 'l', 'l', 'l', 'p', 'l', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't', 'p', 't'];
  // 받침이 뒤 모음으로 넘어갈 때의 소리
  var LINK = { 1: 'g', 2: 'kk', 4: 'n', 7: 'd', 8: 'r', 16: 'm', 17: 'b', 19: 's', 20: 'ss', 22: 'j', 23: 'ch', 24: 'k', 25: 't', 26: 'p', 27: '' };
  function roman(word) {
    var out = '';
    var chars = Array.from(word);
    for (var i = 0; i < chars.length; i++) {
      var code = chars[i].charCodeAt(0) - 0xAC00;
      if (code < 0 || code > 11171) { out += chars[i]; continue; }
      var ini = Math.floor(code / 588), med = Math.floor((code % 588) / 28), fin = code % 28;
      var next = chars[i + 1] ? chars[i + 1].charCodeAt(0) - 0xAC00 : -1;
      var nextIni = (next >= 0 && next <= 11171) ? Math.floor(next / 588) : -1;
      var f = FIN[fin];
      if (fin && nextIni === 11 && LINK[fin] !== undefined) f = LINK[fin];       // 연음
      else if (fin === 8 && nextIni === 5) f = 'l';                               // ㄹㄹ → ll
      var o = INI[ini];
      if (ini === 5 && i > 0) {
        var prev = chars[i - 1].charCodeAt(0) - 0xAC00;
        if (prev >= 0 && prev <= 11171 && prev % 28 === 8) o = 'l';
      }
      out += o + MED[med] + f;
    }
    return out;
  }
  function romanWords(s) {
    return String(s).replace(/[가-힣]+/g, function (m) { var r = roman(m); return r.charAt(0).toUpperCase() + r.slice(1); });
  }

  function sortTerms() {
    if (termsSorted) return;
    termRows.sort(function (a, b) {
      var ar = a[0] instanceof RegExp, br = b[0] instanceof RegExp;
      if (ar !== br) return ar ? -1 : 1;       // 정규식 먼저
      if (ar) return 0;
      return b[0].length - a[0].length;        // 긴 용어 먼저
    });
    termsSorted = true;
  }

  function fmtDays(d) {
    var map = DAY[lang];
    var sep = lang === 'en' ? '–' : '~';
    return d.replace(/[월화수목금토일]/g, function (c) { return map[c]; }).replace(/~/g, sep).replace(/·/g, lang === 'en' ? ', ' : '·');
  }

  function auto(s, opt) {
    if (s == null || s === '' || lang === 'ko') return s;
    var i = IDX[lang];
    var exact = strRows.get(s);
    if (exact && exact[i]) return exact[i];
    sortTerms();
    var out = String(s);
    // 요일 + 휴무
    out = out.replace(/([월화수목금토일](?:[~·][월화수목금토일])*) 휴무/g, function (m, d) {
      var dd = fmtDays(d);
      return lang === 'en' ? 'Closed ' + dd : lang === 'ja' ? dd + '定休' : dd + '休息';
    });
    // 요일 표현
    out = out.replace(/(^|[\s(\/·:])([월화수목금토일](?:[~·][월화수목금토일])*)(?=$|[\s),\/·:])/g, function (m, pre, d) { return pre + fmtDays(d); });
    // 용어 사전
    for (var t = 0; t < termRows.length; t++) {
      var row = termRows[t], k = row[0], v = row[i];
      if (v == null) continue;
      if (k instanceof RegExp) out = out.replace(k, v);
      else if (out.indexOf(k) !== -1) out = out.split(k).join(v);
    }
    // 시간 구간 물결표
    if (lang === 'en') out = out.replace(/(\d{1,2}:\d{2})~(\d{1,2}:\d{2})/g, '$1–$2').replace(/~(\d{1,2}:\d{2})/g, 'until $1');
    // 남은 한글: 고유명사로 보고 로마자 표기 (영어), 일본어·중국어는 이름일 때만
    if (lang === 'en' || (opt && opt.roman)) out = romanWords(out);
    return out.replace(/\s{2,}/g, ' ').trim();
  }

  return {
    LANGS: LANGS, LABEL: LABEL,
    get lang() { return lang; },
    set: function (l) {
      if (LANGS.indexOf(l) === -1) l = 'ko';
      lang = l;
      document.documentElement.lang = HTML_LANG[l];
      try { localStorage.setItem('gj-lang', l); } catch (e) { /* 저장 불가 환경 무시 */ }
    },
    detect: function () {
      var saved = null;
      try { saved = localStorage.getItem('gj-lang'); } catch (e) { saved = null; }
      if (saved && LANGS.indexOf(saved) !== -1) return saved;
      var n = (navigator.language || 'ko').toLowerCase();
      if (n.indexOf('ko') === 0) return 'ko';
      if (n.indexOf('ja') === 0) return 'ja';
      if (n.indexOf('zh') === 0) return 'zh';
      return 'en';
    },
    addUI: function (rows) { for (var k in rows) uiRows[k] = rows[k]; },
    addStr: function (rows) { rows.forEach(function (r) { strRows.set(r[0], r); }); },
    addNames: function (rows) { rows.forEach(function (r) { nameRows.set(r[0], r); }); },
    addTerms: function (rows) { termRows = termRows.concat(rows); termsSorted = false; },
    /** 언어별 번역 묶음 등록 (data/i18n/<언어>.js): { str: [[한국어, 번역]], names: [[한국어, 번역]] } */
    addPack: function (l, pack) {
      var i = IDX[l];
      if (!i) return;
      (pack.str || []).forEach(function (r) {
        var row = strRows.get(r[0]);
        if (!row) { row = [r[0]]; strRows.set(r[0], row); }
        row[i] = r[1];
      });
      (pack.names || []).forEach(function (r) {
        var row = nameRows.get(r[0]);
        if (!row) { row = [r[0]]; nameRows.set(r[0], row); }
        if (!row[i]) row[i] = r[1];          // 화면 문구 파일에 등록된 이름이 우선
      });
      loaded[l] = true;
    },
    /** 번역 묶음은 해당 언어를 고를 때만 불러옵니다. 실패해도 cb는 호출됩니다(원문·사전으로 표시). */
    load: function (l, cb) {
      if (l === 'ko' || loaded[l]) { if (cb) cb(); return; }
      if (pending[l]) { pending[l].push(cb); return; }
      pending[l] = [cb];
      var s = document.createElement('script');
      s.src = 'data/i18n/' + l + '.js' + (window.GJ.v ? '?v=' + window.GJ.v : '');
      s.onload = s.onerror = function () {
        var q = pending[l]; pending[l] = null;
        q.forEach(function (f) { if (f) f(); });
      };
      document.head.appendChild(s);
    },
    /** 화면 문구 */
    ui: function (key, vars) {
      var r = uiRows[key];
      var s = r ? (r[IDX[lang]] != null ? r[IDX[lang]] : r[0]) : key;
      if (vars) for (var k in vars) s = s.split('{' + k + '}').join(vars[k]);
      return s;
    },
    /** 등록된 번역문. 없으면 null */
    tx: function (s) {
      if (s == null || s === '') return s;
      if (lang === 'ko') return s;
      var r = strRows.get(s);
      return (r && r[IDX[lang]]) ? r[IDX[lang]] : null;
    },
    /** 번역문 → 없으면 용어 사전 변환 */
    auto: auto,
    /** 번역문이 있으면 번역문, 없으면 원문 그대로 */
    txOr: function (s) {
      if (lang === 'ko' || s == null) return s;
      var r = strRows.get(s);
      return (r && r[IDX[lang]]) ? r[IDX[lang]] : s;
    },
    /** 고유명사 */
    name: function (s) {
      if (s == null || lang === 'ko') return s;
      var r = nameRows.get(s);
      if (r && r[IDX[lang]]) return r[IDX[lang]];
      return auto(s, { roman: true });
    },
    hasName: function (s) { var r = nameRows.get(s); return !!(r && r[IDX[lang]]); },
    roman: romanWords,
    /** 금액 */
    won: function (n) {
      if (n == null || n === '') return '';
      var v = Number(n).toLocaleString('en-US');
      return lang === 'ko' ? v + '원' : lang === 'ja' ? v + 'ウォン' : lang === 'zh' ? v + '韩元' : '₩' + v;
    },
    /** 숫자 */
    num: function (n) { return n == null ? '' : Number(n).toLocaleString('en-US'); }
  };
})();
