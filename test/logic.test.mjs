import test from 'node:test';
import assert from 'node:assert/strict';
import { NORMS } from '../guidelines.js';
import { ageGroup, addDays, dayStats, assessWeek, advise, statusFor, scoreDay, scoreWeek, weekStart, weeklyTrend, weekReview, usualAmounts } from '../logic.js';
import { FOODS, getFood } from '../foods.js';
import { blank, migrateV1, fromBackup } from '../store.js';

test('leeftijdsgroep', () => {
  assert.equal(ageGroup('2024-11', '2026-11-24'), '1-3');
  assert.equal(ageGroup('2023-05', '2026-11-24'), '1-3');
  assert.equal(ageGroup('2022-11', '2026-11-24'), '4-9');
  assert.equal(ageGroup('2026-05', '2026-11-24'), null);
});
test('addDays over maandgrens', () => {
  assert.equal(addDays('2026-12-01', -1), '2026-11-30');
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
});

const S0 = () => ({ ...blank(), children: [{ id: 'a', name: 'A', birth: '2024-01' }, { id: 'b', name: 'B', birth: '2022-06' }] });
const meal = (d, m, items) => ({ id: Math.random().toString(36), d, m, it: items.map(([f, a]) => ({ f, a })) });

test('kaas 30+ telt voor 4+ wel, voor 1-3 niet', () => {
  assert.equal(statusFor(FOODS.kaas30, '1-3'), 'uit');
  assert.equal(statusFor(FOODS.kaas30, '4-9'), 'in');
});

test('dagtotalen: buiten de Schijf telt niet mee voor de groep, vocht telt altijd als drinken, vlees altijd voor bovengrens', () => {
  const S = S0();
  S.meals.push(meal('2026-11-24', 'ontbijt', [['brood_volkoren', { a: 35, b: 70 }], ['brood_wit', { a: 35 }], ['melk', { a: 150 }]]));
  S.meals.push(meal('2026-11-24', 'avond', [['gehakt', { a: 40 }], ['kip', { a: 30 }], ['neutraal', { a: 2 }]]));
  S.meals.push(meal('2026-11-24', 'tussen', [['koekje', { a: 10 }], ['sap', { a: 150 }]]));
  const d = dayStats(S, 'a', '2026-11-24', '1-3');
  assert.equal(d.t.brood, 35);
  assert.equal(d.t.zuivel, 150);
  assert.equal(d.t.dranken, 300); // melk 150 + sap 150: vocht telt altijd mee
  assert.equal(d.t.vlees, 70);
  assert.equal(d.t.roodvlees, 40);
  assert.deepEqual(d.out.map((o) => o.food.id).sort(), ['brood_wit', 'gehakt', 'koekje', 'sap']);
  assert.equal(d.treats, 1);
  assert.equal(d.zoet, 1);
  assert.equal(d.snacks, 1);
  assert.equal(d.items, 7); // kruiden (neutraal) tellen niet
  assert.equal(dayStats(S, 'b', '2026-11-24', '4-9').t.brood, 70);
});

test('weekbeoordeling en advies', () => {
  const S = S0();
  for (const d of ['2026-11-22', '2026-11-23', '2026-11-24']) {
    S.meals.push(meal(d, 'ontbijt', [['brood_wit', { a: 70 }], ['hagelslag', { a: 10 }], ['melk', { a: 300 }]]));
    S.meals.push(meal(d, 'avond', [['broccoli', { a: 80 }], ['aardappel', { a: 80 }], ['worst', { a: 60 }]]));
    S.meals.push(meal(d, 'tussen', [['banaan', { a: 150 }], ['water', { a: 800 }], ['leverworst', { a: 10 }]]));
  }
  const a = assessWeek(S, 'a', '2026-11-24', '1-3');
  const r = Object.fromEntries(a.rows.map((x) => [x.id, x]));
  assert.equal(a.fullDays, 3);
  assert.equal(r.brood.value, 0);
  assert.equal(r.brood.status, 'under');
  assert.equal(r.groente.status, 'ok');
  assert.equal(r.fruit.status, 'ok');
  assert.equal(r.vlees.value, 210); // worst + leverworst
  assert.equal(r.vlees.status, 'over');
  assert.equal(r.roodvlees.value, 210);
  assert.equal(a.weekkeuze, 6);
  const adv = advise(a, '1-3');
  assert.equal(adv[0].kind, 'warn');
  assert.ok(adv.some((x) => x.kind === 'warn' && /leverworst/i.test(x.text)));
  const brood = adv.find((x) => x.group === 'brood');
  assert.match(brood.text, /telt niet mee/);
  assert.match(brood.text, /volkoren/i);
  assert.ok(adv.some((x) => x.kind === 'week'));
  assert.ok(adv.some((x) => x.kind === 'vitd'));
  assert.ok(adv.some((x) => x.group === 'vis'));
});

