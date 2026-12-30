'use strict';
/* ============================================================
   DRINKLAB — rum edition
   Static app: data/rum-en.json + rum-th.json (Thai overlay).
   No build step, no framework.
   ============================================================ */

const S = {
  lang: 'th',
  en: null,
  th: { fields: {}, drinks: {}, methods: {}, glasses: {} },
  mixer: { mode: 'invent', dirs: ['sweet'], strs: ['medium'], ings: [], glass: [], count: 3, seed: 0, slots: { base: '', sec: '', juice: '', syrup: '', puree: '', other: [] } },
  invResults: null,
  invComps: null,
  built: false,
  mixerHash: '',
  mixerResults: null,
  mixerNotes: null,
  ingLex: null,
  cmpAll: false,
  idx: [],
  full: {},
  chunks: {},
  loaded: {},
  cmp: null,
  mix: null
};

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isTH = () => S.lang === 'th';

/* ---------------- UI strings ---------------- */
const UI = {
  'nav.rums': ['รัม', 'Rums'],
  'nav.compare': ['เทียบ', 'Compare'],
  'nav.mixer': ['มิกซ์', 'Mixer'],
  'nav.search': ['ค้นหา', 'Search'],

  'common.back': ['กลับ', 'Back'],
  'common.sources': ['แหล่งที่มา', 'Sources'],
  'common.confidence': ['ระดับความมั่นใจของข้อมูล', 'Confidence'],
  'common.notPublished': ['ไม่เปิดเผย', 'Not published'],
  'common.optional': ['ไม่บังคับ', 'optional'],

  'home.eyebrow': ['รัม · คลังความรู้', 'RUM · KNOWLEDGE BASE'],
  'home.title': ['รู้จักรัมให้ลึก<br>ถึงก้นขวด', 'Know rum<br>to the bottom of the bottle'],
  'home.lead': ['ขวดที่คุณเจอบ่อยที่สุดในไทย จัดกลุ่มตามสไตล์การผลิต พร้อมประวัติ การกลั่น การชิม ค็อกเทลที่ใช้จริง และประโยคที่พูดกับแขกได้ทันที',
                'The bottles you meet most often in Thailand, grouped by how they are made: history, distillation, tasting, the cocktails that use them, and the words to say to a guest.'],
  'home.statBrands': ['ขวดรัมในคลัง', 'rum bottles'],
  'home.statDrinks': ['ค็อกเทลในคลัง', 'cocktails'],
  'home.statExpr': ['รุ่นที่ขายในไทย', 'expressions'],
  'home.basics': ['พื้นฐานรัม 101', 'Rum basics 101'],
  'home.install': ['ติดตั้งแอป', 'Install app'],
  'home.allRums': ['ทั้ง 74 ขวด', 'All 74 bottles'],
  'home.bottles': ['ขวด', 'bottles'],
  'home.regions': ['พื้นที่ผลิต 7 กลุ่ม', 'Seven regions'],
  'home.cardHint': ['แตะที่ขวดเพื่อเปิดหน้าเต็ม', 'Tap a bottle for the full page'],

  'regions.title': ['พื้นที่ผลิต', 'Regions'],
  'regions.lead': ['สไตล์ของรัมไม่ได้มาจากประเทศใดประเทศหนึ่ง แต่มาจากวัตถุดิบ หม้อกลั่น การหมัก ถังไม้ และสิ่งที่กฎหมายกำหนด อ่านกลไกก่อน แล้วค่อยอ่านผลที่ได้ในแก้ว',
                   'Rum style is not a single origin rule: it comes from the raw material, the still, the fermentation, the cask, and what the local law fixes. Read the mechanism first, then the taste it produces.'],
  'regions.mechanism': ['กลไกที่ทำให้เกิดสไตล์', 'The mechanism behind the style'],
  'regions.howto': ['วิธีใช้หน้านี้', 'How to use this page'],
  'regions.where': ['อยู่ที่ไหน', 'Where'],
  'regions.raw': ['วัตถุดิบ', 'Raw material'],
  'regions.stills': ['หม้อกลั่น', 'Stills'],
  'regions.fermentation': ['การหมักและยีสต์', 'Fermentation and yeast'],
  'regions.ester': ['ระดับเอสเทอร์', 'Ester level'],
  'regions.law': ['กฎหมายกำหนดอะไร', 'What the law fixes'],
  'regions.taste': ['ผลต่อรส', 'What it does to flavour'],
  'regions.glass': ['ดูออกได้อย่างไรในแก้ว', 'How to tell in the glass'],
  'regions.brands': ['ขวดในไฟล์นี้', 'Bottles in this file'],
  'regions.k.pot_still': ['หม้อกลั่นแบบหม้อเดียว', 'Pot still'],
  'regions.k.column_still': ['หอกลั่นแบบคอลัมน์', 'Column still'],
  'regions.k.fermentation': ['การหมัก', 'Fermentation'],
  'regions.k.ester': ['เอสเทอร์', 'Esters'],
  'regions.k.law': ['กฎหมาย/GI', 'Law and GI'],

  'compare.byGroup': ['แยกตามกลุ่มสไตล์', 'By style group'],
  'compare.all': ['เทียบทุกขวดในตารางเดียว', 'Compare every bottle in one table'],
  'compare.allHide': ['ย่อตารางรวม', 'Collapse the full table'],

  'basics.title': ['พื้นฐานรัม', 'Rum basics'],
  'basics.overview': ['รัมคืออะไร', 'What rum is'],
  'basics.production': ['วิธีทำรัม', 'How rum is made'],
  'basics.styles': ['สไตล์หลัก', 'The main styles'],
  'basics.thaiMarket': ['ตลาดรัมไทย', 'The Thai market'],
  'basics.pairing': ['หลักการจับคู่รส', 'Pairing principles'],
  'basics.est': ['มีหลักฐาน/สูตรคลาสสิก', 'Established'],
  'basics.practice': ['ประสบการณ์บาร์', 'Practice'],
  'basics.avoid': ['หลีกเลี่ยง', 'Avoid'],

  'brand.guest': ['พูดกับแขก', 'Guest script'],
  'brand.intensity': ['โปรไฟล์รส 0-5', 'Intensity 0-5'],
  'brand.storage': ['การเก็บรักษา', 'Storage'],
  'brand.storageOpen': ['หลังเปิดแล้ว', 'Once opened'],
  'brand.tasting': ['กลิ่นและรส', 'Nose and palate'],
  'brand.deep': ['ชิมละเอียด', 'Deep tasting'],
  'brand.howToTaste': ['วิธีชิม', 'How to taste'],
  'brand.production': ['การผลิต', 'Production'],
  'brand.distillation': ['รายละเอียดการกลั่น', 'Distillation detail'],
  'brand.fermentation': ['การหมักและถังไม้', 'Fermentation and cask'],
  'brand.history': ['ประวัติ', 'History'],
  'brand.timeline': ['ไทม์ไลน์', 'Timeline'],
  'brand.rivals': ['เทียบกับคู่แข่ง 3 ตัว', 'Three rivals'],
  'brand.expressions': ['รุ่นที่ขายในไทย', 'Expressions in Thailand'],
  'brand.cocktails': ['ค็อกเทลที่ใช้รัมนี้', 'Cocktails for this rum'],
  'brand.recipes': ['สูตรที่ต้องรู้', 'Must-know recipes'],
  'brand.pairing': ['จับคู่อาหาร', 'Food pairing'],
  'brand.pairingSpirits': ['จับคู่ในแก้ว', 'In-glass pairings'],
  'brand.glossary': ['คำบนฉลาก', 'Label glossary'],
  'brand.selection': ['คู่มือการเลือกซื้อ', 'Selection guide'],
  'brand.availability': ['หาได้ที่ไหนในไทย', 'Availability in Thailand'],
  'brand.sources': ['แหล่งที่มาและความมั่นใจ', 'Sources and confidence'],

  'labels.abv': ['ดีกรี', 'ABV'],
  'labels.country': ['ประเทศ', 'Country'],
  'labels.region': ['แหล่งผลิต', 'Region'],
  'labels.base': ['วัตถุดิบ', 'Base'],
  'labels.style': ['สไตล์', 'Style'],
  'labels.phonetic': ['คำอ่าน', 'Say it'],
  'labels.ratio': ['สัดส่วน', 'Ratio'],
  'labels.method': ['วิธีทำ', 'Method'],
  'labels.glass': ['แก้ว', 'Glass'],
  'labels.adjust': ['ปรับสำหรับขวดนี้', 'Adjustment for this rum'],
  'labels.why': ['ทำไมต้องสูตรนี้', 'Why this drink'],
  'labels.mistake': ['มือใหม่พลาดตรงไหน', 'Beginner mistake'],
  'labels.when': ['ใช้เมื่อไหร่', 'When to use'],
  'labels.prodDiff': ['ต่างกันที่การผลิต', 'Production difference'],
  'labels.tasteDiff': ['ต่างกันที่รส', 'Taste difference'],
  'labels.age': ['อายุ', 'Age'],
  'labels.shared': ['ที่เหมือนกัน', 'Shared'],
  'labels.different': ['ที่ต่างกัน', 'Different'],
  'labels.substitute': ['ใช้แทนกันได้ไหม', 'Substitute'],
  'labels.note': ['เพิ่มเติม', 'Note'],
  'labels.term': ['คำ', 'Term'],
  'labels.meaning': ['ความหมาย', 'Meaning'],
  'labels.worksWith': ['เข้ากับ', 'Works with'],
  'labels.avoid': ['เลี่ยง', 'Avoid'],
  'labels.labelChecks': ['เช็กฉลาก', 'Label checks'],
  'labels.goodVsBad': ['ของดีกับของกลาง ๆ', 'Good vs mediocre'],
  'labels.misconceptions': ['ความเชื่อที่ผิด', 'Misconceptions'],
  'labels.barValue': ['ควรมีติดบาร์ไหม', 'Bar value'],
  'labels.nose': ['กลิ่น', 'Nose'],
  'labels.palate': ['รสในปาก', 'Palate'],
  'labels.finish': ['ท้ายลิ้น', 'Finish'],
  'labels.overall': ['ภาพรวม', 'Overall'],
  'labels.texture': ['เนื้อสัมผัส', 'Texture'],
  'labels.sweetness': ['ความหวาน', 'Sweetness'],
  'labels.acidity': ['ความเปรี้ยว', 'Acidity'],
  'labels.bitterness': ['ความขม', 'Bitterness'],
  'labels.astringency': ['ฝาด', 'Astringency'],
  'labels.finishLength': ['ความยาวท้ายลิ้น', 'Finish length'],
  'labels.aromaInitial': ['กลิ่นแรก', 'First aroma'],
  'labels.aromaMid': ['กลิ่นกลาง', 'Mid aroma'],
  'labels.aromaLate': ['กลิ่นท้าย', 'Late aroma'],
  'labels.foundedBy': ['ผู้ก่อตั้ง', 'Founded by'],
  'labels.year': ['ปี', 'Year'],
  'labels.place': ['ที่ตั้ง', 'Place'],
  'labels.whyFounded': ['ทำไมถึงเกิด', 'Why it started'],
  'labels.stills': ['หม้อกลั่น', 'Stills'],
  'labels.distillations': ['กลั่นกี่ครั้ง', 'Distillations'],
  'labels.cuts': ['ตัดหัวตัดท้าย', 'Heads and tails'],
  'labels.water': ['น้ำที่ใช้', 'Water'],
  'labels.rawMat': ['วัตถุดิบละเอียด', 'Raw material'],
  'labels.fermentation': ['การหมัก', 'Fermentation'],
  'labels.yeast': ['ยีสต์', 'Yeast'],
  'labels.caskWood': ['ไม้ถัง', 'Cask wood'],
  'labels.caskSize': ['ขนาดถัง', 'Cask size'],
  'labels.charToast': ['เผา/อบถัง', 'Char and toast'],
  'labels.yearsCask': ['เวลาบ่ม', 'Years in cask'],
  'labels.finishing': ['ถังบ่มต่อ', 'Finishing cask'],
  'labels.chillFilt': ['กรองเย็น', 'Chill filtration'],
  'labels.bottling': ['ดีกรีบรรจุ', 'Bottling strength'],
  'labels.established': ['หลักฐานยืนยัน', 'Established'],
  'labels.practice': ['จากการทำงานจริง', 'Practice'],
  'labels.basis': ['ที่มาของข้อมูล', 'Basis'],
  'labels.servedAs': ['วิธีดื่ม', 'How it is served'],

  'intensity.sweet': ['หวาน', 'Sweet'],
  'intensity.sour': ['เปรี้ยว', 'Sour'],
  'intensity.bitter': ['ขม', 'Bitter'],
  'intensity.smoky': ['รมควัน', 'Smoky'],
  'intensity.spicy': ['เผ็ด/เครื่องเทศ', 'Spicy'],
  'intensity.floral': ['ดอกไม้', 'Floral'],
  'intensity.fruity': ['ผลไม้', 'Fruity'],
  'intensity.woody': ['ไม้/โอ๊ก', 'Woody'],
  'intensity.earthy': ['กลิ่นดิน', 'Earthy'],
  'intensity.alcohol_heat': ['ความร้อนแอลกอฮอล์', 'Alcohol heat'],

  'mixer.taste': ['อยากได้รสแนวไหน · เลือกได้หลายอย่าง', 'Which direction · pick any number'],
  'mixer.strength': ['แรงแค่ไหน · เลือกได้หลายอย่าง', 'How strong · pick any number'],
  'mixer.ings': ['วัตถุดิบที่อยากใส่ · เพิ่มเองได้', 'Ingredients you want · add your own'],
  'mixer.ingsPh': ['พิมพ์วัตถุดิบ เช่น lime, mint', 'Type an ingredient, e.g. lime, mint'],
  'mixer.add': ['เพิ่ม', 'Add'],
  'mixer.ingsHint': ['พิมพ์แล้วกดเพิ่ม สูตรที่ใช้ครบทุกตัวจะถูกเลือกก่อน', 'Add what you want in the drink; specs that use all of it come first.'],
  'mixer.glass': ['แก้วที่อยากใส่', 'Glass you want it in'],
  'mixer.buildLine': ['สิ่งที่เลือก', 'Your build'],
  'mixer.noIng': ['ไม่มีสูตรในคลังที่ใช้', 'no drink in the library uses'],
  'mixer.glassRelaxed': ['ไม่มีสูตรที่เสิร์ฟในแก้วนี้พอ จึงรวมแก้วอื่นให้ด้วย', 'Not enough drinks in that glass, so other glasses are included'],
  'mixer.ingRelaxed': ['ไม่มีสูตรที่ใช้ครบทุกตัว จึงเรียงตามที่ตรงมากที่สุด', 'No drink uses all of it, so these are the closest matches'],
  'mixer.matchSome': ['ตรงวัตถุดิบ', 'ingredients used'],
  'mixer.count': ['กี่แก้ว', 'How many drinks'],
  'mixer.build': ['สร้างสูตร', 'Build the drinks'],
  'mixer.honest': ['เครื่องมือนี้เลือกจากค็อกเทล 129 สูตรที่อยู่ในคลังของแอป ไม่ได้คิดสูตรใหม่ขึ้นมา และเลือกจากคะแนนรสของรัมแต่ละขวดกับวัตถุดิบในสูตร ไม่ได้สุ่ม',
                   'This picks from the 129 cocktails already in the library. It does not invent new drinks, and it chooses from each rum\'s taste scores and the ingredients in the spec, not at random.'],
  'mixer.results': ['สูตรที่เข้ากับที่เลือก', 'Drinks that fit'],
  'mixer.why': ['เลือกเพราะ', 'Chosen because'],
  'mixer.empty': ['ยังไม่มีผล ลองเลือกแล้วกดสร้างสูตร', 'Nothing yet. Pick and press build.'],
  'mixer.none': ['ไม่พบสูตรที่ตรงพอ ลองเปลี่ยนความแรงหรือรส', 'No close match. Try another strength or direction.'],
  'mixer.dir.sweet': ['หวาน', 'Sweet'],
  'mixer.dir.sour': ['เปรี้ยว', 'Sour'],
  'mixer.dir.bitter': ['ขม', 'Bitter'],
  'mixer.dir.smoky': ['รมควัน', 'Smoky'],
  'mixer.dir.spicy': ['เผ็ด', 'Spicy'],
  'mixer.dir.fruity': ['ผลไม้', 'Fruity'],
  'mixer.dir.spirit': ['เข้มกลิ่นเหล้า', 'Spirit-forward'],
  'mixer.str.light': ['เบา', 'Light'],
  'mixer.str.medium': ['กลาง', 'Medium'],
  'mixer.str.strong': ['แรง', 'Strong'],
  'mixer.est': ['ประมาณ', 'about'],
  'inv.lead': ['ใส่วัตถุดิบที่อยากใช้ แล้วเลือกทิศทางรส ความแรง และแก้ว — แอปจะคิดสูตรใหม่ขึ้นมาให้ พร้อมสัดส่วน วิธีทำ ดีกรี และการสมดุล',
               'Put in what you want, pick the direction, strength and glass — the app writes a new spec: proportions, method, ABV and the balance.'],
  'inv.mode': ['โหมด', 'Mode'],
  'inv.mInvent': ['คิดสูตรใหม่', 'Invent'],
  'inv.mLibrary': ['จากคลัง', 'Library'],
  'inv.modeHint': ['คิดสูตรใหม่ = สร้างสูตรใหม่จากที่เลือก · เลือกจากคลัง = หาสูตรเดิมในคลัง 811 สูตรที่ใกล้ที่สุด',
                   'Invent = build a new spec from your choices · From library = the closest existing drinks among the 811 in the app'],
  'inv.build': ['คิดสูตรใหม่ให้', 'Invent the drink'],
  'inv.count': ['กี่สูตร', 'How many'],
  'inv.empty': ['ยังไม่มีสูตร — เลือกสไตล์รสหรือพิมพ์เหล้าที่มี แล้วกด «คิดสูตรใหม่ให้» ด้านบน', 'No recipe yet - pick a taste or type a spirit you have, then press Invent the drink above.'],
  'inv.results': ['สูตรที่คิดให้', 'New drinks for you'],
  'inv.slots': ['วัตถุดิบ · ใส่ช่องไหนก็ได้ ไม่ต้องครบทุกช่อง', 'Ingredients · fill any slot, none are required'],
  'inv.slotsHint': ['ช่องที่ใส่ไว้คือข้อบังคับ สูตรที่คิดได้ต้องใช้ของนั้น · ช่องที่เว้นว่าง แอปจะเติมให้เอง',
                    'A filled slot is a must: the spec will use it. Empty slots are filled for you.'],
  'inv.clear': ['ลบ', 'Clear'],
  'inv.shuffle': ['สลับชุด', 'Another set'],
  'inv.sug': ['ลองใส่อันนี้', 'Try one of these'],
  'inv.honest': ['สูตรที่ได้คือสูตรที่ตีพิมพ์ไว้จริง แต่ละใบเขียนว่าดัดแปลงจากสูตรไหนและเปลี่ยนอะไร ชื่อขวดที่เห็นมาจากดัชนีตลาดที่แอปมีข้อมูล ไม่ใช่รายการขวดในบาร์ของคุณ ขวดที่ไม่มีในบาร์จริงต้องเตรียมเอง สัดส่วนที่แสดงคำนวณจากตารางน้ำตาล/กรดของวัตถุดิบแต่ละตัว และดีกรีเป็นค่าประมาณที่รวมการเจือจางจากน้ำแข็งแล้ว ไม่ได้วัดจากแก้วจริง',
    'Every card starts from a published recipe, says which one and what changed, and names a bottle from the market index the app carries, not from your own shelf: a bottle here is a bottle the app has data for, not proof it is behind your bar. The proportions are computed from each ingredient\u2019s sugar and acid figures, and the ABV is an estimate that includes ice dilution, not a measurement'],
  'inv.copy': ['คัดลอกสูตร', 'Copy the spec'],
  'inv.copied': ['คัดลอกแล้ว', 'Copied'],

  'search.placeholder': ['ชื่อแบรนด์ ชื่อไทย รส หรือชื่อค็อกเทล', 'Brand, Thai name, tasting word or cocktail'],
  'search.brands': ['แบรนด์', 'Brands'],
  'search.drinks': ['ค็อกเทล', 'Cocktails'],
  'search.none': ['ไม่พบ ลองคำอื่น เช่น "ฟังก์" "น้ำผึ้ง" "Mai Tai"', 'Nothing found. Try another word.'],
  'search.hint': ['พิมพ์เพื่อค้นหาทั่วทั้ง 12 ขวดและ 129 สูตร', 'Type to search all 12 bottles and 129 drinks'],

  'drink.recipe': ['สูตร', 'Recipe'],
  'drink.method': ['วิธีทำ', 'Method'],
  'drink.brands': ['ขวดที่ใช้ทำได้', 'Bottles that work'],
  'drink.era': ['คลาสสิกหรือโมเดิร์น', 'Classic or modern'],
  'gin.legal': ['กฎหมายก่อน', 'The law first'],
  'gin.how': ['วิธีใช้หน้านี้', 'How to use this page'],
  'gin.botanicals': ['botanicals', 'Botanicals'],
  'gin.production': ['การผลิต', 'Production'],
  'gin.tasting': ['กลิ่นและรส', 'Tasting'],
  'gin.use': ['ใช้ยังไง', 'How to use'],
  'gin.cocktails': ['ค็อกเทล', 'Cocktails'],
  'compare.title': ['เทียบขวด แยกตามกลุ่ม', 'Bottles, group by group'],
  'compare.lead': ['เลื่อนซ้ายขวาได้ ชื่อขวดจะอยู่ติดขอบซ้ายตลอด', 'Scroll sideways; the brand column stays pinned on the left.'],
  'compare.howToRead': ['วิธีอ่านตาราง', 'How to read it'],
  'compare.colNotes': ['คำอธิบายคอลัมน์', 'Column notes'],
  'compare.selGuide': ['คู่มือเลือกรัมทั้งหมวด', 'Category selection guide'],
  'compare.scrollHint': ['เลื่อนตารางไปทางขวา →', 'Scroll the table →'],
  'compare.col.brand': ['ขวด', 'Brand'],
  'compare.col.style': ['สไตล์', 'Style'],
  'compare.col.group': ['กลุ่ม', 'Group'],
  'compare.col.abv': ['ดีกรี', 'ABV'],
  'compare.col.base': ['วัตถุดิบ', 'Base'],
  'compare.col.still': ['หม้อกลั่น', 'Still'],
  'compare.col.age': ['อายุ', 'Age'],
  'compare.col.sweet_0_5': ['หวาน', 'Sweet'],
  'compare.col.funk_0_5': ['ฟังก์', 'Funk'],
  'compare.col.smoke_0_5': ['ควัน', 'Smoke'],
  'compare.col.oak_0_5': ['โอ๊ก', 'Oak'],
  'compare.col.heat_0_5': ['ความร้อน', 'Heat'],
  'compare.col.best_use': ['ใช้ทำอะไร', 'Best use'],
  'compare.col.substitute_for': ['แทนกันได้', 'Substitute for'],

  'short.sweet': ['หวาน', 'sweet'],
  'short.fruity': ['ผลไม้', 'fruity'],
  'short.alcohol_heat': ['แรง', 'heat'],
  'misc.noImage': ['ไม่มีภาพจากผู้ผลิต', 'No producer image'],
  'misc.viewBrand': ['เปิดหน้าแบรนด์', 'Open brand'],
  'misc.bottle': ['ขวด', 'Bottle'],
  'misc.readMore': ['อ่านต่อ', 'More'],
  'misc.thisRum': ['รัมขวดนี้', 'This rum']
};

