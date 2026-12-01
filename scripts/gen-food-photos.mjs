// 식당 대표 메뉴 AI 이미지 생성기
// 가게 사진은 저작권 때문에 쓰지 않고, 가게 이름·분류·대표 메뉴 글만으로 음식 사진을 새로 만듭니다.
// 화면에는 "AI 생성 예시"로 표시합니다.
//
// 사용법 (PowerShell):
//   $env:GEMINI_API_KEY = "..."     # 나노바나나(Gemini 이미지) — 둘 중 하나만 있으면 됩니다
//   $env:OPENAI_API_KEY = "..."     # GPT 이미지
//   node scripts/gen-food-photos.mjs --limit 3          # 시험으로 3곳만
//   node scripts/gen-food-photos.mjs                    # 전체 (이미 만든 곳은 건너뜀)
//   node scripts/gen-food-photos.mjs --only 8014452,622705005 --force   # 특정 가게 다시 만들기
// 옵션: --provider gemini|openai, --delay 초(기본 6)
// 환경 변수: GEMINI_IMAGE_MODEL(기본 gemini-2.5-flash-image), OPENAI_IMAGE_MODEL(기본 gpt-image-1)
//
// 결과: assets/ai/<kid>.webp, data/ai-photos.js (GJ.photos.ai[kid])

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'assets', 'ai');
const OUT_JS = path.join(ROOT, 'data', 'ai-photos.js');
const HW_FOOD = new Set(['meal', 'bunsik', 'cafe', 'dessert', 'snack', 'izakaya', 'bar']);

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i < 0 ? d : (args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true); };
const LIMIT = Number(opt('limit', 0)) || Infinity;
const ONLY = opt('only', '') ? String(opt('only')).split(',').map(s => s.trim()) : null;
const FORCE = !!opt('force', false);
const DELAY = Number(opt('delay', 6)) * 1000;
const PROVIDER = opt('provider', process.env.GEMINI_API_KEY ? 'gemini' : process.env.OPENAI_API_KEY ? 'openai' : '');

const DRY = !!opt('dry', false);   // --dry: 키 없이 대상·프롬프트만 출력
const PROMPTS = !!opt('prompts', false);   // --prompts: Gemini 앱에서 직접 만들 때 쓸 프롬프트 파일(ai-prompts.md) 작성
const IMPORT = !!opt('import', false);     // --import: assets/ai/inbox/에 넣은 이미지를 webp로 바꿔 사이트에 반영
if (!PROVIDER && !DRY && !PROMPTS && !IMPORT) { console.error('GEMINI_API_KEY 또는 OPENAI_API_KEY 환경 변수를 먼저 설정하세요.'); process.exit(1); }