test('dag niet compleet telt niet mee voor daggemiddelde', () => {
  const S = S0();
  S.meals.push(meal('2026-11-24', 'lunch', [['appel', { a: 50 }]]));
  S.meals.push(meal('2026-11-23', 'lunch', [['appel', { a: 150 }]]));
  S.partial['2026-11-24|a'] = 1;
  const a = assessWeek(S, 'a', '2026-11-24', '1-3');
  assert.equal(a.fullDays, 1);
  assert.equal(a.rows.find((x) => x.id === 'fruit').value, 150);
});

test('migratie van versie 1', () => {
  const v1 = { children: [{ id: 'a', name: 'A', birth: '2024-01' }], partial: {}, vitd: { '2026-11-24|a': 1 }, entries: [
    { id: '1', date: '2026-11-24', childId: 'a', group: 'brood', amount: 35, label: 'Volkoren boterham' },
    { id: '2', date: '2026-11-24', childId: 'a', group: 'zuivel', amount: 150, label: 'Beker melk', drink: 150 },
    { id: '3', date: '2026-11-24', childId: 'a', group: 'vlees', amount: 50, label: 'Rood vlees', red: true },
    { id: '4', date: '2026-11-24', childId: 'a', group: 'buiten', amount: 1, label: 'Sap of limonade' },
    { id: '5', date: '2026-11-24', childId: 'a', group: 'groente', amount: 60, label: 'Opscheplepel groente' }] };
  const S = migrateV1(v1);
  assert.equal(S.meals.length, 5);
  const d = dayStats(S, 'a', '2026-11-24', '1-3');
  assert.equal(d.t.brood, 35);
  assert.equal(d.t.zuivel, 150);
  assert.equal(d.t.dranken, 151); // oude invoer telde sap per stuk (1)
  assert.equal(d.t.roodvlees, 50);
  assert.equal(d.t.groente, 60);
  assert.equal(d.zoet, 1);
  assert.equal(S.vitd['2026-11-24|a'], 1);
  assert.equal(fromBackup(v1).meals.length, 5);
});

// ---------- Geel: bijna, kleine afwijking ----------
{
  const base = getFood('pindakaas', []);
  const mk = (st, why) => ({ ...base, id: 'own:pindakaas:' + st, base: 'pindakaas', st, why });
  const S = (st, why) => ({ meals: [{ id: 'm', d: '2026-01-05', m: 'lunch', it: [{ f: 'own:pindakaas:' + st, n: 'pindakaas', a: { k: 10 } }] }], partial: {}, vitd: {}, custom: [mk(st, why)] });
  test('geel telt mee voor de groep en niet als buiten de Schijf', () => {
    const d = dayStats(S('geel'), 'k', '2026-01-05', '4-9');
    assert.equal(d.t.noten, 10); assert.equal(d.out.length, 0); assert.equal(d.geel.length, 1); assert.equal(d.unsure.length, 0);
  });
  test('rood telt niet mee en suiker staat in de reden van de tip, boven een zoutreden', () => {
    const prio = (why) => advise(assessWeek(S('uit', why), 'k', '2026-01-05', '4-9'), '4-9').find((x) => x.kind === 'swap' || x.group === 'noten');
    assert.equal(dayStats(S('uit'), 'k', '2026-01-05', '4-9').t.noten, undefined);
    assert.ok(prio('suiker toegevoegd (10 g suiker)').prio >= prio('zout toegevoegd (2 g)').prio);
  });
  test('geel geeft hooguit een rustige tip onderaan', () => {
    const adv = advise(assessWeek(S('geel'), 'k', '2026-01-05', '4-9'), '4-9');
    assert.equal(adv.at(-1).kind, 'geel');
  });
}

