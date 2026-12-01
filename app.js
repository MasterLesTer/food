'use strict';

/* ================= constants ================= */
const KEY = 'food.v1';
const APP_URL = 'https://masterlester.github.io/food/';
const TYPES = { breakfast: 'Завтрак', lunch: 'Обед', dinner: 'Ужин', snack: 'Перекус' };
const GOALS = {
  gain: { l: 'Набрать вес', d: 0.12, p: 1.8, f: 1.0 },
  keep: { l: 'Поддерживать вес', d: 0, p: 1.6, f: 1.0 },
  dry:  { l: 'Подсушиться', d: -0.15, p: 2.2, f: 0.9 },
  lose: { l: 'Похудеть', d: -0.2, p: 2.0, f: 0.8 },
};
const ACT = [
  [1.2, 'Минимальная — сидячая работа, без спорта'],
  [1.375, 'Лёгкая — 1–3 тренировки в неделю'],
  [1.55, 'Средняя — 3–5 тренировок в неделю'],
  [1.725, 'Высокая — 6–7 тренировок в неделю'],
  [1.9, 'Очень высокая — физическая работа и спорт'],
];
const MONTHS_G = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const MONTHS_S = ['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек'];
const WD = ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];
const WD_FULL = ['Понедельник','Вторник','Среда','Четверг','Пятница','Суббота','Воскресенье'];
const IC = {
  check: '<polyline points="20 6 9 17 4 12"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  minus: '<line x1="5" y1="12" x2="19" y2="12"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  left: '<polyline points="15 18 9 12 15 6"/>',
  right: '<polyline points="9 18 15 12 9 6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  week: '<rect x="3" y="4.5" width="18" height="17" rx="2.5"/><line x1="16" y1="2.5" x2="16" y2="6.5"/><line x1="8" y1="2.5" x2="8" y2="6.5"/><line x1="3" y1="10" x2="21" y2="10"/>',
  bowl: '<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 7.5c0-1 1-1.5 1-2.5M12 7.5c0-1 1-1.5 1-2.5M16 7.5c0-1 1-1.5 1-2.5"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h12l2-8H6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  drop: '<path d="M12 3s7 7.5 7 12a7 7 0 0 1-14 0c0-4.5 7-12 7-12z"/>',
  search: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  shuffle: '<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/>',
  flame: '<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z"/>',
  trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
};
const ic = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

/* ================= helpers ================= */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => iso(new Date());
const addDays = (s, k) => { const d = parse(s); d.setDate(d.getDate() + k); return iso(d); };
const wdi = d => (d.getDay() + 6) % 7;
const wsOf = s => addDays(s, -wdi(parse(s)));
const num = v => { if (v == null || v === '') return null; const x = parseFloat(String(v).replace(',', '.')); return isFinite(x) ? x : null; };
const fn = (x, d = 1) => { const m = 10 ** d; return String(Math.round(x * m) / m).replace('.', ','); };
const R = x => Math.round(x);
const kfmt = x => R(x).toLocaleString('ru-RU');
const norm = s => String(s || '').toLowerCase().replace(/ё/g, 'е').trim();
const short = s => { const d = parse(s); return d.getDate() + ' ' + MONTHS_S[d.getMonth()]; };
function fmtDate(s, wd) { const d = parse(s); const r = d.getDate() + ' ' + MONTHS_G[d.getMonth()]; return wd ? WD_FULL[wdi(d)] + ', ' + r : r; }
const nowHM = () => { const d = new Date(); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };
const hm2min = t => { const [h, m] = String(t || '0:0').split(':').map(Number); return h * 60 + (m || 0); };
function plural(n, f) { const a = n % 10, b = n % 100; return n + ' ' + (a === 1 && b !== 11 ? f[0] : a >= 2 && a <= 4 && (b < 12 || b > 14) ? f[1] : f[2]); }
function rnd(g) { if (g <= 0) return 0; if (g < 30) return Math.round(g); if (g < 200) return Math.round(g / 5) * 5; return Math.round(g / 10) * 10; }
function qty(g, pr) {
  const u = pr && pr.ml ? 'мл' : 'г';
  let s = g >= 1000 ? fn(g / 1000, 2) + (u === 'мл' ? ' л' : ' кг') : R(g) + ' ' + u;
  if (pr && pr.pc && g > 0) { const n = g / pr.pc; s += ` · ~${n < 1.75 ? fn(Math.max(0.5, Math.round(n * 2) / 2)) : R(n)} шт`; }
  return s;
}
function move(arr, i, k) { const j = i + k; if (j < 0 || j >= arr.length) return; [arr[i], arr[j]] = [arr[j], arr[i]]; }
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2600); }

/* ================= data ================= */
function defaults() {
  return {
    v: 1,
    profile: {
      set: false, sex: 'm', age: 25, height: 178, weight: 75, activity: 1.55, goal: 'dry', kcal: null, water: null,
      meals: [
        { id: 'm1', name: 'Завтрак', time: '08:30', share: 25, type: 'breakfast' },
        { id: 'm2', name: 'Перекус', time: '11:30', share: 10, type: 'snack' },
        { id: 'm3', name: 'Обед', time: '14:30', share: 30, type: 'lunch' },
        { id: 'm4', name: 'Перекус', time: '17:30', share: 10, type: 'snack' },
        { id: 'm5', name: 'Ужин', time: '21:00', share: 25, type: 'dinner' },
      ],
    },
    products: [],   // свои продукты: {id, n, c, k, p, f, u, ml, pc}
    dishes: [],     // {id, name, types:[], n, ing:[{pid, g}]}   g — на 1 порцию, сырой вес
    weeks: {},      // {'YYYY-MM-DD'(пн): {items:[{dishId, n}], slots:{0..6:{mealId: dishId}}, cooked:{dishId: g}}}
    log: {},        // {'YYYY-MM-DD': {entries:[{id,time,mealId,name,g,ml,k,p,f,u}], water, mult:{mealId: x}}}
    weights: {},    // {'YYYY-MM-DD': kg}
    shop: {},       // {weekStart: {pid: true}}
  };
}
let db = load();
function load() {
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.v === 1 && d.profile && Array.isArray(d.dishes)) return d; } catch (e) {}
  return defaults();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { toast('Не удалось сохранить данные'); } }

const BASE_MAP = new Map(BASE.map(p => [p.id, p]));
const prod = id => BASE_MAP.get(id) || db.products.find(p => p.id === id);
const allProducts = () => db.products.concat(BASE);
const dishById = id => db.dishes.find(d => d.id === id);
const mealById = id => db.profile.meals.find(m => m.id === id);
const sortedMeals = () => db.profile.meals.slice().sort((a, b) => hm2min(a.time) - hm2min(b.time));

function dishTot(d, s = 1) {
  const t = { g: 0, k: 0, p: 0, f: 0, u: 0 };
  for (const i of d.ing) { const pr = prod(i.pid); if (!pr) continue; const g = i.g * s; t.g += g; t.k += pr.k * g / 100; t.p += pr.p * g / 100; t.f += pr.f * g / 100; t.u += pr.u * g / 100; }
  return t;
}
const sumE = E => E.reduce((a, e) => ({ k: a.k + e.k, p: a.p + e.p, f: a.f + e.f, u: a.u + e.u }), { k: 0, p: 0, f: 0, u: 0 });
const logOf = (s, create) => db.log[s] || (create ? (db.log[s] = { entries: [], water: 0, mult: {} }) : { entries: [], water: 0, mult: {} });
const weekOf = (w, create) => db.weeks[w] || (create ? (db.weeks[w] = { items: [], slots: {}, cooked: {} }) : { items: [], slots: {}, cooked: {} });

/* ================= norms ================= */
function targets() {
  const p = db.profile, G = GOALS[p.goal] || GOALS.keep;
  const bmr = 10 * p.weight + 6.25 * p.height - 5 * p.age + (p.sex === 'm' ? 5 : -161);
  const tdee = bmr * p.activity;
  const auto = Math.round(tdee * (1 + G.d) / 10) * 10;
  const kcal = p.kcal || auto;
  const prot = R(p.weight * G.p), fat = R(p.weight * G.f);
  const carb = Math.max(0, R((kcal - prot * 4 - fat * 9) / 4));
  const water = p.water || Math.round(p.weight * 33 / 100) * 100;
  const low = kcal < bmr || kcal < (p.sex === 'm' ? 1500 : 1200);
  return { bmr: R(bmr), tdee: R(tdee), auto, kcal, p: prot, f: fat, u: carb, water, low, tight: prot * 4 + fat * 9 > kcal };
}

/* ================= portion solver =================
   Для каждого дня подбираем множитель порции s_i для каждого приёма так, чтобы
   сумма за день попала в калории (главное), в Б/Ж/У (желательно), а каждый приём
   был близок к своей доле калорий. Квадратичная задача — решаем покоординатным спуском. */
