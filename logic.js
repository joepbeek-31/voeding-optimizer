import { GROUPS, NORMS, NORMS_NOMEAT, TIPS } from './guidelines.js';
import { NUTR } from './nutrients.js';
import { getFood, W13 } from './foods.js';

export function iso(d) {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
export function addDays(isoStr, n) {
  const [y, m, d] = isoStr.split('-').map(Number);
  return iso(new Date(y, m - 1, d + n));
}
// birth: 'YYYY-MM'. Zonder dag rekenen we vanaf de eerste van de maand.
export function ageYears(birth, dateIso) {
  if (!/^\d{4}-\d{2}$/.test(birth || '')) return null;
  const [by, bm] = birth.split('-').map(Number);
  const [y, m] = dateIso.split('-').map(Number);
  return (y * 12 + m - (by * 12 + bm)) / 12;
}
export function ageGroup(birth, dateIso) {
  const a = ageYears(birth, dateIso);
  if (a === null || a < 1) return null;
  if (a < 4) return '1-3';
  if (a < 10) return '4-9';
  return null;
}

// Status van een product voor een leeftijdsgroep: 'in' | 'uit' | '?' | 'neutraal' | 'geen'.
export function statusFor(food, grp) {
  if (food.st === 'in' && food.out13 && grp === '1-3') return 'uit';
  return food.st;
}

const NORM_IDS = new Set(GROUPS.map((g) => g.id));
export const UNDER = 0.8, OVER = 1.25; // marges van de app rond de richtlijn

// Alles wat een kind op één dag at, opgeteld.
// Producten buiten de Schijf tellen niet mee voor hun groep; 'geel' (bijna, kleine afwijking) wel. Vlees en rood vlees tellen altijd mee
// voor de bovengrens, ook bewerkt vlees (keuze van de app: de grens is bedoeld om vlees te beperken).
export function dayStats(S, childId, date, grp) {
  const t = {}, out = [], geel = [], unsure = [], warns = [], variety = new Set(); let visKeer = 0, visVet = 0;
  let items = 0, treats = 0, zoet = 0, dag = 0, week = 0;
  const q = { in: 0, geel: 0, uit: 0, '?': 0 }, nut = { kcal: 0, salt: 0, sugar: 0, fibre: 0, sat: 0, iron: 0, calcium: 0, known: 0, src: [] };
  const snackMeals = new Set();
  for (const meal of S.meals) {
    if (meal.d !== date) continue;
    for (const it of meal.it) {
      const g = it.a?.[childId];
      if (!g) continue;
      const food = getFood(it.f, S.custom);
      const st = statusFor(food, grp);
      if (st === 'neutraal' || st === 'geen') continue;
      items++;
      q[st] = (q[st] || 0) + 1;
      const nv = nutrientsOf(food);
      if (nv) {
        const f = (food.vak === 'ei' ? g * 50 : g) / 100;
        const x = { label: food.product || it.n || food.name, salt: nv.z * f, sugar: nv.fs * f, fibre: nv.vz * f };
        nut.kcal += nv.k * f; nut.salt += x.salt; nut.sugar += x.sugar; nut.fibre += x.fibre; nut.sat += nv.vv * f; nut.iron += nv.fe * f; nut.calcium += nv.ca * f; nut.known++;
        nut.src.push(x);
      }
      const label = it.n || food.name;
      if (food.vak === 'vlees') {
        t.vlees = (t.vlees || 0) + g;
        if (food.red) t.roodvlees = (t.roodvlees || 0) + g;
      }
      // Vocht telt altijd mee, ook van dranken buiten de Schijf (keuze van de gebruiker); de keuze zelf blijft 'buiten'.
      const counted = st === 'in' || st === 'geel' || st === '?';
      if (food.drink || (food.vak === 'dranken' && !counted)) t.dranken = (t.dranken || 0) + g;
      if (counted) {
        if (food.vak !== 'vlees' && NORM_IDS.has(food.vak)) t[food.vak] = (t[food.vak] || 0) + g;
        if (st === '?') unsure.push({ food, label, g });
        if (st === 'geel') geel.push({ food, label, g });
        if (food.vak === 'vis') { visKeer++; if (FATTY_FISH.test(`${label} ${it.name || ''}`)) visVet++; }
        if (food.vak === 'graan' && st !== '?') variety.add(`graan:${food.base || food.id}`);
        if ((food.vak === 'groente' || food.vak === 'fruit') && st !== '?') {
          const fid = food.base || food.id;
          variety.add(`${food.vak}:${fid === food.vak ? label.toLowerCase() : fid}`);
        }
      } else {
        out.push({ food, label, g });
      }
      if (food.treat) treats++;
      if (food.zoet) zoet++;
      if (food.k === 'd') dag++;
      if (food.k === 'w') week++;
      if (food.w13 && grp === '1-3') warns.push({ food, label, g, w: food.w13 });
      if (meal.m === 'tussen') snackMeals.add(meal.id);
    }
  }
  return { t, q, nut, out, geel, unsure, warns, variety, visKeer, visVet, items, treats, zoet, dag, week, snacks: snackMeals.size };
}

// Beoordeling over `days` dagen t/m endDate (standaard 7). Dagnormen: gemiddelde over volledig ingevulde dagen.
// Weeknormen: gemiddelde per week over de periode.
export function assessWeek(S, childId, endDate, grp, days = 7) {
  let norms = NORMS[grp] || {};
  const dates = Array.from({ length: days }, (_, i) => addDays(endDate, i - days + 1));
  const dayList = dates.map((d) => dayStats(S, childId, d, grp));
  const full = dayList.filter((x, i) => x.items && !S.partial[`${dates[i]}|${childId}`]);
  // Weekgemiddelde over de periode vanaf de eerste ingevoerde dag (minimaal een week), zodat een nieuwe start niet onderschat.
  const first = dayList.findIndex((x) => x.items);
  const perWeek = 7 / Math.max(7, first < 0 ? days : days - first);
  // Een week zonder vlees (minstens 5 ingevoerde dagen, geen vlees): de kolom "zonder vlees, met vis" van de kaart geldt.
  const noMeat = !!NORMS[grp] && dayList.filter((x) => x.items).length >= 5 && !dayList.some((x) => x.t.vlees > 0);
  if (noMeat) norms = { ...norms, ...NORMS_NOMEAT[grp] };
  const rows = GROUPS.map((g) => {
    const [min, max] = norms[g.id] || [null, null];
    let value, status = 'none';
    if (g.period === 'day') {
      value = full.length ? full.reduce((s, x) => s + (x.t[g.id] || 0), 0) / full.length : null;
      if (value !== null && min !== null) status = value < min * UNDER ? 'under' : value > max * OVER && !g.noOver ? 'over' : 'ok';
    } else {
      value = dayList.reduce((s, x) => s + (x.t[g.id] || 0), 0) * perWeek;
      if (g.kind === 'max') status = value > max ? 'over' : 'ok';
      else if (min !== null) status = value < min ? 'todo' : value > max * OVER ? 'over' : 'ok';
    }
    return { id: g.id, value, min, max, status };
  });
  const agg = (key) => {
    const m = new Map();
    for (const x of dayList) for (const o of x[key]) {
      const k = (o.food.id === '?' ? `?${o.label}` : o.food.id) + (o.w || '');
      const e = m.get(k) || { food: o.food, labels: new Set(), n: 0, g: 0, w: o.w };
      e.labels.add(o.label); e.n++; e.g += o.g; m.set(k, e);
    }
    return [...m.values()].sort((a, b) => b.n - a.n);
  };
  const sum = (k, arr = dayList) => arr.reduce((s, x) => s + x[k], 0);
  const variety = new Set(dayList.flatMap((x) => [...x.variety]));
  return {
    rows, dates, days, perWeek, fullDays: full.length, loggedDays: dayList.filter((x) => x.items).length,
    out: agg('out'), geel: agg('geel'), unsure: agg('unsure'), warns: agg('warns'),
    treats: sum('treats') * perWeek, zoet: sum('zoet'), weekkeuze: sum('week') * perWeek,
    snacksPerDay: full.length ? sum('snacks', full) / full.length : 0,
    groenteSoorten: [...variety].filter((v) => v.startsWith('groente:')).length,
    fruitSoorten: [...variety].filter((v) => v.startsWith('fruit:')).length,
    graanSoorten: [...variety].filter((v) => v.startsWith('graan:')).length,
    visKeer: sum('visKeer'), visVet: sum('visVet'), noMeat,
    vitd: dates.filter((d) => S.vitd[`${d}|${childId}`]).length,
    q: Object.fromEntries(['in', 'geel', 'uit', '?'].map((k) => [k, dayList.reduce((s, x) => s + (x.q[k] || 0), 0)])),
    nut: nutrients(full),
  };
}

const GL = Object.fromEntries(GROUPS.map((g) => [g.id, g]));
const fmt = (v, g) => `${Math.round(v)}${g.unit === 'st' ? '' : ` ${g.unit}`}`;
const names = (e) => [...e.labels].slice(0, 3).join(', ');
const nf1 = (v) => (Math.round(v * 10) / 10).toLocaleString('nl-NL');

// Adviezen, belangrijkste eerst. Elk advies verwijst naar een bronpagina (src = id uit SOURCES).
export function advise(a, grp) {
  const list = [];
  if (!grp || !a.loggedDays) return list;
  const outByVak = {};
  for (const e of a.out) (outByVak[e.food.vak] ||= []).push(e);
  const usedOut = new Set();

  for (const e of a.warns) {
    list.push({ prio: 100, kind: 'warn', title: names(e), text: W13[e.w], src: e.w === 'noten' || e.w === 'druif' ? 'tussendoor' : 'niet' });
  }
  for (const r of a.rows) {
    const g = GL[r.id];
    if (r.status === 'under' || r.status === 'todo') {
      if (g.period === 'day' && !a.fullDays) continue;
      const gap = r.min ? 1 - (r.value || 0) / r.min : 1;
      const outs = outByVak[r.id] || [];
      outs.forEach((e) => usedOut.add(e.food.id));
      const swap = outs.find((e) => e.food.swap);
      list.push({
        prio: (g.period === 'day' ? 45 : 35) + gap * 25, kind: 'gap', group: r.id,
        title: `${g.short || g.label}: gemiddeld ${fmt(r.value || 0, g)} van ${fmt(r.min, g)}${g.period === 'day' ? ' per dag' : ' per week'}`,
        text: swap ? `${names(swap)} telt niet mee, want dat staat niet in de Schijf van Vijf. ${swap.food.swap}` : TIPS[r.id], src: 'svv',
      });
    } else if (r.status === 'over' && g.kind === 'max') {
      list.push({ prio: 45, kind: 'over', group: r.id,
        title: `${g.short || g.label}: gemiddeld ${fmt(r.value, g)} per week, richtlijn maximaal ${fmt(r.max, g)}`, text: TIPS[r.id], src: 'svv' });
    }
  }
  if (a.zoet) {
    list.push({ prio: 72, kind: 'drink', title: `Zoete dranken: ${a.zoet}× in ${a.days} dagen`,
      text: 'Water is de beste dorstlesser. Sap, diksap, limonade en frisdrank kun je beter niet geven.', src: 'drinken' });
  }
  if (grp === '1-3' && a.treats > 1) {
    list.push({ prio: 62, kind: 'treat', title: `Snoep, koek, chips of ijs: gemiddeld ${nf1(a.treats)}× per week`,
      text: 'Geef dit eerder één keer per week dan één keer per dag, en houd het klein (minder dan 75 kcal).', src: 'tussendoor' });
  }
  if (a.weekkeuze > 3) {
    list.push({ prio: 55, kind: 'week', title: `Weekkeuzes: gemiddeld ${nf1(a.weekkeuze)}× per week`,
      text: 'Het Voedingscentrum adviseert maximaal 3 weekkeuzes per week, zoals vleeswaren, frisdrank, sap, krentenbollen of grote koeken.', src: 'watstaat' });
  }
  if (grp === '1-3' && a.snacksPerDay > 2) {
    list.push({ prio: 45, kind: 'snack', title: `Gemiddeld ${a.snacksPerDay.toLocaleString('nl-NL', { maximumFractionDigits: 1 })} tussendoortjes per dag`,
      text: 'Geef bij voorkeur niet vaker dan 2 keer iets extra’s, zodat je kind trek houdt in de hoofdmaaltijden. Water kan altijd.', src: 'tussendoor' });
  }
  if (grp === '1-3' && a.loggedDays >= 3 && a.vitd < a.loggedDays) {
    list.push({ prio: 35, kind: 'vitd', title: `Vitamine D afgevinkt op ${a.vitd} van ${a.loggedDays} ingevoerde dagen`,
      text: 'Je kind heeft tot 4 jaar extra vitamine D nodig.', src: 'menu' });
  }
  for (const e of a.out) {
    if (usedOut.has(e.food.id) || !e.food.swap || e.food.treat || e.food.zoet) continue;
    // Toegevoegde suiker weegt zwaarder dan zout of vet.
    const sugar = /(^|; )suiker toegevoegd/.test(e.food.why || '');
    list.push({ prio: 30 + Math.min(e.n, 5) * 2 + (sugar ? 12 : 0), kind: 'swap', title: `Buiten de Schijf: ${names(e)}${e.n > 1 ? ` (${e.n}×)` : ''}`,
      text: `${e.food.why ? `Reden: ${e.food.why}. ` : ''}${e.food.swap}`, src: 'criteria' });
  }
  if (a.geel?.length) {
    list.push({ prio: 10, kind: 'geel', title: `Bijna goed: ${a.geel.slice(0, 4).map(names).join(', ')}`,
      text: 'Kleine afwijking, vooral op zout of vet. Deze producten tellen gewoon mee.', src: 'criteria' });
  }
  if (a.unsure.length) {
    list.push({ prio: 20, kind: 'unsure', title: `Onzeker of het in de Schijf staat: ${a.unsure.slice(0, 4).map(names).join(', ')}`,
      text: 'Controleer het etiket of zoek het op in de Kies Ik Gezond?-app. Pas daarna het oordeel van het product aan.', src: 'watstaat' });
  }
  if (a.fullDays >= 4 && a.groenteSoorten < (a.days > 7 ? 5 : 3)) {
    list.push({ prio: 15, kind: 'variety', title: `${a.groenteSoorten} soort${a.groenteSoorten === 1 ? '' : 'en'} groente in ${a.days} dagen`,
      text: 'Varieer volop met groente.', src: 'avond' });
  }
  return list.sort((x, y) => y.prio - x.prio);
}

// Groepen die op koers zijn, voor een positieve samenvatting.
export function goodGroups(a) {
  return a.rows.filter((r) => r.status === 'ok' && GL[r.id].kind !== 'max').map((r) => GL[r.id].short || GL[r.id].label);
}

// Voedingswaarden per 100 g voor een voedingstype. Basis: NEVO per type. Een product met eigen etiketwaarden (food.nut) gaat voor.
// Vrije suikers staan niet op het etiket: geschat als suikers op het etiket min de suikers die het type van nature bevat (NEVO).
// Bij typen die volgens NEVO vrijwel alleen vrije suikers bevatten (sap, jam, stroop, limonade, snoep) tellen alle suikers van het etiket,
// ook zonder toegevoegde suiker: sap en vruchtenconcentraat zijn per definitie vrije suikers.
export function nutrientsOf(food) {
  const base = NUTR[food.base || food.id], p = food.nut;
  if (!base && !p) return null;
  const pick = (a, b) => (a ?? b ?? 0);
  const out = { k: pick(p?.k, base?.k), z: pick(p?.z, base?.z), vz: pick(p?.vz, base?.vz), vv: pick(p?.vv, base?.vv), fs: base?.fs ?? 0, fe: base?.fe ?? 0, ca: base?.ca ?? 0 };
  if (p && p.su != null) {
    const natural = base ? Math.max(0, (base.su ?? 0) - (base.fs ?? 0)) : 0;
    if (base?.su && (base.fs ?? 0) / base.su >= 0.8) out.fs = p.su;
    else out.fs = p.sa === 0 ? 0 : Math.max(0, p.su - natural);
  }
  return out;
}
// Gemiddelden per volledige dag, met de grootste bronnen.
export const KCAL_PER_MJ = 239.006;
function nutrients(full) {
  const n = full.length || 1, src = new Map(), tot = { kcal: 0, salt: 0, sugar: 0, fibre: 0, sat: 0, iron: 0, calcium: 0 };
  let known = 0, items = 0;
  for (const d of full) {
    for (const k in tot) tot[k] += d.nut[k];
    known += d.nut.known; items += d.items;
    for (const x of d.nut.src) { const e = src.get(x.label) || { label: x.label, salt: 0, sugar: 0, fibre: 0 }; e.salt += x.salt; e.sugar += x.sugar; e.fibre += x.fibre; src.set(x.label, e); }
  }
  const top = (k) => [...src.values()].filter((e) => e[k] > 0.005 * n).sort((a, b) => b[k] - a[k]).slice(0, 4).map((e) => ({ label: e.label, v: e[k] / n, share: e[k] / tot[k] }));
  return { days: full.length, kcal: tot.kcal / n, salt: tot.salt / n, sugar: tot.sugar / n, fibre: tot.fibre / n, sat: tot.sat / n, iron: tot.iron / n, calcium: tot.calcium / n,
    sugarPct: tot.kcal ? tot.sugar * 4 / tot.kcal : null, fibrePerMJ: tot.kcal ? tot.fibre / (tot.kcal / KCAL_PER_MJ) : null, satPct: tot.kcal ? tot.sat * 9 / tot.kcal : null,
    known, items, saltTop: top('salt'), sugarTop: top('sugar'), fibreTop: top('fibre') };
}

// Vette vis volgens het Voedingscentrum (encyclopedie, vis): onder andere haring, zalm, forel, sardines, bokking, heilbot.
const FATTY_FISH = /zalm|haring|forel|sardi|bokking|heilbot|maatje|hollandse nieuwe/i;
// ---------- Score (rekenregel van de app, op basis van de normen van het Voedingscentrum) ----------
// 60 punten voor genoeg van elke groep, 40 punten voor de kwaliteit van de keuzes.
export const SCORE_WEIGHTS = { groente: 2, fruit: 2, brood: 1.5, graan: 1, zuivel: 1.5, kaas: 0.5, vetten: 0.5, noten: 1, dranken: 1,
  peulvruchten: 1, vis: 1, ei: 0.5, vlees: 0.5 };
export const QUALITY = { in: 1, geel: 0.75, '?': 0.5, uit: 0 };
function scoreFrom(values, q, grp, ids, own) {
  const norms = NORMS[grp] && (own || NORMS[grp]); if (!norms) return null;
  const parts = [];
  for (const id of ids) {
    const g = GL[id], [min, max] = norms[id] || [null, null], w = SCORE_WEIGHTS[id];
    if (!w || min === null) continue;
    const v = values[id] || 0;
    const pct = g.kind === 'max' ? (v <= max ? 1 : max / v) : Math.min(1, min ? v / min : 1);
    parts.push({ id, label: g.short || g.label, pct, value: v, min, max, unit: g.unit, period: g.period, kind: g.kind, weight: w });
  }
  const wsum = parts.reduce((s, x) => s + x.weight, 0) || 1;
  for (const x of parts) x.loss = 60 * (x.weight / wsum) * (1 - x.pct);
  const n = q.in + q.geel + q.uit + q['?'];
  const quality = n ? (q.in * QUALITY.in + q.geel * QUALITY.geel + q['?'] * QUALITY['?']) / n : 0;
  const basis = 60 * parts.reduce((s, x) => s + x.weight * x.pct, 0) / wsum, keuzes = 40 * quality;
  return { score: Math.round(basis + keuzes), basis, keuzes, quality, q, parts };
}
const DAY_IDS = GROUPS.filter((g) => g.period === 'day').map((g) => g.id);
const WEEK_IDS = GROUPS.filter((g) => g.period === 'week' && !g.derived).map((g) => g.id);
export function scoreDay(st, grp) {
  if (!st.items) return null;
  return scoreFrom(st.t, st.q, grp, DAY_IDS);
}
// Weekgroepen (vis, peulvruchten, ei, vlees) tellen pas mee bij minstens 5 ingevoerde dagen; anders is de week te onvolledig.
export function scoreWeek(a, grp) {
  if (!a.fullDays) return null;
  const values = Object.fromEntries(a.rows.map((r) => [r.id, r.value || 0]));
  const sc = scoreFrom(values, a.q, grp, a.loggedDays >= 5 ? [...DAY_IDS, ...WEEK_IDS] : DAY_IDS,
    Object.fromEntries(a.rows.map((r) => [r.id, [r.min, r.max]])));
  if (sc) { sc.fullDays = a.fullDays; sc.loggedDays = a.loggedDays; sc.weekGroups = a.loggedDays >= 5; }
  return sc;
}

// Maandag van de week waarin de datum valt.
export function weekStart(dateIso) {
  const [y, m, d] = dateIso.split('-').map(Number);
  const wd = (new Date(y, m - 1, d).getDay() + 6) % 7;
  return addDays(dateIso, -wd);
}
// Kalenderweken (maandag t/m zondag), oudste eerst. assess(endDate) levert de beoordeling van de 7 dagen t/m endDate.
export function weeklyTrend(assess, today, weeks = 8) {
  const out = [], start = weekStart(today);
  for (let i = weeks - 1; i >= 0; i--) {
    const from = addDays(start, -7 * i), to = addDays(from, 6);
    const { a, grp } = assess(to);
    out.push({ from, to, current: i === 0, a, grp, sc: scoreWeek(a, grp) });
  }
  return out;
}
// Vergelijkt een week met de week ervoor: wat ging beter, wat minder, en waar de meeste punten liggen.
export function weekReview(cur, prev) {
  if (!cur?.sc) return null;
  const gains = cur.sc.parts.filter((x) => x.loss >= 1.5).sort((x, y) => y.loss - x.loss).slice(0, 3)
    .map((x) => ({ id: x.id, label: x.label, points: Math.round(x.loss), value: x.value, min: x.min, max: x.max, unit: x.unit, period: x.period, kind: x.kind, tip: TIPS[x.id] }));
  const keuzeLoss = Math.round(40 - cur.sc.keuzes);
  const better = [], worse = [];
  if (prev?.sc) {
    const pm = Object.fromEntries(prev.sc.parts.map((x) => [x.id, x]));
    for (const x of cur.sc.parts) {
      const o = pm[x.id]; if (!o) continue;
      const d = x.pct - o.pct;
      if (d >= 0.15) better.push({ label: x.label, from: o.pct, to: x.pct });
      if (d <= -0.15) worse.push({ label: x.label, from: o.pct, to: x.pct });
    }
    const dq = cur.sc.quality - prev.sc.quality;
    if (dq >= 0.1) better.push({ label: 'Keuzes in de Schijf', from: prev.sc.quality, to: cur.sc.quality });
    if (dq <= -0.1) worse.push({ label: 'Keuzes in de Schijf', from: prev.sc.quality, to: cur.sc.quality });
  }
  return { score: cur.sc.score, delta: prev?.sc ? cur.sc.score - prev.sc.score : null, gains, keuzeLoss, better, worse };
}

// ---------- Zelf leren: gebruikelijke hoeveelheden uit eerdere invoer ----------
// rows: [{ key, label, grams }]. Geeft per key de mediaan als die minstens 3 keer is ingevoerd, vaakst ingevoerd eerst.
export function usualAmounts(rows, min = 3, limit = 40) {
  const m = new Map();
  for (const r of rows) { if (!(r.grams > 0)) continue; const e = m.get(r.key) || { key: r.key, label: r.label, g: [] }; e.g.push(r.grams); m.set(r.key, e); }
  return [...m.values()].filter((e) => e.g.length >= min).sort((a, b) => b.g.length - a.g.length).slice(0, limit).map((e) => {
    const g = e.g.slice(-10).sort((a, b) => a - b), mid = g.length >> 1;
    return { key: e.key, label: e.label, n: e.g.length, grams: Math.round(g.length % 2 ? g[mid] : (g[mid - 1] + g[mid]) / 2) };
  });
}