function u(k) { const v = UI[k]; return v ? (isTH() ? v[0] : v[1]) : k; }
/* section labels: the templates carry the English one, this gives the Thai */
const LB = {
  'COCKTAILS': 'ค็อกเทล', 'EXPRESSIONS': 'รุ่นที่ขาย', 'MORE': 'เพิ่มเติม', 'LABELS': 'ฉลาก',
  'HISTORY': 'ประวัติ', 'HOW TO USE': 'วิธีใช้', 'INTENSITY 0-5': 'ความเข้ม 0-5', 'MECHANISM': 'กลไก',
  'OVERVIEW': 'ภาพรวม', 'PAIRING': 'การจับคู่', 'PRODUCTION': 'การผลิต', 'RECIPES': 'สูตร',
  'RIVALS': 'ขวดที่เทียบได้', 'SCRIPT': 'บทพูดกับแขก', 'BUYING': 'การเลือกซื้อ', 'STORAGE': 'การเก็บ',
  'STYLES': 'สไตล์', 'TASTING': 'การชิม', 'THAILAND': 'ในไทย', 'BOTANICALS': 'โบตานิคอล',
  'THE LAW FIRST': 'กฎหมายก่อน', 'HOW TO READ': 'วิธีอ่าน', 'WHICH BOTTLE': 'ใช้ขวดไหน',
  'ERA AND GARNISH': 'ยุคและของแต่ง', 'RECIPE': 'สูตร', 'METHOD': 'วิธีทำ', 'RESULTS': 'ผลลัพธ์',
  'THE SHELF': 'ชั้นขวด', 'STYLE': 'สไตล์', 'TRADITION': 'ประเพณี', 'REGION': 'แหล่งผลิต',
  'COMPARE': 'เทียบ', 'MIXER': 'มิกซ์เซอร์', 'SEARCH': 'ค้นหา', 'TERROIR': 'แหล่งผลิต',
  'GUEST SCRIPT': 'บทพูดกับแขก'
};
function lb(en) { return isTH() ? (LB[en] || en) : en; }
function cnt(n, th, en) { return n + ' ' + (isTH() ? th : en); }
function biU(k, cls = '') {
  const v = UI[k] || [k, k];
  return `<span class="bi ${cls}"><span class="th">${v[0]}</span><span class="en">${esc(v[1])}</span></span>`;
}