function solveDay(rows, T) {
  const tot = rows.map(r => dishTot(r.dish));
  const shareSum = rows.reduce((a, r) => a + (+r.m.share || 0), 0) || rows.length;
  const sh = rows.map(r => ((+r.m.share || 0) || shareSum / rows.length) / shareSum);
  const s = rows.map((r, i) => tot[i].k > 0 ? sh[i] * T.kcal / tot[i].k : 1);
  const W = { k: 10, m: 1, s: 0.6 }, MAC = [['p', T.p], ['f', T.f], ['u', T.u]];
  for (let it = 0; it < 60; it++) {
    for (let i = 0; i < rows.length; i++) {
      const t = tot[i]; if (t.k <= 0) continue;
      let a = 0, b = 0;
      const rest = key => rows.reduce((acc, _, j) => j === i ? acc : acc + s[j] * tot[j][key], 0);
      const ck = t.k / T.kcal; a += W.k * ck * ck; b += 2 * W.k * ck * (rest('k') / T.kcal - 1);
      for (const [key, TX] of MAC) { if (TX <= 0) continue; const c = t[key] / TX; a += W.m * c * c; b += 2 * W.m * c * (rest(key) / TX - 1); }
      const cs = t.k / (sh[i] * T.kcal); a += W.s * cs * cs; b += -2 * W.s * cs;
      s[i] = Math.min(4, Math.max(0.25, -b / (2 * a)));
    }
  }
  return s;
}

const planCache = new Map();
function dayPlan(date, noMult) {
  const ck = date + (noMult ? '|b' : '');
  if (planCache.has(ck)) return planCache.get(ck);
  const T = targets(), W = db.weeks[wsOf(date)], di = wdi(parse(date));
  const slots = W?.slots?.[di] || {}, mult = noMult ? {} : (db.log[date]?.mult || {});
  const rows = sortedMeals().map(m => ({ m, dish: dishById(slots[m.id]) || null }));
  const filled = rows.filter(r => r.dish && dishTot(r.dish).k > 0);
  const sc = filled.length ? solveDay(filled, T) : [];
  filled.forEach((r, i) => { r.s = sc[i]; });
  for (const r of rows) {
    r.mult = mult[r.m.id] ?? 1;
    if (!r.dish) { r.items = []; r.k = r.p = r.f = r.u = r.g = 0; continue; }
    const s = (r.s ?? 1) * r.mult;
    r.items = r.dish.ing.map(i => ({ pr: prod(i.pid), g: rnd(i.g * s) })).filter(x => x.pr);
    r.k = r.p = r.f = r.u = r.g = 0;
    for (const x of r.items) { r.g += x.g; r.k += x.pr.k * x.g / 100; r.p += x.pr.p * x.g / 100; r.f += x.pr.f * x.g / 100; r.u += x.pr.u * x.g / 100; }
  }
  const res = { rows, T, has: !!W && Object.values(W.slots || {}).some(o => Object.keys(o).length) };
  planCache.set(ck, res);
  return res;
}

/* Партии готовки на неделю: сколько сырых продуктов нужно на каждое блюдо */
function weekBatches(w) {
  const out = new Map();
  for (let d = 0; d < 7; d++) {
    const date = addDays(w, d);
    for (const r of dayPlan(date, true).rows) {
      if (!r.dish) continue;
      let b = out.get(r.dish.id);
      if (!b) { b = { dish: r.dish, count: 0, days: [], g: 0, ing: new Map() }; out.set(r.dish.id, b); }
      b.count++; if (!b.days.includes(d)) b.days.push(d); b.g += r.g;
      for (const x of r.items) b.ing.set(x.pr.id, (b.ing.get(x.pr.id) || 0) + x.g);
    }
  }
  return out;
}

/* ================= week distribution ================= */
function distribute(w) {
  const W = weekOf(w, true), meals = db.profile.meals;
  W.slots = {}; for (let d = 0; d < 7; d++) W.slots[d] = {};
  const allowed = dish => meals.filter(m => !dish.types.length || dish.types.includes(m.type)).map(m => m.id);
  const its = W.items.map(it => ({ d: dishById(it.dishId), n: it.n })).filter(x => x.d && x.n > 0);
  its.sort((a, b) => allowed(a.d).length - allowed(b.d).length || b.n - a.n);
  let unplaced = 0;
  for (const it of its) {
    const al = sortedMeals().map(m => m.id).filter(id => allowed(it.d).includes(id));
    let best = null;
    for (let st = 0; st < 7; st++) {
      const pl = tryPlace(W.slots, al, st, it.n);
      if (!pl.length) continue;
      const days = pl.map(p => p[0]);
      const load = pl.reduce((a, [d]) => a + Object.keys(W.slots[d]).length, 0);
      const doubles = days.length - new Set(days).size;   // одно блюдо дважды в день — нежелательно
      const sc = pl.length * 100 - (Math.max(...days) - Math.min(...days)) - 3 * load - 12 * doubles;
      if (!best || sc > best.sc) best = { sc, pl };
    }
    if (best) for (const [d, m] of best.pl) W.slots[d][m] = it.d.id;
    unplaced += it.n - (best ? best.pl.length : 0);
  }
  return unplaced;
}
function tryPlace(slots, al, st, n) {
  const pl = [], used = new Set();
  for (let pass = 0; pass < 4 && pl.length < n; pass++) {
    for (let d = st; d < 7 && pl.length < n; d++) {
      if (pass === 0 && pl.some(p => p[0] === d)) continue;
      const free = al.find(m => !slots[d][m] && !used.has(d + '|' + m));
      if (free) { pl.push([d, free]); used.add(d + '|' + free); }
    }
  }
  return pl;
}

/* ================= recalculation after eating ================= */
function recalc(date) {
  planCache.clear();
  const L = logOf(date, true), T = targets();
  const done = new Set(L.entries.map(e => e.mealId).filter(Boolean));
  const left = dayPlan(date).rows.filter(r => r.dish && !done.has(r.m.id) && r.k > 0);
  if (!left.length) return 'Пересчитывать нечего: все приёмы на этот день уже отмечены';
  const rem = T.kcal - sumE(L.entries).k, Rk = left.reduce((a, r) => a + r.k, 0);
  const f = Math.max(0, rem) / Rk;
  L.mult = L.mult || {};
  for (const r of left) L.mult[r.m.id] = Math.min(3, r.mult * f);
  planCache.clear();
  if (rem <= 0) return 'Норма на день уже набрана — оставшиеся приёмы можно пропустить';
  const pc = R(Math.abs(1 - f) * 100);
  return pc === 0 ? 'Оставшиеся приёмы не изменились' : `Оставшиеся приёмы ${f < 1 ? 'уменьшены' : 'увеличены'} на ${pc}%`;
}

/* ================= ui state ================= */
const ui = {
  tab: 'today', date: today(), week: wsOf(today()),
  profile: false,
  add: null,                 // {date, mealId, mode, q, sel:{t,id}, g, time, own:{}}
  dish: null,                // id редактируемого блюда
  product: null,             // id редактируемого продукта
  ingQ: null,                // строка поиска ингредиента в редакторе блюда
};
let scrollUp = false;
const toTop = () => { scrollUp = true; };

