'use strict';
/* +1% — invest in yourself. Offline PWA, all data stays in this browser (localStorage). */

const KEY = 'cutta.v1';
const VERSION = 1;

/* ---------- helpers ---------- */
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad2 = (n) => String(n).padStart(2, '0');
const dkey = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const today = () => dkey(new Date());
const r5 = (x) => Math.round(x / 5) * 5;
const r10 = (x) => Math.round(x / 10) * 10;
const fmt1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
const uid = () => Math.random().toString(36).slice(2, 9);
const clone = (o) => JSON.parse(JSON.stringify(o));
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const LONGDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const SLOT = {
  b: { label: 'Breakfast', when: 'After alarm' },
  pg: { label: 'Post-gym', when: 'Leaving the gym' },
  l: { label: 'Lunch', when: 'At work' },
  d: { label: 'Dinner', when: 'Arriving home' },
  s: { label: 'Studio snack', when: "Kid's asleep" }
};
const PACK = {
  thigh: [500, 3.5], breast: [500, 4.2], mince: [500, 3.3], rice: [1000, 2.0], pasta: [500, 1.0], potato: [2000, 1.6, 0, '2 kg bag'],
  broc: [400, 1.5], carrot: [500, 1.5], veg: [400, 1.6], cuc: [500, 2.0], teri: [250, 2.5, 1, 'bottle'], chili: [300, 2.5, 1, 'bottle'],
  mayo: [300, 1.8, 1, 'jar'], ketchup: [500, 1.8, 1, 'bottle'], passata: [500, 1.0], coco: [400, 1.8, 0, 'can'], oil: [1000, 3.5, 1, 'bottle'],
  tuna: [120, 1.6, 0, 'can'], skyr: [500, 1.8], oats: [500, 0.9], apple: [1000, 1.5, 0, '1 kg bag'], egg: [550, 2.8, 0, '10 eggs'],
  bread: [400, 1.5, 0, 'loaf'], varske: [500, 2.6], honey: [400, 4.0, 1, 'jar'], whey: [1000, 25, 1, 'bag'], pudding: [200, 1.3, 0, 'cup'],
  chips: [140, 1.8, 0, 'bag'], beer0: [500, 1.2, 0, 'can'], banana: [1000, 1.4, 0, '~6 bananas'], kefir: [1000, 1.3, 0, 'carton'],
  soy: [150, 1.8, 1, 'bottle'], milk: [1000, 1.0, 0, 'carton'], flour: [1000, 0.9, 1, 'bag'], kib: [1, 2.5, 0, 'pc']
};
function packOf(id) {
  const ing = S.ingredients[id] || {}; const d = PACK[id] || [];
  return { size: ing.pack ?? d[0] ?? null, price: ing.price ?? d[1] ?? null, pantry: ing.pantry ?? !!d[2], lbl: ing.packLbl ?? d[3] ?? null };
}
const SLOT_COL = { b: '#E0A458', pg: '#6FB7FF', l: '#7CC4A0', d: '#DE7A8C', s: '#A99BF0' };
const WHY = { rest: 'Restaurant', forgot: 'Forgot my box', guests: 'Guests', other: 'Other' };
const EATOUT = [['Burger + fries', 1100, 40], ['Burger', 650, 35], ['Pizza, 2 slices', 560, 24], ['Kebab wrap', 750, 40], ['Kebab plate + fries', 1100, 50], ['Schnitzel + potatoes', 900, 45], ['Cepelinai, 2', 750, 25], ['Sushi, 12 pcs', 550, 25], ['Caesar salad', 500, 30], ['Poke bowl', 650, 35], ['Soup + bread', 400, 15], ['Kibinas', 650, 20]];
const DAY_SLOTS = { gym: ['b', 'pg', 'l', 'd', 's'], rest: ['b', 'l', 'd', 's'] };
const WEIGHT = { b: 0.8, l: 1, d: 1, pg: 0, s: 0 };

/* ---------- defaults ---------- */
function defaults() {
  const I = {
    thigh: ['Chicken thigh fillet', 125, 19], breast: ['Chicken breast', 110, 23], mince: ['Chicken mince', 140, 17],
    rice: ['Rice, dry', 350, 7], pasta: ['Pasta, dry', 355, 12], potato: ['Potatoes', 77, 2],
    broc: ['Broccoli, frozen', 34, 2.8], carrot: ['Carrots + peppers', 35, 1], veg: ['Frozen veg mix', 40, 2], cuc: ['Cucumber + tomato', 18, 0.8],
    teri: ['Teriyaki sauce', 120, 3], chili: ['Sweet chili sauce', 200, 0.5], mayo: ['Light mayo', 270, 1], ketchup: ['Ketchup, no sugar', 40, 1],
    passata: ['Passata', 30, 1.5], coco: ['Light coconut milk', 120, 1], oil: ['Oil', 900, 0], tuna: ['Tuna in water, drained', 110, 25],
    skyr: ['Skyr', 63, 11], oats: ['Oats', 370, 13], apple: ['Apple', 52, 0.3], egg: ['Eggs', 143, 13], bread: ['Rye bread', 230, 8],
    varske: ['Cottage cheese 0.5%', 80, 17], honey: ['Honey', 300, 0], whey: ['Whey protein', 400, 75], pudding: ['Protein pudding', 75, 10],
    chips: ['Chips', 540, 6]
  };
  const ingredients = {};
  Object.entries(I).forEach(([id, [n, k, p]]) => { ingredients[id] = { n, unit: 'g', k, p }; });
  ingredients.beer0 = { n: '0% beer', unit: 'ml', k: 14, p: 0.3 };
  ingredients.banana = { n: 'Banana', unit: 'g', k: 89, p: 1.1 };
  ingredients.kefir = { n: 'Kefir 1%', unit: 'ml', k: 40, p: 3.4 };
  ingredients.soy = { n: 'Soy sauce', unit: 'ml', k: 53, p: 8 };
  ingredients.milk = { n: 'Milk 1.5%', unit: 'ml', k: 47, p: 3.4 };
  ingredients.flour = { n: 'Wheat flour', unit: 'g', k: 364, p: 10 };
  ingredients.kib = { n: 'Chicken kibinas', unit: 'pc', k: 650, p: 20 };
  ingredients.coffee = { n: 'Coffee, sugar + cream', unit: 'pc', k: 50, p: 0.5, noShop: true };
  const it = (i, q, fixed) => ({ i, q, fixed: !!fixed });
  const recipes = [
    { id: 'kib', slot: 'b', name: 'Kibinas + coffee', tag: 'Gym mornings · fuel before training', items: [it('kib', 1, 1), it('coffee', 2, 1)] },
    { id: 'skyr', slot: 'b', name: 'Skyr bowl', tag: '5 min · high protein', items: [it('skyr', 300), it('oats', 40), it('apple', 150, 1)] },
    { id: 'eggs', slot: 'b', name: 'Eggs, cottage cheese + rye', tag: '10 min · savoury', items: [it('egg', 165), it('varske', 100), it('bread', 60), it('cuc', 150, 1)] },
    { id: 'oats', slot: 'b', name: 'Overnight oats', tag: 'Make it the night before · 3 min', items: [it('oats', 60), it('skyr', 150), it('milk', 100, 1), it('banana', 100, 1)] },
    { id: 'varsk', slot: 'b', name: 'Cottage cheese pancakes', tag: 'Varškėčiai · 15 min', items: [it('varske', 250), it('egg', 55), it('flour', 30), it('oil', 5, 1), it('honey', 10, 1)] },
    { id: 'kefir', slot: 'b', name: 'Kefir protein smoothie', tag: 'Blender · 2 min', items: [it('kefir', 300), it('whey', 30), it('oats', 30), it('banana', 100, 1)] },
    { id: 'shake', slot: 'pg', name: 'Whey shake + creatine', tag: 'Straight after training', items: [it('whey', 60, 1)] },
    { id: 'teri', slot: 'l', name: 'Teriyaki chicken + rice', tag: 'Meal prep · box A', items: [it('thigh', 200), it('rice', 70), it('broc', 150, 1), it('teri', 20, 1)] },
    { id: 'breast', slot: 'l', name: 'Chicken breast + roast potatoes', tag: 'Meal prep · box B', items: [it('breast', 200), it('potato', 300), it('carrot', 150, 1), it('oil', 5, 1), it('mayo', 20, 1)] },
    { id: 'tuna', slot: 'l', name: 'Tuna rice bowl', tag: 'No cooking · 5 min', items: [it('tuna', 200), it('rice', 70), it('cuc', 100, 1), it('chili', 20, 1), it('mayo', 15, 1)] },
    { id: 'frice', slot: 'l', name: 'Chicken fried rice', tag: 'Meal prep · wok · 20 min', items: [it('breast', 170), it('rice', 70), it('egg', 55), it('veg', 150, 1), it('soy', 15, 1), it('oil', 5, 1)] },
    { id: 'psalad', slot: 'l', name: 'Chicken pasta salad', tag: 'Eat cold · no microwave needed', items: [it('breast', 160), it('pasta', 70), it('cuc', 150, 1), it('mayo', 20, 1)] },
    { id: 'bolo', slot: 'd', name: 'Chicken bolognese', tag: 'Family dinner · weigh your plate', items: [it('mince', 170), it('pasta', 80), it('passata', 150, 1), it('carrot', 50, 1)] },
    { id: 'thighs', slot: 'd', name: 'Oven thighs + potatoes', tag: 'Family dinner · one tray', items: [it('thigh', 180), it('potato', 300), it('broc', 150, 1), it('oil', 5, 1), it('ketchup', 20, 1)] },
    { id: 'curry', slot: 'd', name: 'Chicken curry + rice', tag: 'Family dinner · 25 min', items: [it('breast', 180), it('rice', 70), it('veg', 150, 1), it('coco', 50, 1)] },
    { id: 'kotl', slot: 'd', name: 'Chicken cutlets + mash', tag: 'Family dinner · Lithuanian classic', items: [it('mince', 170), it('egg', 25, 1), it('potato', 300), it('milk', 50, 1), it('cuc', 150, 1)] },
    { id: 'chili', slot: 'd', name: 'Sweet chili chicken + rice', tag: 'Family dinner · one pan · 20 min', items: [it('thigh', 180), it('rice', 70), it('carrot', 150, 1), it('chili', 25, 1)] },
    { id: 'pud', slot: 's', name: 'Protein pudding', tag: 'Studio snack · sweet', items: [it('pudding', 200, 1)] },
    { id: 'vars', slot: 's', name: 'Cottage cheese + honey', tag: 'Studio snack · most protein', items: [it('varske', 200, 1), it('honey', 10, 1)] },
    { id: 'studio', slot: 's', name: '25 g chips + 0% beer', tag: 'Studio snack · the ritual', items: [it('chips', 25, 1), it('beer0', 500, 1)] }
  ];
  const ex = (n, w, reps, step = 2.5, unit = 'kg', sets = 4) => ({ id: uid(), n, w, sets, reps, step, unit });
  return {
    v: VERSION,
    onboarded: false,
    profile: { w: 85, h: 178, a: 30, sex: 'm', act: 1.45, pace: 0.85, protPerKg: 1.7 },
    ingredients, recipes,
    plan: { gym: { b: 'kib', pg: 'shake', l: 'teri', d: 'bolo', s: 'pud' }, rest: { b: 'skyr', l: 'breast', d: 'thighs', s: 'vars' } },
    slotTimes: { b: '07:30', pg: '09:30', l: '12:30', d: '18:30', s: '21:30' },
    gymDays: [2, 4, 6],
    recipesV: 2,
    programV: 5,
    program: {
      2: { name: 'Chest + triceps', ex: [ex('Bench press', 40, 8), ex('Incline bench press', 0, 8), ex('Lever seated fly', 0, 12, 2.5, 'kg', 3), ex('Cable standing fly', 0, 12, 2.5, 'kg', 3), ex('Triceps pushdown', 0, 12, 2.5, 'kg', 3), ex('Cable pushdown', 0, 12, 2.5, 'kg', 3), ex('Cable high cross triceps extension', 0, 12, 2.5, 'kg', 3), ex('Lever triceps extension', 0, 12, 2.5, 'kg', 3)] },
      4: { name: 'Back + biceps', ex: [ex('Straight back seated row', 0, 8), ex('Bar lateral pulldown', 0, 8), ex('Lever low row', 0, 8), ex('Lever high row', 0, 8), ex('Barbell curl', 0, 10, 2.5, 'kg', 3), ex('Lever preacher curl', 0, 12, 2.5, 'kg', 3), ex('Dumbbell incline biceps curl', 0, 12, 2, 'kg', 3), ex('Cable unilateral biceps curl', 0, 12, 2.5, 'kg', 3)] },
      6: { name: 'Legs + abs', ex: [ex('Sled hack squat', 0, 8, 5), ex('Sled 45° leg press, wide', 0, 10, 5), ex('Lever seated leg extension', 0, 12, 2.5, 'kg', 3), ex('Lever total abdominal crunch', 0, 15, 2.5, 'kg', 3), ex('Captain’s chair straight leg raise', 0, 12, 1, 'reps', 3), ex('Front plank', 0, 45, 5, 's', 3)] }
    },
    logs: { meals: {}, extras: {}, override: {}, steps: {}, studio: {}, sets: {}, due: {}, swap: {} },
    waist: [], exHist: {}, boxes: { fridge: 0, freezer: 0 }, phaseStart: null, calibAt: null,
    weights: [],
    gymHistory: [],
    prep: { week: '', shop: {}, steps: {} },
    settings: { shortcuts: true, autoRemind: false, familyN: 2, remindName: 'Plus1 Remind', stepsName: 'Plus1 Steps', gapMin: 240, kitchenMin: 60, stepGoal: 10000, weighDay: 4, lang: (typeof navigator !== 'undefined' && /^lt/i.test(navigator.language || '')) ? 'lt' : 'en' }
  };
}

/* ---------- store ---------- */
let S;
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const d = JSON.parse(raw);
      if (d.onboarded === undefined) d.onboarded = true;
      if (!d.phaseStart) d.phaseStart = (d.weights && d.weights[0] && d.weights[0].d) || null;
      const base = defaults();
      if ((d.recipesV || 1) < base.recipesV) {
        d.recipes = d.recipes || [];
        base.recipes.forEach((r) => { if (!d.recipes.some((x) => x.id === r.id)) d.recipes.push(r); });
        d.ingredients = { ...base.ingredients, ...(d.ingredients || {}) };
        d.recipesV = base.recipesV;
      }
      if (!d.programV || d.programV < base.programV) { d.program = base.program; d.programV = base.programV; }
      S = { ...base, ...d, logs: { ...base.logs, ...(d.logs || {}) }, settings: { ...base.settings, ...(d.settings || {}) }, profile: { ...base.profile, ...(d.profile || {}) } };
      return;
    }
  } catch (e) { /* fall through to defaults */ }
  S = defaults();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Could not save — storage full?'); } }