/* ---------------- translated data field ---------------- */
function cleanProv(s) {
  /* provenance may print; the "have a native speaker check it" instruction may not.
     Only notes carrying that exact instruction are touched; every other note is returned as is. */
  if (typeof s !== 'string') return s;
  const marks = ['ควรให้เจ้าของภาษา', 'ควรให้คนไทยอ่าน', 'Have a native speaker', 'Have one read it', 'Not reviewed by a native speaker'];
  let hit = false;
  for (const m of marks) { if (s.indexOf(m) > -1) hit = true; }
  if (!hit) return s;
  let out = s;
  for (const m of marks) { const i = out.indexOf(m); if (i > -1) out = out.slice(0, i); }
  out = out.replace(/ยังไม่ได้ผ่านเจ้าของภาษาตรวจ\s*/g, '');
  return out.trim();
}
function fld(path, en, tag = 'div', cls = 'f') {
  const t = cleanProv(S.th.fields[path]);
  en = cleanProv(en);
  if (!t) {
    /* no Thai overlay for this string: fall back to the vocabulary, which covers the
       style families, countries and comparison cells the other spirits ship in English */
    const tv = isTH() ? thOf(en) : '';
    if (tv) return `<${tag} class="bi ${cls}"><span class="th">${esc(tv)}</span><span class="en">${esc(en)}</span></${tag}>`;
    return `<${tag} class="bi en-fallback ${cls}"><span class="en">${esc(en)}</span></${tag}>`;
  }
  return `<${tag} class="bi ${cls}"><span class="th">${esc(t)}</span><span class="en">${esc(en)}</span></${tag}>`;
}
function np(path, en) {                       // not-published aware text
  if (en == null || en === '') return `<span class="np">— ${esc(u('common.notPublished'))}</span>`;
  return fld(path, en, 'span', '');
}

/* ---------------- ingredient lexicon for Thai ratios ---------------- */
const LEX = {
  'palm sugar syrup': 'น้ำเชื่อมน้ำตาลจาก', 'palm sugar': 'น้ำตาลจาก', 'cane syrup': 'น้ำเชื่อม',
  'cane juice': 'น้ำอ้อย', 'lime coin': 'มะนาวแว่น', 'lime wedge': 'มะนาวฝาน',
  'rice spirit': 'สุราข้าว', 'barspoon': 'บาร์สปูน', 'coin': 'แว่น', 'blanc': 'บล็อง',
  'sugar syrup': 'น้ำเชื่อม', 'rich syrup': 'น้ำเชื่อมเข้มข้น', 'simple syrup': 'น้ำเชื่อม',
  'demerara syrup': 'น้ำเชื่อมดีเมอรารา', 'cane sugar': 'น้ำตาลอ้อย', 'palm sugar': 'น้ำตาลปี๊บ',
  'sugar': 'น้ำตาล', 'honey': 'น้ำผึ้ง', 'maple': 'น้ำเชื่อมเมเปิล', 'grenadine': 'เกรนาดีน',
  'orgeat': 'ออร์เจียต', 'maraschino': 'มาราสคีโน', 'curaçao': 'กูราโซ', 'curacao': 'กูราโซ',
  'triple sec': 'ทริปเปิลเซก', 'apricot liqueur': 'ลิเคียวแอปริคอต', 'peach schnapps': 'พีชชแนปส์',
  'coffee liqueur': 'ลิเคียวคอฟฟี่', 'green chartreuse': 'ชาร์ทรูสเขียว', 'chartreuse': 'ชาร์ทรูส',
  'campari': 'คัมปารี', 'dry vermouth': 'เวอร์มุตแห้ง', 'sweet vermouth': 'เวอร์มุตหวาน',
  'bianco vermouth': 'เวอร์มุตเบียงโก', 'vermouth': 'เวอร์มุต', 'bitters': 'บิตเทอร์ส',
  'angostura': 'แองกอสตูรา', 'allspice dram': 'ออลสไปซ์แดรม', 'falernum': 'ฟาเลอร์นัม',
  'saline': 'น้ำเกลือ', 'soda': 'โซดา', 'sparkling water': 'น้ำอัดลม', 'tonic': 'โทนิก',
  'cola': 'โคล่า', 'ginger beer': 'จินเจอร์เบียร์', 'ginger': 'ขิง', 'mint': 'สะระแหน่',
  'basil': 'โหระพา', 'kaffir': 'มะกรูด', 'lemongrass': 'ตะไคร้', 'cinnamon': 'อบเชย',
  'clove': 'กานพลู', 'nutmeg': 'จันทน์เทศ', 'allspice': 'ออลสไปซ์', 'chilli': 'พริก',
  'vanilla': 'วานิลลา', 'egg white': 'ไข่ขาว', 'condensed milk': 'นมข้นหวาน', 'milk': 'นม',
  'cream': 'ครีม', 'coconut cream': 'ครีมมะพร้าว', 'coconut': 'มะพร้าว', 'espresso': 'เอสเปรสโซ',
  'cold brew': 'โคลด์บรู', 'coffee': 'กาแฟ', 'thai tea': 'ชาไทย', 'tea': 'ชา',
  'hot water': 'น้ำร้อน', 'water': 'น้ำ', 'ice': 'น้ำแข็ง', 'tahini': 'ทาฮินี',
  'lime': 'มะนาว', 'lemon': 'เลมอน', 'grapefruit': 'เกรปฟรุต', 'pineapple': 'สับปะรด',
  'orange': 'ส้ม', 'cranberry': 'แครนเบอร์รี', 'passion fruit': 'เสาวรส', 'tamarind': 'มะขาม',
  'vodka': 'วอดก้า', 'overproof': 'โอเวอร์พรูฟ', 'blackstrap': 'แบล็คสแตรป',
  'black rum': 'รัมดำ', 'white rum': 'รัมขาว', 'navy rum': 'รัมเนวี', 'rhum': 'รัม',
  'martinique rhum': 'รัมมาร์ตินีก', 'spiced': 'สไปซ์', 'aged': 'บ่ม',
  'orange peel': 'ผิวส้ม', 'lime wedge': 'มะนาวฝาน', 'mint sprigs': 'ยอดสะระแหน่',
  'carta blanca': 'คาร์ตา บลังกา', 'havana 3': 'ฮาวานา 3', 'appleton': 'แอปเปิลตัน',
  'eclipse': 'อีคลิปส์', 'reserva exclusiva': 'เรเซอร์วา เอ็กซ์คลูซีวา', 'zacapa': 'ซากาปา',
  'wray': 'เรย์', 'chalong bay': 'ฉลองเบย์', 'sangsom': 'แสงโสม', 'phraya': 'พระยา',
  'malibu': 'มาลิบู', 'captain morgan': 'กัปตัน มอร์แกน',
  'floated': 'ลอยหน้า', 'rinse': 'ล้างแก้ว', 'to taste': 'ตามชอบ', 'optional': 'ไม่บังคับ',
  'lemon juice': 'น้ำเลมอน', 'lime juice': 'น้ำมะนาว', 'juice': 'น้ำ', 'gin': 'จิน',
  'lemon peel': 'ผิวมะนาว', 'lemon twist': 'ผิวมะนาว', 'orange twist': 'ผิวส้ม',
  'raspberry syrup': 'น้ำเชื่อมราสป์เบอร์รี', 'raspberry': 'ราสป์เบอร์รี', 'syrup': 'น้ำเชื่อม',
  'creme de violette': 'ครีมเดอวีโอเลต', 'crème de violette': 'ครีมเดอวีโอเลต', 'cordial': 'คอร์เดียล', 'house cordial': 'คอร์เดียลทำเอง',
  'lillet blanc': 'ลีเย บล็อง', 'suze': 'ซูซ', 'bourbon': 'เบอร์เบิน', 'genever': 'เยเนเวอร์',
  'absinthe': 'แอ็บซินธ์', 'sloe gin': 'สโลวจิน', 'sloe': 'สโลว์', 'tomato juice': 'น้ำมะเขือเทศ',
  'yuzu peel': 'ผิวยูสุ', 'yuzu': 'ยูสุ', 'rosemary sprig': 'ยอดโรสแมรี', 'rosemary': 'โรสแมรี',
  'thyme sprig': 'ยอดไทม์', 'thyme': 'ไทม์', 'lavender syrup': 'น้ำเชื่อมลาเวนเดอร์',
  'oyster': 'หอยนางรม', 'spices': 'เครื่องเทศ', 'honey syrup': 'น้ำเชื่อมน้ำผึ้ง',
  /* method words: ratio strings carry the build instruction after a semicolon */
  'dry shake then shake with ice': 'เขย่าแห้งแล้วเขย่ากับน้ำแข็ง',
  'dry shake then shake': 'เขย่าแห้งแล้วเขย่าอีกครั้ง',
  'shake the first three': 'เขย่าสามอย่างแรก',
  'shake the gin base': 'เขย่าส่วนจิน',
  'shake and top': 'เขย่าแล้วเติม',
  'strain into a chilled coupe': 'กรองใส่คูเป้แช่เย็น',
  'dry curaçao': 'กูราโซแห้ง', 'dry curacao': 'กูราโซแห้ง', 'dry curaçao ': 'กูราโซแห้ง',
  'strain into a glass': 'กรองใส่แก้ว',
  'rinse the glass': 'ล้างแก้ว',
  'garnish in the glass': 'การ์นิชในแก้ว',
  'not the tin': 'ไม่ใช่กระป๋อง',
  'serve together': 'เสิร์ฟพร้อมกัน',
  'stir over ice': 'คนบนน้ำแข็ง',
  'stir once': 'คนหนึ่งครั้ง',
  'stir well': 'คนให้เข้ากัน',
  'top with': 'เติม',
  'over ice': 'บนน้ำแข็ง',
  'with ice': 'กับน้ำแข็ง',
  'shake hard': 'เขย่าแรง',
  'shake well': 'เขย่าให้เข้ากัน',
  'double strain': 'กรองสองชั้น',
  'fine strain': 'กรองละเอียด',
  'the first three': 'สามอย่างแรก',
  'dry shake': 'เขย่าแห้ง',
  'sparkling wine': 'สปาร์กลิงไวน์',
  'sparkling': 'สปาร์กลิง',
  'champagne': 'แชมเปญ',
  'chilled': 'แช่เย็น',
  'shake': 'เขย่า', 'stir': 'คน', 'strain': 'กรอง', 'build': 'ประกอบในแก้ว',
  'muddle': 'บด', 'blend': 'ปั่น', 'garnish': 'การ์นิช', 'serve': 'เสิร์ฟ',
  'together': 'พร้อมกัน', 'once': 'หนึ่งครั้ง', 'hard': 'แรง', 'well': 'ให้เข้ากัน',
  'then': 'แล้ว', 'and': 'แล้ว', 'with': 'กับ', 'into': 'ใส่', 'top': 'เติม'
};
/* phrase-first entries so a build instruction reads as Thai, not half-English */
Object.assign(LEX, {
  'lemon or orange peel in the glass': 'เลมอนหรือผิวส้มในแก้ว',
  'orange peel': 'ผิวส้ม', 'lemon peel': 'ผิวเลมอน', 'over ice': 'บนน้ำแข็ง',
  'in the glass': 'ในแก้ว', 'whisky': 'วิสกี้', 'whiskey': 'วิสกี้', 'lemon': 'เลมอน',
  'orange juice': 'น้ำส้ม', 'orange': 'ส้ม', 'cherry': 'เชอร์รี่', 'mint leaves': 'ใบมินต์',
  'hot water': 'น้ำร้อน', 'egg white': 'ไข่ขาว', 'dashes': 'แดช', 'soda': 'โซดา'
});
/* food and pairing words: without these a pairing chip printed its English word on a Thai page */
Object.assign(LEX, {
  'delicate seafood': 'อาหารทะเลรสอ่อน', 'delicate desserts': 'ของหวานรสอ่อน',
  'dessert drinks': 'เครื่องดื่มของหวาน', 'smoked fish': 'ปลารมควัน', 'blue cheese': 'บลูชีส',
  'barbecue': 'บาร์บีคิว', 'oysters': 'หอยนางรม', 'cream': 'ครีม', 'fig': 'มะเดื่อ',
  'lime': 'มะนาว', 'pineapple': 'สับปะรด', 'seaweed': 'สาหร่าย', 'black pepper': 'พริกไทยดำ',
  'white pepper': 'พริกไทยขาว', 'liquorice': 'ชะเอม', 'rosemary': 'โรสแมรี่', 'clove': 'กานพลู',
  'ginger ale': 'จินเจอร์เอล', 'orange bitters': 'ออเรนจ์บิตเทอร์ส', 'sweet vermouth': 'เวอร์มุตหวาน',
  'Angostura': 'อังกอสตูรา', 'apple': 'แอปเปิล', 'apricot': 'แอปริคอต', 'tarragon': 'ทาร์ราคอน',
  'demerara': 'ดีเมอรารา', 'honey': 'น้ำผึ้ง', 'water': 'น้ำ'
});
/* tequila vocabulary the ingredient pass needs (v234) */
Object.assign(LEX, {
  '100% de agave': 'อากาเว 100%', '100% blue weber agave': 'อากาเวบลูเวเบอร์ 100%',
  '100% agave': 'อากาเว 100%', 'agave': 'อากาเว', 'Not published': 'ไม่เปิดเผย',
  'Not stated': 'ไม่ระบุ', 'mixto': 'มิกซ์โต', 'blanco': 'บลังโก', 'reposado': 'เรโปซาโด',
  'anejo': 'อาเญโฆ', 'añejo': 'อาเญโฆ', 'extra anejo': 'เอ็กซ์ตราอาเญโฆ'
});
/* method and garnish vocabulary: without it a Thai card printed "Stir over a large cube, express
   the peel" and "มะนาว slice" (v259) */