/* ================= view: today ================= */
function vToday() {
  const s = ui.date, t = today(), P = dayPlan(s), T = P.T, L = logOf(s), E = L.entries, eat = sumE(E);
  const label = s === t ? 'Сегодня' : s === addDays(t, 1) ? 'Завтра' : s === addDays(t, -1) ? 'Вчера' : short(s);
  let h = `<div class="top"><div class="grow"><div class="sub">${fmtDate(s, true)}</div><h1>${label}</h1></div>
    <button class="icon-btn" data-a="dayShift" data-k="-1" aria-label="Предыдущий день">${ic('left')}</button>
    <button class="icon-btn" data-a="dayShift" data-k="1" aria-label="Следующий день">${ic('right')}</button>
    <button class="icon-btn ac" data-a="openProfile" aria-label="Профиль">${ic('user')}</button></div>`;
  if (!db.profile.set) h += `<div class="card warn"><div style="font-weight:600">Заполни профиль</div>
    <div class="hint" style="margin:4px 0 0">Вес, рост, возраст и цель — по ним считается дневная норма. Сейчас стоят примерные значения.</div>
    <button class="btn primary" data-a="openProfile">Заполнить профиль</button></div>`;
  const pc = x => Math.min(100, R(x * 100));
  const mac = (l, v, tg) => `<div><div class="l"><span>${l}</span><span>${R(v)} / ${tg}</span></div><div class="bar ${v > tg * 1.05 ? 'over' : ''}"><i style="width:${pc(v / Math.max(1, tg))}%"></i></div></div>`;
  const left = T.kcal - eat.k;
  h += `<div class="card"><div class="big"><span class="v">${kfmt(eat.k)}</span><span class="sub">из ${kfmt(T.kcal)} ккал · ${left >= 0 ? 'осталось ' + kfmt(left) : '<span class="warn-t">перебор ' + kfmt(-left) + '</span>'}</span></div>
    <div class="bar ${eat.k > T.kcal * 1.05 ? 'over' : ''}"><i style="width:${pc(eat.k / T.kcal)}%"></i></div>
    <div class="macros">${mac('Белки', eat.p, T.p)}${mac('Жиры', eat.f, T.f)}${mac('Углеводы', eat.u, T.u)}</div></div>`;
  h += `<div class="water">${ic('drop')}<div class="grow"><div style="font-weight:600">Вода ${fn((L.water || 0) / 1000, 2)} / ${fn(T.water / 1000, 1)} л</div>
    <div class="bar" style="margin:6px 0 0;height:4px"><i style="width:${pc((L.water || 0) / T.water)}%"></i></div></div>
    <button class="outline-btn mu" data-a="water" data-k="-100" aria-label="Минус 100 мл">${ic('minus')}</button>
    <button class="outline-btn" data-a="water" data-k="100">+100 мл</button></div>`;

  if (!P.has) {
    h += `<div class="card"><div class="empty" style="padding:8px 4px">На эту неделю ещё нет плана питания.</div>
      <button class="btn primary" data-a="goWeek">${ic('week')}Составить план на неделю</button></div>`;
  }
  // текущий приём: последний неотмеченный, чьё время уже наступило, иначе ближайший следующий
  const nowM = hm2min(nowHM());
  const doneIds = new Set(E.map(e => e.mealId).filter(Boolean));
  let cur = null;
  if (s === t) {
    const open = P.rows.filter(r => r.dish && !doneIds.has(r.m.id));
    cur = open.filter(r => hm2min(r.m.time) <= nowM).pop() || open.find(r => hm2min(r.m.time) > nowM) || null;
  }
  const W = db.weeks[wsOf(s)], batches = P.has ? weekBatches(wsOf(s)) : new Map();
  if (P.has) for (const r of P.rows) {
    const ents = E.filter(e => e.mealId === r.m.id), done = ents.length > 0;
    const cls = done ? 'done' : r === cur ? 'now' : '';
    h += `<div class="meal ${cls}"><div class="tm">${r.m.time}</div><div class="card">`;
    if (done) {
      const f = sumE(ents);
      h += `<div class="meal-h"><span class="n">${esc(r.m.name)}</span><span class="k">${ic('check')}${kfmt(f.k)} ккал</span></div>
        <div class="items">${ents.map(e => `${esc(e.name)} ${R(e.g)} ${e.ml ? 'мл' : 'г'}`).join(' · ')}</div>
        <div class="btns"><button class="sbtn" data-a="undoMeal" data-m="${r.m.id}">Отменить отметку</button></div>`;
    } else if (!r.dish) {
      h += `<div class="meal-h"><span class="n">${esc(r.m.name)}</span><span class="k">—</span></div>
        <div class="items">В плане пусто</div>
        <div class="btns"><button class="sbtn" data-a="addFor" data-m="${r.m.id}">Записать, что съел</button></div>`;
    } else {
      const skip = r.mult === 0 || r.k < 1;
      h += `<div class="meal-h"><span class="n">${esc(r.m.name)} · ${esc(r.dish.name)}</span><span class="k">${skip ? '' : kfmt(r.k) + ' ккал'}</span></div>`;
      if (skip) h += `<div class="items">Норма уже набрана — этот приём можно пропустить</div>`;
      else {
        h += `<div class="items">${r.items.map(x => `<b>${esc(x.pr.n)}</b> ${qty(x.g, x.pr)}`).join(' · ')}</div>`;
        const b = batches.get(r.dish.id), cooked = W?.cooked?.[r.dish.id];
        if (b && cooked > 0 && b.g > 0) h += `<div class="items ac-t">≈ ${rnd(r.g / b.g * cooked)} г готового блюда</div>`;
        if (r.mult !== 1) h += `<div class="items">Пересчитано: ${r.mult < 1 ? '−' : '+'}${R(Math.abs(1 - r.mult) * 100)}%</div>`;
      }
      h += `<div class="btns">${skip ? '' : `<button class="sbtn primary" data-a="eatPlan" data-m="${r.m.id}">Съел по плану</button>`}
        <button class="sbtn" data-a="editMeal" data-m="${r.m.id}">${skip ? 'Всё же поел' : 'Изменить'}</button></div>`;
    }
    h += `</div></div>`;
  }
  const off = E.filter(e => !e.mealId);
  if (off.length) {
    h += `<div class="section-title">Вне плана</div><div class="list">` + off.map(e =>
      `<div class="entry"><div class="grow">${esc(e.name)} <span class="sub">${e.g ? R(e.g) + (e.ml ? ' мл' : ' г') + ' · ' : ''}${e.time}</span></div>
      <span class="sub">${kfmt(e.k)} ккал</span><button class="icon-btn" data-a="delEntry" data-id="${e.id}" aria-label="Удалить">${ic('x')}</button></div>`).join('') + `</div>`;
  }
  h += `<button class="btn ghost" data-a="addFor" data-m="">${ic('plus')}Съел что-то ещё</button>`;
  return h;
}

/* ================= view: add eaten ================= */
function searchProducts(q) {
  const words = norm(q).split(/\s+/).filter(Boolean);
  const list = allProducts().filter(p => { const n = norm(p.n); return words.every(w => n.includes(w)); });
  if (words.length) list.sort((a, b) => (norm(b.n).startsWith(words[0]) ? 1 : 0) - (norm(a.n).startsWith(words[0]) ? 1 : 0));
  return list.slice(0, 40);
}
function selInfo(A) {
  if (!A.sel) return null;
  if (A.sel.t === 'p') { const p = prod(A.sel.id); return p && { name: p.n, ml: p.ml, per: { k: p.k / 100, p: p.p / 100, f: p.f / 100, u: p.u / 100 }, pc: p.pc }; }
  const d = dishById(A.sel.id); if (!d) return null;
  const t = dishTot(d); if (!t.g) return null;
  return { name: d.name, ml: false, per: { k: t.k / t.g, p: t.p / t.g, f: t.f / t.g, u: t.u / t.g }, portion: t.g };
}
function calcTxt(A) {
  const I = selInfo(A), g = num(A.g) || 0;
  if (!I) return '';
  return `${kfmt(I.per.k * g)} ккал · Б ${fn(I.per.p * g)} · Ж ${fn(I.per.f * g)} · У ${fn(I.per.u * g)}`;
}
function vAdd() {
  const A = ui.add, m = A.mealId ? mealById(A.mealId) : null;
  let h = `<div class="top"><button class="back" data-a="addClose">${ic('left')}Отмена</button></div>
    <div class="title">${m ? esc(m.name) + ' · ' + m.time : 'Съел вне плана'}</div>
    <div class="seg">${[['p', 'Продукты'], ['d', 'Мои блюда'], ['o', 'Своё']].map(([k, l]) => `<button class="${A.mode === k ? 'on' : ''}" data-a="addMode" data-k="${k}">${l}</button>`).join('')}</div>`;
  if (A.mode === 'o') {
    const o = A.own;
    h += `<div class="card"><label class="field" style="margin-top:0"><span>Что съел</span><input class="inp" data-in="own" data-k="name" value="${esc(o.name)}" placeholder="Шаурма в лаваше"></label>
      <label class="field"><span>Калории всего, ккал</span><input class="inp big" inputmode="decimal" data-in="own" data-k="k" value="${esc(o.k)}" placeholder="0"></label>
      <div class="row"><label class="field"><span>Белки, г</span><input class="inp" inputmode="decimal" data-in="own" data-k="p" value="${esc(o.p)}" placeholder="0"></label>
      <label class="field"><span>Жиры, г</span><input class="inp" inputmode="decimal" data-in="own" data-k="f" value="${esc(o.f)}" placeholder="0"></label>
      <label class="field"><span>Углев., г</span><input class="inp" inputmode="decimal" data-in="own" data-k="u" value="${esc(o.u)}" placeholder="0"></label></div>
      <label class="field"><span>Вес, г (необязательно)</span><input class="inp" inputmode="decimal" data-in="own" data-k="g" value="${esc(o.g)}" placeholder="—"></label>
      ${timeField(A)}</div>${saveBtns()}`;
    return h;
  }
  const I = selInfo(A);
  if (I) {
    const chips = I.portion ? [R(I.portion / 2), R(I.portion), R(I.portion * 1.5)] : I.pc ? [I.pc, I.pc * 2, I.pc * 3] : [50, 100, 150, 200];
    h += `<div class="card"><div class="meal-h"><span class="n">${esc(I.name)}</span><button class="sub ac-t" data-a="addUnsel">Выбрать другое</button></div>
      <div class="row" style="align-items:center;margin-top:10px"><input class="inp huge" inputmode="decimal" data-in="addG" value="${esc(A.g)}" placeholder="0"><span class="sub" style="flex:0 0 auto">${I.ml ? 'мл' : 'г'}</span></div>
      <div class="chips">${chips.map(v => `<button class="${num(A.g) === v ? 'on' : ''}" data-a="addChip" data-v="${v}">${v}${I.pc && !I.portion ? '' : ''}</button>`).join('')}</div>
      ${I.portion ? `<div class="hint">Порция по рецепту: ${R(I.portion)} г сырых продуктов</div>` : I.pc ? `<div class="hint">1 шт ≈ ${I.pc} г</div>` : ''}
      <div class="sub" id="calc" style="margin-top:10px;color:var(--tx)">${calcTxt(A)}</div>
      ${timeField(A)}</div>${saveBtns()}`;
    return h;
  }
  h += `<div class="search">${ic('search')}<input id="q" data-in="q" value="${esc(A.q)}" placeholder="${A.mode === 'p' ? 'Поиск продукта' : 'Поиск блюда'}" autocomplete="off"></div>
    <div id="res" style="margin-top:10px">${addResults(A)}</div>`;
  return h;
}
function addResults(A) {
  if (A.mode === 'd') {
    const q = norm(A.q), ds = db.dishes.filter(d => norm(d.name).includes(q));
    if (!ds.length) return `<div class="empty">${db.dishes.length ? 'Ничего не найдено' : 'Своих блюд пока нет — их можно создать во вкладке «Блюда»'}</div>`;
    return `<div class="list">` + ds.map(d => { const t = dishTot(d); return `<button class="row-it" data-a="addPick" data-t="d" data-id="${d.id}"><span class="grow">${esc(d.name)}</span><span class="q">${t.g ? kfmt(t.k / t.g * 100) + ' ккал / 100 г' : ''}</span></button>`; }).join('') + `</div>`;
  }
  const list = searchProducts(A.q);
  if (!list.length) return `<div class="empty">Ничего не найдено. Свой продукт можно добавить во вкладке «Блюда» или записать во вкладке «Своё».</div>`;
  return `<div class="list">` + list.map(p => `<button class="row-it" data-a="addPick" data-t="p" data-id="${esc(p.id)}"><span class="grow">${esc(p.n)}</span><span class="q">${p.k} ккал / 100 ${p.ml ? 'мл' : 'г'}</span></button>`).join('') + `</div>`;
}
const timeField = A => `<label class="field"><span>Время</span><input class="inp" type="time" data-in="addTime" value="${esc(A.time)}"></label>`;
const saveBtns = () => `<button class="btn primary" data-a="addSave" data-r="1">Добавить и пересчитать</button>
  <button class="btn" data-a="addSave" data-r="0">Добавить без пересчёта</button>
  <div class="hint">«Пересчитать» — оставшиеся на сегодня приёмы изменятся так, чтобы день уложился в норму.</div>`;