/* ---------- photos (IndexedDB — too big for localStorage) ---------- */
const PH = {};
function idb() {
  return new Promise((res, rej) => {
    if (!('indexedDB' in self)) { rej(new Error('no idb')); return; }
    const r = indexedDB.open('plus1', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('photos');
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
async function photoLoadAll() {
  try {
    const db = await idb();
    await new Promise((res) => { const tx = db.transaction('photos'); const st = tx.objectStore('photos'); const rq = st.openCursor();
      rq.onsuccess = () => { const c = rq.result; if (c) { PH[c.key] = c.value; c.continue(); } else res(); }; rq.onerror = () => res(); });
  } catch (e) { /* no photos */ }
}
async function photoPut(id, data) {
  if (data) PH[id] = data; else delete PH[id];
  try { const db = await idb(); const tx = db.transaction('photos', 'readwrite'); if (data) tx.objectStore('photos').put(data, id); else tx.objectStore('photos').delete(id); } catch (e) { toast('Could not store the photo'); }
}
function shrink(file) {
  return new Promise((res, rej) => {
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => { const M = 1000, k = Math.min(1, M / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', 0.8)); };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('bad image')); };
    img.src = url;
  });
}
const DEFAULT_STEPS = {
  kib: ['Buy a fresh kibinas, or warm one at 180 °C for 5–7 min.', 'Coffee: one sugar and a splash of cream per cup.', 'Eat it before the gym — the carbs are your fuel.'],
  skyr: ['Spoon the skyr into a bowl.', 'Top with the oats and the sliced apple.', 'Optional: cinnamon — no calories, more taste.'],
  eggs: ['Whisk the eggs with a pinch of salt.', 'Cook on low heat in a non-stick pan, stirring, until just set. No oil needed.', 'Plate with the cottage cheese, rye bread and the cucumber–tomato salad.'],
  shake: ['Two scoops of whey and the creatine into the shaker.', 'Add about 400 ml of cold water and shake for 15 s.', 'Drink it within 30 min after training.'],
  teri: ['Cook the rice (weigh it dry), 12–15 min.', 'Cut the thighs into bite-size pieces and pan-fry 8–10 min until golden.', 'Add the teriyaki sauce and toss 1–2 min until glossy.', 'Steam or microwave the broccoli for 4 min.', 'Portion into boxes, weighing each part. Sesame on top.'],
  breast: ['Heat the oven to 200 °C.', 'Cut the potatoes into wedges and toss with the oil, salt and paprika.', 'Season the chicken and roast it with the potatoes and veg for 30–35 min, until 74 °C inside.', 'Slice the chicken. Mix the light mayo with crushed garlic for the dip.', 'Portion and weigh.'],
  tuna: ['Use cooked rice from prep, or a microwave pouch.', 'Drain the tuna well.', 'Top the rice with the tuna, cucumber and tomatoes.', 'Drizzle the sweet chili and light mayo, sesame on top.'],
  bolo: ['Brown the chicken mince in a hot pan, 6–8 min.', 'Add grated carrot, garlic, the passata, salt and oregano. Simmer 15 min.', 'Boil the pasta al dente (weigh it dry).', 'Your plate: weigh the pasta and sauce. The rest is for the family.'],
  thighs: ['Heat the oven to 200 °C.', 'Toss the potatoes with the oil and salt and spread them on a tray.', 'Season the thighs with paprika, garlic and salt, lay them on top and roast 35–40 min.', 'Add the broccoli for the last 12 min.', 'Ketchup on the side. Weigh your plate.'],
  curry: ['Cook the rice.', 'Cube the chicken breast and brown it in a pan, 5–6 min.', 'Add curry paste, the frozen veg and the light coconut milk. Simmer 10 min.', 'Coriander on top. Weigh your portion.'],
  oats: ['In a jar mix the oats, skyr and milk.', 'Close it and leave it in the fridge overnight.', 'In the morning slice the banana on top.'],
  varsk: ['Mash the cottage cheese with the egg and a pinch of salt.', 'Stir in the flour until it holds together.', 'Shape small patties and fry on low–medium heat in the oil, 3–4 min per side.', 'Serve with the honey on top.'],
  kefir: ['Put the kefir, whey, oats and banana in a blender.', 'Blend for 30–40 s until smooth.', 'Drink cold.'],
  frice: ['Use cold cooked rice (from prep) — fresh rice goes mushy.', 'Cube the chicken and stir-fry in the oil 5–6 min.', 'Push aside, scramble the egg, add the frozen veg and the rice.', 'Toss with the soy sauce for 2–3 min on high heat.', 'Portion into boxes and weigh.'],
  psalad: ['Boil the pasta (weigh it dry), rinse in cold water.', 'Cook and cube the chicken breast.', 'Mix with the cucumber, tomatoes and light mayo. Salt and pepper.', 'Box it — eat cold at work.'],
  kotl: ['Mix the chicken mince with the egg, salt, pepper and garlic.', 'Shape cutlets and fry on medium heat 5–6 min per side.', 'Boil the potatoes, mash with the milk and a pinch of salt.', 'Serve with the cucumber–tomato salad. Weigh your plate.'],
  chili: ['Cook the rice.', 'Cut the thighs into strips and fry 8–10 min until golden.', 'Add the peppers and carrots, fry 3–4 min.', 'Stir in the sweet chili sauce for the last minute. Weigh your plate.'],
  pud: ['One protein pudding (200 g).', 'Eat it from a glass with a small spoon — slower is more satisfying.', 'That’s the snack. The kitchen closes after.'],
  vars: ['200 g of cottage cheese into a bowl.', 'One teaspoon of honey (10 g) on top. Cinnamon optional.'],
  studio: ['Weigh 25 g of chips into a bowl — the bag goes back in the cupboard.', 'Pour a cold 0% beer into a glass.', 'Enjoy the session.']
};
const stepsOf = (r) => (r.steps && r.steps.length ? r.steps : DEFAULT_STEPS[r.id] || []);
const DEFAULT_IMG = { chili: 1, oats: 1, varsk: 1, kefir: 1, frice: 1, psalad: 1, kotl: 1, kib: 1, skyr: 1, eggs: 1, shake: 1, teri: 1, breast: 1, tuna: 1, bolo: 1, thighs: 1, curry: 1, pud: 1, vars: 1, studio: 1 };
function coverSrc(r) { return PH[r.id] || (DEFAULT_IMG[r.id] ? `img/recipes/${r.id}.jpg` : null); }
function cover(r, h, small) {
  const src = coverSrc(r);
  if (src) return `<img src="${src}" alt="" loading="lazy" style="width:100%;height:${h}px;object-fit:cover;display:block;border-radius:${small ? 3 : 0}px">`;
  if (PH[r.id]) return `<img src="${PH[r.id]}" alt="" style="width:100%;height:${h}px;object-fit:cover;display:block;border-radius:${small ? 3 : 0}px">`;
  const c = SLOT_COL[r.slot] || '#C9CCD1';
  const ini = esc(r.name.split(/\s+/).filter((w) => /[A-Za-z]/.test(w[0] || '')).slice(0, 2).map((w) => w[0].toUpperCase()).join(''));
  return `<div aria-hidden="true" style="width:100%;height:${h}px;border-radius:${small ? 3 : 0}px;background:radial-gradient(120% 120% at 0% 0%,${c}55,${c}12 55%,transparent 80%),repeating-linear-gradient(135deg,rgba(255,255,255,.035) 0 1px,transparent 1px 9px),#16171A;display:flex;align-items:flex-end;justify-content:${small ? 'center' : 'flex-start'};padding:${small ? 0 : 14}px;${small ? 'align-items:center;' : ''}"><span class="d" style="font-size:${small ? 15 : 34}px;font-weight:700;color:${c};opacity:.9">${ini}</span></div>`;
}

/* ---------- UI state (not persisted) ---------- */
const U = { tab: 'today', rSlot: 'l', gymDay: null, draft: null, restEnd: 0, sheet: null };

/* ---------- nutrition engine ---------- */
function nut(i, q) {
  const ing = S.ingredients[i];
  if (!ing) return [0, 0];
  return ing.unit === 'pc' ? [ing.k * q, ing.p * q] : [ing.k * q / 100, ing.p * q / 100];
}
function targets() {
  const P = S.profile;
  const bmr = 10 * P.w + 6.25 * P.h - 5 * P.a + (P.sex === 'm' ? 5 : -161);
  const tdee = r10(bmr * P.act);
  const base = r10(tdee * P.pace) + (P.adj || 0);
  return { bmr, tdee, base, gym: r10(base * 1.05), rest: r10(base * 0.95), prot: r5(P.protPerKg * P.w), lossWk: (tdee - base) * 7 / 7700 };
}
const PHASES = { 0.75: ['Fast cut', 8], 0.85: ['Steady cut', 12], 1: ['Maintenance', 1] };
function phaseInfo() {
  const [name, len] = PHASES[S.profile.pace] || ['Cut', 12];
  const start = S.phaseStart ? new Date(S.phaseStart + 'T00:00:00') : new Date();
  const wk = Math.floor((Date.now() - start.getTime()) / (7 * 864e5)) + 1;
  return { name, len, wk: Math.max(1, wk), over: wk > len };
}
function daysAgo(n) { const d = new Date(); d.setDate(d.getDate() - n); return d; }
function recipeById(id) { return S.recipes.find((r) => r.id === id); }
function dayTypeFor(date) {
  const k = dkey(date);
  if (S.logs.override[k]) return S.logs.override[k];
  return S.gymDays.includes(date.getDay()) ? 'gym' : 'rest';
}
function choiceFor(date) {
  const type = dayTypeFor(date);
  return { ...S.plan[type], ...((S.week || {})[date.getDay()] || {}) };
}
function planFor(type, choice) {
  const T = targets();
  const target = type === 'gym' ? T.gym : T.rest;
  const rows = DAY_SLOTS[type].map((slot) => {
    const r = recipeById(choice[slot]) || S.recipes.find((x) => x.slot === slot);
    let fk = 0, sk = 0;
    (r ? r.items : []).forEach((x) => { const k = nut(x.i, x.q)[0]; if (x.fixed || S.ingredients[x.i]?.unit === 'pc') fk += k; else sk += k; });
    return { slot, r, fk, sk };
  });
  // fixed-only meals (kibinas, shake, snacks) take their calories first; the rest is split by slot weight,
  // so every recipe option in the same slot lands on the same calories.
  const fixedOnly = rows.reduce((a, x) => a + (x.sk > 0 ? 0 : x.fk), 0);
  const wSum = rows.reduce((a, x) => a + (x.sk > 0 ? WEIGHT[x.slot] : 0), 0) || 1;
  const budget = Math.max(0, target - fixedOnly);
  return rows.map((x) => {
    if (!x.r) return { ...x, items: [], k: 0, p: 0 };
    const slotK = budget * WEIGHT[x.slot] / wSum;
    const f = x.sk > 0 ? Math.min(2, Math.max(0.4, (slotK - x.fk) / x.sk)) : 1;
    let k = 0, p = 0;
    const items = x.r.items.map((it) => {
      const ing = S.ingredients[it.i] || { n: '?', unit: 'g' };
      const scaled = !it.fixed && ing.unit !== 'pc';
      const q = scaled ? Math.max(5, r5(it.q * f)) : it.q;
      const [kk, pp] = nut(it.i, q); k += kk; p += pp;
      return { i: it.i, n: ing.n, q, unit: ing.unit, scaled };
    });
    return { ...x, items, k: r5(k), p: Math.round(p) };
  });
}
const qtxt = (q, unit) => unit === 'pc' ? `${q} pc` : unit === 'ml' ? `${q} ml` : `${q} g`;

/* ---------- today state ---------- */
function todayInfo() {
  const now = new Date();
  const k = today();
  const type = dayTypeFor(now);
  const T = targets();
  const rows = planFor(type, choiceFor(now));
  const swap = S.logs.swap[k] || {};
  const done = { ...(S.logs.meals[k] || {}) };
  Object.keys(swap).forEach((sl) => { done[sl] = true; });
  const extras = S.logs.extras[k] || [];
  let kE = 0, pE = 0;
  rows.forEach((x) => { if (swap[x.slot]) { kE += swap[x.slot].k; pE += swap[x.slot].p; } else if (done[x.slot]) { kE += x.k; pE += x.p; } });
  extras.forEach((e) => { kE += e.k; pE += e.p; });
  const target = type === 'gym' ? T.gym : T.rest;
  const next = rows.find((x) => !done[x.slot]);
  return { now, k, type, T, rows, done, swap, extras, kE, pE, target, next };
}
function dueFor(slot) {
  const k = today();
  const d = S.logs.due[k]?.[slot];
  if (d) return d;
  const [h, m] = (S.slotTimes[slot] || '12:00').split(':').map(Number);
  const t = new Date(); t.setHours(h, m, 0, 0);
  return t.getTime();
}
function countdownTxt(next) {
  if (!next) return { main: 'Done', sub: 'All meals logged today', pct: 100 };
  const ms = dueFor(next.slot) - Date.now();
  const lab = SLOT[next.slot].label;
  if (ms <= 0) {
    const over = Math.round(-ms / 60000);
    return { main: 'Now', sub: over > 1 ? `${lab} · ${over} min overdue` : `${lab} · time to eat`, pct: 100 };
  }
  const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60;
  return { main: `${h}:${pad2(m)}:${pad2(ss)}`, sub: `${lab} · ${SLOT[next.slot].when.toLowerCase()}`, pct: Math.max(0, Math.min(100, 100 - ms / 144000)) };
}

/* ---------- shortcuts bridge ---------- */
function runShortcut(name, text) {
  if (!S.settings.shortcuts) return;
  let url = `shortcuts://run-shortcut?name=${encodeURIComponent(name)}`;
  if (text != null) url += `&input=text&text=${encodeURIComponent(text)}`;
  window.location.href = url;
}
function scheduleNext(info) {
  const k = today();
  const next = info.rows.find((x) => !(S.logs.meals[k] || {})[x.slot]);
  if (!next) return;
  const now = Date.now();
  let due = dueFor(next.slot);
  if (due < now + 30 * 60000) due = now + S.settings.gapMin * 60000;
  (S.logs.due[k] = S.logs.due[k] || {})[next.slot] = due;
  save();
  const fresh = todayInfo();
  const mins = Math.max(1, Math.round((due - now) / 60000));
  const msg = `${SLOT[next.slot].label}: ${next.r.name} — ${Math.max(0, fresh.target - fresh.kE)} kcal / ${Math.max(0, fresh.T.prot - fresh.pE)} g protein left`;
  runShortcut(S.settings.remindName, `${mins}|${msg}`);
}

/* ---------- icons ---------- */
const IC = {
  today: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8',
  recipes: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11',
  plan: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  prep: 'M4 11h16v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 11h20M9 7c0-1.5 1.2-3 3-3s3 1.5 3 3',
  weight: 'M4 17l5-5 4 3 7-8',
  gym: 'M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12',
  user: 'M12 4a4 4 0 1 0 0 8a4 4 0 1 0 0-8M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6',
  moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',
  check: 'M5 12l5 5L20 7',
  plus: 'M12 5v14M5 12h14',
  steps: 'M8 4c2 0 3 2 3 5s-1 5-3 5-3-2-3-5 1-5 3-5zM16 10c2 0 3 2 3 5s-1 5-3 5-3-2-3-5 1-5 3-5z',
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
  clock: 'M12 5a8 8 0 1 0 0 16a8 8 0 1 0 0-16M12 9v4l2 2M10 2h4',
  edit: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',
  camera: 'M4 8h3l2-3h6l2 3h3v11H4zM12 10a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7',
  sync: 'M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2M20 4v5h-5M4 20v-5h5'
};
const svg = (d, s = 20, w = 1.8) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

/* ---------- screens ---------- */
function header() {
  return `<div class="top"><div class="d" style="display:flex;align-items:baseline;gap:1px"><span class="brand">+1</span><span style="color:var(--bordT);font-weight:700;font-size:14px">%</span></div><button class="iconbtn" data-a="tab" data-t="profile" aria-label="Profile and settings">${svg(IC.user, 17)}</button></div>`;
}
function title(cap, h) { return `<div style="padding:0 2px"><div class="cap">${esc(cap)}</div><div class="h1 d">${esc(h)}</div></div>`; }

function scrToday() {
  const I = todayInfo();
  const now = I.now;
  const CO = 2 * Math.PI * 86, CI = 2 * Math.PI * 70;
  const kPct = Math.min(1, I.kE / I.target), pPct = Math.min(1, I.pE / I.T.prot);
  const steps = S.logs.steps[I.k] || 0;
  const stepPct = Math.min(100, steps / S.settings.stepGoal * 100);
  const cd = countdownTxt(I.next);
  const studio = !!S.logs.studio[I.k];
  const meals = I.rows.map((x) => {
    const sw = I.swap[x.slot];
    if (sw) {
      return `<div class="row">
      <button class="chk on" data-a="unswap" data-s="${x.slot}" aria-label="Undo off-plan meal"><span style="color:#0E0F11">${svg(IC.check, 16, 3)}</span></button>
      <div style="flex:1;min-width:0"><div style="display:flex;gap:8px;align-items:center"><span style="width:7px;height:7px;background:${SLOT_COL[x.slot]};flex-shrink:0"></span><span class="tag" style="color:var(--bordT)">OFF-PLAN · ${esc((WHY[sw.why] || WHY.other).toUpperCase())}</span></div>
        <div style="font-size:15px;font-weight:500;margin-top:3px">${esc(sw.n || 'Something else')}</div>
        <div class="small mut" style="margin-top:3px">Instead of ${esc(x.r ? x.r.name : SLOT[x.slot].label)}</div></div>
      <div style="text-align:right;flex-shrink:0"><div class="d" style="font-size:15px;font-weight:600">${sw.k}</div><div class="d small prot" style="margin-top:2px;font-weight:500">${sw.p} g</div></div></div>`;
    }
    const done = !!I.done[x.slot], isNow = I.next && I.next.slot === x.slot;
    const detail = x.items.filter((it) => it.scaled || x.items.length <= 2).slice(0, 3).map((it) => `${esc(it.n)} ${qtxt(it.q, it.unit)}`).join(' · ');
    return `<div class="row ${done ? 'done' : ''}">
      <button class="chk ${done ? 'on' : ''} ${isNow ? 'now' : ''}" data-a="meal" data-s="${x.slot}" aria-label="Mark ${esc(SLOT[x.slot].label)} as eaten">${done ? `<span style="color:#0E0F11">${svg(IC.check, 16, 3)}</span>` : ''}</button>
      ${x.r ? `<button data-a="openRecipe" data-r="${x.r.id}" aria-label="Open ${esc(x.r.name)}" style="width:52px;height:52px;flex-shrink:0;margin:-4px 0">${cover(x.r, 52, true)}</button>` : ''}
      <div style="flex:1;min-width:0" ${x.r ? `data-a="openRecipe" data-r="${x.r.id}"` : ''}>
        <div style="display:flex;gap:8px;align-items:center"><span style="width:7px;height:7px;background:${SLOT_COL[x.slot]};flex-shrink:0"></span><span class="tag" style="color:${SLOT_COL[x.slot]}">${esc(SLOT[x.slot].when.toUpperCase())}</span>${isNow ? '<span class="now">· NEXT</span>' : ''}</div>
        <div style="font-size:15px;font-weight:500;margin-top:3px">${esc(x.r ? x.r.name : 'Pick a recipe')}</div>
        <div class="small mut" style="margin-top:3px;line-height:1.45">${detail}</div>
        ${done ? '' : `<button data-a="offPlan" data-s="${x.slot}" class="small" style="margin-top:6px;color:#A4A8AE;text-decoration:underline;text-underline-offset:3px">Ate something else</button>`}
      </div>
      <div style="text-align:right;flex-shrink:0"><div class="d" style="font-size:15px;font-weight:600">${x.k}</div><div class="d small prot" style="margin-top:2px;font-weight:500">${x.p} g</div></div>
    </div>`;
  }).join('');
  const extras = I.extras.map((e, idx) => `<div class="row"><div style="flex:1"><div class="tag">EXTRA</div><div style="font-size:15px;font-weight:500;margin-top:3px">${esc(e.n || 'Something else')}</div></div><div style="text-align:right"><div class="d" style="font-size:15px;font-weight:600">${e.k}</div><div class="d small prot">${e.p} g</div></div><button class="chk sm" data-a="delExtra" data-i="${idx}" aria-label="Remove extra">×</button></div>`).join('');
  const ph = phaseInfo();
  const phaseBanner = !ph.over ? '' : `<div class="card pad" style="display:flex;flex-direction:column;gap:12px;background:radial-gradient(120% 90% at 0% 0%,rgba(176,56,79,.25),rgba(0,0,0,0) 60%),#121315">
    <div class="h2 d">${esc(ph.name)} done · ${ph.len} week${ph.len > 1 ? 's' : ''}</div>
    <div class="small" style="color:#A4A8AE;line-height:1.5">${S.profile.pace === 1 ? 'Break is over. Back to cutting — fresh and with full energy.' : 'Time to change gear. A maintenance week resets hunger and energy; a steadier pace keeps the progress going.'}</div>
    <div class="grid2">${S.profile.pace === 1 ? '<button class="btn pri" data-a="phaseGo" data-v="0.75">Fast cut</button><button class="btn sec" data-a="phaseGo" data-v="0.85">Steady cut</button>' : `<button class="btn pri" data-a="phaseGo" data-v="1">Maintenance week</button><button class="btn sec" data-a="phaseGo" data-v="${S.profile.pace === 0.75 ? 0.85 : S.profile.pace}">${S.profile.pace === 0.75 ? 'Steady cut' : 'Keep going'}</button>`}</div></div>`;
  const nx = I.next && I.next.r ? I.next : null;
  const hero = nx ? `<div class="card" style="overflow:hidden">
    <button data-a="openRecipe" data-r="${nx.r.id}" aria-label="Open ${esc(nx.r.name)}" style="display:block;width:100%;position:relative">${cover(nx.r, 220)}
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,7,8,0) 35%,rgba(7,7,8,.88))"></div>
      <div style="position:absolute;left:16px;right:16px;bottom:14px;text-align:left">
        <div style="display:flex;gap:8px;align-items:center"><span style="width:7px;height:7px;background:${SLOT_COL[nx.slot]}"></span><span class="tag" style="color:${SLOT_COL[nx.slot]}">NEXT · ${esc(SLOT[nx.slot].label.toUpperCase())} · ${esc(SLOT[nx.slot].when.toUpperCase())}</span></div>
        <div class="d" style="font-size:24px;font-weight:600;margin-top:4px;line-height:1.15">${esc(nx.r.name)}</div>
      </div></button>
    <div class="pad" style="display:flex;flex-direction:column;gap:12px">
      <div class="sb" style="align-items:flex-end"><div><div class="d" id="cdMain" style="font-size:28px;font-weight:600;line-height:1">${cd.main}</div><div class="xs mut" id="cdSub" style="margin-top:5px">${esc(cd.sub)}</div></div>
      <div style="text-align:right"><div class="d" style="font-size:18px;font-weight:600">${nx.k}<span class="small mut"> kcal</span></div><div class="d small prot">${nx.p} g protein</div></div></div>
      <div class="bar"><div id="cdBar" style="width:${cd.pct}%;background:#B0384F"></div></div>
      <div style="display:grid;grid-template-columns:1fr 1fr 48px;gap:8px">
        <button class="btn pri" data-a="meal" data-s="${nx.slot}" style="height:46px">Done</button>
        <button class="btn sec" data-a="offPlan" data-s="${nx.slot}" style="height:46px;font-size:14px">Ate something else</button>
        <button class="iconbtn" data-a="remindNext" aria-label="Remind me" style="width:48px;height:46px">${svg(IC.bell, 18)}</button>
      </div>
    </div></div>` : `<div class="card pad" style="display:flex;align-items:center;gap:14px"><span style="width:40px;height:40px;border-radius:3px;background:var(--met);color:#0E0F11;display:flex;align-items:center;justify-content:center">${svg(IC.check, 18, 2.5)}</span><span><span style="display:block;font-size:16px;font-weight:600">All meals done</span><span class="small mut">${I.kE} kcal · ${I.pE} g protein today</span></span></div>`;
  const RO = 2 * Math.PI * 50, RI = 2 * Math.PI * 39;
  const rings = `<div class="card" style="padding:16px 18px;display:flex;align-items:center;gap:18px;background:radial-gradient(120% 90% at 0% 0%,rgba(176,56,79,.18),rgba(176,56,79,0) 60%),#121315">
    <svg width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="${I.kE} of ${I.target} kcal, ${I.pE} of ${I.T.prot} g protein" style="flex-shrink:0">
      <defs><linearGradient id="silv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2F3F5"/><stop offset="0.55" stop-color="#C2C6CB"/><stop offset="1" stop-color="#7F848A"/></linearGradient></defs>
      <circle cx="60" cy="60" r="50" fill="none" stroke="#1F2023" stroke-width="8"/>
      <circle class="ring" data-to="${(kPct * RO).toFixed(1)}" data-c="${RO.toFixed(1)}" data-key="k" cx="60" cy="60" r="50" fill="none" stroke="url(#silv)" stroke-width="8" stroke-linecap="${kPct > 0 ? 'round' : 'butt'}" stroke-dasharray="${(kPct * RO).toFixed(1)} ${RO.toFixed(1)}" transform="rotate(-90 60 60)"/>
      <circle cx="60" cy="60" r="39" fill="none" stroke="#1F2023" stroke-width="6"/>
      <circle class="ring" data-to="${(pPct * RI).toFixed(1)}" data-c="${RI.toFixed(1)}" data-key="p" cx="60" cy="60" r="39" fill="none" stroke="#B0384F" stroke-width="6" stroke-linecap="${pPct > 0 ? 'round' : 'butt'}" stroke-dasharray="${(pPct * RI).toFixed(1)} ${RI.toFixed(1)}" transform="rotate(-90 60 60)"/>
    </svg>
    <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:10px">
      <div><div class="d" id="kLeft" data-to="${Math.max(0, I.target - I.kE)}" style="font-size:34px;font-weight:600;line-height:1">${Math.max(0, I.target - I.kE)}</div><div class="xs mut" style="margin-top:4px">kcal left</div></div>
      <div class="sb small"><span class="mut" style="display:flex;align-items:center;gap:6px"><span style="width:6px;height:6px;background:#C9CCD1"></span>Calories</span><span class="d">${I.kE} <span style="color:#62666C">/ ${I.target}</span></span></div>
      <div class="sb small"><span class="mut" style="display:flex;align-items:center;gap:6px"><span style="width:6px;height:6px;background:#B0384F"></span>Protein</span><span class="d">${I.pE} <span style="color:#62666C">/ ${I.T.prot} g</span></span></div>
    </div></div>`;
  const open = !!U.planOpen;
  return `${header()}
  ${title(`${LONGDAYS[now.getDay()]}, ${now.getDate()} ${MONTHS[now.getMonth()]} · ${ph.name} · week ${Math.min(ph.wk, ph.len)} of ${ph.len}`, I.type === 'gym' ? 'Gym day' : 'Rest day')}
  ${phaseBanner}${typeof boxAlert === 'function' ? boxAlert() : ''}
  ${hero}
  ${rings}
  <button class="card" data-a="syncSteps" style="display:flex;align-items:center;gap:14px;padding:14px 16px;text-align:left;background:radial-gradient(110% 120% at 0% 0%,rgba(111,183,255,.14),rgba(0,0,0,0) 60%),#121315">
    <span style="color:#9CCBFF">${svg(IC.steps, 20)}</span>
    <span style="flex:1;min-width:0"><span class="sb small"><span style="color:#9CCBFF">Steps</span><span class="d" style="font-weight:600">${steps.toLocaleString('en-US').replace(/,/g, ' ')} <span class="mut" style="font-weight:400">/ ${S.settings.stepGoal.toLocaleString('en-US').replace(/,/g, ' ')}</span></span></span>
    <span class="bar" style="display:block;margin-top:8px"><span style="display:block;height:3px;width:${stepPct}%;background:linear-gradient(90deg,#3F78B8,#9CCBFF)"></span></span></span>
  </button>
  <div class="card seg"><button class="${I.type === 'gym' ? 'on' : ''}" data-a="dayType" data-v="gym">Gym day</button><button class="${I.type === 'rest' ? 'on' : ''}" data-a="dayType" data-v="rest">Rest day</button></div>
  <div>
    <button class="sb" data-a="planToggle" style="width:100%;padding:0 2px 12px;text-align:left"><span class="h2 d">Today’s plan</span><span class="cap" style="display:flex;align-items:center;gap:6px">${Object.values(I.done).filter(Boolean).length} of ${I.rows.length} <span style="display:inline-block;transform:rotate(${open ? 90 : 0}deg);transition:transform .2s">${svg('M9 6l6 6-6 6', 14, 2)}</span></span></button>
    ${open ? `<div class="card">${meals}${extras}</div>
    <button class="btn sec" data-a="extra" style="margin-top:10px;height:44px;font-weight:500;font-size:14px">+ Extra snack</button>` : `<div class="card" style="display:flex;gap:8px;padding:12px;overflow-x:auto">${I.rows.map((x) => `<button data-a="planToggle" style="flex-shrink:0;width:56px;position:relative;opacity:${I.done[x.slot] ? .4 : 1}">${x.r ? cover(x.r, 56, true) : ''}<span style="position:absolute;left:0;right:0;bottom:0;height:3px;background:${SLOT_COL[x.slot]}"></span></button>`).join('')}</div>`}
  </div>
  <button class="card pad" data-a="studio" style="display:flex;align-items:center;gap:14px;text-align:left;${studio ? 'background:linear-gradient(180deg,#5A1724,#3A0E17);box-shadow:0 0 0 1px rgba(222,122,140,.25)' : ''}">
    <span style="width:40px;height:40px;border-radius:3px;display:flex;align-items:center;justify-content:center;flex-shrink:0;${studio ? 'background:rgba(255,255,255,.14);color:#F3E9EB' : 'background:var(--met);color:#0E0F11'}">${svg(IC.moon, 18)}</span>
    <span style="flex:1"><span style="display:block;font-size:15px;font-weight:500">${studio ? 'Studio mode is on' : "Kid's asleep"}</span><span class="small" style="display:block;margin-top:3px;line-height:1.45;color:${studio ? '#E6CFD3' : 'var(--mut)'}">${studio ? `Snack, then the kitchen closes in ${S.settings.kitchenMin} min.` : 'Starts studio mode · snack, then kitchen closes'}</span></span>
  </button>`;
}

function boxAlert() {
  const B = S.boxes || { fridge: 0, freezer: 0 }; const now = new Date();
  const wedEve = now.getDay() === 3 && now.getHours() >= 17;
  if (!B.freezer || !(B.fridge <= 1 || wedEve) || S.boxes.movedAt === today()) return '';
  return `<div class="card pad" style="display:flex;align-items:center;gap:14px;background:radial-gradient(120% 120% at 0% 0%,rgba(143,199,255,.16),rgba(0,0,0,0) 60%),#121315">
    <span style="flex:1"><span style="display:block;font-size:15px;font-weight:600">Move ${B.freezer} box${B.freezer > 1 ? 'es' : ''} to the fridge</span><span class="small mut">${B.fridge} left in the fridge — they need a night to thaw.</span></span>
    <button class="chip on" data-a="boxMove" style="height:40px">Done</button></div>`;
}
function stepMinutes(t) { const m = String(t).match(/(\d+)(?:\s*[–-]\s*(\d+))?\s*min/); return m ? Number(m[2] || m[1]) : 0; }
function fmtClock(sec) { sec = Math.max(0, Math.ceil(sec)); return `${Math.floor(sec / 60)}:${pad2(sec % 60)}`; }
function scrCook() {
  const C = U.cook; const r = recipeById(C.r); if (!r) { U.tab = 'plan'; return scrPlan(); }
  const steps = stepsOf(r); const i = C.i;
  const today_ = dayTypeFor(new Date()); const type = DAY_SLOTS[today_].includes(r.slot) ? today_ : 'gym';
  const row = planFor(type, { ...S.plan[type], [r.slot]: r.id }).find((x) => x.slot === r.slot);
  const top = `<div class="sb" style="align-items:center;height:44px"><button class="iconbtn" data-a="cookExit" aria-label="Close cooking mode">${svg('M6 6l12 12M18 6L6 18', 18, 2)}</button><span class="cap">${i < 0 ? 'Ingredients' : `Step ${i + 1} of ${steps.length}`}</span><span style="width:40px"></span></div>
    <div class="bar"><div style="width:${((i + 1) / (steps.length + 1)) * 100}%;background:var(--met)"></div></div>`;
  let body;
  if (i < 0) {
    body = `<div class="h1 d" style="font-size:28px">${esc(r.name)}</div><div class="cap">${C.mult > 1 ? `Batch × ${C.mult} — weigh into ${C.mult} boxes` : 'One portion'}</div>
      <div class="card">${row.items.map((it) => `<div class="row" style="justify-content:space-between"><span style="font-size:16px;color:#C9CCD1">${esc(it.n)}</span><span class="d" style="font-size:16px;font-weight:600">${niceQty(Math.round(it.q * C.mult), it.unit)}</span></div>`).join('')}</div>`;
  } else {
    const t = steps[i]; const mins = stepMinutes(t); const running = U.cookEnd && U.cookStep === i;
    body = `<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:26px;min-height:46vh">
      <div class="d" style="font-size:30px;font-weight:600;line-height:1.3">${esc(t)}</div>
      ${mins ? `<button class="card" data-a="cookTimer" data-m="${mins}" style="padding:20px;display:flex;align-items:center;justify-content:space-between;${running ? 'box-shadow:0 0 0 1.5px var(--bordT)' : ''}"><span style="display:flex;align-items:center;gap:10px;color:${running ? 'var(--bordT)' : '#C9CCD1'}">${svg(IC.clock, 22)}<span style="font-size:15px">${running ? 'Tap to stop' : 'Start timer'}</span></span><span class="d" id="cookTimer" style="font-size:40px;font-weight:600">${running ? fmtClock((U.cookEnd - Date.now()) / 1000) : fmtClock(mins * 60)}</span></button>` : ''}
    </div>`;
  }
  const last = i >= steps.length - 1;
  return `${top}${body}
    <div class="grid2" style="position:sticky;bottom:calc(var(--sab) + 12px)"><button class="btn sec" data-a="cookPrev" style="height:56px" ${i < 0 ? 'disabled' : ''}>Back</button><button class="btn pri" data-a="${last ? 'cookExit' : 'cookNext'}" style="height:56px">${last ? 'Done' : i < 0 ? 'Start' : 'Next'}</button></div>`;
}
async function wake(on) {
  try { if (on && 'wakeLock' in navigator) { U.wl = await navigator.wakeLock.request('screen'); } else if (!on && U.wl) { await U.wl.release(); U.wl = null; } } catch (e) { /* not supported */ }
}
function scrRecipes(embedded) {
  const type = dayTypeFor(new Date());
  const rType = U.rSlot === 'pg' ? 'gym' : type;
  const chips = Object.entries(SLOT).map(([id, v]) => `<button class="chip ${U.rSlot === id ? 'on' : ''}" data-a="rSlot" data-s="${id}" style="display:flex;align-items:center;gap:7px"><span style="width:7px;height:7px;background:${SLOT_COL[id]}"></span>${id === 's' ? 'Snack' : v.label}</button>`).join('');
  const cards = S.recipes.filter((r) => r.slot === U.rSlot).map((r) => {
    const row = planFor(rType, { ...S.plan[rType], [r.slot]: r.id }).find((x) => x.slot === r.slot);
    const inGym = S.plan.gym[r.slot] === r.id, inRest = S.plan.rest[r.slot] === r.id;
    const lines = row.items.map((it) => `<div class="sb" style="font-size:13px"><span style="color:#A4A8AE">${esc(it.n)}</span><span class="d" style="font-weight:600;color:${it.scaled ? '#F2F3F5' : 'var(--mut)'}">${qtxt(it.q, it.unit)}</span></div>`).join('');
    const btn = (t, on, lbl) => `<button class="btn ${on ? 'sec' : 'pri'}" style="height:42px;font-size:13px;font-weight:500;${on ? 'color:var(--mut)' : ''}" data-a="usePlan" data-r="${r.id}" data-t="${t}">${on ? `✓ ${lbl}` : `Use · ${lbl}`}</button>`;
    return `<div class="card" style="overflow:hidden">
      <div style="position:relative"><button data-a="openRecipe" data-r="${r.id}" aria-label="Open ${esc(r.name)}" style="display:block;width:100%">${cover(r, 170)}</button>
        <button data-a="photo" data-r="${r.id}" aria-label="${PH[r.id] ? 'Change photo' : 'Add photo'}" style="position:absolute;right:10px;bottom:10px;height:36px;padding:0 12px;border-radius:3px;background:rgba(7,7,8,.72);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#E4E6E9;font-size:12px;font-weight:600;display:flex;align-items:center;gap:6px">${svg(IC.camera, 15)}${PH[r.id] ? 'Change' : 'Add photo'}</button>
      </div>
      <div class="pad" style="display:flex;flex-direction:column;gap:14px">
      <div style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start">
        <button data-a="openRecipe" data-r="${r.id}" style="text-align:left"><div style="font-size:16px;font-weight:600">${esc(r.name)}</div><div class="small mut" style="margin-top:4px">${esc(r.tag || '')} · <span style="color:#C9CCD1">Method ›</span></div></button>
        <div style="text-align:right;flex-shrink:0"><div class="d" style="font-size:17px;font-weight:600">${row.k}<span class="small mut" style="font-weight:500"> kcal</span></div><div class="d small prot" style="margin-top:2px;font-weight:500">${row.p} g protein</div></div>
      </div>
      <div style="display:flex;flex-direction:column;gap:9px;border-top:1px solid var(--line);padding-top:14px">${lines}</div>
      <div style="display:flex;gap:8px">${r.slot === 'pg' ? btn('gym', inGym, 'Gym days') : btn('gym', inGym, 'Gym days') + btn('rest', inRest, 'Rest days')}<button class="iconbtn" style="height:42px;width:46px;flex-shrink:0" data-a="editRecipe" data-r="${r.id}" aria-label="Edit recipe">${svg(IC.edit, 16)}</button></div>
    </div></div>`;
  }).join('');
  return `${embedded ? '' : header() + title(`Scaled to your ${type === 'gym' ? 'gym' : 'rest'} day targets`, 'Recipes')}
  <div class="chips">${chips}</div>
  ${U.rSlot === 'pg' && type === 'rest' ? '<div class="small mut" style="margin-top:-6px">Gym days only</div>' : ''}
  ${cards || '<div class="card pad mut">No recipes here yet.</div>'}
  <div class="grid2"><button class="btn pri" data-a="newRecipe">+ New recipe</button><button class="btn sec" data-a="ingredients">Ingredients</button></div>
  <div class="grid2"><button class="btn sec" data-a="shareRecipes" style="font-size:14px">Share recipes</button><button class="btn sec" data-a="import" style="font-size:14px">Import recipes</button></div>
  <div class="small" style="color:var(--dim);line-height:1.5">Bright amounts scale with your calorie target. Sauces, veg and fixed items stay the same.</div>`;
}

function scrPlan() {
  const v = U.planView || 'week';
  return `${header()}${title(v === 'week' ? 'Pick once on Sunday · follow all week' : 'Same calories per meal · pick what you like', 'Plan')}
  <div class="card seg"><button class="${v === 'week' ? 'on' : ''}" data-a="planView" data-v="week">Week</button><button class="${v === 'recipes' ? 'on' : ''}" data-a="planView" data-v="recipes">Recipes</button></div>
  ${v === 'week' ? scrPrep('plan') : scrRecipes(true)}`;
}
function scrRecipe() {
  const r = recipeById(U.recipeId);
  if (!r) { U.tab = 'recipes'; return scrRecipes(); }
  const today = dayTypeFor(new Date());
  const type = DAY_SLOTS[today].includes(r.slot) ? today : 'gym';
  const row = planFor(type, { ...S.plan[type], [r.slot]: r.id }).find((x) => x.slot === r.slot);
  const inGym = S.plan.gym[r.slot] === r.id, inRest = S.plan.rest[r.slot] === r.id;
  const src = coverSrc(r);
  const hero = src ? `<img src="${src}" alt="${esc(r.name)}" style="width:100%;aspect-ratio:1/1;object-fit:cover;display:block">` : `<div style="aspect-ratio:1/1">${cover(r, 400)}</div>`;
  const hasBatch = U.batchFor === r.id && U.batchN > 1, mult = hasBatch && U.batchOn ? U.batchN : 1;
  const ing = row.items.map((it) => `<div class="row" style="justify-content:space-between;padding:12px 16px"><span style="font-size:15px;color:#C9CCD1">${esc(it.n)}</span><span class="d" style="font-weight:600;color:${it.scaled ? '#F2F3F5' : 'var(--mut)'}">${niceQty(Math.round(it.q * mult), it.unit)}</span></div>`).join('');
  const batchSeg = hasBatch ? `<div class="card seg" style="margin-bottom:12px"><button class="${mult === 1 ? 'on' : ''}" data-a="batchSet" data-v="0">1 portion</button><button class="${mult > 1 ? 'on' : ''}" data-a="batchSet" data-v="1">Sunday batch × ${U.batchN}</button></div>` : '';
  const st = stepsOf(r).map((t, i) => `<div style="display:flex;gap:14px;align-items:flex-start"><span class="d" style="width:28px;height:28px;flex-shrink:0;border-radius:3px;background:var(--well);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;color:${SLOT_COL[r.slot]}">${i + 1}</span><span style="font-size:15px;line-height:1.55;color:#D6D8DB;padding-top:3px">${esc(t)}</span></div>`).join('');
  const useBtn = (t, on, lbl) => `<button class="btn ${on ? 'sec' : 'pri'}" style="height:46px;font-size:14px;${on ? 'color:var(--mut)' : ''}" data-a="usePlan" data-r="${r.id}" data-t="${t}">${on ? `✓ ${lbl}` : `Use · ${lbl}`}</button>`;
  return `<div style="margin:calc(-1 * (var(--sat) + 14px)) -18px 0;position:relative">${hero}
    <div style="position:absolute;inset:auto 0 0 0;height:140px;background:linear-gradient(180deg,rgba(7,7,8,0),#070708)"></div>
    <button class="iconbtn" data-a="backRecipe" aria-label="Back" style="position:absolute;left:14px;top:calc(var(--sat) + 10px);background:rgba(7,7,8,.6);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)">${svg('M15 5l-7 7 7 7', 18, 2)}</button>
    <button class="iconbtn" data-a="photo" data-r="${r.id}" aria-label="Change photo" style="position:absolute;right:14px;top:calc(var(--sat) + 10px);background:rgba(7,7,8,.6);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)">${svg(IC.camera, 17)}</button>
  </div>
  <div style="margin-top:-36px;position:relative">
    <div style="display:flex;gap:8px;align-items:center"><span style="width:7px;height:7px;background:${SLOT_COL[r.slot]}"></span><span class="tag" style="color:${SLOT_COL[r.slot]}">${esc(SLOT[r.slot].label.toUpperCase())} · ${esc(SLOT[r.slot].when.toUpperCase())}</span></div>
    <div class="h1 d" style="font-size:30px;line-height:1.15;margin-top:6px">${esc(r.name)}</div>
    <div class="cap" style="margin-top:6px">${esc(r.tag || '')}</div>
  </div>
  <div class="grid2">
    <div class="card pad"><div class="small mut">Calories</div><div class="d" style="font-size:26px;font-weight:600;margin-top:2px">${row.k}<span class="small mut" style="font-weight:500"> kcal</span></div></div>
    <div class="card pad"><div class="small mut">Protein</div><div class="d prot" style="font-size:26px;font-weight:600;margin-top:2px">${row.p}<span class="small mut" style="font-weight:500"> g</span></div></div>
  </div>
  <div><div class="sb" style="padding:0 2px 12px"><div class="h2 d">Ingredients</div><div class="cap">${mult > 1 ? `${mult} boxes · weigh into ${mult}` : `your ${type} day`}</div></div>${batchSeg}<div class="card">${ing}</div>
  <div class="small" style="color:var(--dim);margin-top:8px;line-height:1.5">Bright amounts are scaled to your target. Muted ones stay fixed.</div></div>
  ${st ? `<div><div class="h2 d" style="padding:0 2px 14px">Method</div><div style="display:flex;flex-direction:column;gap:14px">${st}</div></div>` : ''}
  ${stepsOf(r).length ? `<button class="btn pri" data-a="cookStart" data-r="${r.id}" style="height:52px;display:flex;align-items:center;justify-content:center;gap:10px">${svg('M7 4l12 8-12 8z', 16, 2)} Start cooking${mult > 1 ? ` · × ${mult}` : ''}</button>` : ''}
  <div style="display:flex;gap:8px">${r.slot === 'pg' ? useBtn('gym', inGym, 'Gym days') : useBtn('gym', inGym, 'Gym days') + useBtn('rest', inRest, 'Rest days')}</div>
  <button class="btn sec" data-a="photo" data-r="${r.id}">${PH[r.id] ? 'Change photo' : 'Add photo'}</button>
  <button class="btn sec" data-a="editRecipe" data-r="${r.id}">Edit recipe</button>`;
}

function weekDates() {
  const d = new Date(); const dow = (d.getDay() + 6) % 7; // Monday = 0
  const mon = new Date(d); mon.setDate(d.getDate() - dow + (d.getDay() === 0 ? 7 : 0));
  return Array.from({ length: 7 }, (_, i) => { const x = new Date(mon); x.setDate(mon.getDate() + i); return x; });
}
function prepData() {
  const dates = weekDates();
  const wk = dkey(dates[0]);
  if (S.prep.week !== wk) { S.prep = { week: wk, shop: {}, steps: {} }; save(); }
  const agg = {}, boxes = {};
  dates.forEach((dt, idx) => {
    const type = dayTypeFor(dt);
    planFor(type, choiceFor(dt)).forEach((row) => {
      if (row.slot === 'l' && idx < 5 && row.r) { boxes[row.r.id] = boxes[row.r.id] || { r: row.r, n: 0, days: [], items: {} }; const b = boxes[row.r.id]; b.n++; b.days.push(idx); row.items.forEach((it) => { if (it.scaled) b.items[it.i] = (b.items[it.i] || 0) + it.q; }); }
      const mult = row.slot === 'd' ? (S.settings.familyN || 1) : 1;
      row.items.forEach((it) => { if (S.ingredients[it.i]?.noShop) return; agg[it.i] = (agg[it.i] || 0) + Math.round(it.q * mult); });
    });
  });
  return { wk, agg, boxes };
}
function niceQty(q, unit) {
  if (unit === 'pc') return `${q} pc`;
  const big = (x) => (Number.isInteger(x) ? String(x) : fmt1(x));
  if (unit === 'ml') return q >= 1000 ? `${big(q / 1000)} l` : `${q} ml`;
  return q >= 1000 ? `${big(q / 1000)} kg` : `${q} g`;
}
function scrPrep(mode = 'prep') {
  const P = prepData();
  const boxList = Object.values(P.boxes);
  const totalBoxes = boxList.reduce((a, b) => a + b.n, 0);
  const freezeN = boxList.reduce((a, b) => a + b.days.filter((d) => d >= 3).length, 0);
  const stepsDef = [
    ...boxList.map((b) => ({ id: 'cook-' + b.r.id, r: b.r.id, n: b.n, t: `Cook ${b.r.name} × ${b.n} — ${Object.entries(b.items).map(([i, q]) => `${S.ingredients[i]?.n.toLowerCase()} ${niceQty(q, S.ingredients[i]?.unit)}`).join('; ')}` })),
    { id: 'portion', t: `Portion ${totalBoxes} boxes — weigh each one` },
    { id: 'freeze', t: `Thu–Fri boxes (${freezeN}) into the freezer` },
    { id: 'snacks', t: 'Pre-portion snacks (chips 25 g bags)' }
  ];
  U.prepTotals = { totalBoxes, freezeN };
  const B = S.boxes || { fridge: 0, freezer: 0 };
  const fridge = B.fridge, freezer = B.freezer;
  const steps = stepsDef.map((s, i) => { const on = !!S.prep.steps[s.id]; return `<div class="row"><button class="chk sm ${on ? 'on' : ''}" style="width:30px;height:30px;${on ? 'color:#0E0F11' : ''}" data-a="prepStep" data-id="${s.id}" aria-label="Mark step done">${on ? '✓' : i + 1}</button>${s.r ? `<button data-a="openBatch" data-r="${s.r}" data-n="${s.n}" style="flex:1;text-align:left;display:flex;align-items:center;gap:12px"><span style="width:40px;height:40px;flex-shrink:0">${cover(recipeById(s.r), 40, true)}</span><span style="flex:1;font-size:14px;line-height:1.45" class="${on ? 'strike' : ''}">${esc(s.t)}</span><span style="color:var(--dim)">${svg('M9 6l6 6-6 6', 16, 2)}</span></button>` : `<span style="flex:1;font-size:14px;line-height:1.45" class="${on ? 'strike' : ''}">${esc(s.t)}</span>`}</div>`; }).join('');
  let total = 0, priced = 0;
  const shopRow = ([i, q]) => {
    const on = !!S.prep.shop[i]; const ing = S.ingredients[i] || {}; const pk = packOf(i);
    const n = pk.size ? Math.max(1, Math.ceil(q / pk.size - 0.05)) : null;
    const cost = n && pk.price != null ? n * pk.price : null;
    if (cost != null && !pk.pantry) { total += cost; priced++; }
    const packTxt = n ? (pk.size === 1 ? `${n} pc` : `${n} × ${pk.lbl || niceQty(pk.size, ing.unit)}`) : niceQty(q, ing.unit);
    return `<button class="row" style="width:100%;text-align:left" data-a="shop" data-i="${i}"><span class="chk sm ${on ? 'on' : ''}" style="width:22px;height:22px">${on ? '<span style="color:#0E0F11">✓</span>' : ''}</span><span style="flex:1;min-width:0"><span style="display:block;font-size:14px" class="${on ? 'strike' : ''}">${esc(ing.n)}</span><span class="xs mut">need ${niceQty(q, ing.unit)}${cost != null && !pk.pantry ? ` · ~${cost.toFixed(2)} €` : ''}</span></span><span class="d" style="font-size:14px;font-weight:600;color:${on ? 'var(--dim)' : '#E6E8EB'};text-align:right">${packTxt}</span></button>`;
  };
  const sorted = Object.entries(P.agg).sort((a, b) => (S.ingredients[a[0]]?.n || '').localeCompare(S.ingredients[b[0]]?.n || ''));
  const shop = sorted.filter(([i]) => !packOf(i).pantry).map(shopRow).join('');
  const pantry = sorted.filter(([i]) => packOf(i).pantry).map(shopRow).join('');
  const done = Object.values(S.prep.steps).filter(Boolean).length;
  const dates = weekDates();
  if (U.wDay == null) U.wDay = new Date().getDay();
  const order = [1, 2, 3, 4, 5, 6, 0];
  const chips = order.map((dw) => { const dt = dates[(dw + 6) % 7]; const gym = dayTypeFor(dt) === 'gym'; return `<button class="chip ${U.wDay === dw ? 'on' : ''}" data-a="wDay" data-d="${dw}" style="flex:1;padding:0;height:52px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px"><span style="font-size:12px">${DAYS[dw].slice(0, 2)}</span><span class="d" style="font-size:11px;opacity:.75">${dt.getDate()}</span><span style="width:4px;height:4px;background:${gym ? (U.wDay === dw ? '#0E0F11' : '#C9CCD1') : 'transparent'}"></span></button>`; }).join('');
  const wdt = dates[(U.wDay + 6) % 7], wtype = dayTypeFor(wdt);
  const wrows = planFor(wtype, choiceFor(wdt));
  const wk = wrows.reduce((a, x) => a + x.k, 0), wp = wrows.reduce((a, x) => a + x.p, 0);
  const plan = wrows.map((x) => `<button class="row" style="width:100%;text-align:left" data-a="pickMeal" data-s="${x.slot}">
      <span style="width:46px;height:46px;flex-shrink:0;margin:-4px 0">${x.r ? cover(x.r, 46, true) : ''}</span>
      <span style="flex:1;min-width:0"><span style="display:flex;gap:7px;align-items:center"><span style="width:6px;height:6px;background:${SLOT_COL[x.slot]}"></span><span class="tag" style="color:${SLOT_COL[x.slot]}">${esc(SLOT[x.slot].label.toUpperCase())}</span></span><span style="display:block;font-size:15px;font-weight:500;margin-top:3px">${esc(x.r ? x.r.name : 'Pick a recipe')}</span></span>
      <span class="d small mut" style="flex-shrink:0">${x.k}</span><span style="color:var(--dim)">${svg('M9 6l6 6-6 6', 16, 2)}</span></button>`).join('');
  const plannerHtml = `
  <div style="display:flex;gap:5px">${chips}</div>
  <div><div class="sb" style="padding:0 2px 12px"><div class="h2 d">${LONGDAYS[U.wDay]} · ${wtype === 'gym' ? 'gym day' : 'rest day'}</div><div class="cap d">${wk} kcal · <span class="prot">${wp} g</span></div></div>
  <div class="card">${plan}</div>
  <button class="btn sec" data-a="applyDay" style="margin-top:10px;height:44px;font-size:14px;font-weight:500">Copy this day to all ${wtype === 'gym' ? 'gym' : 'rest'} days</button></div>`;
  if (mode === 'plan') return plannerHtml;
  return `${header()}${title('Sunday · about 3 hours', 'Prep')}
  <div class="grid2"><div class="card pad"><div class="small mut">Fridge</div><div class="d" style="font-size:38px;font-weight:600">${fridge}</div></div><div class="card pad"><div class="small mut">Freezer</div><div class="d prot" style="font-size:38px;font-weight:600">${freezer}</div></div></div>
  <div class="small" style="color:#A6AAB0;line-height:1.5;padding:0 2px">Counts update as you tick lunches. Wednesday evening — move the freezer boxes to the fridge.</div>
  <div class="grid2"><button class="btn sec" data-a="boxAdj" data-w="fridge" data-v="-1" style="height:40px;font-size:13px">− fridge box</button><button class="btn sec" data-a="boxMove" style="height:40px;font-size:13px">Freezer → fridge</button></div>
  <div><div class="sb" style="padding:0 2px 12px"><div class="h2 d">Cooking</div><div class="cap d">${done} / ${stepsDef.length}</div></div><div class="card">${steps}</div></div>
  <div><div class="sb" style="padding:0 2px 12px"><div class="h2 d">Shopping · this week</div><div class="cap d">${Object.values(S.prep.shop).filter(Boolean).length} / ${Object.keys(P.agg).length}</div></div>
  <div class="card" style="margin-bottom:10px"><div class="row" style="justify-content:space-between"><span style="font-size:14px;color:#A4A8AE">Dinner portions<span class="xs mut" style="display:block;margin-top:2px">you + family, for the shopping list</span></span><div class="step"><button data-a="famN" data-v="-0.5" aria-label="Fewer portions">−</button><span class="v d">${S.settings.familyN}</span><button data-a="famN" data-v="0.5" aria-label="More portions">+</button></div></div></div>
  <div class="card pad" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;background:radial-gradient(120% 120% at 0% 0%,rgba(201,204,209,.08),rgba(0,0,0,0) 60%),#121315"><span><span class="small mut" style="display:block">This week ≈</span><span class="d" style="font-size:30px;font-weight:600">${total.toFixed(0)} €</span></span><button class="chip" data-a="ingredients" style="height:36px">Edit prices</button></div>
  <div class="card">${shop}</div>
  ${pantry ? `<div class="small mut" style="padding:14px 2px 8px">Check you have</div><div class="card">${pantry}</div>` : ''}
  <div class="xs" style="color:var(--dim);margin-top:8px;line-height:1.5">Prices are estimates — set your own per pack in Ingredients.</div>
  <button class="btn sec" data-a="shareList" style="margin-top:10px;height:44px;font-size:14px">Share shopping list</button></div>`;
}

function weekReview() {
  let planned = 0, onPlan = 0, off = 0, protDays = 0, protSum = 0; const why = {};
  for (let i = 6; i >= 0; i--) {
    const dt = daysAgo(i), k = dkey(dt), type = dayTypeFor(dt);
    const rows = planFor(type, choiceFor(dt));
    const m = S.logs.meals[k] || {}, sw = S.logs.swap[k] || {}, ex = S.logs.extras[k] || [];
    let p = 0, any = false;
    rows.forEach((x) => { planned++; if (sw[x.slot]) { off++; why[sw[x.slot].why] = (why[sw[x.slot].why] || 0) + 1; p += sw[x.slot].p; any = true; } else if (m[x.slot]) { onPlan++; p += x.p; any = true; } });
    ex.forEach((e) => { p += e.p; any = true; });
    if (any) { protDays++; protSum += p; }
  }
  const from = dkey(daysAgo(6));
  const gymDone = S.gymHistory.filter((h) => h.d >= from).length;
  const gymPlanned = [0, 1, 2, 3, 4, 5, 6].filter((i) => dayTypeFor(daysAgo(i)) === 'gym').length;
  const W = S.weights.slice().sort((a, b) => a.d.localeCompare(b.d));
  const prev = dkey(daysAgo(13));
  const avg = (a) => a.length ? a.reduce((x, y) => x + y.kg, 0) / a.length : null;
  const thisW = avg(W.filter((w) => w.d >= from)), lastW = avg(W.filter((w) => w.d >= prev && w.d < from));
  return { planned, onPlan, off, why, prot: protDays ? Math.round(protSum / protDays) : null, gymDone, gymPlanned, dW: thisW != null && lastW != null ? thisW - lastW : null };
}
function calibration() {
  if (S.profile.pace === 1) return null;
  if (S.calibAt && (Date.now() - new Date(S.calibAt + 'T00:00:00').getTime()) < 14 * 864e5) return null;
  const W = S.weights.slice().sort((a, b) => a.d.localeCompare(b.d)).filter((w) => w.d >= dkey(daysAgo(21)));
  if (W.length < 3) return null;
  const span = (new Date(W[W.length - 1].d) - new Date(W[0].d)) / 864e5;
  if (span < 14) return null;
  const rate = (W[0].kg - W[W.length - 1].kg) / (span / 7);
  if (rate < 0.3) return { rate, v: -100, msg: `You’re losing about ${fmt1(Math.max(0, rate))} kg a week — slower than planned. Drop 100 kcal a day?` };
  if (rate > 1.0) return { rate, v: 100, msg: `You’re losing about ${fmt1(rate)} kg a week — fast enough to cost muscle. Add 100 kcal a day?` };
  return null;
}
function weightChart(Wall, T) {
  const rng = U.wRange || '3m'; const days = { '1m': 31, '3m': 92, all: 1e5 }[rng];
  const t0 = Date.now() - days * 864e5;
  const ts = (d) => new Date(d + 'T12:00:00').getTime();
  let W = Wall.filter((w) => ts(w.d) >= t0); if (!W.length) W = Wall.slice(-1);
  const ma = W.map((w) => { const t = ts(w.d); const win = Wall.filter((x) => ts(x.d) <= t && ts(x.d) > t - 7 * 864e5); return win.reduce((a, x) => a + x.kg, 0) / win.length; });
  const tA = ts(W[0].d), tB = Math.max(ts(W[W.length - 1].d), tA + 7 * 864e5);
  const projEnd = W[0].kg - T.lossWk * ((tB - tA) / (7 * 864e5));
  const lo = Math.min(...W.map((w) => w.kg), projEnd) - 0.4, hi = Math.max(...W.map((w) => w.kg)) + 0.4;
  const X = (t) => (18 + ((t - tA) / (tB - tA)) * 304).toFixed(1), Y = (kg) => (14 + ((hi - kg) / (hi - lo || 1)) * 122).toFixed(1);
  const maPts = W.map((w, i) => `${X(ts(w.d))},${Y(ma[i])}`).join(' ');
  const sel = U.wPt != null && W[U.wPt] ? U.wPt : null;
  const dots = W.map((w, i) => `<circle data-a="wPt" data-i="${i}" cx="${X(ts(w.d))}" cy="${Y(w.kg)}" r="${i === sel ? 6 : 3.2}" fill="${i === W.length - 1 || i === sel ? '#070708' : '#7F848A'}" stroke="${i === W.length - 1 || i === sel ? '#B0384F' : 'none'}" stroke-width="2.5"/><circle data-a="wPt" data-i="${i}" cx="${X(ts(w.d))}" cy="${Y(w.kg)}" r="14" fill="transparent"/>`).join('');
  const grid = [hi - 0.4, (hi + lo) / 2, lo + 0.4].map((v) => `<line x1="18" y1="${Y(v)}" x2="322" y2="${Y(v)}" stroke="#1A1B1E"/><text x="0" y="${Number(Y(v)) + 3}" fill="#4A4D52" font-size="9" font-family="inherit">${Math.round(v)}</text>`).join('');
  const info = sel != null ? `${esc(W[sel].d)} · <b class="d">${fmt1(W[sel].kg)} kg</b> · 7-day avg ${fmt1(ma[sel])}` : `7-day average <b class="d">${fmt1(ma[ma.length - 1])} kg</b>`;
  return `<div class="card seg" style="margin:0">${['1m', '3m', 'all'].map((r) => `<button class="${rng === r ? 'on' : ''}" data-a="wRange" data-v="${r}">${r === 'all' ? 'All' : r.toUpperCase()}</button>`).join('')}</div>
    <svg width="100%" viewBox="0 0 330 150" role="img" aria-label="Weight with 7-day average and plan" style="display:block;overflow:visible">${grid}
      <line x1="${X(tA)}" y1="${Y(W[0].kg)}" x2="${X(tB)}" y2="${Y(projEnd)}" stroke="#4A4D52" stroke-width="1.5" stroke-dasharray="3 6" stroke-linecap="round"/>
      ${W.length > 1 ? `<polyline class="draw" points="${maPts}" fill="none" stroke="#C9CCD1" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` : ''}${dots}</svg>
    <div class="small" style="color:#A4A8AE;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span>${info}</span><span style="margin-left:auto;display:flex;gap:10px" class="xs mut"><span><span style="display:inline-block;width:10px;height:2px;background:#C9CCD1;vertical-align:middle"></span> avg</span><span><span style="display:inline-block;width:6px;height:6px;background:#7F848A;vertical-align:middle"></span> weigh-in</span></span></div>`;
}
function scrWeight() {
  const T = targets();
  let W = S.weights.slice().sort((a, b) => a.d.localeCompare(b.d));
  if (!W.length) W = [{ d: today(), kg: S.profile.w }];
  const last = W[W.length - 1] || { kg: S.profile.w };
  if (U.draft == null) U.draft = last.kg;
  const n = Math.max(8, W.length);
  const first = W[0] || last;
  const xAt = (i) => Math.round((i / (n - 1)) * 300) + 5;
  const lo = Math.min(...W.map((w) => w.kg), first.kg - T.lossWk * (n - 1)) - 0.5, hi = Math.max(...W.map((w) => w.kg)) + 0.5;
  const yAt = (kg) => Math.round(15 + ((hi - kg) / (hi - lo || 1)) * 110);
  const real = W.map((w, i) => `${xAt(i)},${yAt(w.kg)}`).join(' ') + (W.length === 1 ? ` ${xAt(0) + 1},${yAt(W[0].kg)}` : '');
  const proj = Array.from({ length: n }, (_, i) => `${xAt(i)},${yAt(first.kg - T.lossWk * i)}`).join(' ');
  const delta = last.kg - first.kg;
  const hist = W.slice().reverse().slice(0, 8).map((w, i, arr) => { const prev = arr[i + 1]; const dd = prev ? w.kg - prev.kg : 0; return `<div class="row"><span style="flex:1;font-size:14px">${esc(w.d)}</span><span class="d small ${dd <= 0 ? 'mut' : 'prot'}">${prev ? (Math.abs(dd) < 0.05 ? '±0' : (dd < 0 ? '−' : '+') + fmt1(Math.abs(dd))) : ''}</span><span class="d" style="font-weight:600;min-width:64px;text-align:right">${fmt1(w.kg)} kg</span></div>`; }).join('');
  const R = weekReview(), cal = calibration();
  const whyTxt = Object.entries(R.why).map(([k, n]) => `${n}× ${WHY[k] ? WHY[k].toLowerCase() : k}`).join(', ');
  const review = `<div class="card pad" style="display:flex;flex-direction:column;gap:14px">
    <div class="sb"><div class="d" style="font-size:17px;font-weight:600">Last 7 days</div><div class="cap">${esc(phaseInfo().name)} · week ${Math.min(phaseInfo().wk, phaseInfo().len)}</div></div>
    <div class="grid2" style="row-gap:14px">
      <div><div class="small mut">Weight vs week before</div><div class="d" style="font-size:20px;font-weight:600;margin-top:3px;color:${R.dW == null || R.dW <= 0 ? '#E6E8EB' : 'var(--bordT)'}">${R.dW == null ? '—' : `${R.dW <= 0 ? '−' : '+'}${fmt1(Math.abs(R.dW))} kg`}</div></div>
      <div><div class="small mut">Meals on plan</div><div class="d" style="font-size:20px;font-weight:600;margin-top:3px">${R.onPlan}<span class="mut" style="font-size:14px"> / ${R.planned}</span></div></div>
      <div><div class="small mut">Protein per day</div><div class="d prot" style="font-size:20px;font-weight:600;margin-top:3px">${R.prot == null ? '—' : R.prot + ' g'}</div></div>
      <div><div class="small mut">Gym sessions</div><div class="d" style="font-size:20px;font-weight:600;margin-top:3px">${R.gymDone}<span class="mut" style="font-size:14px"> / ${R.gymPlanned}</span></div></div>
    </div>
    ${R.off ? `<div class="small" style="color:#A4A8AE;border-top:1px solid var(--line);padding-top:12px">Off-plan: ${R.off} — ${esc(whyTxt)}</div>` : ''}
  </div>`;
  const calCard = !cal ? '' : `<div class="card pad" style="display:flex;flex-direction:column;gap:12px;box-shadow:0 0 0 1px rgba(222,122,140,.3)">
    <div class="d" style="font-size:16px;font-weight:600">Calorie check</div><div class="small" style="color:#C9CCD1;line-height:1.5">${esc(cal.msg)}</div>
    <div class="grid2"><button class="btn pri" data-a="calib" data-v="${cal.v}">${cal.v > 0 ? '+' : '−'}100 kcal</button><button class="btn sec" data-a="calib" data-v="0">Not now</button></div></div>`;
  const WA = (S.waist || []).slice().sort((a, b) => a.d.localeCompare(b.d));
  const wLast = WA[WA.length - 1], wFirst = WA[0];
  if (U.waistDraft == null) U.waistDraft = wLast ? wLast.cm : 100;
  const wDue = !wLast ? 'Measure at the belly button, relaxed, morning' : (() => { const d = 14 - Math.floor((Date.now() - new Date(wLast.d + 'T00:00:00')) / 864e5); return d <= 0 ? 'Due today' : `Next in ${d} day${d === 1 ? '' : 's'}`; })();
  const waist = `<div class="card pad" style="display:flex;flex-direction:column;gap:14px">
    <div class="sb"><div class="d" style="font-size:17px;font-weight:600">Waist</div><div class="cap">${wDue}</div></div>
    <div class="sb" style="align-items:center"><div class="step"><button data-a="waistStep" data-v="-0.5" aria-label="Minus 0.5 cm">−</button><span class="v d" style="font-size:22px">${fmt1(U.waistDraft)} cm</span><button data-a="waistStep" data-v="0.5" aria-label="Plus 0.5 cm">+</button></div><button class="chip on" data-a="waistSave" style="height:44px">Save</button></div>
    ${wLast && WA.length > 1 ? `<div class="small" style="color:#A4A8AE">${fmt1(wLast.cm)} cm now · ${wLast.cm - wFirst.cm <= 0 ? '−' : '+'}${fmt1(Math.abs(wLast.cm - wFirst.cm))} cm since ${esc(wFirst.d)}</div>` : ''}
  </div>`;
  const progKeys = Object.keys(PH).filter((k) => k.startsWith('prog:')).sort();
  const lastProg = progKeys[progKeys.length - 1];
  const progDue = !lastProg ? 'Take your start photo' : (() => { const d = 28 - Math.floor((Date.now() - new Date(lastProg.slice(5) + 'T00:00:00')) / 864e5); return d <= 0 ? 'New photo due' : `Next in ${d} days`; })();
  const cmp = progKeys.length >= 2 ? `<div class="grid2">${[progKeys[0], lastProg].map((k) => `<div><img src="${PH[k]}" alt="Progress photo ${k.slice(5)}" style="width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:3px;display:block"><div class="xs mut" style="margin-top:6px;text-align:center">${k.slice(5)}</div></div>`).join('')}</div>` : '';
  const thumbs = progKeys.length ? `<div style="display:flex;gap:6px;overflow-x:auto">${progKeys.map((k) => `<button data-a="progDel" data-k="${k}" aria-label="Photo ${k.slice(5)}" style="flex-shrink:0;width:64px"><img src="${PH[k]}" alt="" style="width:64px;height:85px;object-fit:cover;border-radius:3px;display:block"><span class="xs mut" style="display:block;margin-top:3px">${k.slice(5, 10)}</span></button>`).join('')}</div>` : '';
  const photos = `<div class="card pad" style="display:flex;flex-direction:column;gap:14px">
    <div class="sb"><div class="d" style="font-size:17px;font-weight:600">Progress photos</div><div class="cap">${progDue}</div></div>
    ${cmp}${thumbs}
    <button class="btn sec" data-a="photo" data-r="prog:${today()}" style="height:44px;font-size:14px">${svg(IC.camera, 15)} Add today’s photo</button>
    <div class="xs" style="color:var(--dim)">Same mirror, same light, every 4 weeks. Photos stay on this phone.</div>
  </div>`;
  return `${header()}${title(`${LONGDAYS[S.settings.weighDay]} morning · before breakfast`, 'Weight')}
  ${calCard}${review}
  <div class="card" style="padding:24px 18px 18px;display:flex;flex-direction:column;gap:20px">
    <div class="sb" style="align-items:center"><button class="step" data-a="wStep" data-v="-0.1" aria-label="Minus 0.1 kg"><span class="iconbtn" style="width:50px;height:50px;background:var(--well);font-size:20px;color:var(--tx)">−</span></button>
    <div style="text-align:center"><div class="d" style="font-weight:600;font-size:58px;line-height:1">${fmt1(U.draft)}</div><div class="small mut" style="margin-top:8px">kg</div></div>
    <button class="step" data-a="wStep" data-v="0.1" aria-label="Plus 0.1 kg"><span class="iconbtn" style="width:50px;height:50px;background:var(--well);font-size:20px;color:var(--tx)">+</span></button></div>
    <button class="btn pri" data-a="wSave">Save weigh-in</button>
  </div>
  <div class="card pad" style="display:flex;flex-direction:column;gap:14px">
    <div class="sb"><div class="d" style="font-size:17px;font-weight:600">Trend</div><div class="d" style="font-size:14px;font-weight:600;color:${delta <= 0 ? '#E6E8EB' : 'var(--bordT)'}">${W.length > 1 ? `${delta <= 0 ? '−' : '+'}${fmt1(Math.abs(delta))} kg` : `${fmt1(last.kg)} kg`}</div></div>
    ${weightChart(W, T)}
    <div class="sb xs mut"><span>Start ${fmt1(first.kg)} kg</span><span>Plan −${fmt1(T.lossWk)} kg / week</span></div>
  </div>
  <div class="small" style="color:var(--dim);line-height:1.5;padding:0 2px">Saving a weigh-in also updates your profile, so calorie targets and recipe portions follow you down.</div>
  ${waist}${photos}
  ${hist ? `<div><div class="h2 d" style="padding:0 2px 12px">History</div><div class="card">${hist}</div></div>` : ''}`;
}

const repsOf = (v, e) => (v === true ? e.reps : (typeof v === 'number' ? v : null));
const e1rm = (w, r) => w * (1 + r / 30);
function lastTxt(e) {
  const h = (S.exHist || {})[e.id]; const l = h && h[h.length - 1];
  if (!l) return 'first time';
  const u = e.unit === 's' ? ' s' : '';
  return e.unit === 'kg' ? `${l.w} kg × ${l.reps.join(' · ')}` : `${l.reps.join(' · ')}${u}`;
}
let AC = null;
function audioUnlock() { try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) { /* no audio */ } }
function beep() {
  if (!AC) return;
  try { [0, 0.25].forEach((t) => { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(0.0001, AC.currentTime + t); g.gain.exponentialRampToValueAtTime(0.3, AC.currentTime + t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, AC.currentTime + t + 0.18); o.connect(g).connect(AC.destination); o.start(AC.currentTime + t); o.stop(AC.currentTime + t + 0.2); }); } catch (e) { /* ignore */ }
}
function gymDayKey() {
  if (U.gymDay && S.program[U.gymDay]) return U.gymDay;
  const d = new Date().getDay();
  if (S.program[d]) return String(d);
  const keys = Object.keys(S.program).map(Number).sort((a, b) => a - b);
  return String(keys.find((k) => k > d) ?? keys[0]);
}
function scrWorkout() {
  const day = S.program[gymDayKey()]; const ex = day?.ex || []; if (!ex.length) { U.tab = 'gym'; return scrGym(); }
  U.wi = Math.min(Math.max(0, U.wi || 0), ex.length - 1);
  const e = ex[U.wi]; const log = S.logs.sets[today()] || {}; const arr = log[e.id] || [];
  const doneN = (x) => (log[x.id] || []).filter((v) => v != null).length;
  const rest = U.restEnd > Date.now(); const C = 2 * Math.PI * 92; const left = rest ? (U.restEnd - Date.now()) / 120000 : 0;
  const sets = Array.from({ length: e.sets }, (_, j) => { const r = repsOf(arr[j], e); const short = r != null && r < e.reps; return `<button class="set d ${r != null && !short ? 'on' : ''}" data-a="set" data-e="${e.id}" data-j="${j}" style="height:72px;font-size:22px;${short ? 'color:var(--bordT);box-shadow:inset 0 0 0 1.5px rgba(222,122,140,.5)' : ''}" aria-label="Set ${j + 1}">${r != null ? r : j + 1}</button>`; }).join('');
  const dots = ex.map((x, i) => `<button data-a="wGo" data-i="${i}" aria-label="${esc(x.n)}" style="flex:1;height:4px;background:${i === U.wi ? '#E6E8EB' : doneN(x) >= x.sets ? '#7F848A' : '#26282C'}"></button>`).join('');
  return `<div class="sb" style="align-items:center;height:44px"><button class="iconbtn" data-a="wExit" aria-label="Close workout mode">${svg('M6 6l12 12M18 6L6 18', 18, 2)}</button><span class="cap">${esc(day.name)} · ${U.wi + 1} / ${ex.length}</span><span style="width:40px"></span></div>
  <div style="display:flex;gap:4px">${dots}</div>
  <div id="wkSwipe" style="display:flex;flex-direction:column;gap:22px;padding-top:8px">
    <div><div class="d" style="font-size:30px;font-weight:600;line-height:1.15">${esc(e.n)}</div><div class="small mut" style="margin-top:6px">${e.sets} × ${e.reps}${e.unit === 's' ? ' s' : ''} · last: ${esc(lastTxt(e))}</div></div>
    <div class="card" style="display:flex;align-items:center;justify-content:space-between;padding:10px">
      <button class="btn sec" data-a="exW" data-e="${e.id}" data-v="-1" style="width:64px;height:64px;font-size:26px" aria-label="Less">−</button>
      <span class="d prot" style="font-size:40px;font-weight:600">${e.unit === 'kg' ? (e.w ? `${e.w}<span style="font-size:18px"> kg</span>` : '—') : e.unit === 's' ? `${e.reps}<span style="font-size:18px"> s</span>` : `${e.reps}<span style="font-size:18px">×</span>`}</span>
      <button class="btn sec" data-a="exW" data-e="${e.id}" data-v="1" style="width:64px;height:64px;font-size:26px" aria-label="More">+</button></div>
    <div style="display:grid;grid-template-columns:repeat(${Math.min(e.sets, 5)},minmax(0,1fr));gap:8px">${sets}</div>
    ${stallBox(e)}
    <button data-a="restTimer" aria-label="Rest timer" style="align-self:center;position:relative;width:200px;height:200px">
      <svg width="200" height="200" viewBox="0 0 200 200"><circle cx="100" cy="100" r="92" fill="none" stroke="#1A1B1E" stroke-width="8"/><circle id="wkRing" cx="100" cy="100" r="92" fill="none" stroke="#B0384F" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(left * C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 100 100)" style="transition:stroke-dasharray 1s linear"/></svg>
      <span style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center"><span class="d" id="wkRest" style="font-size:44px;font-weight:600">${rest ? restLeft() : '2:00'}</span><span class="xs mut">${rest ? 'tap to stop' : 'tap to rest'}</span></span></button>
  </div>
  <div class="grid2" style="position:sticky;bottom:calc(var(--sab) + 12px)"><button class="btn sec" data-a="wGo" data-i="${U.wi - 1}" style="height:56px" ${U.wi === 0 ? 'disabled' : ''}>Back</button>${U.wi === ex.length - 1 ? `<button class="btn pri" data-a="finishGym" style="height:56px">Finish</button>` : `<button class="btn pri" data-a="wGo" data-i="${U.wi + 1}" style="height:56px">Next</button>`}</div>`;
}
function scrGym() {
  const dk = gymDayKey();
  const day = S.program[dk];
  const k = today();
  const log = (S.logs.sets[k] = S.logs.sets[k] || {});
  const chips = Object.keys(S.program).sort().map((x) => `<button class="chip ${x === dk ? 'on' : ''}" data-a="gymDay" data-d="${x}">${DAYS[x]} · ${esc(S.program[x].name)}</button>`).join('');
  const rest = U.restEnd > Date.now();
  const cards = (day?.ex || []).map((e) => {
    const arr = log[e.id] || [];
    const sets = Array.from({ length: e.sets }, (_, j) => { const r = repsOf(arr[j], e); const short = r != null && r < e.reps; return `<button class="set d ${r != null && !short ? 'on' : ''}" data-a="set" data-e="${e.id}" data-j="${j}" aria-label="Set ${j + 1}${r != null ? `, ${r} done` : ''}" style="${short ? 'color:var(--bordT);box-shadow:inset 0 0 0 1.5px rgba(222,122,140,.5)' : ''}">${r != null ? r : `<span style="opacity:.55">${j + 1}</span>`}</button>`; }).join('');
    return `<div class="card pad" style="display:flex;flex-direction:column;gap:14px">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px"><div><div style="font-size:15px;font-weight:600">${esc(e.n)}</div><div class="small mut" style="margin-top:4px">${e.sets} × ${e.reps}${e.unit === 's' ? ' s' : ''} · last: ${esc(lastTxt(e))}</div></div>
      <div class="step"><button data-a="exW" data-e="${e.id}" data-v="-1" aria-label="Less" style="width:36px;height:36px">−</button><span class="d prot" style="min-width:58px;text-align:center;font-weight:600">${e.unit === 'kg' ? (e.w ? `${e.w} kg` : 'set kg') : e.unit === 's' ? `${e.reps} s` : `${e.reps}×`}</span><button data-a="exW" data-e="${e.id}" data-v="1" aria-label="More" style="width:36px;height:36px">+</button></div></div>
      <div style="display:grid;grid-template-columns:repeat(${Math.min(e.sets, 5)},minmax(0,1fr));gap:8px">${sets}</div>${stallBox(e)}</div>`;
  }).join('');
  return `${header()}${title(`${DAYS[dk]} · tap a set when done, tap again to change reps`, day ? day.name : 'Gym')}
  <div class="chips">${chips}</div>
  ${day?.ex?.length ? `<button class="btn pri" data-a="wStart" style="height:52px;display:flex;align-items:center;justify-content:center;gap:10px">${svg('M7 4l12 8-12 8z', 16, 2)} Workout mode</button>` : ''}
  ${cards}
  <button class="btn sec" data-a="restTimer" id="restBtn" style="height:54px">${rest ? `Rest · <span class="d">${restLeft()}</span>` : 'Rest timer · <span class="d">2:00</span>'}</button>
  <div class="grid2"><button class="btn pri" data-a="finishGym">Finish workout</button><button class="btn sec" data-a="editProgram">Edit program</button></div>
  ${S.gymHistory.length ? `<div><div class="h2 d" style="padding:0 2px 12px">Recent</div><div class="card">${S.gymHistory.slice(-5).reverse().map((h) => `<div class="row"><span style="flex:1;font-size:14px">${esc(h.d)} · ${esc(h.name)}</span><span class="small mut">${h.done}/${h.total}${h.pr ? ` · <span class="prot">${h.pr} PR</span>` : ''}</span></div>`).join('')}</div></div>` : ''}`;
}
function stallBox(e) {
  if ((e.fail || 0) < 3) return '';
  const to = e.unit === 'kg' && e.w ? `${Math.max(0, Math.round((e.w * 0.9) / 2.5) * 2.5)} kg` : `${Math.max(1, Math.round(e.reps * 0.85))}${e.unit === 's' ? ' s' : ' reps'}`;
  return `<div style="border-top:1px solid var(--line);padding-top:12px;display:flex;flex-direction:column;gap:10px"><div class="small" style="color:var(--bordT);line-height:1.45">Stuck for ${e.fail} sessions. Drop to ${to} and build back up — usually beats grinding.</div>
    <div class="grid2"><button class="btn pri" data-a="deload" data-e="${e.id}" style="height:40px;font-size:13px">Drop to ${to}</button><button class="btn sec" data-a="stallKeep" data-e="${e.id}" style="height:40px;font-size:13px">Keep trying</button></div></div>`;
}
function restLeft() { const s = Math.max(0, Math.ceil((U.restEnd - Date.now()) / 1000)); return `${Math.floor(s / 60)}:${pad2(s % 60)}`; }

function scrProfile() {
  const P = S.profile, T = targets();
  const stp = (label, val, key, d) => `<div class="row" style="justify-content:space-between"><span style="font-size:15px;color:#A4A8AE">${label}</span><div class="step"><button data-a="prof" data-k="${key}" data-v="${-d}" aria-label="Decrease ${label}">−</button><span class="v d">${val}</span><button data-a="prof" data-k="${key}" data-v="${d}" aria-label="Increase ${label}">+</button></div></div>`;
  const seg = (label, key, opts) => `<div><div class="cap" style="padding:0 2px 10px">${label}</div><div class="card seg">${opts.map(([v, l]) => `<button class="${P[key] === v ? 'on' : ''}" data-a="profSet" data-k="${key}" data-v="${v}">${l}</button>`).join('')}</div></div>`;
  const gymDays = [1, 2, 3, 4, 5, 6, 0].map((d) => `<button class="chip ${S.gymDays.includes(d) ? 'on' : ''}" data-a="gymDayToggle" data-d="${d}" style="flex:1;padding:0">${DAYS[d].slice(0, 2)}</button>`).join('');
  const times = Object.keys(SLOT).map((s) => `<div class="row" style="justify-content:space-between"><span style="font-size:15px;color:#A4A8AE">${SLOT[s].label}</span><input class="in d" style="width:120px;text-align:center" type="time" value="${S.slotTimes[s]}" data-in="slotTime" data-s="${s}"></div>`).join('');
  const welcome = S.onboarded ? '' : `<div class="card pad" style="display:flex;flex-direction:column;gap:12px;background:radial-gradient(120% 90% at 0% 0%,rgba(176,56,79,.25),rgba(0,0,0,0) 60%),#121315">
    <div class="h2 d">Welcome to +1%</div>
    <div class="small" style="color:#A4A8AE;line-height:1.5">Set your weight, height, age and pace below. Calories, protein and every recipe portion are worked out from these. Everything stays on this phone.</div>
    <button class="btn pri" data-a="startApp">Start</button></div>`;
  return `${header()}${welcome}${title('Set once · everything adapts', 'Profile')}
  <div class="card">${stp('Weight', `${fmt1(P.w)} kg`, 'w', 0.5)}${stp('Height', `${P.h} cm`, 'h', 1)}${stp('Age', P.a, 'a', 1)}</div>
  ${seg('Sex', 'sex', [['m', 'Male'], ['f', 'Female']])}
  ${seg('Activity', 'act', [[1.35, 'Low'], [1.45, 'Medium'], [1.6, 'High']])}
  ${seg('Pace', 'pace', [[0.75, 'Fast cut'], [0.85, 'Steady'], [1, 'Maintain']])}
  <div class="card" style="padding:22px;display:flex;flex-direction:column;gap:18px">
    <div><div class="cap">Daily target</div><div class="d" style="font-size:46px;font-weight:600">${T.base}<span class="mut" style="font-size:16px;font-weight:500"> kcal</span></div></div>
    <div class="grid2" style="row-gap:16px">
      <div><div class="small mut">Gym day</div><div class="d" style="font-size:17px;font-weight:600;margin-top:3px">${T.gym} kcal</div></div>
      <div><div class="small mut">Rest day</div><div class="d" style="font-size:17px;font-weight:600;margin-top:3px">${T.rest} kcal</div></div>
      <div><div class="small mut">Protein</div><div class="d prot" style="font-size:17px;font-weight:600;margin-top:3px">${T.prot} g</div></div>
      <div><div class="small mut">Maintenance</div><div class="d" style="font-size:17px;font-weight:600;margin-top:3px">${T.tdee} kcal</div></div>
    </div>
    ${P.adj ? `<div class="sb" style="font-size:13px;color:#A4A8AE"><span>Calibration ${P.adj > 0 ? '+' : '−'}${Math.abs(P.adj)} kcal included</span><button class="chip" data-a="calibReset" style="height:32px">Reset</button></div>` : ''}
    <div style="border-top:1px solid var(--line);padding-top:16px;font-size:13px;color:#A4A8AE;line-height:1.5">${P.pace === 1 ? 'Maintenance — weight should stay stable.' : `Expected about ${fmt1(T.lossWk)} kg per week. The first two weeks drop faster (water).`}</div>
  </div>
  <div><div class="cap" style="padding:0 2px 10px">Gym days</div><div style="display:flex;gap:6px">${gymDays}</div></div>
  <div><div class="cap" style="padding:0 2px 10px">Default meal times (reminders adapt to what you log)</div><div class="card">${times}</div></div>
  <div><div class="cap" style="padding:0 2px 10px">Reminders via Shortcuts</div><div class="card">
    <div class="row" style="justify-content:space-between"><span style="font-size:15px">Auto-remind after each meal<span class="small mut" style="display:block;margin-top:3px">Off = only the bell on “Next meal”. On = jumps to Shortcuts after every tick.</span></span><button class="chip ${S.settings.autoRemind ? 'on' : ''}" data-a="toggleAuto">${S.settings.autoRemind ? 'On' : 'Off'}</button></div>
    <div class="row" style="justify-content:space-between"><span style="font-size:15px;color:#A4A8AE">Kitchen closes after</span><div class="step"><button data-a="kitchen" data-v="-15" aria-label="Less">−</button><span class="v d">${S.settings.kitchenMin} min</span><button data-a="kitchen" data-v="15" aria-label="More">+</button></div></div>
    <div class="row" style="justify-content:space-between"><span style="font-size:15px;color:#A4A8AE">Step goal</span><div class="step"><button data-a="stepGoal" data-v="-1000" aria-label="Less">−</button><span class="v d">${S.settings.stepGoal}</span><button data-a="stepGoal" data-v="1000" aria-label="More">+</button></div></div>
  </div></div>
  <div><div class="cap" style="padding:0 2px 10px">Language</div><div class="card seg" style="margin:0"><button class="${S.settings.lang !== 'lt' ? 'on' : ''}" data-a="lang" data-v="en">English</button><button class="${S.settings.lang === 'lt' ? 'on' : ''}" data-a="lang" data-v="lt">Lietuvių</button></div></div>
  <div><div class="cap" style="padding:0 2px 10px">Data · stays on this phone</div><div class="grid2"><button class="btn sec" data-a="export">Export backup</button><button class="btn sec" data-a="import">Import</button></div>
  <button class="btn sec" data-a="reset" style="margin-top:10px;color:var(--bordT)">Reset everything</button></div>
  <div class="xs" style="color:var(--dim);text-align:center">+1% v2.1 · offline · no account · 1.01³⁶⁵</div>`;
}

/* ---------- sheets ---------- */
function openSheet(html) { const el = $('#sheet'); el.innerHTML = `<div class="panel">${html}</div>`; translateDom(el); el.classList.remove('hidden'); }
function closeSheet() { const el = $('#sheet'); el.classList.add('hidden'); el.innerHTML = ''; U.sheet = null; }

function ingOptions(sel) {
  return Object.entries(S.ingredients).sort((a, b) => a[1].n.localeCompare(b[1].n)).map(([id, g]) => `<option value="${id}" ${id === sel ? 'selected' : ''}>${esc(g.n)}</option>`).join('');
}
function recipeSheet() {
  const d = U.sheet.draft;
  const rows = d.items.map((it, idx) => {
    const unit = S.ingredients[it.i]?.unit || 'g';
    return `<div style="display:grid;grid-template-columns:1fr 78px 44px 36px;gap:6px;align-items:center">
      <select class="in" data-in="rItemI" data-idx="${idx}" style="font-size:14px">${ingOptions(it.i)}</select>
      <input class="in d" type="number" inputmode="decimal" value="${it.q}" data-in="rItemQ" data-idx="${idx}" aria-label="Amount in ${unit}">
      <button class="chip ${it.fixed ? 'on' : ''}" style="padding:0;height:44px" data-a="rItemFix" data-idx="${idx}" aria-label="Fixed amount">${it.fixed ? 'fix' : 'scl'}</button>
      <button class="chip" style="padding:0;height:44px" data-a="rItemDel" data-idx="${idx}" aria-label="Remove">×</button></div>`;
  }).join('');
  const slotOpts = Object.entries(SLOT).map(([id, v]) => `<option value="${id}" ${d.slot === id ? 'selected' : ''}>${v.label}</option>`).join('');
  openSheet(`<div class="sb"><div class="h2 d">${U.sheet.isNew ? 'New recipe' : 'Edit recipe'}</div><button class="chip" data-a="closeSheet">Close</button></div>
    <label class="f">Name<input class="in" value="${esc(d.name)}" data-in="rName"></label>
    <div class="grid2"><label class="f">Meal<select class="in" data-in="rSlot">${slotOpts}</select></label><label class="f">Note<input class="in" value="${esc(d.tag || '')}" data-in="rTag"></label></div>
    <div class="small mut">Amounts for a ~600 kcal portion. “scl” = scales with your target, “fix” = always the same (sauces, veg).</div>
    ${rows}
    <button class="btn sec" data-a="rItemAdd" style="height:44px">+ Add ingredient</button>
    <label class="f">Method · one step per line<textarea class="in" rows="5" data-in="rSteps" style="height:auto;padding:10px 12px;line-height:1.5;resize:vertical">${esc(stepsOf(d).join('\n'))}</textarea></label>
    <div class="card pad d" id="rTotal" style="font-weight:600"></div>
    <button class="btn pri" data-a="rSave">Save recipe</button>
    ${!U.sheet.isNew && PH[d.id] ? '<button class="btn sec" data-a="photoDel">Remove photo</button>' : ''}
    ${U.sheet.isNew ? '' : '<button class="btn sec" data-a="rDelete" style="color:var(--bordT)">Delete recipe</button>'}`);
  updateRecipeTotal();
}
function updateRecipeTotal() {
  const el = $('#rTotal'); if (!el || !U.sheet) return;
  let k = 0, p = 0; U.sheet.draft.items.forEach((it) => { const [a, b] = nut(it.i, Number(it.q) || 0); k += a; p += b; });
  el.innerHTML = `${Math.round(k)} kcal · <span class="prot">${Math.round(p)} g protein</span> <span class="small mut" style="font-weight:400">before scaling</span>`;
}
function ingredientSheet(editId) {
  const list = Object.entries(S.ingredients).sort((a, b) => a[1].n.localeCompare(b[1].n)).map(([id, g]) => `<button class="row" style="width:100%;text-align:left" data-a="ingEdit" data-id="${id}"><span style="flex:1;font-size:14px">${esc(g.n)}</span><span class="d small mut">${g.k} kcal · ${g.p} g / ${g.unit === 'pc' ? 'pc' : '100 ' + g.unit}</span></button>`).join('');
  const e = editId ? S.ingredients[editId] : { n: '', unit: 'g', k: '', p: '' };
  U.sheet = { type: 'ing', id: editId || null };
  openSheet(`<div class="sb"><div class="h2 d">Ingredients</div><button class="chip" data-a="closeSheet">Close</button></div>
    <div class="card pad" style="display:flex;flex-direction:column;gap:10px">
      <div class="small mut">${editId ? 'Edit ingredient' : 'Add your own — from the label'}</div>
      <input class="in" id="ingN" placeholder="Name" value="${esc(e.n)}">
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px">
        <select class="in" id="ingU"><option value="g" ${e.unit === 'g' ? 'selected' : ''}>per 100 g</option><option value="ml" ${e.unit === 'ml' ? 'selected' : ''}>per 100 ml</option><option value="pc" ${e.unit === 'pc' ? 'selected' : ''}>per piece</option></select>
        <input class="in d" id="ingK" type="number" inputmode="decimal" placeholder="kcal" value="${e.k}">
        <input class="in d" id="ingP" type="number" inputmode="decimal" placeholder="protein g" value="${e.p}">
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px">
        <label class="f">Pack size<input class="in d" id="ingPk" type="number" inputmode="decimal" placeholder="500" value="${editId ? (packOf(editId).size ?? '') : ''}"></label>
        <label class="f">€ per pack<input class="in d" id="ingPr" type="number" inputmode="decimal" placeholder="2.50" value="${editId ? (packOf(editId).price ?? '') : ''}"></label>
        <label class="f">Pantry<select class="in" id="ingPa"><option value="0">No</option><option value="1" ${editId && packOf(editId).pantry ? 'selected' : ''}>Yes</option></select></label>
      </div>
      <button class="btn pri" data-a="ingSave">${editId ? 'Save' : 'Add ingredient'}</button>
    </div>
    <div class="card">${list}</div>`);
}
function programSheet() {
  const dk = gymDayKey(); const day = S.program[dk];
  const rows = day.ex.map((e, idx) => `<div class="card pad" style="display:flex;flex-direction:column;gap:8px">
    <input class="in" value="${esc(e.n)}" data-in="exN" data-idx="${idx}">
    <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr)) 44px;gap:6px;align-items:end">
      <label class="f">Sets<input class="in d" type="number" inputmode="numeric" value="${e.sets}" data-in="exSets" data-idx="${idx}"></label>
      <label class="f">Reps<input class="in d" type="number" inputmode="numeric" value="${e.reps}" data-in="exReps" data-idx="${idx}"></label>
      <label class="f">kg<input class="in d" type="number" inputmode="decimal" value="${e.w}" data-in="exW" data-idx="${idx}"></label>
      <label class="f">+kg<input class="in d" type="number" inputmode="decimal" value="${e.step}" data-in="exStep" data-idx="${idx}"></label>
      <button class="chip" style="height:44px;padding:0" data-a="exDel" data-idx="${idx}" aria-label="Remove exercise">×</button>
    </div></div>`).join('');
  openSheet(`<div class="sb"><div class="h2 d">${DAYS[dk]} program</div><button class="chip" data-a="closeSheetRender">Done</button></div>
    <label class="f">Day name<input class="in" value="${esc(day.name)}" data-in="dayName"></label>
    ${rows}
    <button class="btn sec" data-a="exAdd" style="height:44px">+ Add exercise</button>
    <div class="small mut">“+kg” is the jump after a workout where you finish all sets. Use a negative number for assisted machines.</div>`);
}
function pickSheet() {
  const dates = weekDates(); const dt = dates[(U.wDay + 6) % 7]; const type = dayTypeFor(dt); const base = choiceFor(dt); const slot = U.pickSlot;
  const opts = S.recipes.filter((r) => r.slot === slot).map((r) => {
    const row = planFor(type, { ...base, [slot]: r.id }).find((x) => x.slot === slot);
    const on = base[slot] === r.id;
    return `<button class="card" data-a="setMeal" data-r="${r.id}" style="display:flex;gap:12px;align-items:center;padding:10px;text-align:left;${on ? 'box-shadow:0 0 0 1.5px #C9CCD1' : ''}">
      <span style="width:64px;height:64px;flex-shrink:0">${cover(r, 64, true)}</span>
      <span style="flex:1;min-width:0"><span style="display:block;font-size:15px;font-weight:500">${esc(r.name)}</span><span class="small mut" style="display:block;margin-top:3px">${esc(r.tag || '')}</span></span>
      <span style="text-align:right;flex-shrink:0"><span class="d" style="display:block;font-weight:600">${row.k}</span><span class="d small prot">${row.p} g</span></span></button>`;
  }).join('');
  openSheet(`<div class="sb"><div class="h2 d">${esc(SLOT[slot].label)} · ${LONGDAYS[U.wDay]}</div><button class="chip" data-a="closeSheet">Close</button></div>
    <div class="small mut">Same calories — pick what you feel like.</div>${opts}`);
}
function offPlanSheet() {
  const sl = U.offSlot; const why = U.offWhy || 'rest';
  openSheet(`<div class="sb"><div class="h2 d">Ate something else</div><button class="chip" data-a="closeSheet">Close</button></div>
    <div class="small mut">Replaces your ${esc(SLOT[sl].label.toLowerCase())}. Honest numbers keep the plan working — a guess is fine.</div>
    <div class="chips" style="margin:0">${Object.entries(WHY).map(([k, v]) => `<button class="chip ${why === k ? 'on' : ''}" data-a="offWhy" data-w="${k}">${v}</button>`).join('')}</div>
    <input class="in" id="opN" placeholder="What did you eat?">
    <div class="grid2"><input class="in d" id="opK" type="number" inputmode="numeric" placeholder="kcal"><input class="in d" id="opP" type="number" inputmode="numeric" placeholder="protein g"></div>
    <div class="small mut">Quick estimates</div>
    <div style="display:flex;flex-wrap:wrap;gap:6px">${EATOUT.map(([n, k, p]) => `<button class="chip" data-a="offPreset" data-n="${esc(n)}" data-k="${k}" data-p="${p}">${esc(n)} · ${k}</button>`).join('')}</div>
    ${sl === 'l' ? '<div class="small" style="color:#A4A8AE">Forgot your box? It stays in the fridge — eat it tomorrow instead of cooking.</div>' : ''}
    <button class="btn pri" data-a="offSave">Save</button>`);
}
function repSheet() {
  const R = U.repEdit; const e = S.program[gymDayKey()].ex.find((x) => x.id === R.e);
  openSheet(`<div class="sb"><div class="h2 d">${esc(e.n)} · set ${R.j + 1}</div><button class="chip" data-a="closeSheet">Close</button></div>
    <div class="small mut">Target ${e.reps}${e.unit === 's' ? ' s' : ' reps'}${e.unit === 'kg' && e.w ? ` at ${e.w} kg` : ''}</div>
    <div class="sb" style="align-items:center;justify-content:center;gap:24px"><button class="iconbtn" style="width:56px;height:56px;font-size:24px;color:var(--tx);background:var(--well)" data-a="repStep" data-v="${e.unit === 's' ? -5 : -1}" aria-label="Fewer">−</button><span class="d" style="font-size:52px;font-weight:600;min-width:90px;text-align:center">${R.r}</span><button class="iconbtn" style="width:56px;height:56px;font-size:24px;color:var(--tx);background:var(--well)" data-a="repStep" data-v="${e.unit === 's' ? 5 : 1}" aria-label="More">+</button></div>
    <div class="grid2"><button class="btn sec" data-a="repClear">Clear set</button><button class="btn pri" data-a="repSave">Save</button></div>`);
}
function stepsSheet() {
  openSheet(`<div class="sb"><div class="h2 d">Steps today</div><button class="chip" data-a="closeSheet">Close</button></div>
    <input class="in d" id="stIn" type="number" inputmode="numeric" placeholder="e.g. 6240" value="${S.logs.steps[today()] || ''}" style="font-size:24px;height:56px;text-align:center">
    <div class="grid2"><button class="btn sec" data-a="stepsFromHealth">1 · Get from Health</button><button class="btn sec" data-a="stepsPaste">2 · Paste</button></div>
    <div class="small mut" style="line-height:1.5">“Get from Health” runs your <b>${esc(S.settings.stepsName)}</b> shortcut, which copies today’s steps. Come back here and tap Paste. Or just type the number from the Health app.</div>
    <button class="btn pri" data-a="stepsSave">Save</button>`);
}
function extraSheet() {
  openSheet(`<div class="sb"><div class="h2 d">Ate something else</div><button class="chip" data-a="closeSheet">Close</button></div>
    <div class="small mut">Be honest — it keeps the numbers useful.</div>
    <input class="in" id="exN" placeholder="What (optional)">
    <div class="grid2"><input class="in d" id="exK" type="number" inputmode="numeric" placeholder="kcal"><input class="in d" id="exP" type="number" inputmode="numeric" placeholder="protein g"></div>
    <div class="chips" style="margin:0">${[['Beer 0.5 l', 215, 2], ['Kibinas', 650, 20], ['Chocolate bar', 250, 3], ['Pizza slice', 280, 12], ['Burger', 600, 30]].map(([n, k, p]) => `<button class="chip" data-a="extraPreset" data-n="${n}" data-k="${k}" data-p="${p}">${n}</button>`).join('')}</div>
    <button class="btn pri" data-a="extraSave">Add</button>`);
}

/* ---------- render ---------- */
function nav() {
  const tabs = [['today', 'Today'], ['plan', 'Plan'], ['prep', 'Prep'], ['weight', 'Body'], ['gym', 'Gym']];
  return `<nav class="nav">${tabs.map(([id, l]) => `<button class="${U.tab === id || (U.tab === 'recipe' && id === (U.prevTab === 'prep' ? 'prep' : U.prevTab === 'today' ? 'today' : 'plan')) ? 'on' : ''}" data-a="tab" data-t="${id}" aria-label="${l}">${svg(IC[id])}${l}</button>`).join('')}</nav>`;
}
function render() {
  const scr = { workout: scrWorkout, cook: scrCook, today: scrToday, plan: scrPlan, recipes: () => { U.tab = 'plan'; U.planView = 'recipes'; return scrPlan(); }, prep: scrPrep, weight: scrWeight, gym: scrGym, profile: scrProfile, recipe: scrRecipe }[U.tab] || scrToday;
  const full = U.tab === 'cook' || U.tab === 'workout';
  const appEl = $('#app');
  appEl.innerHTML = `<div class="wrap${full ? ' full' : ''}">${scr()}</div>${full ? '' : nav()}<input type="file" id="photoIn" accept="image/*" style="display:none"><input type="file" id="importFile" accept="application/json,.json" style="display:none">`;
  translateDom(appEl); animate();
}
const RM = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
function animate() {
  const still = RM(); const prev = (U.ringPrev = U.ringPrev || {});
  const wrap = $('.wrap');
  if (wrap && U.lastTab !== U.tab && !still) wrap.classList.add('fade');
  const tabChanged = U.lastTab !== U.tab; U.lastTab = U.tab;
  document.querySelectorAll('circle.ring').forEach((c) => {
    const key = c.dataset.key, to = Number(c.dataset.to), C = c.dataset.c;
    const from = tabChanged ? 0 : (prev[key] ?? to); prev[key] = to;
    if (still || from === to) return;
    c.style.transition = 'none'; c.setAttribute('stroke-dasharray', `${from} ${C}`); c.getBoundingClientRect();
    requestAnimationFrame(() => { c.style.transition = 'stroke-dasharray .55s cubic-bezier(.2,.7,.2,1)'; c.setAttribute('stroke-dasharray', `${to} ${C}`); });
  });
  const kl = $('#kLeft');
  if (kl) {
    const to = Number(kl.dataset.to); const from = tabChanged ? (U.kPrev ?? to) : (U.kPrev ?? to); U.kPrev = to;
    if (!still && from !== to) { const t0 = performance.now(), dur = 420; const step = (t) => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); kl.textContent = Math.round(from + (to - from) * e); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }
  }
  if (U.pop && !still) { document.querySelectorAll(`[data-a="meal"][data-s="${U.pop}"] .chk, .chk[data-a="meal"][data-s="${U.pop}"], [data-a="meal"][data-s="${U.pop}"].chk`).forEach((el) => el.classList.add('pop')); }
  U.pop = null;
  if (!still) document.querySelectorAll('polyline.draw').forEach((pl) => { try { const L = pl.getTotalLength(); pl.style.strokeDasharray = L; pl.style.strokeDashoffset = L; pl.getBoundingClientRect(); pl.style.transition = 'stroke-dashoffset .7s ease-out'; pl.style.strokeDashoffset = 0; } catch (e) { /* no-op */ } });
}
function toast(t) { const el = document.createElement('div'); el.className = 'toast'; el.textContent = tr(t); document.body.appendChild(el); setTimeout(() => el.remove(), 2200); }

/* ---------- actions ---------- */
const A = {
  tab: (d) => { U.tab = d.t; U.draft = null; render(); window.scrollTo(0, 0); },
  meal: (d) => {
    const k = today(); const m = (S.logs.meals[k] = S.logs.meals[k] || {});
    m[d.s] = !m[d.s];
    if (d.s === 'l') { const B = (S.boxes = S.boxes || { fridge: 0, freezer: 0 }); const used = (S.logs.boxUsed = S.logs.boxUsed || {}); if (m[d.s] && B.fridge > 0) { B.fridge--; used[k] = true; } else if (!m[d.s] && used[k]) { B.fridge++; delete used[k]; } }
    U.pop = m[d.s] ? d.s : null;
    save(); const info = todayInfo(); render();
    if (m[d.s] && S.settings.autoRemind) scheduleNext(info);
  },
  dayType: (d) => { S.logs.override[today()] = d.v; save(); render(); },
  studio: () => {
    const k = today(); S.logs.studio[k] = !S.logs.studio[k];
    if (S.logs.studio[k]) { (S.logs.due[k] = S.logs.due[k] || {}).s = Date.now(); }
    save(); render();
    if (S.logs.studio[k] && S.settings.autoRemind) runShortcut(S.settings.remindName, `${S.settings.kitchenMin}|Kitchen is closed. Water, tea or 0% beer only — go make music.`);
  },
  openBatch: (d) => { U.batchFor = d.r; U.batchN = Number(d.n) || 1; U.batchOn = true; A.openRecipe(d); },
  batchSet: (d) => { U.batchOn = d.v === '1'; render(); },
  openRecipe: (d) => { if (U.batchFor !== d.r) U.batchOn = false; U.prevTab = U.tab === 'recipe' ? U.prevTab : U.tab; U.recipeId = d.r; U.tab = 'recipe'; render(); window.scrollTo(0, 0); },
  backRecipe: () => { U.tab = U.prevTab || 'plan'; render(); window.scrollTo(0, 0); },
  wDay: (d) => { U.wDay = Number(d.d); render(); },
  pickMeal: (d) => { U.pickSlot = d.s; pickSheet(); },
  setMeal: (d) => { S.week = S.week || {}; const w = (S.week[U.wDay] = S.week[U.wDay] || {}); w[U.pickSlot] = d.r; save(); closeSheet(); render(); },
  applyDay: () => {
    const dates = weekDates(); const dt = dates[(U.wDay + 6) % 7]; const type = dayTypeFor(dt); const ch = choiceFor(dt);
    S.week = S.week || {}; let n = 0;
    dates.forEach((x) => { if (x.getDay() !== U.wDay && dayTypeFor(x) === type) { S.week[x.getDay()] = { ...ch }; n++; } });
    save(); render(); toast(`Copied to ${n} ${type} day${n === 1 ? '' : 's'}`);
  },
  offPlan: (d) => { U.offSlot = d.s; U.offWhy = d.s === 'l' ? 'forgot' : 'rest'; offPlanSheet(); },
  offWhy: (d) => { U.offWhy = d.w; const n = $('#opN').value, k = $('#opK').value, p = $('#opP').value; offPlanSheet(); $('#opN').value = n; $('#opK').value = k; $('#opP').value = p; },
  offPreset: (d) => { $('#opN').value = d.n; $('#opK').value = d.k; $('#opP').value = d.p; if (U.offWhy === 'forgot') U.offWhy = 'rest'; },
  offSave: () => {
    const k = Number($('#opK').value) || 0, p = Number($('#opP').value) || 0;
    if (!k) { toast('Add the calories — a guess is fine'); return; }
    const key = today(); (S.logs.swap[key] = S.logs.swap[key] || {})[U.offSlot] = { n: $('#opN').value.trim() || WHY[U.offWhy || 'other'], k: Math.round(k), p: Math.round(p), why: U.offWhy || 'other' };
    save(); closeSheet(); render();
  },
  unswap: (d) => { const key = today(); if (S.logs.swap[key]) delete S.logs.swap[key][d.s]; if (S.logs.meals[key]) delete S.logs.meals[key][d.s]; save(); render(); },
  phaseGo: (d) => { S.profile.pace = Number(d.v); S.phaseStart = today(); save(); render(); toast(`${PHASES[S.profile.pace][0]} · week 1`); },
  calib: (d) => { const v = Number(d.v); S.calibAt = today(); if (v) S.profile.adj = (S.profile.adj || 0) + v; save(); render(); toast(v ? `Target ${v > 0 ? '+' : '−'}100 kcal · portions updated` : 'Checking again in 2 weeks'); },
  waistStep: (d) => { U.waistDraft = Math.round((U.waistDraft + Number(d.v)) * 10) / 10; render(); },
  waistSave: () => { S.waist = (S.waist || []).filter((w) => w.d !== today()); S.waist.push({ d: today(), cm: U.waistDraft }); save(); render(); toast(`${fmt1(U.waistDraft)} cm saved`); },
  progDel: (d) => { if (confirm(`Delete the photo from ${d.k.slice(5)}?`)) { photoPut(d.k, null); render(); } },
  calibReset: () => { S.profile.adj = 0; save(); render(); },
  famN: (d) => { S.settings.familyN = Math.max(1, Math.min(8, (S.settings.familyN || 1) + Number(d.v))); save(); render(); },
  shareList: () => {
    const P = prepData();
    const lines = Object.entries(P.agg).filter(([i]) => !S.prep.shop[i] && !packOf(i).pantry).sort((a, b) => (S.ingredients[a[0]]?.n || '').localeCompare(S.ingredients[b[0]]?.n || '')).map(([i, q]) => { const pk = packOf(i); const n = pk.size ? Math.max(1, Math.ceil(q / pk.size - 0.05)) : null; return `• ${S.ingredients[i]?.n} — ${n ? `${n} × ${pk.lbl || niceQty(pk.size, S.ingredients[i]?.unit)}` : niceQty(q, S.ingredients[i]?.unit)}`; });
    const text = `Shopping list\n${lines.join('\n')}`;
    if (navigator.share) navigator.share({ title: 'Shopping list', text }).catch(() => {});
    else if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(() => toast('List copied'));
  },
  shareRecipes: () => {
    const used = new Set(); S.recipes.forEach((r) => r.items.forEach((it) => used.add(it.i)));
    const ingredients = {}; used.forEach((i) => { if (S.ingredients[i]) ingredients[i] = S.ingredients[i]; });
    const photos = {}; S.recipes.forEach((r) => { if (PH[r.id]) photos[r.id] = PH[r.id]; });
    const json = JSON.stringify({ kind: 'plus1-recipes', v: 1, recipes: S.recipes.map((r) => ({ ...r, steps: stepsOf(r) })), ingredients, photos });
    const name = `plus1-recipes-${today()}.json`;
    const blob = new Blob([json], { type: 'application/json' });
    const file = typeof File === 'function' ? new File([blob], name, { type: 'application/json' }) : null;
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file], title: '+1% recipes' }).catch(() => {}); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  },
  cookStart: (d) => { U.cook = { r: d.r, i: -1, mult: U.batchFor === d.r && U.batchOn ? U.batchN : 1 }; U.cookPrev = U.tab; U.tab = 'cook'; U.cookEnd = 0; audioUnlock(); wake(true); render(); window.scrollTo(0, 0); },
  cookNext: () => { U.cook.i = Math.min(stepsOf(recipeById(U.cook.r)).length - 1, U.cook.i + 1); render(); window.scrollTo(0, 0); },
  cookPrev: () => { U.cook.i = Math.max(-1, U.cook.i - 1); render(); window.scrollTo(0, 0); },
  cookExit: () => { U.tab = U.cookPrev || 'recipe'; U.cookEnd = 0; wake(false); render(); window.scrollTo(0, 0); },
  cookTimer: (d) => { audioUnlock(); if (U.cookEnd && U.cookStep === U.cook.i) { U.cookEnd = 0; } else { U.cookEnd = Date.now() + Number(d.m) * 60000; U.cookStep = U.cook.i; U.cookBeeped = false; } render(); },
  wRange: (d) => { U.wRange = d.v; U.wPt = null; render(); },
  wPt: (d) => { U.wPt = U.wPt === Number(d.i) ? null : Number(d.i); render(); },
  wStart: () => { U.wi = 0; U.tab = 'workout'; audioUnlock(); wake(true); render(); window.scrollTo(0, 0); },
  wGo: (d) => { U.wi = Number(d.i); render(); },
  wExit: () => { U.tab = 'gym'; wake(false); render(); },
  lang: (d) => { S.settings.lang = d.v; save(); render(); },
  planToggle: () => { U.planOpen = !U.planOpen; render(); },
  planView: (d) => { U.planView = d.v; render(); },
  photo: (d) => { U.photoFor = d.r; const el = $('#photoIn'); el.value = ''; el.click(); },
  photoDel: () => { photoPut(U.sheet.draft.id, null); closeSheet(); render(); toast('Photo removed'); },
  startApp: () => { S.onboarded = true; S.phaseStart = S.phaseStart || today(); if (!S.weights.length) S.weights.push({ d: today(), kg: S.profile.w }); save(); U.tab = 'today'; render(); window.scrollTo(0, 0); toast('Day one. Let’s go.'); },
  remindNext: () => { const info = todayInfo(); if (!info.next) { toast('All meals done today'); return; } S.settings.shortcuts = true; scheduleNext(info); },
  kitchenRemind: () => { S.settings.shortcuts = true; runShortcut(S.settings.remindName, `${S.settings.kitchenMin}|Kitchen is closed. Water, tea or 0% beer only — go make music.`); },
  toggleAuto: () => { S.settings.autoRemind = !S.settings.autoRemind; save(); render(); },
  syncSteps: () => { U.sheet = { type: 'steps' }; stepsSheet(); },
  stepsFromHealth: () => { S.settings.shortcuts = true; runShortcut(S.settings.stepsName); },
  stepsPaste: () => {
    if (!navigator.clipboard?.readText) { toast('Paste not available — type it in'); return; }
    navigator.clipboard.readText().then((t) => { const n = parseInt(String(t).replace(/\D/g, ''), 10); if (n >= 0) { $('#stIn').value = n; } else toast('No number on the clipboard'); }).catch(() => toast('Paste was blocked'));
  },
  stepsSave: () => { const n = parseInt($('#stIn').value, 10); if (!(n >= 0)) { toast('Enter a number'); return; } S.logs.steps[today()] = n; save(); closeSheet(); render(); },
  extra: () => { U.sheet = { type: 'extra' }; extraSheet(); },
  extraPreset: (d) => { $('#exN').value = d.n; $('#exK').value = d.k; $('#exP').value = d.p; },
  extraSave: () => {
    const k = Number($('#exK').value) || 0, p = Number($('#exP').value) || 0;
    if (!k) { toast('Add the calories'); return; }
    const key = today(); (S.logs.extras[key] = S.logs.extras[key] || []).push({ n: $('#exN').value.trim(), k: Math.round(k), p: Math.round(p) });
    save(); closeSheet(); render();
  },
  delExtra: (d) => { const k = today(); (S.logs.extras[k] || []).splice(Number(d.i), 1); save(); render(); },
  rSlot: (d) => { U.rSlot = d.s; render(); },
  usePlan: (d) => { const r = recipeById(d.r); S.plan[d.t][r.slot] = r.id; S.week = S.week || {}; [0, 1, 2, 3, 4, 5, 6].forEach((dw) => { if ((S.gymDays.includes(dw) ? 'gym' : 'rest') === d.t && S.week[dw]) delete S.week[dw][r.slot]; }); save(); render(); toast(`${r.name} → ${d.t === 'gym' ? 'gym' : 'rest'} days`); },
  newRecipe: () => { U.sheet = { type: 'recipe', isNew: true, draft: { id: uid(), slot: U.rSlot, name: '', tag: '', items: [{ i: 'breast', q: 200, fixed: false }] } }; recipeSheet(); },
  editRecipe: (d) => { U.sheet = { type: 'recipe', isNew: false, draft: clone(recipeById(d.r)) }; recipeSheet(); },
  rItemAdd: () => { U.sheet.draft.items.push({ i: 'rice', q: 70, fixed: false }); recipeSheet(); },
  rItemDel: (d) => { U.sheet.draft.items.splice(Number(d.idx), 1); recipeSheet(); },
  rItemFix: (d) => { const it = U.sheet.draft.items[Number(d.idx)]; it.fixed = !it.fixed; recipeSheet(); },
  rSave: () => {
    const r = U.sheet.draft; r.name = r.name.trim();
    if (!r.name) { toast('Give it a name'); return; }
    if (!r.items.length) { toast('Add an ingredient'); return; }
    r.items.forEach((it) => { it.q = Math.max(0, Number(it.q) || 0); });
    const idx = S.recipes.findIndex((x) => x.id === r.id);
    if (idx >= 0) {
      const old = S.recipes[idx];
      if (old.slot !== r.slot) ['gym', 'rest'].forEach((t) => { if (S.plan[t][old.slot] === r.id) S.plan[t][old.slot] = S.recipes.find((x) => x.slot === old.slot && x.id !== r.id)?.id; });
      S.recipes[idx] = r;
    } else S.recipes.push(r);
    U.rSlot = r.slot; save(); closeSheet(); render(); toast('Recipe saved');
  },
  rDelete: () => {
    const r = U.sheet.draft;
    if (S.recipes.filter((x) => x.slot === r.slot).length <= 1) { toast('Keep at least one recipe per meal'); return; }
    if (!confirm(`Delete “${r.name}”?`)) return;
    S.recipes = S.recipes.filter((x) => x.id !== r.id); photoPut(r.id, null);
    ['gym', 'rest'].forEach((t) => { if (S.plan[t][r.slot] === r.id) S.plan[t][r.slot] = S.recipes.find((x) => x.slot === r.slot)?.id; });
    save(); closeSheet(); render();
  },
  ingredients: () => ingredientSheet(null),
  ingEdit: (d) => ingredientSheet(d.id),
  ingSave: () => {
    const n = $('#ingN').value.trim(), unit = $('#ingU').value, k = Number($('#ingK').value), p = Number($('#ingP').value);
    if (!n || !(k >= 0) || $('#ingK').value === '') { toast('Name and kcal are needed'); return; }
    const id = U.sheet.id || uid();
    const pk = $('#ingPk').value, pr = $('#ingPr').value;
    S.ingredients[id] = { ...(S.ingredients[id] || {}), n, unit, k, p: p || 0, pack: pk === '' ? undefined : Number(pk), price: pr === '' ? undefined : Number(pr), pantry: $('#ingPa').value === '1' };
    save(); toast('Saved'); ingredientSheet(null);
  },
  closeSheet: () => closeSheet(),
  closeSheetRender: () => { closeSheet(); render(); },
  prepStep: (d) => {
    const on = (S.prep.steps[d.id] = !S.prep.steps[d.id]); const t = U.prepTotals || { totalBoxes: 0, freezeN: 0 }; const B = (S.boxes = S.boxes || { fridge: 0, freezer: 0 });
    if (d.id === 'portion') { if (on) { B.fridge = t.totalBoxes; B.freezer = 0; } else { B.fridge = 0; B.freezer = 0; } }
    if (d.id === 'freeze') { const n = on ? Math.min(t.freezeN, B.fridge) : Math.min(t.freezeN, B.freezer); if (on) { B.fridge -= n; B.freezer += n; } else { B.freezer -= n; B.fridge += n; } }
    save(); render();
  },
  boxAdj: (d) => { const B = (S.boxes = S.boxes || { fridge: 0, freezer: 0 }); B[d.w] = Math.max(0, B[d.w] + Number(d.v)); save(); render(); },
  boxMove: () => { const B = (S.boxes = S.boxes || { fridge: 0, freezer: 0 }); if (!B.freezer) { toast('Freezer is empty'); return; } B.fridge += B.freezer; toast(`${B.freezer} box${B.freezer > 1 ? 'es' : ''} moved to the fridge`); B.freezer = 0; S.boxes.movedAt = today(); save(); render(); },
  shop: (d) => { S.prep.shop[d.i] = !S.prep.shop[d.i]; save(); render(); },
  wStep: (d) => { U.draft = Math.round((U.draft + Number(d.v)) * 10) / 10; render(); },
  wSave: () => {
    const k = today(); const kg = U.draft;
    S.weights = S.weights.filter((w) => w.d !== k); S.weights.push({ d: k, kg });
    S.profile.w = kg; save(); render(); toast(`${fmt1(kg)} kg saved · targets updated`);
  },
  gymDay: (d) => { U.gymDay = d.d; render(); },
  set: (d) => {
    audioUnlock();
    const k = today(); const log = (S.logs.sets[k] = S.logs.sets[k] || {});
    const e = S.program[gymDayKey()].ex.find((x) => x.id === d.e);
    const arr = log[e.id] = (log[e.id] || []).slice(0, e.sets).map((v) => repsOf(v, e));
    while (arr.length < e.sets) arr.push(null);
    const j = Number(d.j);
    if (arr[j] == null) { arr[j] = e.reps; save(); U.restEnd = Date.now() + 120000; U.beeped = false; render(); return; }
    U.repEdit = { e: e.id, j, r: arr[j] }; repSheet();
  },
  repStep: (d) => { U.repEdit.r = Math.max(0, U.repEdit.r + Number(d.v)); repSheet(); },
  repSave: () => { const R = U.repEdit; const log = S.logs.sets[today()]; log[R.e][R.j] = R.r; save(); closeSheet(); render(); },
  repClear: () => { const R = U.repEdit; const log = S.logs.sets[today()]; log[R.e][R.j] = null; save(); closeSheet(); render(); },
  deload: (d) => { const e = S.program[gymDayKey()].ex.find((x) => x.id === d.e); if (e.unit === 'kg' && e.w) { e.w = Math.max(0, Math.round((e.w * 0.9) / 2.5) * 2.5); toast(`${e.n}: ${e.w} kg — build back from here`); } else { e.reps = Math.max(1, Math.round(e.reps * 0.85)); } e.fail = 0; save(); render(); },
  stallKeep: (d) => { const e = S.program[gymDayKey()].ex.find((x) => x.id === d.e); e.fail = 0; save(); render(); },
  exW: (d) => { const e = S.program[gymDayKey()].ex.find((x) => x.id === d.e); const st = Math.abs(e.step) || 2.5; if (e.unit === 's' || e.unit === 'reps') e.reps = Math.max(1, e.reps + Number(d.v) * st); else e.w = Math.max(0, Math.round((e.w + Number(d.v) * st) * 10) / 10); save(); render(); },
  restTimer: () => { audioUnlock(); U.beeped = false; U.restEnd = U.restEnd > Date.now() ? 0 : Date.now() + 120000; render(); },
  finishGym: () => {
    const dk = gymDayKey(); const day = S.program[dk]; const log = S.logs.sets[today()] || {};
    const bumped = [];
    let doneEx = 0;
    const prs = [];
    S.exHist = S.exHist || {};
    day.ex.forEach((e) => {
      const reps = (log[e.id] || []).slice(0, e.sets).map((v) => repsOf(v, e)).filter((r) => r != null);
      if (!reps.length) return;
      doneEx++;
      const hist = (S.exHist[e.id] = S.exHist[e.id] || []);
      if (e.unit === 'kg' && e.w) {
        const best = Math.max(0, ...hist.map((h) => Math.max(...h.reps.map((r) => e1rm(h.w, r)))));
        const now = Math.max(...reps.map((r) => e1rm(e.w, r)));
        if (hist.length && now > best + 0.01) prs.push(e.n);
      }
      hist.push({ d: today(), w: e.w, reps }); if (hist.length > 30) hist.shift();
      const all = reps.length >= e.sets && reps.every((r) => r >= e.reps);
      e.fail = all ? 0 : (e.fail || 0) + 1;
      if (all) { if (e.unit === 's' || e.unit === 'reps') { e.reps += e.step; bumped.push(`${e.n} ${e.reps}${e.unit === 's' ? ' s' : ' reps'}`); } else if (e.w) { e.w = Math.max(0, Math.round((e.w + e.step) * 10) / 10); bumped.push(`${e.n} ${e.w} kg`); } }
    });
    S.gymHistory.push({ d: today(), name: day.name, done: doneEx, total: day.ex.length, pr: prs.length });
    S.logs.sets[today()] = {}; if (U.tab === 'workout') { U.tab = 'gym'; wake(false); } save(); render();
    toast(prs.length ? `New PR: ${prs[0]}${prs.length > 1 ? ` +${prs.length - 1} more` : ''}` : bumped.length ? `Next time: ${bumped[0]}${bumped.length > 1 ? ` +${bumped.length - 1} more` : ''}` : 'Logged. Same weights next time.');
  },
  editProgram: () => { U.sheet = { type: 'program' }; programSheet(); },
  exAdd: () => { S.program[gymDayKey()].ex.push({ id: uid(), n: 'New exercise', w: 0, sets: 3, reps: 10, step: 2.5, unit: 'kg' }); save(); programSheet(); },
  exDel: (d) => { S.program[gymDayKey()].ex.splice(Number(d.idx), 1); save(); programSheet(); },
  prof: (d) => { const P = S.profile; P[d.k] = Math.round((P[d.k] + Number(d.v)) * 10) / 10; save(); render(); },
  profSet: (d) => { const v = d.k === 'sex' ? d.v : Number(d.v); if (d.k === 'pace' && S.profile.pace !== v) S.phaseStart = today(); S.profile[d.k] = v; save(); render(); },
  gymDayToggle: (d) => {
    const n = Number(d.d); const has = S.gymDays.includes(n);
    S.gymDays = has ? S.gymDays.filter((x) => x !== n) : [...S.gymDays, n].sort();
    if (!has && !S.program[n]) S.program[n] = { name: 'New day', ex: [] };
    save(); render();
  },
  toggleShortcuts: () => { S.settings.shortcuts = !S.settings.shortcuts; save(); render(); },
  kitchen: (d) => { S.settings.kitchenMin = Math.max(15, S.settings.kitchenMin + Number(d.v)); save(); render(); },
  stepGoal: (d) => { S.settings.stepGoal = Math.max(2000, S.settings.stepGoal + Number(d.v)); save(); render(); },
  export: () => {
    const json = JSON.stringify({ ...S, photos: PH });
    const blob = new Blob([json], { type: 'application/json' });
    const file = typeof File === 'function' ? new File([blob], `plus1-backup-${today()}.json`, { type: 'application/json' }) : null;
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file], title: '+1% backup' }).catch(() => {}); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `plus1-backup-${today()}.json`;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  },
  import: () => $('#importFile').click(),
  reset: () => { if (confirm('Erase all +1% data on this phone?')) { localStorage.removeItem(KEY); load(); render(); } }
};