Object.assign(LEX, {
  'over a large cube': 'บนน้ำแข็งก้อนใหญ่', 'over crushed ice': 'บนน้ำแข็งบด', 'over ice': 'บนน้ำแข็ง',
  'large cube': 'น้ำแข็งก้อนใหญ่', 'cube': 'ก้อน', 'crushed ice': 'น้ำแข็งบด', 'chilled': 'แช่เย็น',
  'double strain': 'กรองสองชั้น', 'fine strain': 'กรองละเอียด', 'express the peel': 'บิดผิวมะนาวให้มีน้ำมัน',
  'express': 'บิดผิว', 'garnish': 'ตกแต่ง', 'mint sprig': 'ยอดมินต์', 'sprig': 'ยอด',
  'slice': 'แว่น', 'wheel': 'แว่น', 'wedge': 'ชิ้น', 'twist': 'ผิวมะนาวบิด', 'zest': 'ผิวส้ม',
  'leaf': 'ใบ', 'leaves': 'ใบ', 'float': 'ลอยหน้า', 'top with': 'เติม', 'fill with': 'เติม',
  'and': 'และ', 'or': 'หรือ', 'the': '', 'a ': '', 'fresh': 'สด', 'into': 'ลงใน', 'glass': 'แก้ว',
  'serve': 'เสิร์ฟ', 'rest': 'พัก', 'briefly': 'พอประมาณ', 'gently': 'เบา ๆ', 'hard': 'แรง',
  'seconds': 'วินาที', 'then': 'แล้ว', 'twice': 'สองครั้ง', 'once': 'หนึ่งครั้ง'
});
/* spirits and mixers a library card prints by name: without these the ratio line of a Thai
   card read "rum 50 มล." and the adjustment line stayed English (v249) */
Object.assign(LEX, {
  'white rum': 'รัมขาว', 'dark rum': 'รัมดำ', 'aged rum': 'รัมบ่ม', 'jamaican rum': 'รัมจาเมกา',
  'demerara rum': 'รัมดีเมอรารา', 'overproof rum': 'รัมโอเวอร์พรูฟ', 'spiced rum': 'รัมสไปซ์',
  'rum': 'รัม', 'gin': 'จิน', 'vodka': 'วอดก้า', 'whisky': 'วิสกี้', 'whiskey': 'วิสกี้',
  'tequila': 'เตกีลา', 'mezcal': 'เมซกัล', 'cognac': 'คอนยัค', 'brandy': 'บรั่นดี',
  'bourbon': 'เบอร์เบิน', 'rye': 'ไรย์', 'pisco': 'พิสโก', 'sake': 'สาเก', 'soju': 'โชจู',
  'ginger beer': 'จินเจอร์เบียร์', 'tonic water': 'โทนิก', 'tonic': 'โทนิก',
  'cola': 'โคล่า', 'coconut water': 'น้ำมะพร้าว', 'pineapple juice': 'น้ำสับปะรด',
  'lime juice': 'น้ำมะนาว', 'lemon juice': 'น้ำเลมอน', 'grapefruit juice': 'น้ำเกรปฟรุต',
  'cranberry juice': 'น้ำแครนเบอร์รี', 'tomato juice': 'น้ำมะเขือเทศ',
  'simple syrup': 'น้ำเชื่อม', 'syrup': 'น้ำเชื่อม', 'sugar': 'น้ำตาล', 'salt': 'เกลือ',
  'cane': 'อ้อย', 'palm': 'ตาล', 'flavour': 'รส',
  'crushed ice': 'น้ำแข็งบด', 'ice': 'น้ำแข็ง', 'mint': 'มินต์', 'basil': 'โหระพา',
  'shrub': 'ชรับ', 'bitters': 'บิตเทอร์ส', 'sparkling water': 'น้ำโซดา', 'soda water': 'โซดา', 'vanilla extract': 'วานิลลา', 'fresh lime': 'มะนาวสด', 'fresh lemon': 'เลมอนสด', 'fresh lime juice': 'น้ำมะนาวสด', 'fresh lemon juice': 'น้ำเลมอนสด', 'fresh mint': 'สะระแหน่สด', 'fresh ginger': 'ขิงสด', 'fresh cream': 'ครีมสด', 'fresh orange juice': 'น้ำส้มคั้นสด', 'orange flower water': 'น้ำดอกส้ม', 'rich sugar syrup': 'น้ำเชื่อมเข้มข้น', 'rich syrup': 'น้ำเชื่อมเข้มข้น'
});
const LEX_KEYS = Object.keys(LEX).sort((a, b) => b.length - a.length);
const UNITS = {
  ml: 'มล.', tsp: 'ชช.', tbsp: 'ชซ.', dash: 'แดช', dashes: 'แดช', drop: 'หยด', drops: 'หยด',
  oz: 'ออนซ์', part: 'ส่วน', parts: 'ส่วน', sprig: 'ยอด', sprigs: 'ยอด', wedge: 'ชิ้น',
  peel: 'ผิว', slice: 'แว่น', cup: 'ถ้วย'
};
function ingTH(txt) {
  let out = String(txt).replace(/\b(\d+)\s*-\s*(\d+)\s*s\b/g, '$1-$2 วินาที');
  for (const k of LEX_KEYS) {
    const re = new RegExp('\\b' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'gi');
    out = out.replace(re, LEX[k]);
  }
  /* "fresh" left over from an unlisted phrase reads better after the noun: "สด มะนาว" -> "มะนาวสด" */
  out = out.replace(/^\s*สด\s+(\S+)/, '$1สด').replace(/\s+สด\s+(\S+)/g, ' $1สด');
  return out;
}
function ratioTH(ratio) {
  if (!ratio) return '';
  /* Ratio strings read like "45 ml gin, 15 ml lemon; shake, strain". Everything after the
     first semicolon is the build instruction, so it is translated as a phrase instead of
     being comma-split into fake ingredients. */
  const raw = String(ratio);
  const cut = raw.indexOf(';');
  const head = cut === -1 ? raw : raw.slice(0, cut);
  const tail = cut === -1 ? '' : raw.slice(cut + 1).trim();
  const parts = head.split(/,\s*/).map(part => {
    /* bare numbers like "30/30/30" are a ratio shorthand, not an ingredient */
    if (/^\s*\d+(\.\d+)?(\/\d+(\.\d+)?)+/.test(part)) return ingTH(part.trim());
    const m = part.match(/^\s*([\d.]+)\s*(ml|tsp|tbsp|dashes|dash|drops?|parts?|oz|sprigs?|wedge|slice|peel|cup)?\s*(.*)$/i);
    if (!m) return ingTH(part.trim());
    const qty = m[1], unit = (m[2] || '').toLowerCase(), rest = m[3].trim();
    const un = UNITS[unit] || unit;
    const name = ingTH(rest);
    return (name + ' ' + qty + ' ' + un).trim();
  }).join(' · ');
  return tail ? parts + '; ' + ingTH(tail) : parts;
}

/* ---------------- components ---------------- */
const DIMS = ['sweet', 'sour', 'bitter', 'smoky', 'spicy', 'floral', 'fruity', 'woody', 'earthy', 'alcohol_heat'];
const COUNTRY = {
  'Puerto Rico': 'เปอร์โตริโก', 'Cuba': 'คิวบา', 'Barbados': 'บาร์เบโดส', 'Jamaica': 'จาเมกา',
  'Venezuela': 'เวเนซุเอลา', 'Guatemala': 'กัวเตมาลา', 'Thailand': 'ไทย',
  'Caribbean blend': 'คาริบเบียน (ผสม)', 'Produced for Pernod Ricard': 'ผลิตให้เปอร์โนด์ ริคาร์'
};
if (typeof TH_COUNTRY === 'object') Object.assign(COUNTRY, TH_COUNTRY);
const countryTH = c => COUNTRY[c] || thOf(c) || c;
/* Where the source's abv_note records a different Thai-market strength, that figure leads
   and the export figure moves to the note. Values come from each brand's abv_note. */