// ---------- Score, trend en voedingsstoffen ----------
{
  const day = (d, items) => ({ id: 'm' + d + Math.random(), d, m: 'lunch', it: items.map(([f, g]) => ({ f, n: f, a: { k: g } })) });
  const perfect = [['broccoli', 50], ['appel', 150], ['brood_volkoren', 70], ['pasta_vk', 50], ['melk', 300], ['zachte_kaas', 10], ['halvarine', 20], ['notenpasta', 15], ['water', 700]];
  const mk = (meals, custom = []) => ({ meals, partial: {}, vitd: {}, custom });
  test('dagscore: alles gehaald met Schijf-producten is 100, een lege dag heeft geen score', () => {
    const S = mk([day('2026-01-05', perfect)]);
    assert.equal(scoreDay(dayStats(S, 'k', '2026-01-05', '1-3'), '1-3').score, 100);
    assert.equal(scoreDay(dayStats(S, 'k', '2026-01-06', '1-3'), '1-3'), null);
  });
  test('dagscore daalt door producten buiten de Schijf en door een gemiste groep', () => {
    const full = scoreDay(dayStats(mk([day('2026-01-05', perfect)]), 'k', '2026-01-05', '1-3'), '1-3');
    const snoep = scoreDay(dayStats(mk([day('2026-01-05', [...perfect, ['snoep', 20], ['limonade', 150]])]), 'k', '2026-01-05', '1-3'), '1-3');
    const geenFruit = scoreDay(dayStats(mk([day('2026-01-05', perfect.filter((x) => x[0] !== 'appel'))]), 'k', '2026-01-05', '1-3'), '1-3');
    assert.ok(snoep.score < full.score && snoep.basis === full.basis);
    assert.ok(geenFruit.score < full.score);
    assert.equal(geenFruit.parts.find((x) => x.id === 'fruit').pct, 0);
    assert.ok(geenFruit.parts.find((x) => x.id === 'fruit').loss > 9);
  });
  test('weekStart geeft de maandag', () => {
    assert.equal(weekStart('2026-12-25'), '2026-12-21');
    assert.equal(weekStart('2026-12-21'), '2026-12-21');
    assert.equal(weekStart('2026-12-27'), '2026-12-21');
  });
  test('weektrend en weekoverzicht: betere week geeft hogere score en benoemt de winst', () => {
    const meals = [];
    for (let i = 0; i < 5; i++) meals.push(day(addDays('2026-01-05', i), perfect.filter((x) => x[0] !== 'appel' && x[0] !== 'broccoli')));
    for (let i = 0; i < 5; i++) meals.push(day(addDays('2026-01-12', i), perfect.filter((x) => x[0] !== 'broccoli')));
    const S = mk(meals);
    const tr = weeklyTrend((to) => ({ a: assessWeek(S, 'k', to, '1-3'), grp: '1-3' }), '2026-01-16', 3);
    assert.equal(tr.length, 3); assert.equal(tr[0].sc, null); assert.equal(tr[2].from, '2026-01-12'); assert.ok(tr[2].current);
    assert.ok(tr[2].sc.score > tr[1].sc.score);
    const rv = weekReview(tr[2], tr[1]);
    assert.ok(rv.delta > 0);
    assert.deepEqual(rv.better.map((x) => x.label), ['Fruit']);
    assert.equal(rv.gains[0].id, 'groente');
    assert.ok(tr[2].sc.weekGroups && rv.gains.some((x) => x.id === 'vis'));
  });
  test('weekgroepen tellen niet mee bij minder dan 5 ingevoerde dagen', () => {
    const S = mk([day('2026-01-05', perfect), day('2026-01-06', perfect)]);
    const sc = scoreWeek(assessWeek(S, 'k', '2026-01-11', '1-3'), '1-3');
    assert.equal(sc.weekGroups, false); assert.equal(sc.score, 100);
  });
  test('voedingsstoffen: NEVO per type, etiket van het product gaat voor, vrije suiker geschat', () => {
    const c = (id, nut) => ({ ...getFood('pindakaas', []), id, base: 'pindakaas', st: 'uit', product: id, nut });
    const S = mk([{ id: 'm', d: '2026-01-05', m: 'lunch', it: [{ f: 'P1', n: 'a', a: { k: 20 } }, { f: 'P2', n: 'b', a: { k: 100 } }, { f: 'melk', n: 'melk', a: { k: 200 } }, { f: 'brood_volkoren', n: 'brood', a: { k: 100 } }] }],
      [c('P1', { z: 1, su: 10, sa: 1 }), c('P2', { z: 0.5, su: 5, sa: 0 })]);
    const a = assessWeek(S, 'k', '2026-01-05', '4-9');
    // zout: 0,2 + 0,5 + melk 0,21 + brood 0,958
    assert.ok(Math.abs(a.nut.salt - 1.868) < 1e-6, String(a.nut.salt));
    // vrije suiker: P1 (10 - 5,2 van nature) x 20 g; P2 geen toegevoegde suiker; melk en brood 0
    assert.ok(Math.abs(a.nut.sugar - 0.96) < 1e-6, String(a.nut.sugar));
    // vezel: pindakaas 8 x 1,2 + brood 6,7
    assert.ok(Math.abs(a.nut.fibre - 16.3) < 1e-6, String(a.nut.fibre));
    assert.equal(a.nut.known, 4); assert.equal(a.nut.items, 4);
    assert.equal(a.nut.saltTop[0].label, 'brood'); assert.equal(a.nut.sugarTop.length, 1);
    assert.ok(a.nut.fibrePerMJ > 0 && a.nut.sugarPct > 0 && a.nut.sugarPct < 0.01);
  });
  test('voedingsstoffen: vruchtenstroop zonder toegevoegde suiker telt toch als vrije suiker', () => {
    const c = { ...getFood('jam', []), id: 'J', base: 'jam', product: 'J', nut: { su: 50, sa: 0 } };
    const y = { ...getFood('yoghurt', []), id: 'Y', base: 'yoghurt', product: 'Y', nut: { su: 5, sa: 0 } };
    const S = mk([{ id: 'm', d: '2026-01-05', m: 'lunch', it: [{ f: 'J', n: 'j', a: { k: 10 } }, { f: 'Y', n: 'y', a: { k: 100 } }] }], [c, y]);
    assert.ok(Math.abs(assessWeek(S, 'k', '2026-01-05', '1-3').nut.sugar - 5) < 1e-6);
  });
  test('voedingsstoffen: sap telt volledig als vrije suiker, vers fruit niet', () => {
    const S = mk([{ id: 'm', d: '2026-01-05', m: 'lunch', it: [{ f: 'sap', n: 'sap', a: { k: 100 } }, { f: 'appel', n: 'appel', a: { k: 100 } }] }]);
    const a = assessWeek(S, 'k', '2026-01-05', '1-3');
    assert.ok(Math.abs(a.nut.sugar - 10.2) < 1e-6); assert.ok(Math.abs(a.nut.fibre - 2.3) < 1e-6);
  });
}