/* ---------- inputs ---------- */
const IN = {
  rName: (el) => { U.sheet.draft.name = el.value; },
  rTag: (el) => { U.sheet.draft.tag = el.value; },
  rSteps: (el) => { U.sheet.draft.steps = el.value.split('\n').map((x) => x.trim()).filter(Boolean); },
  rSlot: (el) => { U.sheet.draft.slot = el.value; },
  rItemI: (el) => { U.sheet.draft.items[Number(el.dataset.idx)].i = el.value; updateRecipeTotal(); },
  rItemQ: (el) => { U.sheet.draft.items[Number(el.dataset.idx)].q = el.value; updateRecipeTotal(); },
  slotTime: (el) => { if (el.value) { S.slotTimes[el.dataset.s] = el.value; save(); } },
  dayName: (el) => { S.program[gymDayKey()].name = el.value; save(); },
  exN: (el) => { S.program[gymDayKey()].ex[Number(el.dataset.idx)].n = el.value; save(); },
  exSets: (el) => { const v = Math.max(1, Math.min(8, Number(el.value) || 1)); S.program[gymDayKey()].ex[Number(el.dataset.idx)].sets = v; save(); },
  exReps: (el) => { S.program[gymDayKey()].ex[Number(el.dataset.idx)].reps = Math.max(1, Number(el.value) || 1); save(); },
  exW: (el) => { S.program[gymDayKey()].ex[Number(el.dataset.idx)].w = Math.max(0, Number(el.value) || 0); save(); },
  exStep: (el) => { S.program[gymDayKey()].ex[Number(el.dataset.idx)].step = Number(el.value) || 0; save(); }
};