const ABV_TH = {
  'bacardi-carta-blanca': '40%',
  'havana-club-3': '40%',
  'captain-morgan-original-spiced': '40%',
  'mount-gay-xo': '40%'
};
const abvMain = b => ABV_TH[b.id] || b.abv;
const abvAlt = b => (ABV_TH[b.id] ? b.abv : '');
const ROW_BRAND = {
 "Bacardi Carta Blanca": "bacardi-carta-blanca",
 "Havana Club Anejo 3": "",
 "Captain Morgan Original Spiced Gold": "captain-morgan-original-spiced",
 "Malibu": "",
 "Mount Gay Eclipse": "mount-gay-eclipse",
 "Appleton Estate Signature Blend": "appleton-estate-signature",
 "Diplomatico Reserva Exclusiva": "diplomatico-reserva-exclusiva",
 "Ron Zacapa Centenario 23": "ron-zacapa-23",
 "Wray & Nephew White Overproof": "",
 "Chalong Bay Pure Series": "chalong-bay-pure-series",
 "SangSom Rum": "sangsom",
 "Phraya Deep Matured Gold": "",
 "Havana Club Añejo 7 Años": "havana-club-7",
 "Bacardi Reserva Ocho": "bacardi-reserva-ocho",
 "Flor de Caña Gran Reserva 7": "flor-de-cana-7",
 "Flor de Caña 12 Year": "flor-de-cana-12",
 "Santa Teresa 1796": "santa-teresa-1796",
 "Matusalem Gran Reserva 15": "matusalem-gran-reserva-15",
 "Smith & Cross Traditional Jamaica Rum": "smith-and-cross",
 "Appleton Estate 12 Year Old Rare Casks": "appleton-estate-12",
 "Hampden Estate HLCF Classic (Overproof)": "hampden-hlcf",
 "Rum-Bar Gold": "rum-bar-gold",
 "Mount Gay XO": "mount-gay-xo",
 "Pusser's British Navy Rum (Blue Label, 40%)": "pussers",
 "Gosling's Black Seal": "goslings-black-seal",
 "Myers's Original Dark Rum": "myerss",
 "Lamb's Navy Rum": "lambs-navy",
 "El Dorado 12 Year Old": "el-dorado-12",
 "El Dorado 15 Year Old": "el-dorado-15",
 "Lemon Hart 151": "lemon-hart-151",
 "Rhum Clément V.S.O.P.": "clement-vsop",
 "Trois Rivières VSOP Réserve Spéciale": "trois-rivieres-vsop",
 "Le Rhum Vieux par Neisson": "neisson-vieux",
 "Rhum J.M V.S.O.P.": "rhum-jm-vsop",
 "The Kraken Black Spiced Rum": "kraken",
 "Sailor Jerry Spiced Rum": "sailor-jerry",
 "Dead Man's Fingers Spiced Rum": "dead-mans-fingers",
 "Bumbu The Original": "bumbu",
 "Mekhong Thai Spirit (Thai Flavoured Rum)": "mekhong",
 "Ron Abuelo 7 Años": "ron-abuelo-7",
 "Ron Abuelo 12 Años": "ron-abuelo-12",
 "Pampero Aniversario": "pampero-aniversario",
 "Brugal 1888": "brugal-1888",
 "Ron Barceló Imperial": "barcelo-imperial",
 "Ron Zacapa XO": "zacapa-xo",
 "Ron del Barrilito 3 Stars": "ron-del-barrilito-3-stars",
 "Flor de Caña 18 Year": "flor-de-cana-18",
 "Appleton Estate 21 Year Old": "appleton-estate-21",
 "Worthy Park 109": "worthy-park-109",
 "Doorly's 12 Year Old": "doorlys-12",
 "Rum Fire White Overproof": "rum-fire",
 "Rum-Bar White Overproof": "rum-bar-white-overproof",
 "St Nicholas Abbey 5 Year Old": "saint-nicholas-abbey-5",
 "Pusser's Gunpowder Proof (54.5%)": "pussers-gunpowder-proof",
 "Hamilton 151 Overproof Demerara Rum": "hamilton-151",
 "Wood's 100 Old Navy Rum": "woods-100",
 "Angostura 1919": "angostura-1919",
 "Angostura 1824": "angostura-1824",
 "Scarlet Ibis Trinidad Rum": "scarlet-ibis",
 "Cockspur VSOR 12 Year Old": "cockspur-vsor",
 "Mount Gay Black Barrel": "mount-gay-black-barrel",
 "Barbancourt 5 Star (8 Year Old)": "barbancourt-5-star",
 "Rhum J.M X.O.": "rhum-jm-xo",
 "Le Rhum Blanc par Neisson (55%)": "neisson-blanc-55",
 "Damoiseau V.S.O.P. 4 Ans": "damoiseau-vsop",
 "Saint James Cuvée 1765": "saint-james-cuvee-1765",
 "Leblon Cachaça": "leblon-cachaca",
 "Novo Fogo Silver Cachaça": "novo-fogo-silver",
 "Don Papa Rum": "don-papa",
 "Planteray Original Dark": "planteray-original-dark",
 "Planteray O.F.T.D.": "planteray-oftd",
 "Plantation Original Dark Overproof": "plantation-original-dark-overproof",
 "Havana Club Selección de Maestros": "havana-club-seleccion-de-maestros",
 "El Dorado Special Reserve 21 Year Old": "el-dorado-21"
};
const shortCountry = c => String(c).replace(/\(.*?\)/g, '').split(',')[0].trim();

function brandById(id) {
  if (S.full[id]) return S.full[id];
  const r = S.en.brands.find(b => b.id === id);
  if (r) return r;
  for (const k in CATS.full) { const b = CATS.full[k]; if (b && b.id === id) return b; }
  for (const sl in CATS.files) { const b = ((CATS.files[sl] || {}).brands || []).find(x => x.id === id); if (b) return b; }
  return null;
}
function catOfBrand(id) {
  for (const sl in CATS.files) { if (((CATS.files[sl] || {}).brands || []).some(x => x.id === id)) return sl; }
  const hit = (CATS.search || []).find(x => x.id === id);
  return hit ? hit.cat : null;
}
function brandHref(id) { const c = catOfBrand(id); return c ? '#/cat/' + c + '/brand/' + id : '#/brand/' + id; }
function summaryById(id) { return S.en.brands.find(b => b.id === id); }
function mergeTH(th) {
  if (!th) return;
  /* a chunk's th.fields can carry a value that is still English ("100% de agave" sitting in the
     Thai slot). Such a value is worse than a missing one: it blocks the vocabulary fallback, so
     drop anything without a Thai character (ids, abv, years, URLs are re-rendered from the record). */
  const tf = th.fields || {};
  const keep = {};
  Object.keys(tf).forEach(k => {
    const v = tf[k];
    if (typeof v !== 'string' || !v.trim() || /[\u0E00-\u0E7F]/.test(v)) keep[k] = v;
  });
  Object.assign(S.th.fields, keep);
  Object.assign(S.th.drinks, th.drinks || {});
  Object.assign(S.th.methods, th.methods || {});
  Object.assign(S.th.glasses, th.glasses || {});
}
function chunkFor(id) {
  const c = S.chunks || {};
  for (const k in c) if (c[k].brands.indexOf(id) >= 0) return k;
  return null;
}
async function loadChunk(slug) {
  if (!slug || S.loaded[slug]) return;
  const res = await fetch('data/groups/' + slug + '.json', { cache: 'no-cache' });
  if (!res.ok) return;
  const j = await res.json();
  (j.en || []).forEach(b => { if (IMGX[b.id]) b.images = Object.assign({}, b.images, { bottle_image_url: IMGX[b.id] }); S.full[b.id] = b; });
  mergeTH(j.th);
  S.loaded[slug] = true;
  try { mergeTH(await ensureJSON('data/th/' + slug + '.json')); } catch (e) { }
}
async function ensureBrand(id) {
  const s0 = summaryById(id);
  if (!S.full[id]) await loadChunk(chunkFor(id));
  return S.full[id] || s0;
}
/* Every data read carries the build stamp: GitHub Pages' CDN caches a file for
   minutes after a deploy, and without this a phone can pair new code with old
   data. BUILD is read from this script's own ?v= on the index.html tag, so the
   version is set in exactly one place: index.html. Never hard-code it here. */
const BUILD = (function () {
  try {
    const src = (document.currentScript && document.currentScript.src) || '';
    const m = src.match(/[?&]v=([^&]+)/);
    return m ? m[1] : 'dev';
  } catch (e) { return 'dev'; }
})();
function stamped(url) {
  if (!url || /^https?:/i.test(url)) return url;
  return url + (url.indexOf('?') >= 0 ? '&' : '?') + 'v=' + BUILD;
}
async function ensureJSON(url) {
  const res = await fetch(stamped(url), { cache: 'no-cache' });
  if (!res.ok) throw new Error(res.status + ' ' + url);
  return res.json();
}
async function ensureRegions() {
  if (S.en.regions) return;
  const j = await ensureJSON('data/meta/regions.json');
  S.en.regions = j.en; mergeTH(j.th);
  try { mergeTH(await ensureJSON('data/th/regions.json')); } catch (e) { }
}
async function ensureCompare() {
  if (S.cmp) return;
  const j = await ensureJSON('data/meta/compare.json');
  S.cmp = j.en; mergeTH(j.th);
}
async function ensureMixer() {
  if (S.mix) return;
  const parts = await Promise.all([ensureJSON('data/meta/mixer-1.json'), ensureJSON('data/meta/mixer-2.json')]);
  S.mix = [];
  parts.forEach(j => { S.mix = S.mix.concat(j.en || []); mergeTH(j.th); });
}
function initials(name) {
  const clean = name.replace(/\(.*?\)/g, ' ').trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  return (parts[0] || '?').slice(0, 1) + (parts[1] ? parts[1].slice(0, 1) : '');
}
function thName(b) { return S.th.fields['b.' + b.id + '.name_th'] || ''; }

const IMGX = {};
function shelf(b, big = false) {
  const url = IMGX[b.id] || (b.images && b.images.bottle_image_url);
  const styleWord = (() => {
    if (!b.style_family) return 'RUM';
    if (!isTH()) return b.style_family.split(' ')[0].toUpperCase();
    const tv = thOf(b.style_family);
    return tv ? tv.split(' ')[0] : '';
  })();
  const mono = `<div class="mono">${esc(initials(b.name))}${styleWord ? `<small>${esc(styleWord)}</small>` : ''}</div>`;
  return `<div class="shelf ${big ? 'big' : ''}">${mono}${url
    ? `<img src="${esc(url)}" alt="${esc(b.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}</div>`;
}

function bars(b) {
  const s = b.intensity_scores || {};
  const rows = DIMS.map(d => {
    const v = Math.max(0, Math.min(5, Number(s[d] || 0)));
    const dots = [1, 2, 3, 4, 5].map(i => `<i class="${i <= v ? 'on' : ''}"></i>`).join('');
    return `<div class="bar"><span class="bl">${esc(u('intensity.' + d))}</span><span class="track">${dots}</span><b>${v}</b></div>`;
  }).join('');
  const note = s.basis ? `<div class="bar-note">${fld('b.' + b.id + '.intensity_scores.basis', s.basis, 'span')}</div>` : '';
  return `<div class="bars">${rows}</div>${note}`;
}

function sec(id, labelEn, titleKey, body) {
  return `<section class="sec" id="s-${id}">
  <div class="sec-head">${(labelEn && lb(labelEn) !== (UI[titleKey] ? UI[titleKey][0] : '')) ? `<span class="sec-label">${esc(lb(labelEn))}</span>` : ''}<h2>${biU(titleKey)}</h2>
  <button class="en-chip" type="button" data-toggle-en aria-label="${isTH() ? 'English' : 'ไทย'}">${isTH() ? 'อังกฤษ' : 'ไทย'}</button></div>
  ${body}</section>`;
}
function kv(labelKey, html) {
  return `<div class="kv"><div class="k">${biU(labelKey)}</div><div class="v">${html}</div></div>`;
}
function list(items, cls = 'clean') {
  return `<ul class="${cls}">${items.filter(Boolean).map(i => `<li>${i}</li>`).join('')}</ul>`;
}

/* ---------------- style groups ---------------- */
function regionGroups() { return (S.en.regions && S.en.regions.groups) || S.en.groups || []; }
/* compare group names without accents or case: "Brazilian / cachaca" and "Brazilian / cachaça"
   are the same group, and a single missing cedilla must never make two bottles disappear */
function foldGroupName(s) {
  return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
}
function groupIdxFor(b) {
  const gs = regionGroups();
  const key = foldGroupName(b.rum_group);
  if (!key) return -1;
  for (let i = 0; i < gs.length; i++) if (foldGroupName(gs[i].name).indexOf(key) === 0) return i;
  return -1;
}
function groupLabel(gi, g) { return fld('r.groups[' + gi + '].name', g.name, 'span', 'glabel'); }
function srcURLs(urls) {
  if (!urls || !urls.length) return '';
  return `<div class="subsec-label">${esc(u('common.sources'))}</div><div class="src-list">${urls.map(x => `<div><a href="${esc(x)}" target="_blank" rel="noopener">${esc(x)}</a></div>`).join('')}</div>`;
}