test('gebruikelijke hoeveelheden: mediaan vanaf 3 keer, vaakst eerst', () => {
  const rows = [75, 80, 75, 150].map((grams) => ({ key: 'melk', label: 'melk', grams })).concat([{ key: 'kaas', label: 'kaas', grams: 15 }, { key: 'brood', label: 'brood', grams: 35 }, { key: 'brood', label: 'brood', grams: 35 }, { key: 'brood', label: 'brood', grams: 70 }]);
  assert.deepEqual(usualAmounts(rows).map((x) => [x.key, x.grams, x.n]), [['melk', 78, 4], ['brood', 35, 3]]);
});
test('rood vlees: maximum volgens de kaart per leeftijd', () => {
  assert.deepEqual(NORMS['1-3'].roodvlees, [0, 50]); assert.deepEqual(NORMS['4-9'].roodvlees, [0, 75]);
});

test('week zonder vlees: norm voor peulvruchten en ei uit de kolom zonder vlees', () => {
  const day = (d, it) => ({ id: 'm' + d, d, m: 'avond', it });
  const meals = [0, 1, 2, 3, 4].map((i) => day(addDays('2026-03-02', i), [{ f: 'kikkererwten', a: { k: 40 } }, { f: 'vis', n: 'zalm', a: { k: 14 } }, { f: 'aardappel', a: { k: 50 } }, { f: 'pasta_vk', a: { k: 50 } }]));
  const S = { meals, partial: {}, vitd: {}, custom: [] };
  const a = assessWeek(S, 'k', '2026-03-08', '1-3');
  assert.equal(a.noMeat, true);
  assert.deepEqual(a.rows.find((r) => r.id === 'peulvruchten').min, 215);
  assert.deepEqual([a.visKeer, a.visVet, a.graanSoorten], [5, 5, 2]);
  S.meals.push(day('2026-03-07', [{ f: 'kip', a: { k: 30 } }]));
  const b = assessWeek(S, 'k', '2026-03-08', '1-3');
  assert.equal(b.noMeat, false); assert.equal(b.rows.find((r) => r.id === 'peulvruchten').min, 125);
});

test('vocht telt altijd mee, ook van dranken buiten de Schijf', () => {
  const S = { meals: [{ id: 'm', d: '2026-03-02', m: 'lunch', it: [{ f: 'sap', a: { k: 100 } }, { f: 'water', a: { k: 100 } }, { f: 'melk', a: { k: 150 } }, { f: 'chocomel', a: { k: 50 } }, { f: 'toetje', a: { k: 75 } }] }], partial: {}, vitd: {}, custom: [] };
  const st = dayStats(S, 'k', '2026-03-02', '1-3');
  assert.equal(st.t.dranken, 400); assert.equal(st.t.zuivel, 150); assert.equal(st.q.uit, 3);
});