// ── 데이터 읽기 ──
const ctx = { window: {}, console };
ctx.window.GJ = {}; ctx.GJ = ctx.window.GJ;
vm.createContext(ctx);
for (const f of ['food.js', 'hwangridan.js', 'stays.js', 'parking.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, 'data', f), 'utf8'), ctx);
const GJ = ctx.GJ;

// places: 키 → { p: 원본, kind: 'food' | 'spot' | 'stay' }
// 키는 맛집·황리단길 가게는 카카오 kid, 숙소는 's:' + id
const places = new Map();
function walk(x, kind) {
  if (Array.isArray(x)) return x.forEach(v => walk(v, kind));
  if (!x || typeof x !== 'object') return;
  if (x.kid && x.name && Array.isArray(x.menu)) places.set(String(x.kid), { p: x, kind: kind === 'food' && !x.menu.length && !x.sub ? 'spot' : kind });
  for (const v of Object.values(x)) if (v && typeof v === 'object') walk(v, kind);
}
walk(GJ.food, 'food');
for (const c of (GJ.hwangridan.cats || GJ.hwangridan.categories || [])) walk(c.items, HW_FOOD.has(c.id) ? 'food' : 'spot');
for (const s of (GJ.stays?.items || [])) places.set('s:' + s.id, { p: s, kind: 'stay' });
for (const k of (GJ.parking?.lots || [])) places.set('k:' + k.id, { p: k, kind: 'park' });

// ── 프롬프트 ──
const NO = 'No text, no signage, no logos, no watermarks, no people, no faces, no hands.';
function promptFor({ p, kind }) {
  if (kind === 'stay') return [
    `Professional interior photograph of a guest room at a ${p.cls || p.type} in ${p.area}, Gyeongju, South Korea.`,
    p.feat ? `Context: ${p.feat}` : '',
    /한옥/.test(p.cls + p.name + (p.feat || '')) ? 'Traditional hanok room: wooden beams, hanji paper doors, ondol floor bedding, warm lighting.' : 'Clean, bright, tastefully made bed, soft daylight from the window.',
    'Wide-angle hotel listing photo, realistic, magazine quality.', NO,
  ].filter(Boolean).join(' ');
  if (kind === 'park') return [
    `Realistic photograph of a ${/지하/.test(p.height + p.name) ? 'underground' : /타워|기계/.test(p.height + p.name) ? 'multi-storey' : 'open-air surface'} public car park` + (p.spaces ? ` with about ${p.spaces} spaces` : '') + ` in ${p.area}, Gyeongju, South Korea.`,
    /황리단|대릉원|불국사|남산|동궁|교촌|첨성/.test(p.area + p.name) ? 'Low traditional hanok roofs and green hills in the distance.' : /동해|감포|해변|양남/.test(p.area + p.name) ? 'Near the East Sea coast.' : /보문/.test(p.area) ? 'Resort area with lake-side trees.' : '',
    'Neatly painted parking lines, a few parked cars, daytime, eye-level view from the entrance, realistic, natural colours.',
    'No readable text, no licence plates, no logos, no watermarks, no people.',
  ].filter(Boolean).join(' ');
  if (kind === 'spot') return [
    `Professional interior photograph of a ${p.sub} shop in a renovated hanok on Hwangnidan-gil, Gyeongju, South Korea.`,
    p.feat ? `Context: ${p.feat}` : '',
    'Show the shop\'s goods or setup in detail, warm natural light, realistic, magazine quality.', NO,
  ].filter(Boolean).join(' ');
  const dishes = p.menu.slice(0, 2).map(m => m[0]).filter(Boolean);
  const main = dishes[0] || p.sub;
  const side = dishes[1] ? `, with a smaller serving of ${dishes[1]} in the background` : '';
  return [
    `Professional, appetizing food photograph of "${main}" (${p.sub}), the signature dish of a restaurant in Gyeongju, South Korea${side}.`,
    p.feat ? `Context: ${p.feat}` : '',
    'Realistic restaurant plating in tableware that suits this cuisine, 45-degree angle, close-up so the food fills most of the frame,',
    'soft natural window light, shallow depth of field, rich true-to-life colours, magazine quality.',
    'No scenery or buildings.', NO,
  ].filter(Boolean).join(' ');
}

// ── 생성 ──
// 나노바나나 최신(2.1) → 없으면 Nano Banana 2(3.1 Flash Image)로 내려갑니다.
let GEMINI_MODELS = process.env.GEMINI_IMAGE_MODEL ? [process.env.GEMINI_IMAGE_MODEL] : ['gemini-nano-banana-2.1', 'gemini-3.1-flash-image'];
async function genGemini(prompt) {
  try { return await genGeminiWith(GEMINI_MODELS[0], prompt); }
  catch (e) {
    if (GEMINI_MODELS.length > 1 && /\b404\b|not found|not supported/i.test(e.message)) {
      console.log(`모델 ${GEMINI_MODELS[0]} 사용 불가 → ${GEMINI_MODELS[1]}`);
      GEMINI_MODELS = GEMINI_MODELS.slice(1);
      return genGemini(prompt);
    }
    throw e;
  }
}
async function genGeminiWith(model, prompt) {
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: '4:3' } },
    }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(`${r.status} ${j.error?.message || JSON.stringify(j).slice(0, 300)}`);
  const part = j.candidates?.[0]?.content?.parts?.find(x => x.inlineData?.data);
  if (!part) throw new Error('이미지 없음: ' + JSON.stringify(j).slice(0, 300));
  return Buffer.from(part.inlineData.data, 'base64');
}
async function genOpenAI(prompt) {
  const model = process.env.OPENAI_IMAGE_MODEL || 'gpt-image-1';
  const r = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + process.env.OPENAI_API_KEY },
    body: JSON.stringify({ model, prompt, size: '1536x1024', quality: 'medium', n: 1 }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(`${r.status} ${j.error?.message || JSON.stringify(j).slice(0, 300)}`);
  return Buffer.from(j.data[0].b64_json, 'base64');
}
const gen = PROVIDER === 'openai' ? genOpenAI : genGemini;