/* ---------------- views: home ---------------- */
function viewHome() {
  const d = S.en;
  const st = d.stats || {};
  const nDrinks = DR.idx ? Object.keys(DR.idx).length : (st.drinks || 0);
  const nExpr = st.expr || 0;
  const gs = regionGroups();
  const blocks = gs.map((g, gi) => {
    const blist = d.brands.filter(b => groupIdxFor(b) === gi);
    if (!blist.length) return '';
    return `<div class="group-head" id="g-${esc(g.id)}">
      <h2>${groupLabel(gi, g)}</h2>
      <div class="group-meta">
        <span class="group-count">${blist.length} ${esc(u('home.bottles'))}</span>
        <a class="group-link" href="#/regions/${esc(g.id)}">${esc(u('regions.title'))} →</a>
      </div>
    </div>
    <div class="cards">${blist.map(card).join('')}</div>`;
  }).join('');
  /* a bottle whose rum_group matches no group still has to be on the shelf: the number in the
     header counts every brand, so every brand must be somewhere the reader can see it */
  const orphans = d.brands.filter(b => groupIdxFor(b) < 0);
  const orphanBlock = orphans.length ? `<div class="group-head" id="g-other">
      <h2>${esc(g2('ขวดที่ยังไม่จัดกลุ่ม', 'Not yet in a group'))}</h2>
      <div class="group-meta"><span class="group-count">${orphans.length} ${esc(u('home.bottles'))}</span></div>
    </div>
    <div class="cards">${orphans.map(card).join('')}</div>` : '';
  return `
  <div class="hero">
    <div class="eyebrow">${esc(u('home.eyebrow'))}</div>
    <h1>${u('home.title')}</h1>
    <p>${esc(u('home.lead'))}</p>
    <div class="stats">
      <a class="stat" href="#/" onclick="var e=document.getElementById('shelfTop');if(e){e.scrollIntoView({behavior:'smooth',block:'start'});return false}"><b>${d.brands.length}</b><span>${esc(u('home.statBrands'))}</span></a>
      <a class="stat" href="#/drinks"><b id="statDrinks">${nDrinks}</b><span>${esc(u('home.statDrinks'))}</span></a>
      <a class="stat" href="#/" onclick="var e=document.getElementById('g-thai')||document.getElementById('g-thai-craft');if(e){e.scrollIntoView({behavior:'smooth',block:'start'});return false}"><b>${nExpr}</b><span>${esc(u('home.statExpr'))}</span></a>
    </div>
  </div>
  <div class="heroacts">
    <a class="chip gold" href="#/basics">${esc(u('home.basics'))} →</a>
    <a class="chip gold" href="#/regions">${esc(u('home.regions'))} →</a>
    <a class="chip gold" href="#/spirits">${esc(g2('เหล้าอีก 6 ชนิด', 'Six more spirits'))} →</a>
    <a class="chip gold" href="#/techniques">${esc(g2('เทคนิคบาร์ 12 วิธี', 'Twelve bar techniques'))} →</a>
    <button type="button" class="chip gold installbtn" id="installbtn">${esc(u('home.install'))}</button>
  </div>
  <div class="sec-head" id="shelfTop" style="margin-top:6px"><span class="sec-label">${esc(lb('THE SHELF'))}</span><h2>${biU('home.allRums')}</h2></div>
  ${blocks}
  ${orphanBlock}
  <footer class="foot">${esc(u('home.cardHint'))} · DRINKLAB v8 · RUM DEEP v8</footer>`;
}

function card(b) {
  const t = thName(b);
  const mini = ['sweet', 'fruity', 'alcohol_heat'].map(k => {
    const v = Math.max(0, Math.min(5, Number((b.intensity_scores || {})[k] || 0)));
    const dots = [1, 2, 3, 4, 5].map(i => `<i class="${i <= v ? 'on' : ''}"></i>`).join('');
    return `<span class="minibar">${esc(u('short.' + k))}<span class="track">${dots}</span></span>`;
  }).join('');
  return `<a class="card" href="#/brand/${b.id}">
    ${shelf(b)}
    <div class="body">
      <h3>${esc(nameOnly(b.name))}</h3>
      ${t ? `<div class="th-name">${esc(t)}</div>` : ''}
      <div class="meta"><b>${esc(isTH() ? (thOf(abvMain(b)) || abvMain(b)) : abvMain(b))}</b> · ${esc(isTH() ? countryTH(shortCountry(b.country)) : enData(shortCountry(b.country)))}</div>
      <div class="style">${fld('b.' + b.id + '.style_family', b.style_family, 'span')}</div>
      <div class="minibars">${mini}</div>
    </div>
  </a>`;
}

/* ---------------- views: regions ---------------- */
function viewRegions(focus) {
  const r = S.en.regions;
  if (!r) return `<div class="empty">—</div>`;
  const mk = Object.keys(r.mechanism_key || {});
  const legend = mk.map(k => `<div class="kv"><div class="k">${esc(u('regions.k.' + k))}</div><div class="v">${fld('r.mechanism_key.' + k, r.mechanism_key[k], 'span')}</div></div>`).join('');
  const body = r.groups.map((g, gi) => {
    const chips = (g.brands_in_file || []).map(id => {
      const b = brandById(id);
      return b ? `<a class="chip" href="#/brand/${esc(b.id)}">${esc(b.name)}</a>` : '';
    }).join('');
    const row = (labelKey, field, path) => `<div class="kv"><div class="k">${esc(u(labelKey))}</div><div class="v">${fld('r.groups[' + gi + '].' + path, field, 'span')}</div></div>`;
    return `<section class="sec region" id="r-${esc(g.id)}">
      <div class="sec-head"><span class="sec-label">${esc(lb('REGION'))}</span><h2>${groupLabel(gi, g)}</h2></div>
      ${row('regions.where', g.where, 'where')}
      ${row('regions.raw', g.raw_material, 'raw_material')}
      ${row('regions.stills', g.stills, 'stills')}
      ${row('regions.fermentation', g.fermentation_and_yeast, 'fermentation_and_yeast')}
      ${row('regions.ester', g.ester_level, 'ester_level')}
      ${row('regions.law', g.law, 'law')}
      <div class="note-block mech"><div class="subsec-label">${esc(u('regions.taste'))}</div>${fld('r.groups[' + gi + '].what_it_does_to_flavour', g.what_it_does_to_flavour, 'p', 'f')}</div>
      <div class="note-block"><div class="subsec-label">${esc(u('regions.glass'))}</div>${fld('r.groups[' + gi + '].how_to_tell_in_the_glass', g.how_to_tell_in_the_glass, 'p', 'f')}</div>
      <div class="subsec-label">${esc(u('regions.brands'))}</div>
      <div class="chips">${chips}</div>
      ${srcURLs(g.sources)}
    </section>`;
  }).join('');
  return `<div class="crumbs"><a href="#/">← ${esc(u('common.back'))}</a></div>
    <div class="hero" style="padding-top:10px">
      <div class="eyebrow">${esc(lb('TERROIR'))} · ${r.groups.length}</div>
      <h1 style="font-size:30px">${biU('regions.title')}</h1>
      <p>${fld('r.intro', r.intro, 'span', 'f lead')}</p>
    </div>
    ${sec('mechanism', 'MECHANISM', 'regions.mechanism', legend)}
    ${sec('howto', 'HOW TO USE', 'regions.howto', fld('r.how_to_use_this', r.how_to_use_this, 'p', 'f lead'))}
    ${body}`;
}

/* ---------------- views: basics ---------------- */
function viewBasics() {
  const d = S.en;
  const pp = d.pairing_principles;
  return `<div class="crumbs"><a href="#/">← ${esc(u('common.back'))}</a></div>
  <div class="hero" style="padding-top:10px"><h1 style="font-size:30px">${biU('basics.title')}</h1></div>
  ${sec('overview', 'OVERVIEW', 'basics.overview', fld('c.overview', d.overview, 'p', 'f lead'))}
  ${sec('production', 'PRODUCTION', 'basics.production', fld('c.production_basics', d.production_basics, 'p', 'f lead'))}
  ${sec('styles', 'STYLES', 'basics.styles', list(d.style_map.map((s, i) => fld('c.style_map[' + i + ']', s, 'span', ''))))}
  ${sec('thai', 'THAILAND', 'basics.thaiMarket', fld('c.thai_market_note', d.thai_market_note, 'p', 'f lead'))}
  ${sec('pairing', 'PAIRING', 'basics.pairing', `
      <div class="subsec-label">${esc(u('basics.est'))}</div>
      ${list(pp.established.map((s, i) => fld('c.pairing_principles.established[' + i + ']', s, 'span', '')))}
      <div class="subsec-label">${esc(u('basics.practice'))}</div>
      ${list(pp.practice.map((s, i) => fld('c.pairing_principles.practice[' + i + ']', s, 'span', '')))}
      <div class="subsec-label">${esc(u('basics.avoid'))}</div>
      ${list(pp.avoid.map((s, i) => fld('c.pairing_principles.avoid[' + i + ']', s, 'span', '')), 'clean avoid')}`)}`;
}

/* ---------------- views: brand ---------------- */
const DIST_KEYS = [['stills', 'labels.stills'], ['distillations', 'labels.distillations'],
  ['heads_tails_cut', 'labels.cuts'], ['water_source', 'labels.water'],
  ['raw_material_detail', 'labels.rawMat'], ['mash_bill', 'labels.rawMat']];
const FERM_KEYS = [['fermentation', 'labels.fermentation'], ['yeast', 'labels.yeast'],
  ['cask_wood', 'labels.caskWood'], ['cask_size', 'labels.caskSize'], ['char_toast', 'labels.charToast'],
  ['years_in_cask', 'labels.yearsCask'], ['finishing_casks', 'labels.finishing'],
  ['chill_filtration', 'labels.chillFilt'], ['bottling_strength', 'labels.bottling']];
const DEEP_KEYS = [['aroma_initial', 'labels.aromaInitial'], ['aroma_mid', 'labels.aromaMid'],
  ['aroma_late', 'labels.aromaLate'], ['texture_body', 'labels.texture'], ['sweetness', 'labels.sweetness'],
  ['acidity', 'labels.acidity'], ['bitterness', 'labels.bitterness'], ['astringency', 'labels.astringency'],
  ['finish_length', 'labels.finishLength']];

function npList(items, base) {
  if (!items || !items.length) return '';
  /* each item is its own overlay key so the Thai mode can translate the list too */
  return `<div class="subsec-label">${esc(u('common.notPublished'))}</div>
    <div class="src-list">${items.map((i, k) => fld(base + '[' + k + ']', i, 'span', '')).join(' · ')}</div>`;
}
function sourcesBlock(list, bid) {
  if (!list || !list.length) return '';
  /* the publisher line and what the source supports are text the reader sees, so they go through
     fld(): a Thai-source bottle keeps its Thai in the overlay and the base holds the English */
  const rows = list.map((s, i) => {
    const base = bid ? 'b.' + bid + '.sources[' + i + ']' : '';
    /* the publisher is a publication name, so it stays Latin in both languages: rendering it through
       fld() without an overlay marked it en-fallback and CSS hid it in Thai mode */
    /* publication names stay Latin, but a publisher that is a plain description
       ("the house's official site") is text the reader needs in Thai */
    const pub = s.publisher ? (isTH() ? (thOf(s.publisher) || esc(s.publisher)) : esc(s.publisher)) : '';
    const sup = s.supports ? ' · ' + (bid ? fld(base + '.supports', s.supports, 'span') : esc(s.supports)) : '';
    return `<div>${pub}${pub ? ' — ' : ''}<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.url)}</a>${sup}</div>`;
  }).join('');
  return `<div class="subsec-label">${esc(u('common.sources'))}</div><div class="src-list">${rows}</div>`;
}

function brandHero(b) {
  const t = thName(b);
  return `<div class="crumbs"><a href="#/">← ${esc(u('common.back'))}</a></div>
  <div class="brand-hero">
    ${shelf(b, true)}
    <div>
      <h1>${esc(b.name)}</h1>
      ${t ? `<div class="th-name">${esc(t)}</div>` : ''}
      <div class="chips">
        <span class="chip gold">${esc(isTH() ? (S.th.fields['b.' + b.id + '.abv'] || abvMain(b)) : abvMain(b))}</span>
        ${abvAlt(b) ? `<span class="chip">${esc(isTH() && typeof abvChip === 'function' ? abvChip(abvAlt(b)) : abvAlt(b))}</span>` : ''}
        <span class="chip">${esc(isTH() ? countryTH(b.country) : b.country)}</span>
        <span class="chip">${fld('b.' + b.id + '.style_family', b.style_family, 'span', '')}</span>
      </div>
      ${b.abv_note ? `<div class="bar-note" style="margin-top:8px">${fld('b.' + b.id + '.abv_note', b.abv_note, 'span')}</div>` : ''}
    </div>
  </div>
  <div class="jump">
    <button type="button" data-jump="s-script">${esc(u('brand.guest'))}</button>
    <button type="button" data-jump="s-intensity">${esc(u('brand.intensity'))}</button>
    <button type="button" data-jump="s-tasting">${esc(u('brand.tasting'))}</button>
    <button type="button" data-jump="s-production">${esc(u('brand.production'))}</button>
    <button type="button" data-jump="s-history">${esc(u('brand.history'))}</button>
    <button type="button" data-jump="s-rivals">${esc(u('brand.rivals'))}</button>
    <button type="button" data-jump="s-cocktails">${esc(g2('ค็อกเทลที่ใช้ขวดนี้', 'Cocktails with this bottle'))}</button>
    <button type="button" data-jump="s-selection">${esc(u('brand.selection'))}</button>
  </div>`;
}