/* ================= view: week ================= */
function weekLabel(w) { const a = parse(w), b = parse(addDays(w, 6)); return a.getMonth() === b.getMonth() ? `${a.getDate()}–${b.getDate()} ${MONTHS_G[b.getMonth()]}` : `${a.getDate()} ${MONTHS_S[a.getMonth()]} – ${b.getDate()} ${MONTHS_S[b.getMonth()]}`; }
function weekNav() {
  const w = ui.week, cur = wsOf(today());
  return `<div class="weeknav"><button class="icon-btn" data-a="weekShift" data-k="-7" aria-label="Предыдущая неделя">${ic('left')}</button>
    <div><div class="m">${weekLabel(w)}</div><div class="sub" style="text-align:center">${w === cur ? 'эта неделя' : w === addDays(cur, 7) ? 'следующая неделя' : w === addDays(cur, -7) ? 'прошлая неделя' : '&nbsp;'}</div></div>
    <button class="icon-btn" data-a="weekShift" data-k="7" aria-label="Следующая неделя">${ic('right')}</button></div>`;
}
function vWeek() {
  const w = ui.week, W = weekOf(w), meals = sortedMeals();
  let h = `<div class="top"><h1 class="grow">Неделя</h1><button class="icon-btn ac" data-a="openProfile" aria-label="Профиль">${ic('user')}</button></div>` + weekNav();
  h += `<div class="section-title">Блюда на неделю</div>`;
  if (!db.dishes.length) {
    return h + `<div class="card"><div class="empty" style="padding:8px">Сначала создай свои блюда с граммовками во вкладке «Блюда».</div>
      <button class="btn primary" data-a="tab" data-t="dishes">${ic('bowl')}Открыть «Блюда»</button></div>`;
  }
  h += `<div class="list">` + (W.items.length ? W.items.map((it, i) => {
    const d = dishById(it.dishId); if (!d) return '';
    return `<div class="row-it"><div class="grow"><div>${esc(d.name)}</div><div class="sub">${d.types.map(t => TYPES[t]).join(', ') || 'любой приём'}</div></div>
      <div class="stepper"><button data-a="itemN" data-i="${i}" data-k="-1" aria-label="Меньше">${ic('minus')}</button><span>${it.n}</span><button data-a="itemN" data-i="${i}" data-k="1" aria-label="Больше">${ic('plus')}</button></div></div>`;
  }).join('') : `<div class="empty" style="padding:14px">Добавь блюда, которые будешь есть на этой неделе</div>`) + `</div>`;
  const rest = db.dishes.filter(d => !W.items.some(it => it.dishId === d.id));
  if (rest.length) h += `<select class="inp" data-in="weekAdd" style="color:var(--ac)"><option value="">+ Добавить блюдо в неделю</option>${rest.map(d => `<option value="${d.id}">${esc(d.name)}</option>`).join('')}</select>`;
  const total = W.items.reduce((a, it) => a + (dishById(it.dishId) ? it.n : 0), 0), slotsN = meals.length * 7;
  h += `<div class="hint">Число — на сколько приёмов готовишь блюдо. Приёмов в неделе: ${slotsN}, блюд запланировано на ${total}.${total < slotsN ? ` <span class="warn-t">Не хватает на ${slotsN - total}.</span>` : total > slotsN ? ` <span class="warn-t">Лишних ${total - slotsN}.</span>` : ''}</div>`;
  h += `<button class="btn primary" data-a="distribute">${ic('shuffle')}Распределить по дням</button>`;

  const has = Object.values(W.slots || {}).some(o => Object.keys(o).length);
  if (!has) return h;
  const B = weekBatches(w);
  h += `<div class="section-title">${ic('flame')}Готовка: сколько сырых продуктов брать</div>`;
  for (const b of B.values()) {
    const cooked = W.cooked?.[b.dish.id] || '';
    h += `<div class="card"><div class="meal-h"><span class="n">${esc(b.dish.name)}</span><span class="k">на ${plural(b.count, ['приём', 'приёма', 'приёмов'])}</span></div>
      <div class="sub" style="margin-top:2px">${b.days.sort().map(d => WD[d]).join(', ')}</div>
      <div style="margin-top:8px">${[...b.ing].map(([pid, g]) => { const pr = prod(pid); return `<div class="kv"><span>${esc(pr.n)}</span><span class="v">${qty(g, pr)}</span></div>`; }).join('')}</div>
      <label class="field"><span>Вес готового блюда, г — чтобы видеть порции в готовом виде</span><input class="inp" inputmode="numeric" data-in="cooked" data-id="${b.dish.id}" value="${cooked}" placeholder="взвесь после готовки"></label></div>`;
  }
  h += `<div class="section-title">${ic('week')}По дням</div>`;
  for (let d = 0; d < 7; d++) {
    const date = addDays(w, d), P = dayPlan(date, true), k = P.rows.reduce((a, r) => a + r.k, 0);
    h += `<div class="card"><div class="day-h"><span class="n">${WD_FULL[d]}, ${short(date)}</span><span class="sub">${kfmt(k)} ккал</span></div>` +
      P.rows.map(r => `<div class="slot"><span class="tm">${r.m.time}</span>
        <select class="${r.dish ? '' : 'empty-sel'}" data-in="slot" data-d="${d}" data-m="${r.m.id}" aria-label="${esc(r.m.name)}">
        <option value="">${esc(r.m.name)}: пусто</option>${db.dishes.map(x => `<option value="${x.id}" ${r.dish && r.dish.id === x.id ? 'selected' : ''}>${esc(r.m.name)}: ${esc(x.name)}</option>`).join('')}</select>
        <span class="k">${r.dish ? kfmt(r.k) : ''}</span></div>`).join('') + `</div>`;
  }
  h += `<div class="hint">Блюдо в любом приёме можно заменить вручную — нажми на него. Граммовки пересчитаются сами.</div>`;
  return h;
}