// ── 결과 목록 ──
function loadIndex() {
  if (!fs.existsSync(OUT_JS)) return {};
  const c = { GJ: { photos: {} } }; c.window = c; vm.createContext(c);
  vm.runInContext(fs.readFileSync(OUT_JS, 'utf8'), c);
  return { ...(c.GJ.photos.ai || {}) };
}
function saveIndex(idx) {
  const body = JSON.stringify(idx, null, 1);
  fs.writeFileSync(OUT_JS, `/* AI 생성 메뉴 이미지 (scripts/gen-food-photos.mjs가 만듭니다)\n * 가게 사진이 아니라 대표 메뉴 글만으로 만든 예시 이미지입니다. 화면에 "AI 생성 예시"로 표시합니다.\n * kid → { u: 파일, m: 메뉴, by: 생성 모델 }\n */\nGJ.photos = GJ.photos || { own: {}, list: {} };\nGJ.photos.ai = ${body};\n`);
}

const sleep = ms => new Promise(r => setTimeout(r, ms));
fs.mkdirSync(OUT_DIR, { recursive: true });
const idx = loadIndex();
let todo = [...places.entries()].filter(([kid]) => (!ONLY || ONLY.includes(kid)) && (FORCE || !fs.existsSync(path.join(OUT_DIR, kid.replace(':', '_') + '.webp'))));
todo = todo.slice(0, LIMIT);
console.log(`${PROVIDER} · 대상 ${todo.length}곳 (전체 ${places.size}곳)`);