function brandScript(b) {
  const gs = b.guest_script || {};
  return `<div class="script">
    <div style="font-size:17.5px;line-height:1.75;margin-top:2px">${esc(isTH() ? (S.th.fields['b.' + b.id + '.guest_script.thai'] || gs.thai || '') : (gs.english || gs.thai || ''))}</div>
    ${gs.phonetic ? `<div class="phon">${esc(gs.phonetic)}</div>` : ''}
    ${gs.note ? `<div class="note">${fld('b.' + b.id + '.guest_script.note', gs.note, 'span')}</div>` : ''}
  </div>`;
}

function brandStorage(b) {
  const st = b.storage || {};
  const sv = b.serve || {};
  if (!st.opened && !st.unopened && !st.note && !sv.temperature && !sv.vessel) return '';
  const row = (k, v) => v ? `<div class="kv"><div class="k">${esc(k)}</div><div class="v">${fld('b.' + b.id + '.storage.' + k, v, 'span')}</div></div>` : '';
  return sec('storage', 'STORAGE', 'brand.storage', `
    ${(st.opened || st.write_date) ? `<div class="script" style="margin-bottom:12px">
      <div class="sec-label">${esc(u('brand.storageOpen'))}</div>
      ${st.opened ? `<div style="font-size:17px;line-height:1.7;margin-top:6px">${fld('b.' + b.id + '.storage.opened', st.opened, 'span')}</div>` : ''}
      ${st.write_date ? `<div class="phon">${fld('b.' + b.id + '.storage.write_date', st.write_date, 'span')}</div>` : ''}
    </div>` : ''}
    ${(sv.temperature || sv.vessel || sv.mizuwari || sv.oyuwari || sv.soda) ? `<div class="subsec-label">${esc(g2('การเสิร์ฟ', 'How to serve'))}</div>
      ${sv.temperature ? `<div class="kv"><div class="k">${esc(g2('อุณหภูมิ', 'Temperature'))}</div><div class="v">${fld('b.' + b.id + '.serve.temperature', sv.temperature, 'span')}</div></div>` : ''}
      ${sv.mizuwari ? `<div class="kv"><div class="k">${esc(g2('มิซึวาริ (น้ำ)', 'Mizuwari (water)'))}</div><div class="v">${fld('b.' + b.id + '.serve.mizuwari', sv.mizuwari, 'span')}</div></div>` : ''}
      ${sv.oyuwari ? `<div class="kv"><div class="k">${esc(g2('โอยุวาริ (น้ำร้อน)', 'Oyuwari (hot water)'))}</div><div class="v">${fld('b.' + b.id + '.serve.oyuwari', sv.oyuwari, 'span')}</div></div>` : ''}
      ${sv.soda ? `<div class="kv"><div class="k">${esc(g2('โซดา (โซดะวาริ)', 'Soda-wari'))}</div><div class="v">${fld('b.' + b.id + '.serve.soda', sv.soda, 'span')}</div></div>` : ''}
      ${sv.vessel ? `<div class="kv"><div class="k">${esc(g2('ภาชนะ', 'Vessel'))}</div><div class="v">${fld('b.' + b.id + '.serve.vessel', sv.vessel, 'span')}</div></div>` : ''}` : ''}
    ${row('unopened', st.unopened)}
    ${st.note ? `<div class="bar-note">${fld('b.' + b.id + '.storage.note', st.note, 'span')}</div>` : ''}`);
}

function brandIntensity(b) {
  return sec('intensity', '', 'brand.intensity', bars(b));
}

function brandTasting(b) {
  const t = b.tasting || {}, td = b.tasting_deep || {}, ht = td.how_to_taste || {};
  /* a numeric score is the same in both languages, so it is never an English fallback */
  const numish = v => typeof v === 'number' || /^\d+(\.\d+)?$/.test(String(v).trim());
  const deep = DEEP_KEYS.filter(([k]) => td[k] != null)
    .map(([k, l]) => kv(l, numish(td[k]) ? `<b>${esc(String(td[k]))}</b>` : fld('b.' + b.id + '.tasting_deep.' + k, td[k]))).join('');
  const HOW_LB = { glass: ['แก้ว', 'Glass'], temperature: ['อุณหภูมิ', 'Temperature'], water: ['น้ำ', 'Water'] };
  const how = ['glass', 'temperature', 'water'].filter(k => ht[k])
    .map(k => `<div class="kv"><div class="k">${esc(g2(HOW_LB[k][0], HOW_LB[k][1]))}</div><div class="v">${fld('b.' + b.id + '.tasting_deep.how_to_taste.' + k, ht[k], 'span')}</div></div>`).join('');
  return sec('tasting', 'TASTING', 'brand.tasting', `
    ${fld('b.' + b.id + '.what_makes_it_different', b.what_makes_it_different, 'p', 'f lead')}
    ${['nose', 'palate', 'finish', 'overall'].filter(k => t[k]).map(k => kv('labels.' + k, fld('b.' + b.id + '.tasting.' + k, t[k]))).join('')}
    <div class="subsec-label">${esc(u('brand.deep'))}</div>
    ${deep}
    ${how ? `<div class="subsec-label">${esc(u('brand.howToTaste'))}</div>${how}` : ''}
    ${td.basis ? `<div class="bar-note">${fld('b.' + b.id + '.tasting_deep.basis', td.basis, 'span')}</div>` : ''}`);
}

function brandProduction(b) {
  const p = b.production || {}, dd = b.distillation_detail || {}, fc = b.fermentation_and_cask || {};
  const dist = DIST_KEYS.filter(([k]) => dd[k] !== undefined)
    .map(([k, l]) => kv(l, dd[k] == null ? np('b.' + b.id + '.distillation_detail.' + k, '') : fld('b.' + b.id + '.distillation_detail.' + k, dd[k]))).join('');
  const ferm = FERM_KEYS.filter(([k]) => fc[k] !== undefined)
    .map(([k, l]) => kv(l, fc[k] == null ? np('b.' + b.id + '.fermentation_and_cask.' + k, '') : fld('b.' + b.id + '.fermentation_and_cask.' + k, fc[k]))).join('');
  return sec('production', 'PRODUCTION', 'brand.production', `
    ${p.method ? kv('labels.method', fld('b.' + b.id + '.production.method', p.method)) : ''}
    ${p.ageing ? kv('labels.age', fld('b.' + b.id + '.production.ageing', p.ageing)) : ''}
    ${p.defining_step ? kv('labels.note', fld('b.' + b.id + '.production.defining_step', p.defining_step)) : ''}
    <div class="subsec-label">${esc(u('brand.distillation'))}</div>
    ${dist}
    ${npList(dd.not_published, 'b.' + b.id + '.distillation_detail.not_published')}
    ${sourcesBlock(dd.sources, b.id)}
    <div class="subsec-label">${esc(u('brand.fermentation'))}</div>
    ${ferm}
    ${npList(fc.not_published, 'b.' + b.id + '.fermentation_and_cask.not_published')}
    ${sourcesBlock(fc.sources, b.id)}`);
}

const PAIRLABEL = {
  fruit: ['ผลไม้', 'Fruit'], botanicals_herbs: ['สมุนไพร/พฤกษชาติ', 'Herbs'],
  spices: ['เครื่องเทศ', 'Spices'], sweet_syrups: ['ของหวาน/น้ำเชื่อม', 'Sweet'],
  bitters: ['บิทเทอร์ส', 'Bitters'], other_spirits: ['เหล้าอื่น', 'Other spirits'],
  mixers: ['มิกเซอร์', 'Mixers']
};
const CONF = {
  verified: ['ยืนยันจากแหล่งอ้างอิง', 'verified'], partial: ['ข้อมูลบางส่วน', 'partial'],
  unverified: ['ไม่พบแหล่งอ้างอิง', 'unverified'], practice: ['จากประสบการณ์บาร์', 'practice'],
  mixed: ['ผสมทั้งสองแบบ', 'mixed'], inferred: ['อนุมานจากโน้ตชิม', 'inferred'],
  none: ['ไม่มี', 'none'], 'agent-written Thai': ['เอเจนต์เขียนเป็นไทย', 'agent-written Thai']
};
const confTH = c => (CONF[c] ? CONF[c][isTH() ? 0 : 1] : c);

const HAS_TH = (x) => /[\u0E00-\u0E7F]/.test(String(x == null ? '' : x));
/* a per-bottle overlay value that is still Latin (e.g. "Build") must not beat the global
   method/glass map: prefer the value that actually carries Thai */