/* ================= view: dishes & products ================= */
function vDishes() {
  let h = `<div class="top"><h1 class="grow">Блюда</h1><button class="icon-btn ac" data-a="openProfile" aria-label="Профиль">${ic('user')}</button></div>`;
  h += db.dishes.length ? db.dishes.map(d => {
    const t = dishTot(d);
    return `<button class="item" data-a="editDish" data-id="${d.id}"><div class="grow"><div class="t">${esc(d.name)}</div>
      <div class="sub">${d.types.map(x => TYPES[x]).join(', ') || 'Любой приём'} · ${R(t.g)} г → ${kfmt(t.k)} ккал</div>
      <div class="sub">Б ${R(t.p)} · Ж ${R(t.f)} · У ${R(t.u)}</div></div>${ic('right', 'chev')}</button>`;
  }).join('') : `<div class="empty">Создай блюда, которые обычно ешь: продукты и граммовки на одну порцию в сыром виде. Даже простое «Творог 5%» — тоже блюдо из одного продукта.</div>`;
  h += `<button class="btn ghost" data-a="newDish">${ic('plus')}Новое блюдо</button>
    <div class="section-title">Мои продукты</div>`;
  h += db.products.length ? `<div class="list">` + db.products.map(p => `<button class="row-it" data-a="editProd" data-id="${p.id}"><span class="grow">${esc(p.n)}</span><span class="q">${p.k} ккал / 100 ${p.ml ? 'мл' : 'г'}</span>${ic('right', 'chev')}</button>`).join('') + `</div>`
    : `<div class="hint" style="margin-bottom:8px">Если нужного продукта нет в базе, добавь его с этикетки.</div>`;
  h += `<button class="btn ghost" data-a="newProd">${ic('plus')}Свой продукт</button>`;
  return h;
}
function vDish() {
  const d = dishById(ui.dish); if (!d) { ui.dish = null; return vDishes(); }
  const t = dishTot(d);
  let h = `<div class="top"><button class="back" data-a="dishClose">${ic('left')}Блюда</button></div>
    <label class="field" style="margin-top:0"><span>Название</span><input class="inp big" data-in="dName" value="${esc(d.name)}" placeholder="Гречка с курицей"></label>
    <div class="field"><span>Подходит для</span><div class="chips" style="margin-top:0">${Object.entries(TYPES).map(([k, l]) => `<button class="${d.types.includes(k) ? 'on' : ''}" data-a="dType" data-k="${k}">${l}</button>`).join('')}</div></div>
    <label class="field"><span>Обычно готовлю на N приёмов</span><input class="inp" inputmode="numeric" data-in="dN" value="${d.n}"></label>
    <div class="section-title">Продукты на 1 порцию, сырой вес</div><div class="list">`;
  h += d.ing.length ? d.ing.map((x, i) => { const pr = prod(x.pid); return `<div class="ing"><span class="nm">${esc(pr ? pr.n : 'Удалённый продукт')}</span>
      <input inputmode="decimal" data-in="ingG" data-i="${i}" value="${x.g}"><span class="u">${pr && pr.ml ? 'мл' : 'г'}</span>
      <button class="icon-btn" data-a="ingDel" data-i="${i}" aria-label="Убрать">${ic('x')}</button></div>`; }).join('')
    : `<div class="empty" style="padding:12px">Добавь продукты</div>`;
  h += `</div>`;
  if (ui.ingQ !== null) {
    h += `<div class="search">${ic('search')}<input id="ingq" data-in="ingQ" value="${esc(ui.ingQ)}" placeholder="Какой продукт добавить?" autocomplete="off"></div><div id="ingres" style="margin-top:8px">${ingResults()}</div>`;
  } else h += `<button class="btn ghost" data-a="ingOpen">${ic('plus')}Продукт</button>`;
  h += `<div class="card" style="margin-top:12px"><div class="sub">На 1 порцию по рецепту</div><div class="kv"><span>Вес сырых продуктов</span><span class="v">${R(t.g)} г</span></div>
    <div class="kv"><span>Калории</span><span class="v">${kfmt(t.k)} ккал</span></div><div class="kv"><span>Б / Ж / У</span><span class="v">${R(t.p)} / ${R(t.f)} / ${R(t.u)} г</span></div>
    <div class="hint" style="margin:6px 0 0">Это базовые пропорции. В плане порция увеличится или уменьшится под твою норму, а пропорции продуктов сохранятся.</div></div>
    <button class="btn danger" data-a="dishDel">${ic('trash')}Удалить блюдо</button>`;
  return h;
}
function ingResults() {
  const list = searchProducts(ui.ingQ).slice(0, 25);
  if (!list.length) return `<div class="empty">Не найдено. Добавь его в «Мои продукты».</div>`;
  return `<div class="list">` + list.map(p => `<button class="row-it" data-a="ingAdd" data-id="${esc(p.id)}"><span class="grow">${esc(p.n)}</span><span class="q">${p.k} ккал</span></button>`).join('') + `</div>`;
}
function vProduct() {
  const p = db.products.find(x => x.id === ui.product); if (!p) { ui.product = null; return vDishes(); }
  const f = (k, l) => `<label class="field"><span>${l}</span><input class="inp" inputmode="decimal" data-in="pF" data-k="${k}" value="${esc(p[k])}"></label>`;
  return `<div class="top"><button class="back" data-a="prodClose">${ic('left')}Блюда</button></div>
    <label class="field" style="margin-top:0"><span>Название</span><input class="inp big" data-in="pF" data-k="n" value="${esc(p.n)}" placeholder="Хлебцы «Мой бренд»"></label>
    <label class="field"><span>Отдел в списке покупок</span><select class="inp" data-in="pF" data-k="c">${CATS.map(c => `<option ${c === p.c ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
    <div class="section-title">На 100 ${p.ml ? 'мл' : 'г'} — как на этикетке</div>
    <div class="row">${f('k', 'Ккал')}${f('p', 'Белки')}</div><div class="row">${f('f', 'Жиры')}${f('u', 'Углеводы')}</div>
    <div class="row"><label class="field"><span>Меряется в</span><select class="inp" data-in="pF" data-k="ml"><option value="0" ${p.ml ? '' : 'selected'}>граммах</option><option value="1" ${p.ml ? 'selected' : ''}>миллилитрах</option></select></label>
    <label class="field"><span>Вес 1 шт, г (если есть)</span><input class="inp" inputmode="decimal" data-in="pF" data-k="pc" value="${p.pc || ''}" placeholder="—"></label></div>
    <button class="btn danger" data-a="prodDel">${ic('trash')}Удалить продукт</button>`;
}

/* ================= view: shopping ================= */
function vShop() {
  const w = ui.week;
  let h = `<div class="top"><h1 class="grow">Покупки</h1><button class="icon-btn ac" data-a="openProfile" aria-label="Профиль">${ic('user')}</button></div>` + weekNav();
  const tot = new Map();
  for (const b of weekBatches(w).values()) for (const [pid, g] of b.ing) tot.set(pid, (tot.get(pid) || 0) + g);
  if (!tot.size) return h + `<div class="empty">На эту неделю нет плана. Распредели блюда во вкладке «Неделя» — и здесь появится список продуктов.</div>
    <button class="btn" data-a="tab" data-t="week">${ic('week')}Открыть «Неделю»</button>`;
  const ck = db.shop[w] || {}, done = [...tot.keys()].filter(k => ck[k]).length;
  h += `<div class="sub" style="margin:4px 4px 0">Куплено ${done} из ${tot.size}</div><div class="bar"><i style="width:${R(done / tot.size * 100)}%"></i></div>`;
  const groups = new Map();
  for (const [pid, g] of tot) { const pr = prod(pid); if (!pr) continue; if (!groups.has(pr.c)) groups.set(pr.c, []); groups.get(pr.c).push([pr, g]); }
  for (const c of CATS) {
    const items = groups.get(c); if (!items) continue;
    items.sort((a, b) => a[0].n.localeCompare(b[0].n, 'ru'));
    h += `<div class="section-title">${c}</div><div class="list">` + items.map(([pr, g]) =>
      `<button class="row-it ${ck[pr.id] ? 'ck' : ''}" data-a="shopCk" data-id="${esc(pr.id)}"><span class="cb">${ck[pr.id] ? ic('check') : ''}</span><span class="grow nm">${esc(pr.n)}</span><span class="q">${qty(g, pr)}</span></button>`).join('') + `</div>`;
  }
  h += `<div class="hint">Количество — сырой вес на всю неделю по плану. Бери с небольшим запасом: часть уходит в очистки.</div>`;
  if (done) h += `<button class="btn" data-a="shopReset">Снять все отметки</button>`;
  return h;
}

/* ================= view: profile ================= */
function chart(pts) {
  if (!pts.length) return '';
  const W = 340, H = 170, l = 38, r = 16, t = 22, b = 24;
  const t0 = parse(pts[0].date).getTime(), t1 = parse(pts.at(-1).date).getTime();
  let lo = Math.min(...pts.map(p => p.y)), hi = Math.max(...pts.map(p => p.y));
  if (lo === hi) { lo -= 1; hi += 1; }
  const pd = (hi - lo) * 0.15; lo -= pd; hi += pd;
  const X = p => t1 === t0 ? (l + W - r) / 2 : l + (parse(p.date).getTime() - t0) / (t1 - t0) * (W - l - r);
  const Y = v => t + (1 - (v - lo) / (hi - lo)) * (H - t - b);
  let g = '';
  for (let k = 0; k <= 3; k++) { const v = lo + (hi - lo) * k / 3, y = Y(v).toFixed(1); g += `<line x1="${l}" y1="${y}" x2="${W - r}" y2="${y}" stroke="#2E2E2E"/><text x="${l - 6}" y="${(+y + 4).toFixed(1)}" text-anchor="end">${fn(v)}</text>`; }
  const line = pts.map((p, i) => (i ? 'L' : 'M') + X(p).toFixed(1) + ' ' + Y(p.y).toFixed(1)).join(' ');
  const lp = pts.at(-1), lx = X(lp);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}
    ${pts.length > 1 ? `<path d="${line} L${lx.toFixed(1)} ${H - b} L${X(pts[0]).toFixed(1)} ${H - b} Z" fill="rgba(45,212,191,.12)"/><path d="${line}" fill="none" stroke="#2DD4BF" stroke-width="2.5" stroke-linejoin="round"/>` : ''}
    ${pts.map(p => `<circle cx="${X(p).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="3.5" fill="#2DD4BF"/>`).join('')}
    <text x="${lx.toFixed(1)}" y="${(Y(lp.y) - 9).toFixed(1)}" text-anchor="${lx > W - 50 ? 'end' : 'middle'}" style="fill:#2DD4BF;font-weight:600;font-size:12px">${fn(lp.y)} кг</text>
    <text x="${l}" y="${H - 6}">${short(pts[0].date)}</text>${pts.length > 1 ? `<text x="${W - r}" y="${H - 6}" text-anchor="end">${short(lp.date)}</text>` : ''}</svg>`;
}
function vProfile() {
  const p = db.profile, T = targets();
  const nf = (k, l, unit) => `<label class="field"><span>${l}</span><input class="inp" inputmode="decimal" data-in="prof" data-k="${k}" value="${esc(p[k])}">${unit ? '' : ''}</label>`;
  let h = `<div class="top"><button class="back" data-a="closeProfile">${ic('left')}Назад</button></div><div class="title">Профиль</div>
    <div class="seg">${[['m', 'Мужской'], ['f', 'Женский']].map(([k, l]) => `<button class="${p.sex === k ? 'on' : ''}" data-a="sex" data-k="${k}">${l}</button>`).join('')}</div>
    <div class="row">${nf('age', 'Возраст, лет')}${nf('height', 'Рост, см')}${nf('weight', 'Вес, кг')}</div>
    <label class="field"><span>Активность</span><select class="inp" data-in="prof" data-k="activity">${ACT.map(([v, l]) => `<option value="${v}" ${+p.activity === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
    <label class="field"><span>Цель</span><select class="inp" data-in="prof" data-k="goal">${Object.entries(GOALS).map(([k, g]) => `<option value="${k}" ${p.goal === k ? 'selected' : ''}>${g.l}</option>`).join('')}</select></label>
    <div class="section-title">Дневная норма</div>
    <div class="card ${T.low ? 'warn' : ''}" id="norm">${normCard(T)}</div>
    <label class="field"><span>Своя норма калорий (пусто — считать автоматически)</span><input class="inp" inputmode="numeric" data-in="prof" data-k="kcal" value="${p.kcal || ''}" placeholder="${T.auto}"></label>
    <label class="field"><span>Вода в день, мл (пусто — 33 мл на кг веса)</span><input class="inp" inputmode="numeric" data-in="prof" data-k="water" value="${p.water || ''}" placeholder="${Math.round(p.weight * 33 / 100) * 100}"></label>
    <div class="section-title">Режим питания</div><div class="card">
    <div class="mealrow sub" style="margin-top:0"><span>Приём</span><span>Время</span><span>Доля, %</span><span></span></div>`;
  const shares = p.meals.reduce((a, m) => a + (+m.share || 0), 0);
  h += p.meals.map((m, i) => `<div class="mealrow"><select class="inp" data-in="meal" data-i="${i}" data-k="type">${Object.entries(TYPES).map(([k, l]) => `<option value="${k}" ${m.type === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
    <input class="inp" type="time" data-in="meal" data-i="${i}" data-k="time" value="${m.time}"><input class="inp" inputmode="numeric" data-in="meal" data-i="${i}" data-k="share" value="${m.share}">
    <button class="icon-btn" data-a="mealDel" data-i="${i}" aria-label="Убрать приём">${ic('x')}</button></div>`).join('');
  h += `<div class="hint" id="shares">${shares === 100 ? 'Сумма долей: 100%' : `<span class="warn-t">Сумма долей: ${shares}% — лучше, чтобы было 100%</span>`}</div>
    <button class="btn ghost" data-a="mealAdd">${ic('plus')}Приём пищи</button></div>
    <div class="section-title">${ic('bell')}Напоминания</div><div class="card" id="remind">${remindCard()}</div>
    <div class="section-title">Вес</div><div class="card">
    <div class="row" style="align-items:flex-end"><label class="field" style="margin-top:0"><span>Вес сегодня, кг</span><input class="inp" id="wIn" inputmode="decimal" placeholder="${fn(p.weight)}"></label>
    <button class="btn" style="flex:0 0 auto;width:auto;padding:12px 18px" data-a="weighIn">Записать</button></div>`;
  const pts = Object.keys(db.weights).sort().map(d => ({ date: d, y: db.weights[d] }));
  h += pts.length ? chart(pts) + `<div class="hint" style="margin:6px 0 0">Взвешивайся утром натощак раз в неделю. Если вес 2–3 недели не идёт к цели — поправь норму на 100–200 ккал.</div>`
    : `<div class="hint" style="margin:8px 0 0">Записывай вес раз в неделю — здесь появится график.</div>`;
  h += `</div><div class="section-title">Резервная копия</div><div class="card">
    <div class="hint" style="margin:0">Данные хранятся только на этом телефоне. Время от времени сохраняй копию в «Файлы» или iCloud Drive.</div>
    <div class="row"><button class="btn" data-a="export">${ic('download')}Сохранить</button><button class="btn" data-a="import">${ic('upload')}Загрузить</button></div></div>`;
  return h;
}
function normCard(T) {
  const p = db.profile;
  return `<div class="big"><span class="v">${kfmt(T.kcal)}</span><span class="sub">ккал в день${p.kcal ? ' · своя' : ' · авто'}</span></div>
    <div class="kv"><span>Белки / Жиры / Углеводы</span><span class="v">${T.p} / ${T.f} / ${T.u} г</span></div>
    <div class="kv"><span class="sub">Базовый обмен</span><span class="sub">${kfmt(T.bmr)} ккал</span></div>
    <div class="kv"><span class="sub">Расход с активностью</span><span class="sub">${kfmt(T.tdee)} ккал</span></div>
    <div class="kv"><span class="sub">Рекомендуемая норма под цель</span><span class="sub">${kfmt(T.auto)} ккал</span></div>
    ${T.low ? `<div class="hint warn-t" style="margin:6px 0 0">Норма ниже базового обмена — так худеть тяжело и вредно. Лучше не опускаться ниже ${kfmt(Math.max(T.bmr, p.sex === 'm' ? 1500 : 1200))} ккал.</div>` : ''}
    ${T.tight ? `<div class="hint warn-t" style="margin:6px 0 0">При такой норме белки и жиры съедают все калории — на углеводы не остаётся.</div>` : ''}`;
}

/* ================= calendar reminders =================
   Телефон добавляет события в Календарь только из .ics, открытого по ссылке с сервера
   (файл, созданный внутри приложения, показывается как текст). Поэтому .ics собирает
   маленький сервер на Cloudflare (папка worker/): время и названия приёмов передаются в ссылке.
   Для Android с Google Календарём есть второй способ — ссылки Google на каждое событие. */
const REMIND_URL = 'https://pitanie.ilyaaliev16.workers.dev/';   // сервер напоминаний (код — worker/worker.js)
const UA = navigator.userAgent;
const IS_IOS = /iPhone|iPad|iPod/i.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const IS_ANDROID = /Android/i.test(UA);
const icsLink = dl => REMIND_URL + '?' + sortedMeals().map(m => 'm=' + m.time.replace(':', '') + '.' + encodeURIComponent(m.name)).join('&') + (dl ? '&dl=1' : '');
function gcalLink(m) {
  const [h, mi] = m.time.split(':').map(Number), d = parse(addDays(today(), 1));
  const st = new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, mi), en = new Date(st.getTime() + 15 * 60000);
  const f = x => iso(x).replace(/-/g, '') + 'T' + pad(x.getHours()) + pad(x.getMinutes()) + '00';
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(m.name + ' — пора поесть') +
    '&dates=' + f(st) + '/' + f(en) + '&recur=' + encodeURIComponent('RRULE:FREQ=DAILY') +
    '&details=' + encodeURIComponent('Открой «Питание», чтобы посмотреть, что и сколько есть: ' + APP_URL);
}
function remindCard() {
  const meals = sortedMeals();
  const note = `<div class="hint">Время: ${meals.map(m => esc(m.name) + ' ' + m.time).join(', ')}. Если поменяешь режим — сначала удали в Календаре старые события «… — пора поесть» (у каждого «Удалить все будущие»), потом добавь заново.</div>`;
  const one = dl => REMIND_URL
    ? `<a class="btn primary" href="${esc(icsLink(dl))}" target="_blank" rel="noopener">${ic('bell')}${dl ? 'Скачать файл для календаря' : 'Добавить в Календарь'}</a>`
    : `<div class="hint warn-t">Сервер напоминаний ещё не подключён.</div>`;
  const google = meals.map(m => `<a class="btn" href="${esc(gcalLink(m))}" target="_blank" rel="noopener">${esc(m.name)} · ${m.time}</a>`).join('');
  if (IS_IOS) return `<div class="hint" style="margin:0">Откроется Safari и покажет события «Питание» — нажми «Добавить всё».</div>${one(false)}${note}`;
  const v1 = `<div class="t2">Способ 1. Одним файлом</div><div class="hint" style="margin:4px 0 0">Скачается файл pitanie.ics — открой его из уведомления или «Загрузок» и выбери свой календарь. Подходит для календарей Samsung, Xiaomi и других, которые умеют открывать такие файлы.</div>${one(IS_ANDROID)}`;
  const v2 = `<div class="t2" style="margin-top:18px">Способ 2. По одному в Google Календарь</div><div class="hint" style="margin:4px 0 0">Каждая кнопка открывает Google Календарь с готовым ежедневным событием — нажми «Сохранить». Оповещение придёт по настройкам Google Календаря (обычно за 10–30 минут), его можно поменять в событии.</div>${google}`;
  return v1 + v2 + note;
}
async function shareFile(name, text, type) {
  const file = new File([text], name, { type });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  const url = URL.createObjectURL(file), a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1500);
}
async function importFile(f) {
  try {
    const d = JSON.parse(await f.text());
    if (!(d && d.v === 1 && d.profile && Array.isArray(d.dishes))) throw 0;
    if (!confirm('Заменить все текущие данные данными из копии?')) return;
    db = d; save(); planCache.clear(); render(); toast('Данные загружены');
  } catch (e) { toast('Это не похоже на файл резервной копии'); }
}

/* ================= render ================= */
function render() {
  planCache.clear();
  let h;
  if (ui.add) h = vAdd();
  else if (ui.profile) h = vProfile();
  else if (ui.tab === 'today') h = vToday();
  else if (ui.tab === 'week') h = vWeek();
  else if (ui.tab === 'dishes') h = ui.product ? vProduct() : ui.dish ? vDish() : vDishes();
  else h = vShop();
  $('#app').innerHTML = h;
  $('#tabs').innerHTML = [['today', 'sun', 'Сегодня'], ['week', 'week', 'Неделя'], ['dishes', 'bowl', 'Блюда'], ['shop', 'cart', 'Покупки']]
    .map(([t, i, l]) => `<button class="${ui.tab === t && !ui.profile && !ui.add ? 'on' : ''}" data-a="tab" data-t="${t}">${ic(i)}<span>${l}</span></button>`).join('');
  if (scrollUp) { window.scrollTo(0, 0); scrollUp = false; }
}

/* ================= events ================= */
function openAdd(mealId, preset) {
  const m = mealId ? mealById(mealId) : null;
  const time = ui.date === today() || !m ? nowHM() : m.time;
  ui.add = { date: ui.date, mealId: mealId || null, mode: 'p', q: '', sel: null, g: '', time, own: { name: '', k: '', p: '', f: '', u: '', g: '' } };
  if (preset) Object.assign(ui.add, preset);
  toTop();
}

document.addEventListener('click', ev => {
  const el = ev.target.closest('[data-a]'); if (!el) return;
  const a = el.dataset.a, ds = el.dataset, i = +ds.i;
  const D = ui.dish ? dishById(ui.dish) : null, PR = ui.product ? db.products.find(x => x.id === ui.product) : null;
  switch (a) {
    case 'tab':
      if (ui.tab === ds.t && !ui.profile && !ui.add) { ui.dish = null; ui.product = null; if (ds.t === 'today') ui.date = today(); }
      ui.tab = ds.t; ui.profile = false; ui.add = null; ui.ingQ = null; toTop(); break;
    case 'goWeek': ui.tab = 'week'; ui.week = wsOf(ui.date); toTop(); break;
    case 'dayShift': ui.date = addDays(ui.date, +ds.k); break;
    case 'openProfile': ui.profile = true; ui.add = null; toTop(); break;
    case 'closeProfile': ui.profile = false; toTop(); break;
    case 'water': { const L = logOf(ui.date, true); L.water = Math.max(0, (L.water || 0) + +ds.k); save(); break; }

    /* today */
    case 'eatPlan': {
      const r = dayPlan(ui.date).rows.find(x => x.m.id === ds.m); if (!r || !r.dish) return;
      logOf(ui.date, true).entries.push({ id: uid(), time: ui.date === today() ? nowHM() : r.m.time, mealId: r.m.id, name: r.dish.name, g: r.g, ml: false, k: r.k, p: r.p, f: r.f, u: r.u });
      save(); break;
    }
    case 'editMeal': {
      const r = dayPlan(ui.date).rows.find(x => x.m.id === ds.m); if (!r || !r.dish) return;
      openAdd(r.m.id, { mode: 'd', sel: { t: 'd', id: r.dish.id }, g: String(R(r.g || dishTot(r.dish).g)) }); break;
    }
    case 'undoMeal': { const L = logOf(ui.date, true); L.entries = L.entries.filter(e => e.mealId !== ds.m); save(); break; }
    case 'delEntry': { const L = logOf(ui.date, true); L.entries = L.entries.filter(e => e.id !== ds.id); save(); break; }
    case 'addFor': openAdd(ds.m); break;

    /* add */
    case 'addClose': ui.add = null; toTop(); break;
    case 'addMode': ui.add.mode = ds.k; ui.add.sel = null; ui.add.q = ''; break;
    case 'addPick': {
      const A = ui.add; A.sel = { t: ds.t, id: ds.id };
      const I = selInfo(A); A.g = I ? String(I.portion ? R(I.portion) : I.pc || 100) : '100'; toTop(); break;
    }
    case 'addUnsel': ui.add.sel = null; break;
    case 'addChip': ui.add.g = ds.v; break;
    case 'addSave': {
      const A = ui.add; let e;
      if (A.mode === 'o') {
        const o = A.own; if (!o.name.trim() || num(o.k) == null) { toast('Укажи название и калории'); return; }
        e = { name: o.name.trim(), g: num(o.g) || 0, ml: false, k: num(o.k) || 0, p: num(o.p) || 0, f: num(o.f) || 0, u: num(o.u) || 0 };
      } else {
        const I = selInfo(A), g = num(A.g); if (!I) { toast('Выбери, что съел'); return; } if (!g || g <= 0) { toast('Укажи количество'); return; }
        e = { name: I.name, g, ml: I.ml, k: I.per.k * g, p: I.per.p * g, f: I.per.f * g, u: I.per.u * g };
      }
      const L = logOf(A.date, true);
      if (A.mealId) L.entries = L.entries.filter(x => x.mealId !== A.mealId || x.extra);
      L.entries.push(Object.assign({ id: uid(), time: A.time || nowHM(), mealId: A.mealId }, e));
      const msg = ds.r === '1' ? recalc(A.date) : 'Записано';
      save(); ui.add = null; ui.date = A.date; toTop(); render(); toast(msg); return;
    }

    /* week */
    case 'weekShift': ui.week = addDays(ui.week, +ds.k); break;
    case 'itemN': { const W = weekOf(ui.week, true), it = W.items[i]; it.n += +ds.k; if (it.n <= 0) W.items.splice(i, 1); save(); break; }
    case 'distribute': {
      const W = weekOf(ui.week, true);
      if (!W.items.length) { toast('Сначала добавь блюда в неделю'); return; }
      const has = Object.values(W.slots || {}).some(o => Object.keys(o).length);
      if (has && !confirm('Разложить заново? Ручные замены на этой неделе пропадут.')) return;
      const un = distribute(ui.week); save(); render();
      toast(un ? `Не поместилось приёмов: ${un}. Проверь, для каких приёмов подходят блюда.` : 'Блюда распределены по дням'); return;
    }

    /* dishes */
    case 'newDish': { const d = { id: uid(), name: '', types: [], n: 3, ing: [] }; db.dishes.push(d); ui.dish = d.id; ui.ingQ = ''; save(); render(); $('[data-in="dName"]')?.focus(); return; }
    case 'editDish': ui.dish = ds.id; ui.ingQ = null; toTop(); break;
    case 'dishClose': {
      if (D && !D.name.trim() && !D.ing.length) db.dishes = db.dishes.filter(x => x !== D);
      else if (D && !D.name.trim()) D.name = 'Без названия';
      ui.dish = null; ui.ingQ = null; save(); toTop(); break;
    }
    case 'dType': { const k = ds.k; D.types = D.types.includes(k) ? D.types.filter(x => x !== k) : D.types.concat(k); save(); break; }
    case 'ingOpen': ui.ingQ = ''; render(); $('#ingq')?.focus(); return;
    case 'ingAdd': { const pr = prod(ds.id); D.ing.push({ pid: ds.id, g: pr && pr.pc ? pr.pc : 100 }); ui.ingQ = null; save(); break; }
    case 'ingDel': D.ing.splice(i, 1); save(); break;
    case 'dishDel': {
      const used = Object.values(db.weeks).some(W => W.items.some(it => it.dishId === D.id));
      if (!confirm(`Удалить «${D.name || 'блюдо'}»?${used ? ' Оно стоит в плане — из плана оно тоже пропадёт.' : ''} Записанные приёмы останутся.`)) return;
      db.dishes = db.dishes.filter(x => x !== D);
      for (const W of Object.values(db.weeks)) { W.items = W.items.filter(it => it.dishId !== D.id); for (const d of Object.values(W.slots || {})) for (const m in d) if (d[m] === D.id) delete d[m]; }
      ui.dish = null; save(); toTop(); break;
    }
    case 'newProd': { const p = { id: 'u:' + uid(), n: '', c: CATS[0], k: 0, p: 0, f: 0, u: 0, ml: false, pc: 0 }; db.products.push(p); ui.product = p.id; save(); render(); $('[data-in="pF"][data-k="n"]')?.focus(); return; }
    case 'editProd': ui.product = ds.id; toTop(); break;
    case 'prodClose': if (PR && !PR.n.trim()) db.products = db.products.filter(x => x !== PR); ui.product = null; save(); toTop(); break;
    case 'prodDel': {
      const used = db.dishes.some(d => d.ing.some(x => x.pid === PR.id));
      if (!confirm(`Удалить «${PR.n || 'продукт'}»?${used ? ' Он используется в блюдах — из них он тоже пропадёт.' : ''}`)) return;
      db.products = db.products.filter(x => x !== PR); for (const d of db.dishes) d.ing = d.ing.filter(x => x.pid !== PR.id);
      ui.product = null; save(); toTop(); break;
    }

    /* shop */
    case 'shopCk': { const S = db.shop[ui.week] || (db.shop[ui.week] = {}); S[ds.id] = !S[ds.id]; save(); break; }
    case 'shopReset': db.shop[ui.week] = {}; save(); break;

    /* profile */
    case 'sex': db.profile.sex = ds.k; db.profile.set = true; save(); break;
    case 'mealAdd': db.profile.meals.push({ id: 'm' + uid(), name: 'Перекус', time: '19:00', share: 0, type: 'snack' }); save(); break;
    case 'mealDel': if (db.profile.meals.length <= 1) return; if (!confirm('Убрать этот приём пищи из режима?')) return; db.profile.meals.splice(i, 1); save(); break;
    case 'weighIn': {
      const v = num($('#wIn').value); if (!v || v < 30 || v > 300) { toast('Введи вес в килограммах'); return; }
      db.weights[today()] = v; db.profile.weight = v; db.profile.set = true; save(); break;
    }
    case 'export': shareFile(`pitanie-backup-${today()}.json`, JSON.stringify(db), 'application/json'); return;
    case 'import': $('#file').value = ''; $('#file').click(); return;
    default: return;
  }
  render();
});

function onInput(ev) {
  const el = ev.target, k = el.dataset.in; if (!k) return;
  const v = el.value, i = +el.dataset.i;
  const D = ui.dish ? dishById(ui.dish) : null;
  switch (k) {
    case 'q': ui.add.q = v; $('#res').innerHTML = addResults(ui.add); return;
    case 'addG': ui.add.g = v; $('#calc').textContent = calcTxt(ui.add); document.querySelectorAll('[data-a="addChip"]').forEach(b => b.classList.toggle('on', num(v) === +b.dataset.v)); return;
    case 'addTime': ui.add.time = v; return;
    case 'own': ui.add.own[el.dataset.k] = v; return;
    case 'water': return;
    case 'weekAdd': {
      if (!v) return; const d = dishById(v);
      weekOf(ui.week, true).items.push({ dishId: v, n: d ? d.n || 1 : 1 }); save(); render(); return;
    }
    case 'slot': {
      const W = weekOf(ui.week, true), d = +el.dataset.d; W.slots[d] = W.slots[d] || {};
      if (v) W.slots[d][el.dataset.m] = v; else delete W.slots[d][el.dataset.m];
      save(); render(); return;
    }
    case 'cooked': { const W = weekOf(ui.week, true); W.cooked = W.cooked || {}; const g = num(v); if (g) W.cooked[el.dataset.id] = g; else delete W.cooked[el.dataset.id]; save(); return; }
    case 'dName': D.name = v; save(); return;
    case 'dN': D.n = Math.max(1, Math.min(21, parseInt(v) || 1)); save(); return;
    case 'ingG': D.ing[i].g = num(v) || 0; save(); return;
    case 'ingQ': ui.ingQ = v; $('#ingres').innerHTML = ingResults(); return;
    case 'pF': {
      const P = db.products.find(x => x.id === ui.product), f = el.dataset.k;
      if (f === 'n' || f === 'c') P[f] = v; else if (f === 'ml') P.ml = v === '1'; else P[f] = num(v) || 0;
      save(); return;
    }
    case 'prof': {
      const p = db.profile, f = el.dataset.k;
      if (f === 'goal') p.goal = v;
      else if (f === 'kcal' || f === 'water') p[f] = num(v) && num(v) > 0 ? R(num(v)) : null;
      else { const n = num(v); if (n == null || n <= 0) return; p[f] = n; }
      p.set = true; save();
      const T = targets(), c = $('#norm'); if (c) { c.innerHTML = normCard(T); c.classList.toggle('warn', T.low); }
      return;
    }
    case 'meal': {
      const m = db.profile.meals[i], f = el.dataset.k;
      if (f === 'share') m.share = Math.max(0, parseInt(v) || 0);
      else if (f === 'type') { m.type = v; m.name = TYPES[v]; }
      else if (v) m.time = v;
      save();
      const s = db.profile.meals.reduce((a, x) => a + (+x.share || 0), 0), hEl = $('#shares');
      if (hEl) hEl.innerHTML = s === 100 ? 'Сумма долей: 100%' : `<span class="warn-t">Сумма долей: ${s}% — лучше, чтобы было 100%</span>`;
      const rEl = $('#remind'); if (rEl) rEl.innerHTML = remindCard();
      return;
    }
  }
}
document.addEventListener('input', ev => { if (ev.target.tagName !== 'SELECT') onInput(ev); });
document.addEventListener('change', ev => {
  if (ev.target.id === 'file') { const f = ev.target.files[0]; if (f) importFile(f); return; }
  if (ev.target.tagName === 'SELECT') onInput(ev);
});

// раз в минуту обновляем «текущий приём», если пользователь ничего не вводит
setInterval(() => {
  if (ui.tab === 'today' && !ui.add && !ui.profile && !document.activeElement?.matches('input,select,textarea')) render();
}, 60000);

render();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