/* ---------- deep links from Shortcuts:  #steps=6240  #event=wake|gym|home ---------- */
function handleHash() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (!h) return;
  const p = new URLSearchParams(h);
  const k = today();
  if (p.has('steps')) { const n = parseInt(p.get('steps'), 10); if (n >= 0) { S.logs.steps[k] = n; toast(`${n.toLocaleString('en-US')} steps synced`); } }
  if (p.has('event')) {
    const ev = p.get('event'), due = (S.logs.due[k] = S.logs.due[k] || {});
    if (ev === 'wake') due.b = Date.now();
    if (ev === 'gym') due.pg = Date.now() + 10 * 60000;
    if (ev === 'home') due.d = Date.now() + 15 * 60000;
    if (ev === 'kid') { S.logs.studio[k] = true; due.s = Date.now(); }
  }
  save();
  history.replaceState(null, '', location.pathname + location.search);
}

/* ---------- boot ---------- */
function boot() {
  load();
  handleHash();
  if (!S.onboarded) U.tab = 'profile';
  render();
  photoLoadAll().then(() => { if (Object.keys(PH).length) render(); });
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-a]');
    if (el && A[el.dataset.a]) { e.preventDefault(); A[el.dataset.a](el.dataset, el); return; }
    if (e.target.id === 'sheet') closeSheet();
  });
  document.addEventListener('input', (e) => { const el = e.target; if (el.dataset && IN[el.dataset.in]) IN[el.dataset.in](el); });
  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.id === 'photoIn' && el.files[0] && U.photoFor) {
      const id = U.photoFor;
      shrink(el.files[0]).then((data) => photoPut(id, data)).then(() => { render(); toast('Photo saved'); }).catch(() => toast('Could not read that photo'));
    }
    if (el.id === 'importFile' && el.files[0]) {
      el.files[0].text().then((t) => { const d = JSON.parse(t);
        if (d.kind === 'plus1-recipes') {
          let n = 0; (d.recipes || []).forEach((r) => { const i = S.recipes.findIndex((x) => x.id === r.id); if (i >= 0) S.recipes[i] = r; else S.recipes.push(r); n++; });
          Object.entries(d.ingredients || {}).forEach(([k, v]) => { if (!S.ingredients[k]) S.ingredients[k] = v; });
          save(); Promise.all(Object.entries(d.photos || {}).map(([k, v]) => photoPut(k, v))).then(() => { render(); toast(`${n} recipes imported`); }); return;
        }
        if (!d.profile || !d.recipes) throw new Error('bad'); const ph = d.photos || {}; delete d.photos; localStorage.setItem(KEY, JSON.stringify(d)); load(); Promise.all(Object.entries(ph).map(([k, v]) => photoPut(k, v))).then(() => { render(); toast('Backup restored'); }); }).catch(() => toast('That file is not a +1% backup'));
    }
  });
  window.addEventListener('hashchange', () => { handleHash(); render(); });
  let sx = null, sy = 0;
  document.addEventListener('touchstart', (e) => { if (U.tab !== 'workout' && U.tab !== 'cook') return; sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (sx == null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
    if (Math.abs(dx) < 60 || Math.abs(dy) > Math.abs(dx) * 0.7) return;
    if (U.tab === 'workout') { const n = (S.program[gymDayKey()]?.ex || []).length; const i = U.wi + (dx < 0 ? 1 : -1); if (i >= 0 && i < n) { U.wi = i; render(); } }
    else if (U.tab === 'cook') { (dx < 0 ? A.cookNext : A.cookPrev)(); }
  }, { passive: true });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { if (U.tab === 'cook' || U.tab === 'workout') wake(true); render(); } });
  setInterval(() => {
    if (U.tab === 'today' && $('#cdMain')) { const c = countdownTxt(todayInfo().next); $('#cdMain').textContent = tr(c.main); $('#cdSub').textContent = tr(c.sub); $('#cdBar').style.width = c.pct + '%'; }
    if (U.restEnd && !U.beeped && Date.now() >= U.restEnd) { U.beeped = true; beep(); }
    if (U.tab === 'workout') { const el = $('#wkRest'), rg = $('#wkRing'); const on = U.restEnd > Date.now(); if (el) el.textContent = on ? restLeft() : '2:00'; if (rg) rg.setAttribute('stroke-dasharray', `${(on ? ((U.restEnd - Date.now()) / 120000) * 578.1 : 0).toFixed(1)} 578.1`); }
    if (U.cookEnd) { if (Date.now() >= U.cookEnd && !U.cookBeeped) { U.cookBeeped = true; beep(); setTimeout(beep, 700); toast('Timer done'); } const el = $('#cookTimer'); if (el && U.cookStep === U.cook?.i) el.textContent = fmtClock((U.cookEnd - Date.now()) / 1000); }
    if (U.tab === 'gym' && $('#restBtn')) { $('#restBtn').innerHTML = U.restEnd > Date.now() ? `Rest · <span class="d">${restLeft()}</span>` : 'Rest timer · <span class="d">2:00</span>'; }
  }, 1000);
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}
if (typeof window !== 'undefined' && typeof document !== 'undefined' && !window.__CUTTA_TEST__) boot();
