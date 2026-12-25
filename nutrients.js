// Voedingswaarden per 100 g per voedingstype, overgenomen uit NEVO-online.
// Bron: Nederlands Voedingsstoffenbestand, NEVO-online versie 2025/9.0, Rijksinstituut voor Volksgezondheid en Milieu (RIVM). Licentie: CC BY 4.0.
// De keuze van de NEVO-code per voedingstype is van de app. Groente, pasta, rijst, aardappelen, vlees en vis: bereid (gekookt of gebakken).
// Kolommen: NEVO-code, kcal, vrije suikers (g), suikers totaal (g), vezel (g), zout (g, natrium x 2,5), verzadigd vet (g), eiwit (g). null = geen waarde in NEVO.
export const NEVO_REF = 'Nederlands Voedingsstoffenbestand, NEVO-online versie 2025/9.0, Rijksinstituut voor Volksgezondheid en Milieu (RIVM). Licentie: CC BY 4.0';
const NEVO_T = {
  groente: [1904, 30, 0.1, 2.2, 2.4, 0.072, 0.1, 1.7], // Groenten gekookt gem
  broccoli: [920, 27, 0, 0, 2.7, 0.013, 0.1, 3.9], // Broccoli gekookt
  bloemkool: [15, 22, 0, 1.2, 2.3, 0.025, 0.1, 1.8], // Kool bloem- gekookt
  wortel: [72, 32, 0, 4.9, 2.9, 0.065, 0.1, 0.7], // Wortel gekookt gem
  sperziebonen: [951, 25, 0, 1.2, 2.9, 0.005, 0.1, 1.8], // Bonen sperzie- gekookt
  doperwten: [963, 69, 0, 1, 4.5, 0.025, 0, 4], // Doperwten gekookt
  spinazie: [52, 25, 0, 0, 1.4, 0.037, 0.1, 2.9], // Spinazie gekookt
  spinazie_creme: [651, 44, 0, 0.2, 1.3, 0.53, 1.5, 2.9], // Spinazie a la creme diepvries gekookt
  sla: [2346, 16, 0, 0.9, 1.4, 0.043, 0.1, 1.6], // Sla gem rauw
  komkommer: [2739, 13, 0, 1.3, 0.6, 0.005, 0.1, 0.7], // Komkommer m schil rauw
  komkommersalade: [1876, 238, 5, 5, 0.5, 0.9, 1.9, 0.8], // Salade komkommer- lunch/borrel
  tomaat: [2734, 25, 0, 3.4, 1.6, 0.005, 0.1, 0.8], // Tomaat rauw gem
  paprika: [2742, 25, 0, 4.2, 1.9, 0.003, 0, 0.8], // Paprika rauw gem
  courgette: [966, 19, 0, 2.3, 1.1, 0.003, 0, 1.5], // Courgette gekookt
  prei: [37, 22, 0, 1.5, 2.3, 0.007, 0.1, 1.1], // Prei gekookt
  ui: [64, 35, 0, 3, 2.2, 0.005, 0.1, 1], // Ui gekookt
  knoflook: [830, 158, 0, 1, 2.1, 0.043, 0.1, 6.4], // Knoflook rauw
  champignons: [20, 21, 0, 0.2, 1.1, 0.013, 0.1, 3.8], // Champignon gekookt
  pompoen: [2113, 14, 0, 1.7, 1.1, 0.005, 0.1, 0.6], // Pompoen gekookt
  biet: [958, 30, 0, 4.6, 2.9, 0.155, 0, 1.2], // Biet rode gekookt
  kool: [70, 16, 0, 1.8, 2.8, 0.037, 0, 0.9], // Kool witte gekookt
  rodekool_appel: [2840, 52, 2.6, 8, 2.4, 0.015, 0.7, 0.9], // Kool rode m appeltjes huishoudelijk bereid
  boerenkool: [16, 33, 0, 0.9, 3.5, 0.015, 0.3, 2.7], // Kool boeren- gekookt
  andijvie: [8, 22, 0, 1.6, 1.7, 0.013, 0.1, 1.4], // Andijvie gekookt
  spruitjes: [55, 47, 0, 1.4, 4.5, 0.018, 0.1, 2.3], // Spruitjes gekookt
  selderij: [13, 14, 0, 1, 1.1, 0.15, 0, 1], // Selderij bleek- gekookt
  aubergine: [11, 21, 0, 3, 2.5, 0.025, 0, 1], // Aubergine gekookt
  mais: [2900, 91, 0, 5.2, 3.2, 0.333, 0.2, 2.9], // Mais blik/glas
  avocado: [689, 186, 0, 0.5, 3.1, 0.013, 2.1, 2], // Avocado
  asperges: [957, 21, 0, 1, 1.2, 0.013, 0.1, 1], // Asperge witte gekookt
  radijs: [124, 22, 0, 3, 0.9, 0.062, 0, 1], // Radijs rauw
  snoepgroente: [1905, 20, 0, 2.4, 1.4, 0.022, 0.1, 1], // Groenten rauw gem
  tomatenpuree: [141, 87, 0, 12.9, 3.7, 0.672, 0, 4.5], // Puree tomaten- geconcentreerd blik
  passata: [2498, 39, 0, 6, 2, 0.275, 0.1, 1.8], // Tomaat gezeefd pak
  zuurkool: [74, 14, 0, 0, 3.2, 0.723, 0, 0.9], // Kool zuur- gekookt
  zuur: [132, 27, 4.3, 5.2, 0.9, 1, 0, 0.8], // Augurk zoetzuur
  olijven: [3336, 122, null, 0.4, 5.6, 3.897, 1.7, 0.9], // Olijven gem in water blik/glas
  fruit: [1906, 61, 0, 11.1, 1.7, 0.003, 0.1, 0.7], // Fruit vers incl citrus- gem
  appel: [875, 56, 0, 10.4, 2, 0.003, 0, 0.3], // Appel m schil gem
  peer: [2748, 55, 0, 9.5, 2.2, 0.003, 0.1, 0.2], // Peer m schil
  banaan: [151, 92, 0, 15.5, 1.9, 0, 0.1, 1.1], // Banaan
  sinaasappel: [171, 48, 0, 7.7, 2, 0.003, 0.2, 0.8], // Sinaasappel
  mandarijn: [165, 46, 0, 8.2, 0.9, 0.003, 0, 0.7], // Mandarijn
  kiwi: [5120, 64, 0, 11, 2, 0.007, 0.1, 1], // Kiwi gem
  aardbei: [148, 29, 0, 5.1, 1.1, 0.007, 0, 0.7], // Aardbeien
  druiven: [160, 78, 0, 16.3, 1.8, 0.007, 0.1, 0.6], // Druiven m schil gem
  bessen: [152, 52, 0, 10, 2.4, 0.003, 0, 0.7], // Bessen blauwe
  meloen: [5369, 31, 0, 6.9, 0.5, 0.025, 0, 0.5], // Meloen gem
  mango: [692, 66, 0, 13.9, 1.6, 0.003, 0, 0.6], // Mango
  ananas: [150, 54, 0, 11.6, 1.6, 0, 0, 0.5], // Ananas
  steenvrucht: [5079, 40, 0, 7.2, 2, 0.003, 0, 1], // Perzik m schil
  gedroogd: [33, 325, 0, 69, 3.7, 0.062, 0.1, 3.1], // Rozijnen gedroogd
  appelmoes: [179, 76, 7.2, 17.1, 1.9, 0.025, 0, 0.2], // Appelmoes blik/glas
  appelmoes_zs: [1182, 48, 0, 9.9, 1.4, 0.003, 0, 0.2], // Appelmoes z suiker blik/glas
  fruit_siroop: [194, 65, 4.4, 14.7, 1.5, 0.007, 0, 0.3], // Vruchten op siroop gem blik/glas
  knijpfruit: [2875, 63, 0, 12.8, 1.6, 0.043, 0, 0.4], // Fruitsnack Knijpfruit/Slurpfruit
  kokos: [5497, 674, 0, 7.6, 14.4, 0.072, 49.4, 7.1], // Kokos geraspt gedroogd
  brood_volkoren: [246, 235, 0, 1.9, 6.7, 0.958, 0.5, 11.1], // Tarwebrood volkoren gem v fijn en grof
  brood_bruin: [236, 239, 0, 1.9, 4.9, 1.015, 0.4, 9.9], // Tarwebrood bruin
  brood_rogge: [242, 193, 0, 8.2, 8.3, 0.733, 0.2, 5.6], // Roggebrood volkoren
  brood_wit: [2351, 250, 0, 2.3, 2.6, 1.02, 0.4, 9.1], // Tarwebrood wit gem v melk- en waterwit
  brood_onbekend: [3327, 237, 0, 1.9, 5.8, 0.985, 0.4, 10.5], // Tarwebrood gem v bruin en volkoren
  krentenbol: [2803, 268, 0, 31.8, 4.1, 0.833, 0.8, 8.4], // Tarwekrentenbol wit
  croissant: [2818, 403, 2.3, 4.5, 2.5, 1.167, 11.1, 9.6], // Croissant gem
  beschuit_vk: [655, 394, 10.9, 12, 8.5, 0.6, 1, 14], // Beschuit volkoren/meergranen
  beschuit: [227, 408, 11.6, 12.2, 2.8, 0.507, 0.9, 14.1], // Beschuit naturel
  cracker_vk: [1779, 363, 1.3, 3.1, 13.7, 0.973, 0.6, 10.9], // Knackebrod volkoren
  cracker: [228, 448, 0, 1.5, 3, 1.032, 7.1, 9.1], // Cracker cream-
  rijstwafel: [1481, 392, 0, 1, 3.5, 0.41, 0.7, 7.8], // Wafel rijst- naturel m (zee)zout
  wrap_vk: [5482, 277, 0, 3, 7.9, 0.825, 0.9, 8.8], // Wrap/tortilla obv tarwe volkoren
  wrap: [2359, 298, 0, 3.2, 4.1, 1.15, 0.7, 8.5], // Wrap/tortilla obv tarwe naturel
  pannenkoek_vk: [2582, 180, 0, 3, 3.1, 0.412, 2.6, 6.6], // Pannenkoek volkoren huishoudelijk bereid m margarine
  pannenkoek: [467, 206, 0, 4.9, 1.6, 0.542, 2.5, 8.3], // Pannenkoek huishoudelijk bereid m margarine
  meel_vk: [222, 344, 0, 1.1, 10.4, 0.003, 0.3, 11.6], // Meel tarwe- volkoren
  bloem: [220, 345, 0, 0.6, 4.2, 0.003, 0.2, 10.2], // Bloem tarwe-
  havermout: [213, 366, 0, 0.8, 11.1, 0.005, 1, 12.8], // Vlokken haver-
  muesli_zs: [2809, 341, 0, 7.3, 12, 0.005, 2.9, 10.7], // Muesli m fruit/naturel
  muesli: [5592, 365, 0, 19.5, 9.6, 0.02, 2.5, 9.1], // Muesli m fruit en noten
  cruesli: [5593, 422, 14.4, 15.2, 8.5, 0.015, 1, 10.8], // Muesli krokante naturel
  ontbijtgranen: [1999, 375, 37, 37, 2, 0.83, 0.1, 4.5], // Ontbijtproduct Frosties Kellogg's
  pasta_vk: [2157, 134, 0, 0.4, 4.2, 0.013, 0.1, 5.6], // Pasta volkoren gekookt
  pasta: [659, 142, 0, 0.7, 1.4, 0.01, 0.1, 5.1], // Pasta witte gem gekookt
  rijst_zv: [1014, 131, 0, 0, 2.1, 0.013, 0.2, 3.1], // Rijst zilvervlies- gekookt
  rijst: [658, 146, 0, 0, 0.7, 0.01, 0.1, 3.2], // Rijst witte gekookt
  couscous_vk: [5539, 114, 0, 0.8, 2.8, 0.02, 0.1, 4], // Couscous volkoren gekookt
  couscous: [2158, 121, 0, 0.7, 1.2, 0.005, 0.2, 4], // Couscous gekookt
  bulgur: [3200, 80, 0, 0.1, 4.5, 0.013, 0, 3.1], // Tarwe gebroken bulgur gekookt
  quinoa: [3154, 114, 0, 0.9, 2.8, 0.018, 0.2, 4.4], // Quinoa gekookt
  noedels: [3206, 103, 0, 0, 1, 0.048, 0.1, 1.8], // Mihoen gekookt
  aardappel: [982, 83, 0, 0.2, 1.6, 0.01, 0.1, 1.9], // Aardappelen z schil gekookt gem
  puree: [121, 83, null, 1.4, 1.2, 0.052, 0.8, 2.2], // Aardappelpuree vers bereid m halfvolle melk en margarine
  puree_poeder: [737, 83, null, 2.3, 1.1, 0.175, 0.9, 2.9], // Aardappelpuree instant- gem bereid
  zoete_aardappel: [2112, 63, 0, 9, 2.7, 0.092, 0.1, 1.7], // Aardappel zoete gekookt
  friet: [2108, 263, null, 0.2, 3.2, 0.085, 3.5, 3.1], // Frites bereid gem
  ovenfriet: [1679, 213, 0.3, 0.3, 4.2, 0.39, 0.7, 3.8], // Frites oven- diepvries bereid in oven
  kroketjes: [1680, 239, null, 0.9, 2.2, 1.165, 1.3, 3.4], // Aardappelkroketten diepvries bereid
  gnocchi: [5417, 155, 0, 1.1, 1.8, 0.45, 0.1, 3.5], // Gnocchi gekookt
  peul: [5440, 117, 0, 0.6, 7.6, 0.007, 0.3, 8.2], // Peulvruchten gem gekookt
  kikkererwten: [1095, 138, 0, 0.3, 8.8, 0.007, 0.4, 7.6], // Erwten kikker- gekookt
  linzen: [970, 99, 0, 0, 5.3, 0.022, 0.1, 8.8], // Linzen groene en bruine gekookt
  edamame: [971, 123, 0, 0, 6.5, 0.007, 0.8, 10.6], // Bonen soja- gekookt
  bonen_saus: [197, 101, null, 3.6, 6.1, 0.615, 0.1, 5.7], // Bonen witte in tomatensaus blik/glas
  hummus: [3207, 320, 0, 0.8, 5.4, 1.19, 4.2, 7.7], // Hummus naturel
  falafel: [5547, 231, null, 4, 8.8, 1.25, 0.6, 9.1], // Falafel onbereid
  tofu: [5519, 119, null, 0.5, 2, 0.037, 0.8, 12.4], // Tofu onbereid
  tofu_gek: [5546, 213, null, 0.8, 2.3, 0.875, 2.4, 15.7], // Tofureepjes/-blokjes gekruid onbereid
  noten_zz: [207, 658, 0, 4, 6.7, 0.01, 6.4, 18.1], // Noten gemengd ongezouten
  noten_g: [1935, 656, 0, 4.4, 6.8, 0.88, 7.2, 18.3], // Noten gemengd gezouten
  noten_onb: [207, 658, 0, 4, 6.7, 0.01, 6.4, 18.1], // Noten gemengd ongezouten
  notenpasta: [5292, 639, 0, 4.4, 6.6, 0.015, 5.6, 19.8], // Pasta noten- 100% noten ongezouten
  pindakaas: [455, 654, 0, 5.2, 8, 0.62, 8.9, 22.5], // Pindakaas
  vis: [5527, 112, 0, 0, 0, 0.367, 0.5, 23.4], // Vis mager <5 g vet gem bereid in magnetron z toevoegingen
  vis_paneer: [814, 239, null, 1, 0.4, 0.95, 2, 16.4], // Vissticks gebakken in zonnebloemolie
  vis_gerookt: [1096, 188, 0, 0, 0, 2.5, 2.5, 21.8], // Zalm gerookt
  haring: [350, 172, 0, 0, 0, 2.743, 2.4, 17.6], // Haring gezouten
  surimi: [3252, 122, 3.7, 3.7, 0.3, 1.775, 0.2, 6.8], // Surimi
  ei: [84, 128, 0, 0, 0, 0.372, 2.9, 12.3], // Ei kippen- gekookt gem
  eiersalade: [1499, 255, 2.5, 2.5, 1.3, 1.135, 4, 7.3], // Salade ei- lunch/borrel
  kip: [1392, 158, null, 0, 0, 0.133, 1.4, 30.9], // Kipfilet bereid
  kip_paneer: [1643, 259, 2, 2, 2.5, 1.375, 2.6, 14.4], // Kipnuggets bereid in oven
  rund_mager: [1665, 163, null, 0, 0, 0.175, 1.5, 30.2], // Rundvlees <10 g vet bereid gem
  carpaccio: [1401, 116, 0, 0, 0, 0.125, 0.9, 23.7], // Runderbiefstuk v de haas rauw
  gehakt: [1326, 317, 0, 0.4, 0.6, 0.78, 6.3, 30.1], // Gehakt hoh rul gebakken
  varken: [1670, 158, null, 0, 0.1, 0.18, 1.4, 28.8], // Varkensvlees <10 g vet bereid gem
  varken_vet: [1672, 365, null, 0.1, 0.2, 2.07, 11.3, 21.2], // Varkensvlees >19 g vet bereid gem
  lam: [1575, 256, null, 0, 0, 0.145, 7.7, 25.6], // Lamsbout bereid
  worst: [324, 304, 0.3, 0.3, 0.5, 2.17, 9.6, 14.1], // Worst rook- gekookt gem
  spek: [1297, 505, null, 0, 0, 2.94, 17.4, 25], // Spek rook- vet bereid
  vleeswaren: [344, 239, null, 0.8, 0.2, 2.478, 6.2, 16.6], // Vleeswaren gem
  vleeswaren_wit: [2654, 125, 1, 1, 0, 2.33, 1.5, 17.5], // Kipfilet (vleeswaar)
  rauwe_ham: [328, 188, 0.3, 0.3, 0, 4.793, 3.5, 24.6], // Ham rauwe
  leverworst: [640, 294, 0.1, 0.1, 0.5, 1.802, 8.5, 14.5], // Worst lever-
  filet_am: [810, 240, 1.3, 1.3, 0.9, 1.782, 4, 14.2], // Filet americain
  vleessalade: [1877, 286, 4.9, 4.9, 0.4, 1.633, 6, 5], // Salade vlees- lunch/borrel
  vega: [5549, 177, null, 0.3, 6, 1.2, 0.8, 19.6], // Balletjes/burgers vegetarisch obv soja/tarwe onbereid
  melk: [286, 45, 0, 4.7, 0, 0.105, 0.9, 3.4], // Melk halfvolle
  melk_vol: [279, 61, 0, 4.5, 0, 0.105, 2.2, 3.3], // Melk volle
  melk_rauw: [270, 71, 0, 4.4, 0, 0.098, 2.9, 3.4], // Melk rauwe
  karnemelk: [289, 30, 0, 3.6, 0, 0.09, 0.1, 3], // Melk karne-
  yoghurt: [1502, 50, 0, 4.3, 0, 0.128, 0.9, 4.2], // Yoghurt halfvolle
  yoghurt_onb: [1502, 50, 0, 4.3, 0, 0.128, 0.9, 4.2], // Yoghurt halfvolle
  yoghurt_vol: [278, 56, 0, 2.4, 0, 0.098, 1.8, 3.8], // Yoghurt volle
  toetje: [2501, 79, 6.7, 11, 0.1, 0.117, 1.1, 4.2], // Yoghurt vruchten- halfvolle
  kwark: [305, 51, 0, 3.1, 0, 0.092, 0, 8.4], // Kwark magere
  kwark_onb: [306, 77, 0, 4, 0, 0.1, 2.1, 7.5], // Kwark halfvolle
  drinkyoghurt: [657, 57, 7.9, 11.9, 0.5, 0.098, 0.1, 1.6], // Yoghurtdrank
  chocomel: [1464, 76, 6.4, 11.1, 0.5, 0.12, 1, 3.3], // Melk chocolade- halfvolle
  optimel: [2254, 24, 0, 3.3, 0, 0.098, 0, 2.7], // Yoghurtdrank m zoetstof
  room: [299, 339, 0, 3.1, 0, 0.09, 23, 2.3], // Room slag- onbereid
  sojadrink: [3180, 34, 0, 0.4, 0.6, 0.087, 0.3, 3.4], // Drink soja- z suiker verrijkt m calcium en vitamines
  sojadrink_x: [870, 35, 0, 0.9, 0.6, 0.028, 0.3, 3.4], // Drink soja- z suiker
  sojayoghurt: [5247, 39, 0, 0, 0.9, 0.24, 0.4, 4], // Plantaardig alternatief voor yoghurt obv soja z suiker verrijkt m calcium en vitamines
  sojayoghurt_x: [2888, 47, 2.6, 2.6, 0.6, 0.133, 0.3, 3.7], // Plantaardig alternatief voor yoghurt obv soja m suiker verrijkt m calcium en vitamines
  haverdrink: [5427, 44, 0, 2.4, 1, 0.098, 0.1, 0.5], // Drink haver- z suiker verrijkt m calcium en vitamines
  dreumesmelk: [2983, 65, 0, 6.7, 0.8, 0.065, 0.6, 1.5], // Dreumesmelk Nutrilon 4 p 100 ml
  kaas30: [1382, 280, 0, 0, 0, 1.69, 11.6, 30.1], // Kaas 30+ gem
  kaas48: [513, 370, 0, 0, 0, 1.675, 19.9, 22.9], // Kaas Goudse 48+ gem
  kaas_onb: [513, 370, 0, 0, 0, 1.675, 19.9, 22.9], // Kaas Goudse 48+ gem
  zachte_kaas: [2678, 248, 0, 3.1, 0.1, 0.63, 15.6, 5.1], // Zuivelspread naturel/kruiden
  smeerkaas: [2995, 231, 0, 1, 0, 1.812, 10.6, 14.3], // Kaas smeer- 45+
  kaas_rauw: [1112, 392, 0, 0, 0, 2.2, 20.8, 26], // Kaas rauwmelkse 48+
  halvarine: [2059, 356, 0, 0.1, 0.1, 0.477, 10.6, 0.1], // Halvarine 40% vet <17 g verz vetz gezouten
  olie: [5041, 898, 0, 0, 0, 0, 20.2, 0.1], // Olie plantaardig gem
  boter: [310, 737, 0, 1.1, 0, 0.013, 53.6, 0.7], // Boter ongezouten
  vet_hard: [2563, 880, 0, 0.7, 0, 0.04, 31, 0.4], // Bak- en braadvet vast 97% vet >17 g verz vetz ongezouten
  water: [1885, 0, 0, 0, 0, 0.005, 0, 0], // Water gem
  thee: [645, 0, 0, 0, 0, 0.005, 0, 0], // Thee bereid
  koffie: [644, 1, 0, 0.1, 0, 0.003, 0, 0.2], // Koffie bereid
  sap: [2507, 47, 10.2, 10.2, 0.3, 0.005, 0, 0.4], // Sap multivruchten-
  limonade: [400, 37, 9.2, 9.2, 0, 0.007, 0, 0], // Frisdrank m suiker z cafeine
  fris_light: [1522, 0, 0, 0, 0, 0.022, 0, 0], // Frisdrank light z cafeine
  koekje: [258, 475, 30.5, 31.5, 2.6, 0.705, 8.9, 5.7], // Koekje gem
  koek: [257, 411, 31.2, 31.8, 2, 0.375, 6.9, 6.4], // Koek gevulde gem
  snoep: [5372, 328, 52.2, 52.2, 0.5, 0.15, 0.2, 5.8], // Snoepmix
  chips: [122, 538, 1.2, 1.7, 4, 1.323, 8.4, 6.3], // Chips gem
  ijs: [303, 216, 15.6, 20.1, 0.5, 0.122, 8, 2.9], // IJs room/vanille- gem
  hagelslag: [1311, 449, 53.9, 62.9, 5.2, 0.092, 9.1, 5.7], // Hagelslag chocolade- gem
  jam: [445, 248, 45.8, 51.2, 1.2, 0.025, 0, 0.3], // Jam
  suiker: [377, 400, 100, 100, 0, 0, 0, 0], // Suiker kristal-
  zout: [841, 0, 0, 0, 0, 97.5, 0, 0], // Zout m toegevoegd jodium
  soep: [800, 47, null, 3.1, 0.8, 0.703, 1.2, 1.3], // Soep op groentebasis kant-en-klaar blik/zak/pak
  maaltijdsalade: [5532, 127, 0.7, 2.4, 1, 0.765, 1.4, 5.1], // Salade maaltijd- m kip, pasta en dressing
  babyvoeding: [2054, 72, null, 1.6, 1.6, 0.16, 0.6, 3.6], // Babyvoeding maaltijd 12 mnd
};
export const NUTR = Object.fromEntries(Object.entries(NEVO_T).map(([id, [code, k, fs, su, vz, z, vv, e]]) => [id, { code, k, fs, su, vz, z, vv, e }]));
