// Normen: Voedingscentrum, vernieuwde Schijf van Vijf (gepresenteerd 9 april 2026).
// Overgenomen uit de tabel "Huidige aanbeveling" (eetvoorkeur met vlees en vis). Geraadpleegd 2026-11-24.
export const SOURCES = [
  { id: 'svv', title: 'Vernieuwde Schijf van Vijf: wijzigingen per doelgroep',
    url: 'https://www.voedingscentrum.nl/professionals/overzicht-wijzigingen-vernieuwde-schijf-van-vijf-per-doelgroep.aspx' },
  { id: 'kaart', title: 'Aanbevolen hoeveelheden voor meiden en jongens (04/2026)',
    url: 'https://www.voedingscentrum.nl/Assets/Uploads/voedingscentrum/Documents/Professionals/Schijf%20van%20Vijf/Meiden%20en%20jongens.pdf' },
  { id: 'adh', title: 'IJzer en calcium: aanbevolen dagelijkse hoeveelheid',
    url: 'https://www.voedingscentrum.nl/encyclopedie/ijzer.aspx' },
  { id: 'vis', title: 'Vis: hoeveel, vette vis en afwisselen',
    url: 'https://www.voedingscentrum.nl/encyclopedie/vis.aspx' },
  { id: 'varieer', title: 'Hoeveel en wat kan ik per dag eten? (variëren per groep)',
    url: 'https://www.voedingscentrum.nl/nl/schijf-van-vijf/eet-gevarieerd.aspx' },
  { id: 'dp', title: 'Dreumes en peuter',
    url: 'https://www.voedingscentrum.nl/nl/zwanger-en-kind/dreumes-en-peuter.aspx' },
  { id: 'niet', title: 'Wat geef je nog niet aan je dreumes of peuter?',
    url: 'https://www.voedingscentrum.nl/nl/zwanger-en-kind/dreumes-en-peuter/wat-geef-je-nog-niet-.aspx' },
  { id: 'drinken', title: 'Wat geef ik te drinken?',
    url: 'https://www.voedingscentrum.nl/nl/zwanger-en-kind/dreumes-en-peuter/wat-geef-ik-te-drinken-.aspx' },
  { id: 'menu', title: 'Voorbeeld dagmenu voor dreumes en peuter',
    url: 'https://www.voedingscentrum.nl/nl/zwanger-en-kind/dreumes-en-peuter/voorbeelddagmenu-voor-dreumes-en-peuter.aspx' },
  { id: 'tussendoor', title: 'Wat kan ik tussendoor geven?',
    url: 'https://www.voedingscentrum.nl/nl/zwanger-en-kind/dreumes-en-peuter/wat-kan-ik-tussendoor-geven-.aspx' },
  { id: 'avond', title: 'Wat geef ik als avondeten en toetje?',
    url: 'https://www.voedingscentrum.nl/nl/zwanger-en-kind/dreumes-en-peuter/wat-geef-ik-als-avondeten.aspx' },
  { id: 'criteria', title: 'Criteria per productgroep (Schijf van Vijf, 9 april 2026)',
    url: 'https://www.voedingscentrum.nl/professionals/schijf-van-vijf/onderbouwing-schijf-van-vijf/productgroepen-en-criteria/criteria-per-productgroep.aspx' },
  { id: 'watstaat', title: 'Wat staat er in de Schijf van Vijf, en wat niet?',
    url: 'https://www.voedingscentrum.nl/nl/gezond-eten-met-de-schijf-van-vijf/wat-staat-in-de-schijf-van-vijf-en-wat-niet.aspx' },
];
export const NORM_VERSION = 'Voedingscentrum, Schijf van Vijf 2026 (geraadpleegd 24-11-2026)';

// period: 'day' = per dag, 'week' = per week. kind: 'range' = richtlijn, 'max' = bovengrens.
export const GROUPS = [
  { id: 'groente', label: 'Groente', unit: 'g', period: 'day', kind: 'range', step: 10, noOver: true },
  { id: 'fruit', label: 'Fruit', unit: 'g', period: 'day', kind: 'range', step: 10 },
  { id: 'brood', label: 'Volkorenbrood en -ontbijtgranen', short: 'Brood', unit: 'g', period: 'day', kind: 'range', step: 5 },
  { id: 'graan', label: 'Volkoren graanproducten en aardappelen', short: 'Graan en aardappel', unit: 'g', period: 'day', kind: 'range', step: 10 },
  { id: 'zuivel', label: 'Zuivel en zuivelalternatieven', short: 'Zuivel', unit: 'ml', period: 'day', kind: 'range', step: 25 },
  { id: 'kaas', label: 'Kaas', unit: 'g', period: 'day', kind: 'range', step: 5 },
  { id: 'vetten', label: 'Smeerbare en vloeibare vetten en oliën', short: 'Vetten en olie', unit: 'g', period: 'day', kind: 'range', step: 5 },
  { id: 'noten', label: 'Ongezouten noten', short: 'Noten', unit: 'g', period: 'day', kind: 'range', step: 5 },
  { id: 'dranken', label: 'Dranken (inclusief melk)', short: 'Dranken', unit: 'ml', period: 'day', kind: 'range', step: 50, noOver: true },
  { id: 'peulvruchten', label: 'Peulvruchten, tofu en tempé', short: 'Peulvruchten', unit: 'g', period: 'week', kind: 'range', step: 10 },
  { id: 'vis', label: 'Vis', unit: 'g', period: 'week', kind: 'range', step: 10 },
  { id: 'ei', label: 'Eieren', unit: 'st', period: 'week', kind: 'range', step: 0.5 },
  { id: 'vlees', label: 'Vlees', unit: 'g', period: 'week', kind: 'max', step: 10 },
  { id: 'roodvlees', label: 'waarvan rood vlees', unit: 'g', period: 'week', kind: 'max', derived: true },
];