const KIND_KO = { food: '맛집', spot: '황리단길 가게', stay: '숙소' };
if (PROMPTS) {
  const all = [...places.entries()];
  let md = '# Gemini 앱용 이미지 프롬프트\n\n';
  md += '1. Gemini 앱(gemini.google.com)에서 이미지 만들기(나노바나나)를 고릅니다.\n';
  md += '2. 각 항목의 프롬프트를 그대로 붙여 넣습니다.\n';
  md += '3. 마음에 드는 이미지를 내려받아 **파일 이름**을 항목에 적힌 이름으로 바꿉니다(확장자 png·jpg·webp 모두 됨).\n';
  md += '4. `assets/ai/inbox/` 폴더에 넣습니다. 몇 장씩 넣어도 됩니다.\n';
  md += '5. 넣은 뒤 Claude에게 "가져와"라고 하면 webp로 바꿔 사이트에 반영합니다.\n\n';
  md += `전체 ${all.length}곳 (맛집 ${all.filter(x => x[1].kind === 'food').length} · 황리단길 가게 ${all.filter(x => x[1].kind === 'spot').length} · 숙소 ${all.filter(x => x[1].kind === 'stay').length}). 이미 만든 곳은 ✅로 표시됩니다.\n`;
  for (const kind of ['food', 'spot', 'stay']) {
    md += `\n## ${KIND_KO[kind]}\n`;
    let i = 0;
    for (const [k, it] of all.filter(x => x[1].kind === kind)) {
      const file = k.replace(':', '_');
      const done = fs.existsSync(path.join(OUT_DIR, file + '.webp')) ? ' ✅' : '';
      md += `\n### ${++i}. ${it.p.name}${done}\n파일 이름: \`${file}\`\n\n\`\`\`\n${promptFor(it)} Landscape 4:3 aspect ratio.\n\`\`\`\n`;
    }
  }
  fs.writeFileSync(path.join(ROOT, 'ai-prompts.md'), md);
  fs.mkdirSync(path.join(OUT_DIR, 'inbox'), { recursive: true });
  console.log('ai-prompts.md 작성: ' + all.length + '곳');
  process.exit(0);
}
if (IMPORT) {
  const inbox = path.join(OUT_DIR, 'inbox');
  const idx = loadIndex();
  let n = 0;
  for (const f of fs.existsSync(inbox) ? fs.readdirSync(inbox) : []) {
    const m = f.match(/^(.+?)\.(png|jpe?g|webp)$/i);
    if (!m) continue;
    const key = /^s_/.test(m[1]) ? 's:' + m[1].slice(2) : m[1];
    const it = places.get(key);
    if (!it) { console.log('모르는 파일 이름(건너뜀): ' + f); continue; }
    const file = key.replace(':', '_');
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(inbox, f), '-vf', "crop='min(iw,ih*4/3)':'min(ih,iw*3/4)',scale='min(960,iw)':-2", '-c:v', 'libwebp', '-quality', '80', path.join(OUT_DIR, file + '.webp')]);
    fs.unlinkSync(path.join(inbox, f));
    idx[key] = { u: `assets/ai/${file}.webp`, m: it.kind === 'food' ? ((it.p.menu[0] && it.p.menu[0][0]) || it.p.sub) : '', by: 'Gemini app' };
    n++; console.log('OK  ' + it.p.name);
  }
  saveIndex(idx);
  console.log(`가져옴: ${n}장 · 전체 ${Object.keys(idx).length}/${places.size}곳`);
  process.exit(0);
}
if (DRY) {
  const n = { food: 0, spot: 0, stay: 0, park: 0 };
  for (const [, it] of todo) n[it.kind]++;
  console.log(n);
  for (const [k, it] of todo.slice(0, 3)) console.log(k, it.p.name, '\n ', promptFor(it));
  process.exit(0);
}
let ok = 0, fail = 0;
for (const [kid, item] of todo) {
  const p = item.p, prompt = promptFor(item);
  try {
    const buf = await gen(prompt);
    const tmp = path.join(OUT_DIR, kid + '.tmp');
    fs.writeFileSync(tmp, buf);
    const file = kid.replace(':', '_');
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', tmp, '-vf', "scale='min(960,iw)':-2", '-c:v', 'libwebp', '-quality', '80', path.join(OUT_DIR, file + '.webp')]);
    fs.unlinkSync(tmp);
    idx[kid] = { u: `assets/ai/${file}.webp`, m: item.kind === 'food' ? ((p.menu[0] && p.menu[0][0]) || p.sub) : '', by: PROVIDER === 'openai' ? (process.env.OPENAI_IMAGE_MODEL || 'gpt-image-1') : GEMINI_MODELS[0] };
    saveIndex(idx);
    ok++; console.log(`OK  ${p.name}${idx[kid].m ? ' — ' + idx[kid].m : ''}`);
  } catch (e) {
    fail++; console.log(`ERR ${p.name}: ${e.message}`);
    if (/\b(401|402|403)\b/.test(e.message) || /limit: 0\b/.test(e.message)) break;   // 402 = 선결제 크레딧 소진   // 키 오류·무료 등급(한도 0)이면 멈춤
    if (/\b429\b/.test(e.message)) await sleep(60000);
  }
  await sleep(DELAY);
}
console.log(`완료: 성공 ${ok}, 실패 ${fail}`);