function thOr(tv, fallback) { return HAS_TH(tv) ? tv : (fallback || ''); }
function biText(th, en, cls = '') {
  if (!th) return `<span class="bi en-fallback ${cls}"><span class="en">${esc(en)}</span></span>`;
  return `<span class="bi ${cls}"><span class="th">${esc(th)}</span><span class="en">${esc(en)}</span></span>`;
}
function drinkBlock(b, c, i, base) {
  const nm = S.th.drinks[c.name];
  const mth = S.th.methods[c.method];
  const gth = S.th.glasses[c.glass];
  return `<div class="drink">
    <h4>${drinkLink(c.name, "dl")}</h4>
    
    <div class="ratio">${biText(ratioTH(c.ratio), c.ratio)}</div>
    <div class="line"><b>${esc(u('labels.method'))}</b>${biText(thOr(S.th.fields[base + '.method'], mth), c.method)}</div>
    ${c.glass ? `<div class="line"><b>${esc(u('labels.glass'))}</b>${biText(thOr(S.th.fields[base + '.glass'], gth), c.glass)}</div>` : ''}
    ${c.adjustment ? `<div class="adj"><b style="display:block;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-bottom:2px">${esc(u('labels.adjust'))}</b>${fld(base + '.adjustment', c.adjustment, 'span')}</div>` : ''}
    ${c.source && /^https?:/.test(c.source) ? `<div class="src"><a href="${esc(c.source)}" target="_blank" rel="noopener">${esc(c.source.replace(/^https?:\/\//, '').slice(0, 52))}</a></div>` : ''}
  </div>`;
}

const YEAR_TH = { Today: 'วันนี้', Prohibition: 'ยุคห้ามสุรา (สหรัฐ)', 'Earlier generations': 'รุ่นปู่ย่าตายาย', Recent: 'ช่วงหลัง' };
function brandHistory(b) {
  const h = b.history || {};
  const tl = (b.history_timeline || []).map((e, i) => `
    <div class="kv"><div class="k">${esc(isTH() ? (S.th.fields['b.' + b.id + '.history_timeline[' + i + '].year'] || (YEAR_TH[e.year] || e.year)) : e.year)}</div><div class="v">${fld('b.' + b.id + '.history_timeline[' + i + '].event', e.event)}</div></div>`).join('');
  return sec('history', 'HISTORY', 'brand.history', `
    ${h.founded_by ? kv('labels.foundedBy', fld('b.' + b.id + '.history.founded_by', h.founded_by)) : ''}
    ${h.year ? kv('labels.year', fld('b.' + b.id + '.history.year', h.year)) : ''}
    ${h.place ? kv('labels.place', fld('b.' + b.id + '.history.place', h.place)) : ''}
    ${h.why ? kv('labels.whyFounded', fld('b.' + b.id + '.history.why', h.why)) : ''}
    <div class="subsec-label">${esc(u('brand.timeline'))}</div>${tl}`);
}

function brandRivals(b) {
  const rows = (b.category_comparison || []).map((r, i) => {
    const other = brandById(r.vs);
    const nm = other ? other.name : r.vs;
    return `<div class="rival">
      <h4>vs ${esc(nm)}</h4>
      <div class="row"><span>${esc(u('labels.shared'))}</span><div>${fld('b.' + b.id + '.category_comparison[' + i + '].shared', r.shared, 'span')}</div></div>
      <div class="row"><span>${esc(u('labels.different'))}</span><div>${fld('b.' + b.id + '.category_comparison[' + i + '].different', r.different, 'span')}</div></div>
      <div class="row"><span>${esc(u('labels.substitute'))}</span><div>${fld('b.' + b.id + '.category_comparison[' + i + '].substitute', r.substitute, 'span')}</div></div>
      ${r.note ? `<div class="row"><span>${esc(u('labels.note'))}</span><div>${fld('b.' + b.id + '.category_comparison[' + i + '].note', r.note, 'span')}</div></div>` : ''}
    </div>`;
  }).join('');
  return sec('rivals', 'RIVALS', 'brand.rivals', rows);
}

function brandExpressions(b) {
  const rows = (b.all_expressions || []).map((e, i) => `
    <div class="expr">
      <h4>${fld('b.' + b.id + '.all_expressions[' + i + '].name', e.name, 'span')}</h4>
      <div class="meta">${esc(e.abv || '')}${e.age ? ' · ' + fld('b.' + b.id + '.all_expressions[' + i + '].age', e.age, 'span', '') : ''}</div>
      ${e.production_difference ? `<div class="f"><span class="lbl">${esc(u('labels.prodDiff'))}</span>${fld('b.' + b.id + '.all_expressions[' + i + '].production_difference', e.production_difference, 'span')}</div>` : ''}
      ${e.taste_difference ? `<div class="f"><span class="lbl">${esc(u('labels.tasteDiff'))}</span>${fld('b.' + b.id + '.all_expressions[' + i + '].taste_difference', e.taste_difference, 'span')}</div>` : ''}
      ${e.when_to_use ? `<div class="f"><span class="lbl">${esc(u('labels.when'))}</span>${fld('b.' + b.id + '.all_expressions[' + i + '].when_to_use', e.when_to_use, 'span')}</div>` : ''}
      ${e.thai_availability ? `<div class="f"><span class="lbl">${esc(u('brand.availability'))}</span>${fld('b.' + b.id + '.all_expressions[' + i + '].thai_availability', e.thai_availability, 'span')}</div>` : ''}
    </div>`).join('');
  return sec('expressions', 'EXPRESSIONS', 'brand.expressions', rows);
}

function brandCocktails(b) {
  ensureDrinks().then(() => { const e = document.getElementById('statDrinks'); if (e && DR.idx) e.textContent = Object.keys(DR.idx).length; }).catch(() => { });
  const rows = (b.cocktails || []).map((c, i) => drinkBlock(b, c, i, 'b.' + b.id + '.cocktails[' + i + ']')).join('');
  return sec('cocktails', 'COCKTAILS', 'brand.cocktails', rows);
}

function brandRecipes(b) {
  const rows = (b.must_know_recipes || []).map((c, i) => {
    const nm = S.th.drinks[c.name];
    return `<div class="drink">
      <h4>${drinkLink(c.name, "dl")}</h4>
      <div class="ratio">${biText(ratioTH(c.ratio), c.ratio)}</div>
      <div class="line"><b>${esc(u('labels.method'))}</b>${biText(thOr(S.th.fields['b.' + b.id + '.must_know_recipes[' + i + '].method'], S.th.methods[c.method]), c.method)}</div>
      ${c.why ? `<div class="line"><b>${esc(u('labels.why'))}</b>${fld('b.' + b.id + '.must_know_recipes[' + i + '].why', c.why, 'span')}</div>` : ''}
      ${c.beginner_mistake ? `<div class="line"><b>${esc(u('labels.mistake'))}</b>${fld('b.' + b.id + '.must_know_recipes[' + i + '].beginner_mistake', c.beginner_mistake, 'span')}</div>` : ''}
    </div>`;
  }).join('');
  return sec('recipes', 'RECIPES', 'brand.recipes', rows);
}

function brandPairing(b) {
  const fp = b.food_pairing || {}, pr = b.pairings || {};
  const est = pr.established || {}, prac = pr.practice || {};
  const chipsFor = (obj, prefix, base) => Object.keys(PAIRLABEL).map(k => {
    const arr = obj[k] || [];
    if (!arr.length) return '';
    const items = arr.map((x, i) => {
      const path = base + '.' + prefix + '.' + k + '[' + i + ']';
      return biText(S.th.fields[path] || ingTH(x), x);
    }).join(' · ');
    return `<div class="kv"><div class="k">${esc(isTH() ? PAIRLABEL[k][0] : PAIRLABEL[k][1])}</div><div class="v">${items}</div></div>`;
  }).join('');
  return sec('pairing', 'PAIRING', 'brand.pairing', `
    ${(fp.works_with || []).length ? `<div class="subsec-label">${esc(u('labels.worksWith'))}</div>
      ${list(fp.works_with.map((x, i) => fld('b.' + b.id + '.food_pairing.works_with[' + i + ']', x, 'span', '')), 'clean ok')}` : ''}
    ${(fp.avoid || []).length ? `<div class="subsec-label">${esc(u('labels.avoid'))}</div>
      ${list(fp.avoid.map((x, i) => fld('b.' + b.id + '.food_pairing.avoid[' + i + ']', x, 'span', '')), 'clean avoid')}` : ''}
    <div class="subsec-label">${esc(u('brand.pairingSpirits'))}</div>
    <div class="subsec-label" style="color:var(--muted)">${esc(u('labels.established'))}</div>
    ${chipsFor(est, 'established', 'b.' + b.id + '.pairings')}
    <div class="subsec-label" style="color:var(--muted)">${esc(u('labels.practice'))}</div>
    ${chipsFor(prac, 'practice', 'b.' + b.id + '.pairings')}
    ${(pr.avoid || []).length ? `<div class="subsec-label">${esc(u('labels.avoid'))}</div>
      ${list(pr.avoid.map((x, i) => fld('b.' + b.id + '.pairings.avoid[' + i + ']', x, 'span', '')), 'clean avoid')}` : ''}
    ${pr.note ? `<div class="bar-note">${fld('b.' + b.id + '.pairings.note', pr.note, 'span')}</div>` : ''}`);
}

function brandGlossary(b) {
  const rows = (b.label_glossary || []).map((g, i) => `
    <dt>${fld('b.' + b.id + '.label_glossary[' + i + '].term', g.term, 'span')}</dt>
    <dd>${fld('b.' + b.id + '.label_glossary[' + i + '].meaning', g.meaning, 'span')}</dd>`).join('');
  return sec('glossary', 'LABELS', 'brand.glossary', `<dl class="gloss">${rows}</dl>`);
}

function brandSelection(b) {
  const g = b.selection_guide || {};
  const blk = (arr, key, cls) => (arr || []).length
    ? `${list(arr.map((x, i) => fld('b.' + b.id + '.selection_guide.' + key + '[' + i + ']', x, 'span', '')), cls)}` : '';
  return sec('selection', 'BUYING', 'brand.selection', `
    <div class="subsec-label">${esc(u('labels.labelChecks'))}</div>${blk(g.label_checks, 'label_checks')}
    <div class="subsec-label">${esc(u('labels.goodVsBad'))}</div>${blk(g.good_vs_mediocre, 'good_vs_mediocre', 'clean ok')}
    <div class="subsec-label">${esc(u('labels.misconceptions'))}</div>${blk(g.misconceptions, 'misconceptions', 'clean avoid')}
    ${g.bar_value ? `<div class="subsec-label">${esc(u('labels.barValue'))}</div>
      <div class="note-block">${fld('b.' + b.id + '.selection_guide.bar_value', g.bar_value, 'p', 'f')}</div>` : ''}`);
}

function brandExtras(b) {
  const av = b.thai_availability || {};
  const conf = b.confidence || {};
  const CONF_LB = {
    abv: 'ดีกรี', production: 'การผลิต', tasting: 'การชิม', pairings: 'การจับคู่',
    history: 'ประวัติ', distillation: 'การกลั่น', fermentation_cask: 'การหมักและถัง',
    tasting_deep: 'การชิมละเอียด', comparison: 'การเทียบ', recipes: 'สูตร',
    food: 'อาหาร', glossary: 'คำศัพท์บนฉลาก',
    agave: 'อากาเว', ageing: 'การบ่ม', nom: 'เลข NOM', distillery: 'โรงกลั่น',
    cooking: 'วิธีอบอากาเว', expressions: 'รุ่นที่ผลิต', water: 'น้ำ', rice: 'ข้าว',
    yeast: 'ยีสต์', polish: 'การขัดข้าว', grades: 'เกรด', region: 'แหล่งผลิต',
    distillation: 'การกลั่น', fermentation_cask: 'การหมักและถัง',
    base: 'วัตถุดิบหลัก', filtration: 'การกรอง', source: 'ที่มา', bottling: 'การบรรจุ',
    blend: 'การเบลนด์', ageing_note: 'หมายเหตุการบ่ม',
    village: 'หมู่บ้าน', mezcalero: 'เมซกัลเลโร', agave_species: 'พันธุ์อากาเว',
    roast: 'การอบ', milling: 'การบด', still: 'หม้อกลั่น', proof: 'ดีกรี',
    batch: 'ล็อตผลิต', water_source: 'แหล่งน้ำ'
  };
  const confRows = Object.keys(conf).map(k => `<div>${esc(isTH() ? (CONF_LB[k] || k) : k)}: <span style="color:var(--gold-2)">${esc(confTH(conf[k]))}</span></div>`).join('');
  return sec('extras', 'MORE', 'brand.availability', `
    ${av.note ? fld('b.' + b.id + '.thai_availability.note', av.note, 'p', 'f') : ''}
    ${av.verified_listing ? `<div class="src-list">${/^https?:/i.test(av.verified_listing) ? `<a href="${esc(av.verified_listing)}" target="_blank" rel="noopener">${esc(av.verified_listing)}</a>` : fld('b.' + b.id + '.thai_availability.verified_listing', av.verified_listing, 'span')}</div>` : ''}
    ${b.images && b.images.note ? `<div class="bar-note">${fld('b.' + b.id + '.images.note', b.images.note, 'span')}</div>` : ''}
    <details><summary>${esc(u('common.confidence'))}</summary><div class="dbody src-list">${confRows}</div></details>
    ${sourcesBlock(b.sources, b.id)}`);
}

function viewBrand(id) {
  const b = brandById(id);
  if (!b) return `<div class="empty">${esc(u('search.none'))}</div>`;
  /* The disclosure appears only on a bottle whose two languages are both finished, and it names
     the direction the translation actually went. A bottle with no i18n_source is still mixed, so
     it says nothing rather than claiming something untrue. */
  const deepNote = b.i18n_source
    ? `<div class="bar-note" style="margin:10px 0 0">${esc(b.i18n_source === 'en'
      ? g2('\u0e42\u0e19\u0e49\u0e15\u0e40\u0e0a\u0e34\u0e07\u0e25\u0e36\u0e01\u0e02\u0e2d\u0e07\u0e02\u0e27\u0e14\u0e19\u0e35\u0e49 \u0e41\u0e1b\u0e25\u0e08\u0e32\u0e01\u0e15\u0e49\u0e19\u0e09\u0e1a\u0e31\u0e1a\u0e20\u0e32\u0e29\u0e32\u0e2d\u0e31\u0e07\u0e01\u0e24\u0e29', 'The deep notes on this page are the English source text.')
      : g2('\u0e42\u0e19\u0e49\u0e15\u0e40\u0e0a\u0e34\u0e07\u0e25\u0e36\u0e01\u0e02\u0e2d\u0e07\u0e02\u0e27\u0e14\u0e19\u0e35\u0e49 \u0e40\u0e02\u0e35\u0e22\u0e19\u0e02\u0e36\u0e49\u0e19\u0e40\u0e1b\u0e47\u0e19\u0e20\u0e32\u0e29\u0e32\u0e44\u0e17\u0e22', 'The deep notes on this page (history, distillation, tasting) are translated from the Thai source.'))}</div>`
    : '';
  return brandHero(b)
    + deepNote
    + sec('script', 'SCRIPT', 'brand.guest', brandScript(b))
    + brandIntensity(b)
    + brandTasting(b)
    + brandProduction(b)
    + brandHistory(b)
    + brandRivals(b)
    + brandExpressions(b)
    + brandCocktails(b)
    + brandRecipes(b)
    + brandPairing(b)
    + brandGlossary(b)
    + brandSelection(b)
    + brandExtras(b);
}