// [min, max] per leeftijdsgroep. Dranken in ml (bron: 1 liter resp. 1,2-1,4 liter).
// Rood vlees: maximaal 50 (1-3) en 75 (4-9) gram per week volgens de kaart per leeftijd (04/2026); de overzichtspagina noemt 100.
// Vlees: de bron noemt een weekhoeveelheid; de app behandelt die als bovengrens (keuze van de app).
export const NORMS = {
  '1-3': { groente: [50, 100], fruit: [150, 150], brood: [70, 90], graan: [50, 100], zuivel: [300, 300],
    kaas: [10, 15], vetten: [20, 20], noten: [15, 20], dranken: [1000, 1000],
    peulvruchten: [125, 125], vis: [70, 70], ei: [1, 1], vlees: [0, 150], roodvlees: [0, 50] },
  '4-9': { groente: [100, 150], fruit: [150, 150], brood: [90, 175], graan: [100, 150], zuivel: [350, 350],
    kaas: [20, 20], vetten: [25, 40], noten: [20, 25], dranken: [1200, 1400],
    peulvruchten: [190, 190], vis: [75, 75], ei: [1, 2], vlees: [0, 225], roodvlees: [0, 75] },
};
// Kolom "zonder vlees, met vis" van dezelfde kaart: meer peulvruchten en ei in een week zonder vlees.
export const NORMS_NOMEAT = {
  '1-3': { peulvruchten: [215, 215], ei: [1, 2] },
  '4-9': { peulvruchten: [325, 325], ei: [2, 3] },
};
export const AGE_LABEL = { '1-3': '1 t/m 3 jaar', '4-9': '4 t/m 9 jaar' };

// Tips zijn suggesties van de app (geen citaten van het Voedingscentrum).
export const TIPS = {
  groente: 'Geef ook bij lunch of tussendoor groente: komkommer, tomaatjes of paprika als snoepgroente.',
  fruit: 'Verdeel fruit over de dag: een half stuk bij het ontbijt en een stuk als tussendoortje.',
  brood: 'Een extra halve volkoren boterham bij ontbijt of lunch vult dit snel aan.',
  graan: 'Kies bij de warme maaltijd volkoren pasta, zilvervliesrijst of aardappelen.',
  zuivel: 'Een beker halfvolle melk of een schaaltje yoghurt als toetje telt mee.',
  kaas: 'Zachte kaas zoals zuivelspread, hüttenkäse of mozzarella op brood.',
  vetten: 'Besmeer brood met halvarine of margarine en bak in vloeibaar vet of olie.',
  noten: 'Notenpasta of pindakaas van 100% noten op brood is een makkelijke manier.',
  dranken: 'Bied bij elk eetmoment water of lichte thee aan.',
  peulvruchten: 'Plan deze week nog een maaltijd met linzen, kikkererwten of bonen, of geef hummus op brood.',
  vis: 'Plan deze week nog een vismaaltijd of geef vis op brood.',
  ei: 'Een gekookt ei bij de lunch of door de warme maaltijd.',
  vlees: 'Vervang een vleesmaaltijd door peulvruchten, vis of ei.',
  roodvlees: 'Kies vaker kip of een vegetarische maaltijd in plaats van rund- of varkensvlees.',
};

// Aandachtspunten, samengevat uit de genoemde bronpagina's.
export const WARNINGS = [
  ['Extra vitamine D tot 4 jaar.', 'menu'],
  ['Voeg geen zout toe en beperk zoute producten zoals vleeswaren, kant-en-klare sauzen en snacks (tot 4 jaar).', 'niet'],
  ['Geen rauwe vis, rauw vlees of producten met rauwe melk of rauw ei. Ook geen rauwmelkse kaas zoals boerenkaas.', 'niet'],
  ['Gewone kaas en smeerkaas liever niet; kies zachte kaas met weinig zout.', 'niet'],
  ['Geen smeerleverworst of paté (veel vitamine A).', 'niet'],
  ['Water is de beste dorstlesser. Sap, diksap, limonade en frisdrank liever niet.', 'drinken'],
  ['Halfvolle of magere zuivel; speciale peuter- of dreumesmelk is niet nodig.', 'drinken'],
  ['Geef tussendoor bij voorkeur niet vaker dan 2 keer iets extra’s; water kan altijd.', 'tussendoor'],
  ['Snoep, koek of ijs eerder één keer per week dan één keer per dag, en houd het klein (minder dan 75 kcal).', 'tussendoor'],
  ['Geen hele noten of pinda’s onder 4 jaar; halveer druiven en snoeptomaatjes.', 'tussendoor'],
  ['De hoeveelheden zijn gemiddelden: het laagste getal past meer bij 1 jaar, het hoogste bij 3 jaar. Dring geen eten op.', 'dp'],
];
