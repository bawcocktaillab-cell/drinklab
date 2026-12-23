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
  mixer: { dir: 'sweet', strength: 'medium', count: 2 },
  built: false,
  mixerHash: '',
  mixerResults: null,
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

  'home.eyebrow': ['RUM · คลังความรู้', 'RUM · KNOWLEDGE BASE'],
  'home.title': ['รู้จักรัมให้ลึก<br>ถึงก้นขวด', 'Know rum<br>to the bottom of the bottle'],
  'home.lead': ['ขวดที่คุณเจอบ่อยที่สุดในไทย จัดกลุ่มตามสไตล์การผลิต พร้อมประวัติ การกลั่น การชิม ค็อกเทลที่ใช้จริง และประโยคที่พูดกับแขกได้ทันที',
                'The bottles you meet most often in Thailand, grouped by how they are made: history, distillation, tasting, the cocktails that use them, and the words to say to a guest.'],
  'home.statBrands': ['แบรนด์', 'brands'],
  'home.statDrinks': ['ค็อกเทล', 'cocktails'],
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
  'regions.k.pot_still': ['หม้อกลั่น (pot still)', 'Pot still'],
  'regions.k.column_still': ['คอลัมน์กลั่น (column still)', 'Column still'],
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
  'labels.finishing': ['ถัง finishing', 'Finishing cask'],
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

  'mixer.taste': ['อยากได้รสแนวไหน', 'Which direction'],
  'mixer.strength': ['แรงแค่ไหน', 'How strong'],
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
function biU(k, cls = '') {
  const v = UI[k] || [k, k];
  return `<span class="bi ${cls}"><span class="th">${v[0]}</span><span class="en">${esc(v[1])}</span></span>`;
}

/* ---------------- translated data field ---------------- */
function fld(path, en, tag = 'div', cls = 'f') {
  const t = S.th.fields[path];
  if (!t) return `<${tag} class="bi en-fallback ${cls}"><span class="en">${esc(en)}</span></${tag}>`;
  return `<${tag} class="bi ${cls}"><span class="th">${esc(t)}</span><span class="en">${esc(en)}</span></${tag}>`;
}
function np(path, en) {                       // not-published aware text
  if (en == null || en === '') return `<span class="np">— ${esc(u('common.notPublished'))}</span>`;
  return fld(path, en, 'span', '');
}

/* ---------------- ingredient lexicon for Thai ratios ---------------- */
const LEX = {
  'sugar syrup': 'น้ำเชื่อม', 'rich syrup': 'น้ำเชื่อมเข้มข้น', 'simple syrup': 'น้ำเชื่อม',
  'demerara syrup': 'น้ำเชื่อมดีเมอรารา', 'cane sugar': 'น้ำตาลอ้อย', 'palm sugar': 'น้ำตาลปี๊บ',
  'sugar': 'น้ำตาล', 'honey': 'น้ำผึ้ง', 'maple': 'น้ำเชื่อมเมเปิล', 'grenadine': 'เกรนาดีน',
  'orgeat': 'ออร์เจียต', 'maraschino': 'มาราสคีโน', 'curaçao': 'กูราโซ', 'curacao': 'กูราโซ',
  'triple sec': 'ทริปเปิลเซก', 'apricot liqueur': 'ลิเคียวแอปริคอต', 'peach schnapps': 'พีชชแนปส์',
  'coffee liqueur': 'ลิเคียวคอฟฟี่', 'green chartreuse': 'ชาร์ทรูสเขียว', 'chartreuse': 'ชาร์ทรูส',
  'campari': 'คัมปารี', 'dry vermouth': 'เวอร์มุตแห้ง', 'sweet vermouth': 'เวอร์มุตหวาน',
  'bianco vermouth': 'เวอร์มุตเบียงโก', 'vermouth': 'เวอร์มุต', 'bitters': 'บิตเทอร์ส',
  'angostura': 'แองโกสตูรา', 'allspice dram': 'ออลสไปซ์แดรม', 'falernum': 'ฟาเลอร์นัม',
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
  'floated': 'ลอยหน้า', 'rinse': 'ล้างแก้ว', 'to taste': 'ตามชอบ', 'optional': 'ไม่บังคับ'
};
const LEX_KEYS = Object.keys(LEX).sort((a, b) => b.length - a.length);
const UNITS = {
  ml: 'มล.', tsp: 'ชช.', tbsp: 'ชซ.', dash: 'แดช', dashes: 'แดช', drop: 'หยด', drops: 'หยด',
  oz: 'ออนซ์', part: 'ส่วน', parts: 'ส่วน', sprig: 'ยอด', sprigs: 'ยอด', wedge: 'ชิ้น',
  peel: 'ผิว', slice: 'แว่น', cup: 'ถ้วย'
};
function ingTH(txt) {
  let out = txt;
  for (const k of LEX_KEYS) {
    const re = new RegExp('\\b' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'gi');
    out = out.replace(re, LEX[k]);
  }
  return out;
}
function ratioTH(ratio) {
  if (!ratio) return '';
  return String(ratio).split(/,\s*/).map(part => {
    const m = part.match(/^\s*([\d.]+)\s*(ml|tsp|tbsp|dashes|dash|drops?|parts?|oz|sprigs?|wedge|slice|peel|cup)?\s*(.*)$/i);
    if (!m) return ingTH(part.trim());
    const qty = m[1], unit = (m[2] || '').toLowerCase(), rest = m[3].trim();
    const un = UNITS[unit] || unit;
    const name = ingTH(rest);
    return (name + ' ' + qty + ' ' + un).trim();
  }).join(' · ');
}

/* ---------------- components ---------------- */
const DIMS = ['sweet', 'sour', 'bitter', 'smoky', 'spicy', 'floral', 'fruity', 'woody', 'earthy', 'alcohol_heat'];
const COUNTRY = {
  'Puerto Rico': 'เปอร์โตริโก', 'Cuba': 'คิวบา', 'Barbados': 'บาร์เบโดส', 'Jamaica': 'จาเมกา',
  'Venezuela': 'เวเนซุเอลา', 'Guatemala': 'กัวเตมาลา', 'Thailand': 'ไทย',
  'Caribbean blend': 'คาริบเบียน (ผสม)', 'Produced for Pernod Ricard': 'ผลิตให้เปอร์โนด์ ริคาร์'
};
const countryTH = c => COUNTRY[c] || c;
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
  Object.assign(S.th.fields, th.fields || {});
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
   data. Bump BUILD with the asset version on every ship. */
const BUILD = "12q";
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
  const mono = `<div class="mono">${esc(initials(b.name))}<small>${esc(b.style_family ? b.style_family.split(' ')[0].toUpperCase() : 'RUM')}</small></div>`;
  return `<div class="shelf ${big ? 'big' : ''}">${mono}${url
    ? `<img src="${esc(url)}" alt="${esc(b.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}</div>`;
}

function bars(b) {
  const s = b.intensity_scores || {};
  const rows = DIMS.map(d => {
    const v = Math.max(0, Math.min(5, Number(s[d] || 0)));
    const dots = [1, 2, 3, 4, 5].map(i => `<i class="${i <= v ? 'on' : ''}"></i>`).join('');
    return `<div class="bar"><span class="bl">${esc(u('intensity.' + d))}${isTH() ? `<em>${d.replace('_', ' ')}</em>` : ''}</span><span class="track">${dots}</span><b>${v}</b></div>`;
  }).join('');
  const note = s.basis ? `<div class="bar-note">${fld('b.' + b.id + '.intensity_scores.basis', s.basis, 'span')}</div>` : '';
  return `<div class="bars">${rows}</div>${note}`;
}

function sec(id, labelEn, titleKey, body) {
  return `<section class="sec" id="s-${id}">
  <div class="sec-head"><span class="sec-label">${esc(labelEn)}</span><h2>${biU(titleKey)}</h2>
  <button class="en-chip" type="button" data-toggle-en aria-label="English">EN</button></div>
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
function groupIdxFor(b) {
  const gs = regionGroups();
  for (let i = 0; i < gs.length; i++) if (gs[i].name.indexOf(b.rum_group || '') === 0) return i;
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
    <button type="button" class="chip gold installbtn" id="installbtn">${esc(u('home.install'))}</button>
  </div>
  <div class="sec-head" id="shelfTop" style="margin-top:6px"><span class="sec-label">THE SHELF</span><h2>${biU('home.allRums')}</h2></div>
  ${blocks}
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
      <h3>${esc(b.name)}</h3>
      ${t ? `<div class="th-name">${esc(t)}</div>` : ''}
      <div class="meta"><b>${esc(abvMain(b))}</b> · ${esc(isTH() ? countryTH(shortCountry(b.country)) : shortCountry(b.country))}</div>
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
      <div class="sec-head"><span class="sec-label">REGION</span><h2>${groupLabel(gi, g)}</h2></div>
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
      <div class="eyebrow">TERROIR · ${r.groups.length}</div>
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

function npList(items) {
  if (!items || !items.length) return '';
  return `<div class="subsec-label">${esc(u('common.notPublished'))}</div>
    <div class="src-list">${items.map(i => esc(i)).join(' · ')}</div>`;
}
function sourcesBlock(list) {
  if (!list || !list.length) return '';
  const rows = list.map(s => `<div>${esc(s.publisher || '')} — <a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.url)}</a>${s.supports ? ' · ' + esc(s.supports) : ''}</div>`).join('');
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
        <span class="chip gold">${esc(abvMain(b))}</span>
        ${abvAlt(b) ? `<span class="chip">${esc(abvAlt(b))}</span>` : ''}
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
    <div class="sec-label">GUEST SCRIPT · ${esc(u('brand.guest'))}</div>
    <div style="font-size:17.5px;line-height:1.75;margin-top:8px">${esc(gs.thai || '')}</div>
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
  return sec('intensity', 'INTENSITY 0-5', 'brand.intensity', bars(b));
}

function brandTasting(b) {
  const t = b.tasting || {}, td = b.tasting_deep || {}, ht = td.how_to_taste || {};
  const deep = DEEP_KEYS.filter(([k]) => td[k] != null)
    .map(([k, l]) => kv(l, fld('b.' + b.id + '.tasting_deep.' + k, td[k]))).join('');
  const how = ['glass', 'temperature', 'water'].filter(k => ht[k])
    .map(k => `<div class="kv"><div class="k">${esc(k)}</div><div class="v">${fld('b.' + b.id + '.tasting_deep.how_to_taste.' + k, ht[k], 'span')}</div></div>`).join('');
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
    ${npList(dd.not_published)}
    ${sourcesBlock(dd.sources)}
    <div class="subsec-label">${esc(u('brand.fermentation'))}</div>
    ${ferm}
    ${npList(fc.not_published)}
    ${sourcesBlock(fc.sources)}`);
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
    ${nm ? `<div class="dth">${esc(nm)}</div>` : ''}
    <div class="ratio">${biText(ratioTH(c.ratio), c.ratio)}</div>
    <div class="line"><b>${esc(u('labels.method'))}</b>${biText(mth, c.method)}</div>
    ${c.glass ? `<div class="line"><b>${esc(u('labels.glass'))}</b>${biText(gth, c.glass)}</div>` : ''}
    ${c.adjustment ? `<div class="adj"><b style="display:block;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-bottom:2px">${esc(u('labels.adjust'))}</b>${fld(base + '.adjustment', c.adjustment, 'span')}</div>` : ''}
    ${c.source && /^https?:/.test(c.source) ? `<div class="src"><a href="${esc(c.source)}" target="_blank" rel="noopener">${esc(c.source.replace(/^https?:\/\//, '').slice(0, 52))}</a></div>` : ''}
  </div>`;
}

function brandHistory(b) {
  const h = b.history || {};
  const tl = (b.history_timeline || []).map((e, i) => `
    <div class="kv"><div class="k">${esc(e.year)}</div><div class="v">${fld('b.' + b.id + '.history_timeline[' + i + '].event', e.event)}</div></div>`).join('');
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
      <h4>${esc(e.name)}</h4>
      <div class="meta">${esc(e.abv || '')}${e.age ? ' · ' + esc(e.age) : ''}</div>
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
      <h4>${drinkLink(c.name, "dl")}</h4>${nm ? `<div class="dth">${esc(nm)}</div>` : ''}
      <div class="ratio">${biText(ratioTH(c.ratio), c.ratio)}</div>
      <div class="line"><b>${esc(u('labels.method'))}</b>${biText(S.th.methods[c.method], c.method)}</div>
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
    <dt>${esc(g.term)}</dt>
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
  const confRows = Object.keys(conf).map(k => `<div>${esc(k)}: <span style="color:var(--gold-2)">${esc(confTH(conf[k]))}</span></div>`).join('');
  return sec('extras', 'MORE', 'brand.availability', `
    ${av.note ? fld('b.' + b.id + '.thai_availability.note', av.note, 'p', 'f') : ''}
    ${av.verified_listing ? `<div class="src-list"><a href="${esc(av.verified_listing)}" target="_blank" rel="noopener">${esc(av.verified_listing)}</a></div>` : ''}
    ${b.images && b.images.note ? `<div class="bar-note">${fld('b.' + b.id + '.images.note', b.images.note, 'span')}</div>` : ''}
    <details><summary>${esc(u('common.confidence'))}</summary><div class="dbody src-list">${confRows}</div></details>
    ${sourcesBlock(b.sources)}`);
}

function viewBrand(id) {
  const b = brandById(id);
  if (!b) return `<div class="empty">${esc(u('search.none'))}</div>`;
  return brandHero(b)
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

/* ---------------- views: compare ---------------- */
const CMP_NUM = ['sweet_0_5', 'funk_0_5', 'smoke_0_5', 'oak_0_5', 'heat_0_5'];
function cmpRowIdx() {
  const m = new Map();
  const src = (S.cmp && S.cmp.rows) || (S.en.category_comparison_table && S.en.category_comparison_table.rows) || [];
  src.forEach((r, i) => m.set(r.brand, i));
  return m;
}
function cmpTable(rows, ri) {
  const t = S.cmp || S.en.category_comparison_table, cols = t.columns;
  const head = cols.map(c => `<th>${esc(u('compare.col.' + c))}</th>`).join('');
  const body = rows.map(r => {
    const i = ri.get(r.brand);
    const cells = cols.map(c => {
      if (c === 'brand') {
        const b = brandById(ROW_BRAND[r.brand] || '');
        return `<th scope="row">${b ? `<a href="#/brand/${esc(b.id)}">${esc(r.brand)}</a>` : esc(r.brand)}</th>`;
      }
      if (c === 'abv') {
        const bid = ROW_BRAND[r.brand];
        const th = bid && ABV_TH[bid];
        if (th && isTH()) {
          return `<td class="abvcell"><b>${esc(th)}</b> <span class="abvth">ไทย</span><br><span class="abveu">${esc(r[c])}</span></td>`;
        }
        return `<td class="abvcell">${esc(r[c])}</td>`;
      }
      if (CMP_NUM.indexOf(c) >= 0) {
        const v = Number(r[c] || 0);
        const dots = [1, 2, 3, 4, 5].map(n => `<i class="${n <= v ? 'on' + (v >= 4 ? ' hi' : '') : ''}"></i>`).join('');
        return `<td class="num"><span class="dots">${dots}</span><b>${v}</b></td>`;
      }
      return `<td>${fld('t.rows[' + i + '].' + c, r[c], 'span', '')}</td>`;
    }).join('');
    return `<tr>${cells}</tr>`;
  }).join('');
  return `<div class="tablewrap"><table class="cmp"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function viewCompare() {
  const d = S.en, t = S.cmp, g = d.category_selection_guide;
  if (!t || !t.rows) return `<div class="empty">—</div>`;
  const ri = cmpRowIdx();
  const gs = regionGroups();
  const gOf = r => {
    for (let i = 0; i < gs.length; i++) if (gs[i].name.indexOf(r.group || '') === 0) return i;
    return -1;
  };
  const sections = gs.map((grp, gi) => {
    const rows = t.rows.filter(r => gOf(r) === gi);
    if (!rows.length) return '';
    return `<section class="sec" id="c-${esc(grp.id)}">
      <div class="sec-head"><span class="sec-label">${rows.length} RUMS</span><h2>${groupLabel(gi, grp)}</h2></div>
      ${cmpTable(rows, ri)}
    </section>`;
  }).join('');
  const toggle = `<button type="button" class="chip gold cmptoggle" data-toggle-all>${esc(S.cmpAll ? u('compare.allHide') : u('compare.all'))} · ${t.rows.length}</button>`;
  const all = S.cmpAll ? `<section class="sec" id="cmpall">
      <div class="sec-head"><span class="sec-label">ALL ${t.rows.length}</span><h2>${biU('compare.all')}</h2></div>
      ${cmpTable(t.rows, ri)}
      <div class="scrollhint">↔ ${esc(u('compare.scrollHint'))}</div>
    </section>` : '';
  const notes = Object.keys(t.column_notes).map(k => `<div class="kv"><div class="k">${esc(k.replace('_0_5', ''))}</div><div class="v" style="font-size:14px">${fld('t.column_notes.' + k, t.column_notes[k], 'span')}</div></div>`).join('');
  const gl = (arr, key, cls) => (arr || []).length ? list(arr.map((x, i) => fld('c.category_selection_guide.' + key + '[' + i + ']', x, 'span', '')), cls) : '';
  return `<div class="hero" style="padding:22px 0 6px">
      <div class="eyebrow">COMPARE · ${esc(d.brands.length)} RUMS</div>
      <h1 style="font-size:30px">${biU('compare.title')}</h1>
      <p>${esc(u('compare.lead'))}</p>
      <div class="heroacts" style="margin-top:14px">${toggle}</div>
    </div>
    ${sections}
    ${all}
    ${sec('howto', 'HOW TO READ', 'compare.howToRead', fld('t.how_to_read', t.how_to_read, 'p', 'f lead') + `<div class="subsec-label">${esc(u('compare.colNotes'))}</div>` + notes)}
    ${sec('catguide', 'BUYING', 'compare.selGuide', `
      <div class="subsec-label">${esc(u('labels.labelChecks'))}</div>${gl(g.label_checks, 'label_checks')}
      <div class="subsec-label">${esc(u('labels.goodVsBad'))}</div>${gl(g.good_vs_mediocre, 'good_vs_mediocre', 'clean ok')}
      <div class="subsec-label">${esc(u('labels.misconceptions'))}</div>${gl(g.misconceptions, 'misconceptions', 'clean avoid')}
      ${g.small_bar_value ? `<div class="note-block">${fld('c.category_selection_guide.small_bar_value', g.small_bar_value, 'p', 'f')}</div>` : ''}
      ${g.which_to_drop_first ? `<div class="note-block">${fld('c.category_selection_guide.which_to_drop_first', g.which_to_drop_first, 'p', 'f')}</div>` : ''}`)}`;
}

/* ---------------- mixer engine ---------------- */
/* ---------------- mixer engine ---------------- */
const FEAT = {
  sweet: ['syrup', 'sugar', 'grenadine', 'orgeat', 'honey', 'liqueur', 'coconut cream', 'cola', 'tonic', 'maple', 'falernum', 'curaçao', 'curacao', 'cordial', 'condensed milk', 'peach', 'apricot', 'maraschino', 'schnapps', 'chartreuse', 'demerara'],
  sour: ['lime', 'lemon', 'grapefruit', 'tamarind', 'cranberry', 'passion', 'juice'],
  bitter: ['bitters', 'campari', 'tonic', 'angostura', 'vermouth', 'chinato'],
  smoky: ['mezcal', 'smoked', 'charred', 'toasted', 'roasted', 'peat'],
  spicy: ['ginger', 'chilli', 'cinnamon', 'clove', 'allspice', 'nutmeg', 'kaffir', 'lemongrass', 'pepper', 'sriracha'],
  fruity: ['pineapple', 'passion', 'orange', 'mango', 'banana', 'coconut', 'cranberry', 'peach', 'apricot', 'grapefruit', 'tamarind', 'berry', 'juice', 'apple', 'guava', 'cherry']
};
const SPIRIT_WORDS = ['rum', 'carta blanca', 'havana', 'appleton', 'eclipse', 'reserva', 'zacapa', 'wray', 'chalong', 'sangsom', 'phraya', 'malibu', 'captain morgan', 'martinique', 'overproof', 'blackstrap', 'navy', 'rhum', 'vodka'];
const DIRS = ['sweet', 'sour', 'bitter', 'smoky', 'spicy', 'fruity', 'spirit'];
const UNITML = { ml: 1, tsp: 5, tbsp: 15, dash: 1, dashes: 1, drop: 0.5, drops: 0.5, part: 30, parts: 30, oz: 30, sprig: 0, sprigs: 0, wedge: 0, slice: 0, peel: 0, cup: 240 };

function parseParts(ratio) {
  const partsStyle = !/\bml\b/i.test(ratio);
  return ratio.split(/,\s*/).map(raw => {
    const m = raw.match(/^\s*([\d.]+)\s*(ml|tsp|tbsp|dashes|dash|drops?|parts?|oz|sprigs?|wedge|slice|peel|cup)?\s*(.*)$/i);
    if (!m) return { ml: 0, name: raw.trim().toLowerCase(), raw };
    const q = parseFloat(m[1]) || 0;
    const unit = (m[2] || (partsStyle ? 'part' : 'ml')).toLowerCase();
    return { ml: q * (UNITML[unit] === undefined ? 1 : UNITML[unit]), name: (m[3] || '').trim().toLowerCase(), raw };
  });
}
function brandAbv(b) { const n = parseFloat(String(b.abv).replace(',', '.')); return isFinite(n) ? n : 40; }

function analyse(b, c) {
  const parts = parseParts(c.ratio);
  const total = parts.reduce((a, p) => a + p.ml, 0) || 1;
  const spiritMl = parts.filter(p => SPIRIT_WORDS.some(w => p.name.includes(w))).reduce((a, p) => a + p.ml, 0);
  const spirit = spiritMl || Math.max.apply(null, parts.map(p => p.ml).concat([0]));
  const f = { sweet: 0, sour: 0, bitter: 0, smoky: 0, spicy: 0, fruity: 0 };
  const share = { sweet: 0, sour: 0, bitter: 0, smoky: 0, spicy: 0, fruity: 0 };
  const hits = {};
  Object.keys(FEAT).forEach(k => {
    let ml = 0; const found = [];
    parts.forEach(p => {
      if (FEAT[k].some(w => p.name.includes(w))) { ml += p.ml; found.push(p.name); }
    });
    f[k] = Math.min(1, ml / total * 1.35);
    share[k] = ml / total;
    hits[k] = found;
  });
  const dil = /shake/i.test(c.method) ? 1.22 : /stir/i.test(c.method) ? 1.18 : /blend/i.test(c.method) ? 1.25 : /build/i.test(c.method) ? 1.06 : 1.1;
  const abv = brandAbv(b) * spirit / (total * dil);
  const spiritShare = spirit / total;
  return { parts, total, f, share, hits, abv, spiritShare };
}
function pairingHit(b, a) {
  const lists = [];
  const pr = b.pairings || {};
  ['established', 'practice'].forEach(sec2 => {
    const o = pr[sec2] || {};
    Object.keys(o).forEach(k => (o[k] || []).forEach(x => lists.push(String(x).toLowerCase())));
  });
  const names = a.parts.map(p => p.name).join(' ');
  return lists.filter(x => x.length > 3 && names.includes(x.slice(0, 6))).slice(0, 2);
}
function scoreDrink(b, c, dir, strength) {
  const s = b.intensity_scores || {};
  const a = analyse(b, c);
  let rumPart, mixPart, dimUsed;
  if (dir === 'spirit') {
    rumPart = ((Number(s.alcohol_heat || 0) + Number(s.woody || 0)) / 10);
    mixPart = Math.min(1, Math.max(0, (a.spiritShare - 0.5) * 2.2));
    dimUsed = 'alcohol_heat';
  } else {
    rumPart = Number(s[dir] || 0) / 5;
    mixPart = a.f[dir] || 0;
    dimUsed = dir;
  }
  const pair = pairingHit(b, a);
  const dirScore = Math.min(1, 0.44 * rumPart + 0.46 * mixPart + (pair.length ? 0.12 : 0));
  const target = strength === 'light' ? 9 : strength === 'medium' ? 17 : 27;
  const strScore = Math.max(0, 1 - Math.abs(a.abv - target) / 11);
  const total = 0.62 * dirScore + 0.38 * strScore;
  return { b, c, a, total, dirScore, strScore, rumPart, mixPart, dimUsed, pair, mixShare: (dir === 'spirit' ? 0 : (a.share[dir] || 0)) };
}
function generate() {
  const dir = S.mixer.dir, strength = S.mixer.strength, n = S.mixer.count;
  const pool = [];
  (S.mix || []).forEach(b => (b.cocktails || []).forEach(c => {
    if (/not recommended|^neat/i.test(c.name)) return;
    pool.push(scoreDrink(b, c, dir, strength));
  }));
  pool.sort((x, y) => y.total - x.total);
  const seen = new Set(), first = [], rest = [], usedB = new Set();
  for (const s of pool) {
    const k = s.c.name.toLowerCase().replace(/\s*\(.*?\)/g, '');
    if (seen.has(k)) continue;
    seen.add(k);
    if (!usedB.has(s.b.id)) { usedB.add(s.b.id); first.push(s); } else rest.push(s);
  }
  const out = first.slice(0, n);
  while (out.length < n && rest.length) out.push(rest.shift());
  return out;
}
function whyText(r) {
  const dir = S.mixer.dir;
  const dimTH = u('intensity.' + r.dimUsed);
  const pct = Math.min(100, Math.round((r.mixShare || 0) * 100));
  if (isTH()) {
    const bits = [];
    if (r.mixPart >= 0.35) bits.push(`ส่วนผสมในสูตรดึงรส${dimTH}อยู่แล้ว (ราว ${pct}% ของแก้ว)`);
    if (r.rumPart >= 0.4) bits.push(`รัมขวดนี้ได้คะแนน${dimTH} ${Math.round(r.rumPart * 5)}/5`);
    if (r.pair) bits.push(`วัตถุดิบ ${r.pair.map(ingTH).join(', ')} อยู่ในคู่จับคู่ที่บันทึกไว้ของขวดนี้`);
    if (!bits.length) bits.push(`คะแนนรวมใกล้ที่สุดในบรรดาสูตรที่เหลือ`);
    return bits.join(' · ');
  }
  const bits = [];
  if (r.mixPart >= 0.35) bits.push(`the spec already pulls ${dimTH} (about ${pct}% of the glass)`);
  if (r.rumPart >= 0.4) bits.push(`this rum scores ${Math.round(r.rumPart * 5)}/5 on ${dimTH}`);
  if (r.pair) bits.push(`${r.pair.join(', ')} is a recorded pairing for this bottle`);
  if (!bits.length) bits.push('closest overall score among the remaining drinks');
  return bits.join(' · ');
}
function resultCard(r, i) {
  const b = r.b, c = r.c;
  const nm = S.th.drinks[c.name];
  return `<div class="result">
    <div class="rank"><span>#${i + 1} · ${esc(u('mixer.why'))} ${esc(u('intensity.' + r.dimUsed))}</span>
      <span class="abvtag">~${r.a.abv.toFixed(0)}% ABV</span></div>
    <h3>${drinkLink(c.name, "dl")}</h3>
    ${nm ? `<div class="dth">${esc(nm)}</div>` : ''}
    <div class="by"><a href="#/brand/${b.id}" style="color:var(--gold-2)">${esc(b.name)}</a>${thName(b) ? ' · ' + esc(thName(b)) : ''}</div>
    <div class="ratio">${biText(ratioTH(c.ratio), c.ratio)}</div>
    <div class="line"><b>${esc(u('labels.method'))}</b>${biText(S.th.methods[c.method], c.method)}</div>
    ${c.glass ? `<div class="line"><b>${esc(u('labels.glass'))}</b>${biText(S.th.glasses[c.glass], c.glass)}</div>` : ''}
    ${c.adjustment ? `<div class="adj">${fld('b.' + b.id + '.cocktails[' + b.cocktails.indexOf(c) + '].adjustment', c.adjustment, 'span')}</div>` : ''}
    <div class="why"><b>${esc(u('mixer.why'))}:</b> ${esc(whyText(r))}</div>
  </div>`;
}
function viewMixer() {
  const dirs = DIRS.map(d => `<button type="button" class="opt ${S.mixer.dir === d ? 'on' : ''}" data-dir="${d}">${esc(u('mixer.dir.' + d))}<span class="en">${esc((UI['mixer.dir.' + d] || ['', ''])[1])}</span></button>`).join('');
  const strs = ['light', 'medium', 'strong'].map(k => `<button type="button" class="opt ${S.mixer.strength === k ? 'on' : ''}" data-str="${k}">${esc(u('mixer.str.' + k))}</button>`).join('');
  const results = S.mixerResults
    ? (S.mixerResults.length ? S.mixerResults.map(resultCard).join('') : `<div class="empty">${esc(u('mixer.none'))}</div>`)
    : `<div class="empty">${esc(u('mixer.empty'))}</div>`;
  return `<div class="hero" style="padding:22px 0 6px">
      <div class="eyebrow">MIXER</div>
      <h1 style="font-size:30px">${biU('nav.mixer')}</h1>
    </div>
    <div class="mixer-panel">
      <div class="pick-label">${esc(u('mixer.taste'))}</div>
      <div class="opts">${dirs}</div>
      <div class="pick-label">${esc(u('mixer.strength'))}</div>
      <div class="opts">${strs}</div>
      <div class="pick-label">${esc(u('mixer.count'))}</div>
      <div class="stepper">
        <button type="button" data-step="-1" aria-label="less">−</button>
        <output>${S.mixer.count}</output>
        <button type="button" data-step="1" aria-label="more">+</button>
      </div>
      <button type="button" class="go" id="build">${esc(u('mixer.build'))}</button>
      <div class="honest">${esc(u('mixer.honest'))}</div>
    </div>
    <div class="sec-head" style="margin-top:26px"><span class="sec-label">RESULTS</span><h2>${biU('mixer.results')}</h2></div>
    <div class="results">${results}</div>`;
}

/* ---------------- search ---------------- */
function buildIndex() {
  const idx = [];
  S.en.brands.forEach(b => {
    idx.push({ type: 'brand', brand: b, name: b.name, th: thName(b), hay: b.hay || b.name.toLowerCase() });
    (b.drinks || []).forEach(d => {
      idx.push({
        type: 'drink', brand: b, name: d.name, th: d.th || '',
        hay: (d.name + ' ' + (d.th || '') + ' ' + b.name + ' ' + thName(b)).toLowerCase()
      });
    });
  });
  S.idx = idx;
}
function catSearchHits(n) {
  const out = [];
  (CATS.search || []).forEach(b => {
    const hay = (b.name + ' ' + (b.name_th || '') + ' ' + (b.style || '')).toLowerCase();
    if (hay.indexOf(n) >= 0) out.push(b);
  });
  return out.slice(0, 20);
}
function searchResults(q) {
  const n = q.trim().toLowerCase();
  if (!n) return `<div class="empty">${esc(u('search.hint'))}</div>`;
  const hits = S.idx.filter(x => x.hay.includes(n)).map(x => {
    let rank = 2;
    if (x.name.toLowerCase().startsWith(n) || (x.th && x.th.startsWith(n))) rank = 0;
    else if (x.name.toLowerCase().includes(n)) rank = 1;
    return { x, rank: rank + (x.type === 'brand' ? 0 : 0.5) };
  }).sort((a, b) => a.rank - b.rank).slice(0, 40).map(h => h.x);
  /* library drinks that are not already in the rum index: either a recipe with no
     bottle of its own, or one whose bottles live in another category (whisky, eau de vie) */
  const stand = Object.keys(DR.idx || {}).map(k => DR.idx[k]).filter(d => {
    if ((d.name + ' ' + ((S.th.drinks || {})[d.name] || '')).toLowerCase().indexOf(n) < 0) return false;
    if (!(d.brands || []).length) return true;
    return (d.brands || []).some(b => catOfBrand(b.id));
  }).slice(0, 24);
  const cats = catSearchHits(n);
  if (!hits.length && !stand.length && !cats.length) return `<div class="empty">${esc(u('search.none'))}</div>`;
  const brands = hits.filter(h => h.type === 'brand');
  const drinks = hits.filter(h => h.type === 'drink');
  const item = h => `<a class="res-item" href="#/brand/${h.brand.id}">
      ${shelf(h.brand)}
      <div><h4>${esc(h.name)}</h4>
      <div class="sub">${h.th ? esc(h.th) : ''}${h.type === 'drink' ? (h.th ? ' · ' : '') + '<b>' + esc(h.brand.name) + '</b>' : ''}</div></div>
    </a>`;
  const catRows = cats.map(b => `<a class="res-item" href="#/cat/${esc(b.cat)}/brand/${esc(b.id)}">
      <div><h4>${esc(isTH() ? (b.name_th || b.name) : b.name)}</h4>
      <div class="sub">${esc(isTH() ? b.name : (b.name_th || ''))}${b.abv ? ' · ' + esc(b.abv) : ''}${b.style ? ' · ' + esc(b.style) : ''}</div></div>
    </a>`).join('');
  return `${catRows ? `<div class="res-group"><div class="sec-label">${esc(g2('เหล้าอื่น', 'Other spirits'))} · ${cats.length}</div>${catRows}</div>` : ''}
    ${brands.length ? `<div class="res-group"><div class="sec-label">${esc(u('search.brands'))} · ${brands.length}</div>${brands.map(item).join('')}</div>` : ''}
    ${(drinks.length + stand.length) ? `<div class="res-group"><div class="sec-label">${esc(u('search.drinks'))} · ${drinks.length + stand.length}</div>${drinks.map(item).join('')}${stand.map(h => `<a class="res-item" href="#/drink/${esc(h.id)}"><div><h4>${esc(h.name)}</h4><div class="sub">${esc(baseLabel(baseKeyOf(h)))}${(h.type && baseLabel(baseKeyOf(h)) !== typeLabel(h.type)) ? ' · ' + esc(typeLabel(h.type)) : ''} · ${esc(eraLabel(eraOf(h)))}${h.glass ? ' · ' + esc(h.glass) : ''}</div></div></a>`).join('')}</div>` : ''}`;
}
function viewSearch(q) {
  q = q || '';
  return `<div class="hero" style="padding:22px 0 4px"><div class="eyebrow">SEARCH</div>
      <h1 style="font-size:30px">${biU('nav.search')}</h1></div>
    <div class="searchbox">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="color:var(--muted)"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>
      <input id="q" type="search" inputmode="search" autocomplete="off" value="${esc(q)}" placeholder="${esc(u('search.placeholder'))}">
    </div>
    <div id="results">${q ? searchResults(q) : `<div class="empty">${esc(u('search.hint'))}</div>`}</div>`;
}


/* ---------------- gin ---------------- */
const GIN = { idx: null, full: {}, loaded: {} };
function g2(th, en) { return isTH() ? th : en; }
async function ensureGin() {
  if (GIN.idx) return GIN.idx;
  const j = await ensureJSON('data/gin/index.json');
  GIN.idx = j;
  mergeTH(j.th);
  return j;
}
function ginChunkFor(id) {
  const c = (GIN.idx && GIN.idx.chunks) || {};
  for (const k in c) if ((c[k].brands || []).indexOf(id) >= 0) return k;
  return null;
}
async function ensureGinBrand(id) {
  const idx = await ensureGin();
  if (GIN.full[id]) return GIN.full[id];
  const slug = ginChunkFor(id);
  if (!slug || GIN.loaded[slug]) return GIN.full[id] || idx.brands.find(b => b.id === id);
  const res = await fetch('data/gin/groups/' + slug + '.json', { cache: 'no-cache' });
  if (!res.ok) return idx.brands.find(b => b.id === id);
  const j = await res.json();
  (j.en || []).forEach(b => { GIN.full[b.id] = b; });
  mergeTH(j.th);
  GIN.loaded[slug] = true;
  try { mergeTH(await ensureJSON('data/th/gin-' + slug + '.json')); } catch (e) { }
  return GIN.full[id] || idx.brands.find(b => b.id === id);
}
function ginCard(b) {
  const t = S.th.fields['b.' + b.id + '.name_th'] || '';
  const mini = ['sweet', 'fruity', 'alcohol_heat'].map(k => {
    const v = Math.max(0, Math.min(5, Number((b.intensity_scores || {})[k] || 0)));
    const dots = [1, 2, 3, 4, 5].map(i => `<i class="${i <= v ? 'on' : ''}"></i>`).join('');
    return `<span class="minibar">${esc(u('short.' + k))}<span class="track">${dots}</span></span>`;
  }).join('');
  return `<a class="card" href="#/gin/brand/${b.id}">
    ${shelf(b)}
    <div class="body">
      <h3>${esc(b.name)}</h3>
      ${t ? `<div class="th-name">${esc(t)}</div>` : ''}
      <div class="meta"><b>${esc(b.abv || '')}</b> · ${esc(shortCountry(b.country || ''))}</div>
      <div class="style">${fld('b.' + b.id + '.style_family', b.style_family || '', 'span')}</div>
      <div class="minibars">${mini}</div>
    </div>
  </a>`;
}
function viewGin() {
  const d = GIN.idx;
  if (!d) return `<div class="empty">—</div>`;
  const st = d.stats || {};
  const groups = d.groups || [];
  const blocks = groups.map(g => {
    const list = d.brands.filter(b => b.style_key === g.id);
    if (!list.length) return '';
    return `<div class="group-head" id="gg-${esc(g.id)}">
      <h2>${esc(g.name)}</h2>
      <div class="group-meta"><span class="group-count">${list.length} ${esc(g2('ขวด', 'bottles'))}</span>
      <a class="group-link" href="#/gin/styles">${esc(g2('สไตล์จิน', 'Gin styles'))} →</a></div>
    </div>
    <div class="cards">${list.map(ginCard).join('')}</div>`;
  }).join('');
  return `
  <div class="hero">
    <div class="eyebrow">GIN · ${esc(g2('คลังความรู้', 'KNOWLEDGE'))}</div>
    <h1>${g2('จิน ทุกสไตล์', 'Gin, style by style')}</h1>
    <p>${esc(g2('จินคือสุราที่มีกลิ่นจูนิเปอร์เป็นแกน และสิ่งที่แยกขวดหนึ่งออกจากอีกขวดเกือบทั้งหมดอยู่ที่บัญชี botanicals กับกฎหมายที่กำหนดว่าจินแบบไหนเรียกว่าอะไร',
      'Gin is a juniper-flavoured spirit, and almost everything that separates one bottle from another sits in the botanical bill and in the legal definitions of each style.'))}</p>
    <div class="stats">
      <div class="stat"><b>${(d.brands || []).length}</b><span>${esc(g2('แบรนด์', 'brands'))}</span></div>
      <div class="stat"><b>${st.drinks || 0}</b><span>${esc(g2('ค็อกเทล', 'cocktails'))}</span></div>
      <div class="stat"><b>${groups.length}</b><span>${esc(g2('สไตล์', 'styles'))}</span></div>
    </div>
  </div>
  <div class="heroacts"><a class="chip gold" href="#/gin/styles">${esc(g2('สไตล์จิน 6 แบบ', 'The six gin styles'))} →</a></div>
  ${blocks}`;
}
function viewGinStyles() {
  const d = GIN.idx;
  if (!d) return `<div class="empty">—</div>`;
  const gs = d.gin_styles || {};
  const legal = gs.legal_key || {};
  const legalRows = Object.keys(legal).map(k => `<div class="kv"><div class="k">${esc(k)}</div><div class="v" style="font-size:14px">${esc(String(legal[k]))}</div></div>`).join('');
  const groups = (gs.groups || []).map(g => `<section class="sec" id="gs-${esc(g.id)}">
    <div class="sec-head"><span class="sec-label">STYLE</span><h2>${esc(g.name)}</h2></div>
    ${g.what_it_is ? `<p class="f">${esc(g.what_it_is)}</p>` : ''}
    ${g.legal_position ? `<div class="kv"><div class="k">${esc(g2('กฎหมาย', 'Legal'))}</div><div class="v">${esc(g.legal_position)}</div></div>` : ''}
    ${g.drink_consequence ? `<div class="kv"><div class="k">${esc(g2('ผลในแก้ว', 'In the glass'))}</div><div class="v">${esc(g.drink_consequence)}</div></div>` : ''}
    ${g.botanicals ? `<div class="kv"><div class="k">botanicals</div><div class="v">${esc(g.botanicals)}</div></div>` : ''}
    ${g.examples ? `<div class="kv"><div class="k">${esc(g2('ตัวอย่าง', 'Examples'))}</div><div class="v">${esc(Array.isArray(g.examples) ? g.examples.join(' · ') : g.examples)}</div></div>` : ''}
    <a class="chip" href="#/gin">${esc(g2('ดูขวดในสไตล์นี้', 'Bottles in this style'))} →</a>
  </section>`).join('');
  return `<div class="hero" style="padding:22px 0 6px">
    <div class="eyebrow">STYLES · ${(gs.groups || []).length}</div>
    <h1 style="font-size:30px">${esc(g2('สไตล์จิน', 'Gin styles'))}</h1>
    <p>${esc(gs.intro || '')}</p>
  </div>
  ${sec('ginlegal', 'THE LAW FIRST', 'gin.legal', legalRows)}
  ${groups}
  ${gs.how_to_use_this ? sec('ginhow', 'HOW TO USE', 'gin.how', `<p class="f">${esc(gs.how_to_use_this)}</p>`) : ''}`;
}
function viewGinBrand(id) {
  const b = GIN.full[id] || ((GIN.idx || {}).brands || []).find(x => x.id === id);
  if (!b) return `<div class="empty">—</div>`;
  const full = GIN.full[id] || b;
  const bot = full.botanicals || {};
  const botList = bot.full_list && bot.full_list.length
    ? `<div class="chips">${bot.full_list.map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div>`
    : `<p class="f">${esc(g2('ผู้ผลิตไม่เปิดเผยรายการเต็ม', 'The producer does not publish the full list'))} — ${esc(bot.note || '')}</p>`;
  const t = full.tasting || {};
  const pr = full.production || {};
  const use = full.bartender_use || {};
  return `<div class="brandhead">${shelf(full, true)}
    <div>
      <div class="eyebrow">${esc(full.gin_style_group || '')}</div>
      <h1>${esc(full.name)}</h1>
      <div class="tags"><span class="chip gold">${esc(full.abv || '')}</span><span class="chip">${esc(shortCountry(full.country || ''))}</span></div>
      <div class="style">${fld('b.' + id + '.style_family', full.style_family || '', 'span')}</div>
    </div></div>
  ${sec('ginbot', 'BOTANICALS', 'gin.botanicals', botList + `<div class="kv"><div class="k">${esc(g2('ที่มา', 'Source'))}</div><div class="v" style="font-size:12px">${esc(bot.source || '')}</div></div>`)}
  ${sec('ginprod', 'PRODUCTION', 'gin.production', `<div class="kv"><div class="k">${esc(g2('วิธี', 'Method'))}</div><div class="v">${esc(pr.method || '')}</div></div><div class="kv"><div class="k">${esc(g2('จุดที่ทำให้ต่าง', 'What sets it apart'))}</div><div class="v">${esc(pr.defining_step || '')}</div></div>`)}
  ${sec('gintaste', 'TASTING', 'gin.tasting', `<div class="kv"><div class="k">${esc(g2('กลิ่น', 'Nose'))}</div><div class="v">${esc(t.nose || '')}</div></div><div class="kv"><div class="k">${esc(g2('รส', 'Palate'))}</div><div class="v">${esc(t.palate || '')}</div></div><div class="kv"><div class="k">${esc(g2('ท้าย', 'Finish'))}</div><div class="v">${esc(t.finish || '')}</div></div>`)}
  ${sec('ginuse', 'HOW TO USE', 'gin.use', `<div class="kv"><div class="k">${esc(g2('บทบาท', 'Role'))}</div><div class="v">${esc(use.role || '')}</div></div>${(use.classic_drinks || []).length ? `<div class="chips">${use.classic_drinks.map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div>` : ''}<div class="kv"><div class="k">${esc(g2('ในไทย', 'In Thailand'))}</div><div class="v">${esc(use.thai_bar_note || '')}</div></div>`)}
  ${(full.cocktails || []).length ? sec('gincock', 'COCKTAILS', 'gin.cocktails', full.cocktails.map(c => `<div class="kv"><div class="k">${drinkLink(c.name, "dl")}</div><div class="v">${esc(c.ratio || '')}${c.adjustment ? ' — ' + esc(c.adjustment) : ''}</div></div>`).join('')) : ''}`;
}


/* ---------------- other spirit categories (scaffold: eau de vie, vermouth, grappa, shochu, soju, sake) ---------------- */
const CATS = { idx: null, files: {}, full: {}, loaded: {} };
function catList() { return ((CATS.idx || {}).categories || []); }
function catMeta(slug) { return catList().find(c => c.id === slug) || null; }
async function ensureCats() {
  if (CATS.idx) return CATS.idx;
  const j = await ensureJSON('data/cats/index.json').catch(() => null);
  CATS.idx = j || { categories: [] };
  try { const sx = await ensureJSON('data/cats/search.json'); CATS.search = (sx && sx.brands) || []; } catch (e) { CATS.search = []; }
  return CATS.idx;
}
async function ensureCat(slug) {
  await ensureCats();
  if (CATS.files[slug]) return CATS.files[slug];
  let j = null;
  try { j = await ensureJSON('data/cats/' + slug + '.json'); } catch (e) { j = null; }
  CATS.files[slug] = j || { meta: {}, styles: { groups: [] }, brands: [] };
  if (j && j.brands_file && (!j.brands || !j.brands.length)) {
    try {
      const bf = await ensureJSON(j.brands_file);
      j.brands = (bf && bf.brands) || [];
      CATS.files[slug].brands = j.brands;
    } catch (e) { }
  }
  if (j) {
    (CATS.files[slug].brands || []).forEach(b => {
      if (!b.name) b.name = isTH() ? (b.name_th || b.name_en || b.id) : (b.name_en || b.name_th || b.id);
    });
    if (Array.isArray(j.styles) && !(j.styles.groups)) CATS.files[slug].styles = { intro: j.category_basics && (j.category_basics.intro || j.category_basics.what_it_is) || '', legal_key: j.legal_key || {}, groups: j.styles };
    if (j.th) mergeTH(j.th);
  }
  if (!CATS.files[slug].cocktails) {
    try {
      const ck = await ensureJSON('data/cats/' + slug + '-cocktails.json');
      const raw = ck && ck.cocktails;
      CATS.files[slug].cocktails = Array.isArray(raw) ? raw
        : (raw ? Object.keys(raw).map(k => Object.assign({ id: k }, raw[k])) : []);
    } catch (e) { CATS.files[slug].cocktails = []; }
  }
  return CATS.files[slug];
}
function catChunkFor(slug, id) {
  const d = CATS.files[slug] || {};
  const c = d.chunks || {};
  for (const k in c) {
    const list = Array.isArray(c[k]) ? c[k] : (c[k] && c[k].brands) || [];
    if (list.indexOf(id) >= 0) return k;
  }
  return null;
}
async function ensureCatBrand(slug, id) {
  await ensureCat(slug);
  if (CATS.full[slug + '/' + id]) return CATS.full[slug + '/' + id];
  const base = ((CATS.files[slug] || {}).brands || []).find(b => b.id === id) || null;
  const chunk = catChunkFor(slug, id);
  if (!chunk || CATS.loaded[slug + '/' + chunk]) return base;
  try {
    const res = await fetch(stamped('data/cats/' + slug + '/' + chunk + '.json'), { cache: 'no-cache' });
    if (!res.ok) return base;
    const j = await res.json();
    (j.en || []).forEach(b => { CATS.full[slug + '/' + b.id] = b; });
    if (j.th) mergeTH(j.th);
    CATS.loaded[slug + '/' + chunk] = true;
    try { mergeTH(await ensureJSON('data/th/' + slug + '-' + chunk + '.json')); } catch (e) { }
  } catch (e) { }
  return CATS.full[slug + '/' + id] || base;
}
function comingChip() { return `<span class="chip coming">${esc(g2('ข้อมูลกำลังมา', 'coming'))}</span>`; }
/* a cat bottle carries name (English) and name_th; show Thai first in Thai mode */
function catName(b) {
  const en = b.name_en || b.name || b.id;
  const th = b.name_th || S.th.fields['b.' + b.id + '.name_th'] || '';
  return { en: en, th: th, show: isTH() ? (th || en) : en, sub: isTH() ? (th ? en : '') : th };
}
function catCard(b, slug) {
  const n = catName(b);
  return `<a class="card" href="#/cat/${esc(slug)}/brand/${esc(b.id)}">
    ${shelf(b)}
    <div class="body">
      <h3>${esc(n.show)}</h3>
      ${n.sub ? `<div class="th-name">${esc(n.sub)}</div>` : ''}
      <div class="meta"><b>${esc(b.abv || '')}</b>${b.country ? ' · ' + esc(shortCountry(b.country)) : ''}</div>
      <div class="style">${fld('b.' + b.id + '.style_family', b.style_family || b.style_group || '', 'span')}</div>
    </div>
  </a>`;
}
function catFams(c) { return (c && c.families && c.families.length) ? c.families : null; }
function catFam(c, id) { return (catFams(c) || []).find(f => f.id === id) || null; }
function viewSpirits() {
  const list = catList();
  const row = c => {
    const fams = catFams(c);
    const metaLine = fams
      ? `${fams.length} ${esc(g2('สาย', 'traditions'))} · ${(c.groups || []).length} ${esc(g2('สไตล์', 'styles'))}`
      : `${esc(isTH() ? (c.axis_th || '') : (c.axis_en || ''))} · ${(c.groups || []).length} ${esc(g2('กลุ่ม', 'groups'))}`;
    return `<a class="card catrow" href="#/cat/${esc(c.id)}">
    <div class="body">
      <h3>${esc(isTH() ? (c.name_th || c.name) : c.name)}</h3>
      <div class="th-name">${esc(isTH() ? c.name : (c.name_th || ''))}</div>
      <div class="meta">${metaLine}</div>
      <div class="style">${c.brands ? esc(c.brands + ' ' + g2('ขวด', 'bottles')) : comingChip()}</div>
    </div>
  </a>`;
  };
  const spirits = list.filter(c => c.kind !== 'modifier');
  const mods = list.filter(c => c.kind === 'modifier');
  const rows = spirits.map(row).join('');
  const modRows = mods.map(row).join('');
  return `<div class="hero">
    <div class="eyebrow">${esc(g2('เหล้าอื่น', 'OTHER SPIRITS'))} · ${spirits.length}</div>
    <h1>${esc(g2('เหล้าหลายชนิด หนึ่งคลัง', 'Every spirit, one library'))}</h1>
    <p>${esc(g2('แต่ละชนิดมีหน้าของตัวเอง แบ่งกลุ่มตามแกนที่สำคัญจริงของมัน พร้อมประวัติ การผลิต การชิม ค็อกเทล และคำพูดกับแขก และจะค่อย ๆ เติมขวดลงไปเมื่อข้อมูลผ่านการตรวจแล้ว',
      'Each spirit has its own page, grouped by the axis that actually matters for it, with history, production, tasting, cocktails and the words for a guest. Bottles land in as the researched data arrives.'))}</p>
  </div>
  <div class="heroacts"><a class="chip gold" href="#/nophoto">${esc(g2('ขวดที่ยังไม่มีรูป', 'Bottles with no image yet'))} →</a></div>
  <div class="cards">${rows}</div>
  ${mods.length ? `<div class="group-head" style="margin-top:26px"><h2>${esc(g2('ตัวปรับรส ไม่ใช่เหล้า', 'Modifiers, not spirits'))}</h2>
    <div class="group-meta"><span class="group-count">${esc(g2('ดีกรีต่ำ 15-16.5% · เก็บในตู้เย็นหลังเปิด', 'Low ABV 15-16.5% · fridge after opening'))}</span></div></div>
    <p class="f">${esc(g2('เวอร์มุธเป็นไวน์ปรุงกลิ่น ไม่ใช่เหล้ากลั่น จึงเก็บและเสิร์ฟต่างจากขวดอื่นในหน้านี้',
      'Vermouth is aromatised wine, not a distilled spirit, so it is stored and served differently from everything else on this page.'))}</p>
    <div class="cards">${modRows}</div>` : ''}`;
}
function catGroupHead(slug, g, list) {
  return `<div class="group-head" id="cg-${esc(g.id)}">
      <h2>${esc(isTH() ? (g.name_th || g.name) : g.name)}</h2>
      <div class="group-meta"><span class="group-count">${list.length ? list.length + ' ' + esc(g2('ขวด', 'bottles')) : esc(g2('ยังไม่มีข้อมูล', 'no entries yet'))}</span>
      <a class="group-link" href="#/cat/${esc(slug)}/styles#cs-${esc(g.id)}">${esc(g2('สไตล์', 'styles'))} →</a></div>
    </div>`;
}
function viewCat(slug) {
  const c = catMeta(slug);
  const d = CATS.files[slug] || {};
  if (!c) return `<div class="empty">—</div>`;
  const brands = d.brands || [];
  const groups = c.groups || [];
  const fams = catFams(c);
  const shelf = g => {
    const list = brands.filter(b => b.style_key === g.id || b.style_group === g.id);
    const isStyle = ((d.styles || {}).groups || []).some(x => x.id === g.id);
    return catGroupHead(slug, g, list) + (list.length
      ? `<div class="cards">${list.map(b => catCard(b, slug)).join('')}</div>`
      : isStyle
        ? `<div class="empty">${esc(g2('สไตล์นี้ไม่มีขวดในไฟล์ข้อมูล — อ่านคำอธิบายสไตล์', 'No bottle in this file for this style — read the style entry'))} <a class="group-link" href="#/cat/${esc(slug)}/styles#cs-${esc(g.id)}">${esc(g2('สไตล์', 'styles'))} →</a></div>`
        : `<div class="empty">${esc(g2('ช่องนี้ว่างอยู่ — ข้อมูลกำลังจัดทำ', 'This shelf is empty for now — the data is being prepared'))}</div>`);
  };
  const blocks = fams
    ? fams.map(f => `<div class="group-head famhead" id="cf-${esc(f.id)}">
        <h2>${esc(isTH() ? (f.name_th || f.name) : f.name)}</h2>
        <div class="group-meta"><span class="group-count">${(brands.filter(b => b.family === f.id) || []).length} ${esc(g2('ขวด', 'bottles'))}</span>
        <a class="group-link" href="#/cat/${esc(slug)}/styles">${esc(g2('อ่านสายนี้', 'this tradition'))} →</a></div>
      </div>` + groups.filter(g => g.family === f.id).map(shelf).join('')).join('')
    : groups.map(shelf).join('');
  return `<div class="hero">
    <div class="eyebrow">${esc((c.name || '').toUpperCase())} · ${esc(g2('คลังความรู้', 'KNOWLEDGE'))}</div>
    <h1>${esc(isTH() ? (c.name_th || c.name) : c.name)}</h1>
    <p>${esc(isTH() ? ((d.styles || {}).intro_th || (d.styles || {}).intro || '') : ((d.styles || {}).intro || ''))}</p>
    <div class="stats">
      <div class="stat"><b>${brands.length}</b><span>${esc(g2('แบรนด์', 'brands'))}</span></div>
      <div class="stat"><b>${fams ? fams.length : groups.length}</b><span>${esc(g2(fams ? 'สาย' : 'กลุ่ม', fams ? 'traditions' : 'groups'))}</span></div>
      <div class="stat"><b>${((d.styles || {}).groups || []).length}</b><span>${esc(g2('สไตล์', 'styles'))}</span></div>
    </div>
  </div>
  <div class="heroacts">
    <a class="chip gold" href="#/cat/${esc(slug)}/styles">${esc(g2('อ่านสไตล์และการผลิต', 'Styles and production'))} →</a>
    ${(d.comparison || catFams(c)) ? `<a class="chip gold" href="#/cat/${esc(slug)}/compare">${esc(g2('ตารางเทียบทุกขวด', 'Compare every bottle'))} →</a>` : ''}
  </div>
  ${blocks}
  ${(d.cocktails || []).length ? sec('catcock', 'COCKTAILS', 'gin.cocktails',
    (d.cocktails || []).map(x => `<div class="kv"><div class="k">${esc(isTH() ? (x.name_th || x.name_en || x.id) : (x.name_en || x.name_th || x.id))}</div><div class="v" style="font-size:13px">${esc(isTH() ? (x.era_th || x.era || '') : (x.era || ''))}${x.year ? ' · ' + esc(x.year) : ''}</div></div>`).join('')) : ''}`;
}
function viewCatStyles(slug) {
  const c = catMeta(slug);
  const d = CATS.files[slug] || {};
  if (!c) return `<div class="empty">—</div>`;
  const st = d.styles || {};
  const fams = catFams(c);
  const groups = (st.groups && st.groups.length) ? st.groups : (c.groups || []).map(g => ({ id: g.id, name: (isTH() ? (g.name_th || g.name) : g.name) }));
  const legalRows = (fam) => {
    const lk = fam ? (fam.legal_key || {}) : (st.legal_key || {});
    const lkth = (fam && fam.legal_key_th) || {};
    return Object.keys(lk).map(k => `<div class="kv"><div class="k">${esc(k.replace(/_/g, ' '))}</div><div class="v">${biText(lkth[k], lk[k])}</div></div>`).join('');
  };
  const claimList = (arr, arrth, cls) => (arr || []).length
    ? `<ul class="${cls}">${arr.map((x, i) => `<li>${biText((arrth || [])[i], x)}</li>`).join('')}</ul>` : '';
  const famBlocks = fams ? fams.map(f => `<section class="sec" id="cfam-${esc(f.id)}">
      <div class="sec-head"><span class="sec-label">TRADITION</span><h2>${esc(isTH() ? (f.name_th || f.name) : f.name)}</h2></div>
      ${biText(f.intro_th, f.intro, 'f')}
      ${f.how_to_use_this ? `<div class="kv"><div class="k">${esc(g2('วิธีใช้หน้านี้', 'How to use this'))}</div><div class="v">${biText(f.how_to_use_this_th, f.how_to_use_this)}</div></div>` : ''}
      ${Object.keys(f.legal_key || {}).length ? `<div class="subsec-label">${esc(g2('กฎหมายก่อน', 'The law first'))}</div>${legalRows(f)}` : ''}
      ${(f.claims_meaning || []).length ? `<div class="subsec-label">${esc(g2('คำบนฉลากที่มีความหมาย', 'Label words that mean something'))}</div>${claimList(f.claims_meaning, f.claims_meaning_th, 'clean ok')}` : ''}
      ${(f.claims_nothing || []).length ? `<div class="subsec-label">${esc(g2('คำบนฉลากที่ไม่มีความหมาย', 'Label words that mean nothing'))}</div>${claimList(f.claims_nothing, f.claims_nothing_th, 'clean avoid')}` : ''}
      ${f.legal_note ? `<div class="bar-note">${biText(f.legal_note_th, f.legal_note)}</div>` : ''}
    </section>`).join('') : '';
  const body = groups.map(g => `<section class="sec" id="cs-${esc(g.id)}">
      <div class="sec-head"><span class="sec-label">${esc(g.family ? g.family.toUpperCase() : 'STYLE')}</span><h2>${esc(isTH() ? (g.name_th || g.name) : g.name)}</h2></div>
      ${g.what_it_is ? biText(g.what_it_is_th, g.what_it_is, 'f') : ''}
      ${g.law ? `<div class="kv"><div class="k">${esc(g2('กฎหมาย', 'Legal'))}</div><div class="v">${biText(g.law_th, g.law)}</div></div>` : ''}
      ${g.mechanism ? `<div class="kv"><div class="k">${esc(g2('กลไกที่ทำให้เกิดสไตล์', 'Mechanism'))}</div><div class="v">${biText(g.mechanism_th, g.mechanism)}</div></div>` : ''}
      ${g.drink_consequence ? `<div class="kv"><div class="k">${esc(g2('ผลในแก้ว', 'In the glass'))}</div><div class="v">${biText(g.drink_consequence_th, g.drink_consequence)}</div></div>` : ''}
      ${g.tell_in_the_glass ? `<div class="kv"><div class="k">${esc(g2('สังเกตในแก้ว', 'What to look for'))}</div><div class="v">${biText(g.tell_in_the_glass_th, g.tell_in_the_glass)}</div></div>` : ''}
      <a class="chip" href="#/cat/${esc(slug)}#cg-${esc(g.id)}">${esc(g2('ดูขวดในกลุ่มนี้', 'Bottles in this group'))} →</a>
    </section>`).join('');
  return `<div class="hero" style="padding:22px 0 6px">
    <div class="eyebrow">STYLES · ${groups.length}</div>
    <h1 style="font-size:30px">${esc(isTH() ? (c.name_th || c.name) : c.name)} · ${esc(g2('สไตล์', 'styles'))}</h1>
    <p>${esc(isTH() ? (st.intro_th || st.intro || '') : (st.intro || ''))}</p>
  </div>
  ${fams ? famBlocks : (Object.keys(st.legal_key || {}).length ? `<section class="sec"><div class="sec-head"><span class="sec-label">${esc(g2('กฎหมายก่อน', 'THE LAW FIRST'))}</span><h2>${esc(g2('กฎและคำจำกัดความ', 'Rules and definitions'))}</h2></div>${legalRows(null)}</section>` : '')}
  ${body || `<div class="empty">${esc(g2('ยังไม่มีข้อมูล', 'No entries yet'))}</div>`}`;
}
const SPEC_ROWS = [
  ['type', 'ชนิดตามฉลาก', 'Label type'], ['age_statement', 'อายุบนฉลาก', 'Age statement'],
  ['mash_bill', 'สูตรข้าวโพด/เมล็ด', 'Mash bill'], ['casks', 'ถังที่ใช้', 'Casks'],
  ['new_charred_oak', 'ถังใหม่เผา', 'New charred oak'], ['filtration', 'การกรอง', 'Filtration'],
  ['chill_filtration', 'chill filtration', 'Chill filtration'], ['colouring', 'การเติมสี', 'Colouring'],
  ['peat', 'พีท', 'Peat'], ['bottling_strength', 'ดีกรีบรรจุ', 'Bottling strength']
];
function catBrandHero(slug, c, b) {
  const n = catName(b);
  const fam = catFam(c, b.family);
  return `<div class="crumbs"><a href="#/cat/${esc(slug)}">← ${esc(u('common.back'))}</a></div>
  <div class="brand-hero">
    ${shelf(b, true)}
    <div>
      <h1>${esc(n.show)}</h1>
      ${n.sub ? `<div class="th-name">${esc(n.sub)}</div>` : ''}
      <div class="chips">
        <span class="chip gold">${esc(b.abv || '')}</span>
        ${b.country ? `<span class="chip">${esc(shortCountry(b.country))}</span>` : ''}
        ${fam ? `<span class="chip">${esc(isTH() ? (fam.name_th || fam.name) : fam.name)}</span>` : ''}
        <span class="chip">${fld('b.' + b.id + '.style_family', b.style_family || '', 'span', '')}</span>
      </div>
      ${b.abv_note ? `<div class="bar-note" style="margin-top:8px">${fld('b.' + b.id + '.abv_note', b.abv_note, 'span')}</div>` : ''}
      ${b.japan_compliance ? `<div class="bar-note" style="margin-top:8px"><span class="chip ${b.japan_compliance.status === 'compliant' ? 'gold' : 'warn'}">${esc(isTH() ? b.japan_compliance.label_th : b.japan_compliance.label_en)}</span> ${biText(b.japan_compliance.note_th, b.japan_compliance.note_en)}</div>` : ''}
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
function catSpec(b) {
  const sp = b.whisky_spec || b.whiskey_spec || null;
  if (!sp && (b.polishing_ratio || b.specs || b.brewery)) {
    const sk = b.specs || {};
    const rows = [
      [g2('โรงกลั่น', 'Brewery'), b.brewery],
      [g2('ข้าว', 'Rice'), sk.rice || b.base_material],
      [g2('อัตราการขัด', 'Polishing ratio'), b.polishing_ratio || sk.seimaibuai],
      [g2('ยีสต์', 'Yeast'), sk.yeast],
      [g2('น้ำ', 'Water'), sk.water],
      ['SMV', sk.smv],
      [g2('กรด', 'Acidity'), sk.acidity],
    ].filter(([, v]) => v != null && String(v).trim() !== '');
    return `<div class="subsec-label">${esc(g2('สเปกขวดนี้', 'This bottle in numbers'))}</div>`
      + rows.map(([k, v]) => `<div class="kv"><div class="k">${esc(k)}</div><div class="v">${fld('b.' + b.id + '.specs', String(v), 'span')}</div></div>`).join('');
  }
  if (!sp) return '';
  const rows = SPEC_ROWS.filter(([k]) => sp[k]).map(([k, th, en]) => `<div class="kv"><div class="k">${esc(g2(th, en))}</div><div class="v">${esc(String(sp[k]))}</div></div>`).join('');
  return `<div class="subsec-label">${esc(g2('ข้อเท็จจริงบนฉลาก', 'What the label states'))}</div>${rows}`;
}
function viewCatBrand(slug, id) {
  const c = catMeta(slug);
  const b = CATS.full[slug + '/' + id] || (((CATS.files[slug] || {}).brands) || []).find(x => x.id === id);
  if (!b || !c) return `<div class="empty">—</div>`;
  const deep = b.tasting || b.intensity_scores || b.history || b.all_expressions || b.cocktails;
  if (deep) {
    const deepNote = `<div class="bar-note" style="margin:10px 0 0">${esc(g2('โน้ตเชิงลึกของขวดนี้ (ประวัติ การกลั่น โน้ตชิม) แสดงเป็นภาษาอังกฤษตามต้นฉบับ',
      'The deep notes on this page (history, distillation, tasting) are the English source text.'))}</div>`;
    return catBrandHero(slug, c, b) + deepNote
      + sec('script', 'SCRIPT', 'brand.guest', brandScript(b))
      + brandStorage(b)
      + (b.intensity_scores ? brandIntensity(b) : '')
      + brandTasting(b)
      + (b.production || b.distillation_detail || b.fermentation_and_cask
        ? brandProduction(Object.assign({}, b, { production: Object.assign({}, b.production, {}) })) : '')
      + catSpec(b)
      + (b.history ? brandHistory(b) : '')
      + ((b.category_comparison || []).length ? brandRivals(b) : '')
      + ((b.all_expressions || []).length ? brandExpressions(b) : '')
      + ((b.cocktails || []).length ? brandCocktails(b) : '')
      + ((b.must_know_recipes || []).length ? brandRecipes(b) : '')
      + (b.food_pairing || b.pairings ? brandPairing(b) : '')
      + ((b.label_glossary || []).length ? brandGlossary(b) : '')
      + (b.selection_guide ? brandSelection(b) : '')
      + brandExtras(b);
  }
  const pr = b.production || {};
  const t = b.tasting || {};
  const use = b.bartender_use || {};
  const secBlock = (label, inner) => inner ? `<section class="sec"><div class="sec-head"><span class="sec-label">${esc(label)}</span><h2></h2></div>${inner}</section>` : '';
  const kvrow = (k, v) => v ? `<div class="kv"><div class="k">${esc(k)}</div><div class="v">${esc(v)}</div></div>` : '';
  return `<div class="brandhead">${shelf(b, true)}
    <div>
      <div class="eyebrow">${esc(b.style_family || b.style_group || c.name || '')}</div>
      <h1>${esc(catName(b).show)}</h1>
      <div class="tags"><span class="chip gold">${esc(b.abv || '')}</span>${b.country ? `<span class="chip">${esc(shortCountry(b.country))}</span>` : ''}</div>
    </div></div>
  ${secBlock(g2('การผลิต', 'PRODUCTION'), kvrow(g2('วัตถุดิบ', 'Raw material'), pr.raw_material || b.raw_material) + kvrow(g2('วิธี', 'Method'), pr.method) + kvrow(g2('จุดที่ทำให้ต่าง', 'What sets it apart'), pr.defining_step))}
  ${secBlock(g2('การชิม', 'TASTING'), kvrow(g2('กลิ่น', 'Nose'), t.nose) + kvrow(g2('รส', 'Palate'), t.palate) + kvrow(g2('ท้าย', 'Finish'), t.finish))}
  ${secBlock(g2('วิธีใช้', 'HOW TO USE'), kvrow(g2('บทบาท', 'Role'), use.role) + ((use.classic_drinks || []).length ? `<div class="chips">${use.classic_drinks.map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div>` : '') + kvrow(g2('ในไทย', 'In Thailand'), use.thai_bar_note))}
  ${(b.cocktails || []).length ? secBlock('COCKTAILS', b.cocktails.map(x => `<div class="kv"><div class="k">${drinkLink(x.name, 'dl')}</div><div class="v">${esc(x.ratio || '')}</div></div>`).join('')) : ''}
  ${(b.sources || []).length ? secBlock(g2('ที่มา', 'SOURCES'), `<div class="src-list">${b.sources.map(x => `<div><a href="${esc(x.url || x)}" target="_blank" rel="noopener">${esc(x.url || x)}</a></div>`).join('')}</div>`) : ''}`;
}
async function ensureCatCompare(slug) {
  CATS.cmp = CATS.cmp || {};
  if (CATS.cmp[slug] !== undefined) return CATS.cmp[slug];
  try {
    const j = await ensureJSON('data/cats/' + slug + '-compare.json');
    CATS.cmp[slug] = (j && j.comparison) || j || null;
  } catch (e) { CATS.cmp[slug] = null; }
  return CATS.cmp[slug];
}
function viewCatCompare(slug) {
  const c = catMeta(slug);
  const d = CATS.files[slug] || {};
  const cmp = d.comparison || ((CATS.cmp || {})[slug] || null);
  if (!c || !cmp) return `<div class="empty">—</div>`;
  const fams = catFams(c);
  const keys = fams ? fams.map(f => f.id).filter(k => cmp[k]) : Object.keys(cmp);
  const colLabel = (t, k) => {
    if (t.columns_th && t.columns_th[k]) return t.columns_th[k];
    const hit = u('compare.col.' + k);
    return hit === 'compare.col.' + k ? k.replace(/_/g, ' ') : hit;
  };
  const blocks = keys.map(k => {
    const t = cmp[k];
    const fam = fams ? catFam(c, k) : null;
    const rows = t.rows.map(r => {
      const label = r[t.columns[0]] || '';
      const brand = (d.brands || []).find(b => b.name === label);
      const cells = t.columns.map((col, ci) => {
        const v = r[col];
        if (ci === 0) return `<th scope="row">${brand ? `<a href="#/cat/${esc(slug)}/brand/${esc(brand.id)}">${esc(label)}</a>` : esc(label)}</th>`;
        if (typeof v === 'number') {
          const dots = [1, 2, 3, 4, 5].map(n => `<i class="${n <= v ? 'on' + (v >= 4 ? ' hi' : '') : ''}"></i>`).join('');
          return `<td class="num"><span class="dots">${dots}</span><b>${v}</b></td>`;
        }
        return `<td>${esc(v == null ? '—' : v)}</td>`;
      }).join('');
      return `<tr>${cells}</tr>`;
    }).join('');
    return `<section class="sec" id="cc-${esc(k)}">
      <div class="sec-head"><span class="sec-label">COMPARE</span><h2>${esc(fam ? (isTH() ? (fam.name_th || fam.name) : fam.name) : k)}</h2></div>
      <div class="tablewrap"><table class="cmp"><thead><tr>${t.columns.map(col => `<th>${esc(colLabel(t, col))}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>
    </section>`;
  }).join('');
  return `<div class="hero" style="padding:22px 0 6px">
    <div class="eyebrow">COMPARE · ${(d.brands || []).length}</div>
    <h1 style="font-size:30px">${esc(isTH() ? (c.name_th || c.name) : c.name)} · ${esc(g2('ตารางเทียบ', 'side by side'))}</h1>
    <p>${esc(g2('ทุกขวดในหมวดนี้ เทียบกันบนแกนเดียวกัน ปัดตารางไปข้างเพื่อดูคอลัมน์ที่เหลือ ชื่อขวดจะอยู่กับที่',
      'Every bottle in the category on the same axes. Swipe the table sideways; the bottle name stays put.'))}</p>
  </div>
  ${blocks}`;
}
/* ---------------- bottles with no image ---------------- */
const TYPELABEL = {
  rum: ['รัม', 'Rum'], gin: ['จิน', 'Gin'], thai: ['เหล้าไทย', 'Thai spirits'],
  'eau-de-vie': ['โอ เดอ วี', 'Eau de vie'], vermouth: ['เวอร์มุธ', 'Vermouth'],
  grappa: ['กราปปา', 'Grappa'], shochu: ['โชจู', 'Shochu'], soju: ['โซจู', 'Soju'], sake: ['สาเก', 'Sake'],
  whisky: ['วิสกี้', 'Whisky'], whiskey: ['วิสกี้', 'Whiskey'], irish: ['ไอริชวิสกี้', 'Irish whiskey'],
  scotch: ['สก็อตช์', 'Scotch'], american: ['อเมริกันวิสกี้', 'American whiskey'], japanese: ['ญี่ปุ่นวิสกี้', 'Japanese whisky']
};
const THAI_IDS = ['sikaew', 'rueabaingoen', 'chaiyaphum', 'erawan'];
function bottleHasImage(b) { return !!(IMGX[b.id] || (b.images && b.images.bottle_image_url)); }
function typeLabel(k) { const t = TYPELABEL[k] || [k, k]; return isTH() ? t[0] : t[1]; }
function noPhotoBuckets() {
  const out = [];
  const rumAll = (S.en.brands || []);
  const thai = rumAll.filter(b => THAI_IDS.indexOf(b.id) >= 0);
  const rum = rumAll.filter(b => THAI_IDS.indexOf(b.id) < 0);
  out.push(['rum', rum]);
  out.push(['gin', (GIN.idx && GIN.idx.brands) || []]);
  out.push(['thai', thai]);
  catList().forEach(c => {
    const d = CATS.files[c.id] || {};
    out.push([c.id, d.brands || []]);
  });
  return out.map(([k, list]) => {
    const miss = (list || []).filter(b => b && !bottleHasImage(b));
    return { key: k, total: (list || []).length, missing: miss };
  }).filter(g => g.total > 0);
}
function viewNoPhoto() {
  const groups = noPhotoBuckets();
  const total = groups.reduce((n, g) => n + g.missing.length, 0);
  const blocks = groups.map(g => {
    const head = `<div class="group-head" id="np-${esc(g.key)}">
      <h2>${esc(typeLabel(g.key))}</h2>
      <div class="group-meta"><span class="group-count">${g.missing.length} / ${g.total} ${esc(g2('ขวด', 'bottles'))}</span></div>
    </div>`;
    if (!g.missing.length) return head + `<div class="empty">${esc(g2('มีรูปครบแล้ว', 'Every bottle has an image'))}</div>`;
    return head + `<div class="drinklist">${g.missing.map(b => `<div class="drinkrow plain">
      <b>${esc(isTH() ? (b.name_th || b.name || b.name_en) : (b.name || b.name_en || b.name_th))}</b>
      <span class="dmeta">${esc(typeLabel(g.key))}</span></div>`).join('')}</div>`;
  }).join('');
  return `<div class="hero" style="padding:18px 0 4px">
    <a href="#/spirits" class="chip">← ${esc(g2('กลับ', 'Back'))}</a>
    <div class="eyebrow" style="margin-top:14px">${esc(g2('ยังไม่มีรูป', 'NO IMAGE YET'))} · ${total}</div>
    <h1 style="font-size:30px">${esc(g2('ขวดที่ยังไม่มีรูป', 'Bottles with no image'))}</h1>
    <p>${esc(g2('ถ่ายขวดที่บาร์แล้วส่งรูปมาได้เลย รายการนี้จะสั้นลงเองเมื่อรูปเข้าคลัง', 'Photograph these at the bar and send them in; this list shortens as images land.'))}</p>
  </div>
  ${blocks}`;
}

/* ---------------- drinks ---------------- */
const DR = { idx: null, base: null };
function drinkSlug(n) { return String(n || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
async function ensureDrinks() {
  if (DR.idx) return DR.idx;
  const p = [ensureJSON('data/drinks.json'), ensureJSON('data/meta/base.json').catch(() => null), ensureJSON('data/meta/era.json').catch(() => null)];
  const r = await Promise.all(p);
  DR.idx = r[0] || {};
  DR.base = r[1] || null;
  DR.era = (r[2] && r[2].drinks) || {};
  DR.eraRule = (r[2] && r[2].buckets) || {};
  try {
    const mt = await ensureJSON('data/meta/drinks-meta.json').catch(() => null);
    if (mt && mt.drinks) {
      DR.era = mt.drinks;
      DR.eraLabelsTh = mt.era_labels_th || {};
      DR.eraRuleText = mt.era_rule || '';
      DR.generalSource = mt.general_source || '';
      DR.garnishBasis = mt.garnish_basis_values || {};
      DR.baseLabelsTh = mt.base_labels_th || {};
    }
  } catch (e) { }
  try {
    const list = await ensureJSON('data/drinks-index.json').catch(() => null);
    const files = (list && list.files) || [{ file: 'data/drinks-extra.json', type: 'mixed' }];
    for (const f of files) {
      let j = null;
      try { j = await ensureJSON(f.file); } catch (e) { j = null; }
      const ex = normExtra(j, f.type);
      Object.keys(ex).forEach(k => {
        if (!DR.idx[k]) DR.idx[k] = ex[k];
        else {
          const core = DR.idx[k];
          const merged = Object.assign({}, ex[k], core);
          merged.brands = (core.brands || []).concat(ex[k].brands || []);
          merged.n_brands = merged.brands.length;
          if (!merged.type) merged.type = ex[k].type;
          DR.idx[k] = merged;
        }
        if (ex[k].era_info) DR.era[k] = Object.assign({}, ex[k].era_info, DR.era[k] || {});
      });
    }
  } catch (e) { }
  return DR.idx;
}
function normExtra(j, type) {
  if (!j) return {};
  let arr = [];
  if (Array.isArray(j)) arr = j;
  else if (Array.isArray(j.drinks)) arr = j.drinks;
  else if (j.drinks && typeof j.drinks === 'object') arr = Object.keys(j.drinks).map(k => Object.assign({ id: k }, j.drinks[k]));
  else if (j.cocktails && typeof j.cocktails === 'object') arr = Object.keys(j.cocktails).map(k => Object.assign({ id: k }, j.cocktails[k]));
  else if (typeof j === 'object') arr = Object.keys(j).filter(k => j[k] && (j[k].name || j[k].name_en || j[k].name_th)).map(k => Object.assign({ id: k }, j[k]));
  const out = {};
  arr.forEach(raw => {
    if (!raw) return;
    const d = Object.assign({}, raw);
    const nm = d.name || d.name_en || d.name_th;
    if (!nm) return;
    const id = d.id || drinkSlug(nm);
    if (!id) return;
    d.id = id;
    d.name = nm;
    if (!d.ratio && Array.isArray(d.ingredients)) {
      d.ratio = d.ingredients.map(x => [x.ml ? x.ml + ' ml' : '', (isTH() ? (x.item_th || x.item_en) : (x.item_en || x.item_th)) || ''].filter(Boolean).join(' ')).join(', ');
    }
    if (d.source && typeof d.source === 'object') {
      if (!d.garnish_basis) d.garnish_basis = d.source.type === 'cited' ? 'documented' : 'house convention';
      d.source_note = d.source.note || '';
      d.source_type = d.source.type || '';
      d.source = d.source.url || '';
    }
    if (d.era) {
      const k = String(d.era).toLowerCase();
      d.era = k.indexOf('modern') === 0 ? 'Modern classic' : k.indexOf('contemporary') === 0 ? 'Contemporary' : k.indexOf('classic') === 0 ? 'Classic' : d.era;
    }
    d.ext = true;
    d.type = (j && j.meta && j.meta.category) || type || d.type || '';
    if (d.n_brands == null) d.n_brands = 0;
    if (!Array.isArray(d.brands)) d.brands = [];
    out[id] = d;
  });
  return out;
}
const BASE_KEYS = { 'eau-de-vie': 'EauDeVie', 'eau de vie': 'EauDeVie', 'thai-spirit': 'Thai', rum: 'Rum', gin: 'Gin', vodka: 'Vodka', tequila: 'Tequila', whisky: 'Whisky', whiskey: 'Whisky', brandy: 'Brandy', cognac: 'Brandy', wine: 'Wine', thai: 'Thai', sake: 'Sake', soju: 'Soju', shochu: 'Shochu', vermouth: 'Vermouth', 'eau de vie': 'EauDeVie', grappa: 'Grappa', 'อื่น ๆ': 'Other' };
function baseKeyOf(d) {
  const raw = String((d && (d.base || d.base_spirit || d.spirit || (BASE_KEYS[d && d.type] ? d.type : ''))) || '').trim().toLowerCase();
  if (raw && BASE_KEYS[raw]) return BASE_KEYS[raw];
  if (raw) { for (const k in BASE_KEYS) if (raw.indexOf(k) >= 0) return BASE_KEYS[k]; }
  return drinkBase(d);
}
function eraOf(d) {
  const m = (DR.era && DR.era[d && d.id]) || null;
  if (m) return m;
  if (d && d.era) return { era: d.era, year: d.year, creator: d.creator, bar: d.venue };
  return null;
}
function eraKeyOf(e) {
  const v = String((e && e.era) || '').toLowerCase();
  if (!v) return 'none';
  if (v.indexOf('modern') === 0) return 'modern';
  if (v.indexOf('contemporary') === 0) return 'contemporary';
  if (v.indexOf('classic') === 0) return 'classic';
  return 'none';
}
function baseLabel(k) {
  const t = (DR.baseLabelsTh || {})[k];
  if (isTH()) return t || DRBASE_TH[k] || k;
  return k;
}
function eraLabel(e) {
  const raw = String((e && e.era) || '');
  if (!raw || eraKeyOf(e) === 'none') return g2('ไม่ทราบที่มา', 'not established');
  if (isTH()) {
    const m = DR.eraLabelsTh || {};
    const hit = Object.keys(m).find(k => k.toLowerCase() === raw.toLowerCase());
    if (hit) return m[hit];
  }
  return raw;
}
function eraBadge(d) {
  const e = eraOf(d);
  const k = eraKeyOf(e);
  const txt = eraLabel(e) + ((e && e.year && e.year !== 'not established') ? ' · ' + e.year : '');
  return `<span class="chip era-${esc(k)}">${esc(txt)}</span>`;
}
const PRECISION = {
  'exact': ['ระบุปีได้', 'exact'],
  'decade': ['ระดับทศวรรษ', 'decade'],
  'circa': ['ราว', 'circa'],
  'period': ['ช่วงเวลา', 'period'],
  'first written mention': ['หลักฐานลายลักษณ์ครั้งแรก', 'first written mention'],
  'parent drink': ['สืบทอดจากสูตรต้นทาง', 'inherited from the parent drink'],
  'century': ['ระดับศตวรรษ', 'century'],
  'not established': ['ไม่ทราบ', 'not established']
};
function precisionLabel(p) {
  const v = PRECISION[String(p || '').trim()];
  if (!v) return g2('ไม่ทราบ', 'not established');
  return g2(v[0], v[1]);
}
function naVal(v, fallbackTh, fallbackEn) {
  const s = String(v == null ? '' : v).trim();
  if (!s || s.toLowerCase() === 'not established') return `<span class="na">${esc(g2(fallbackTh || 'ไม่ทราบ', fallbackEn || 'not established'))}</span>`;
  return esc(s);
}
function garnishChip(basis) {
  const b = String(basis || '').trim();
  if (b === 'documented') return `<span class="chip gold">${esc(g2('มีหลักฐาน', 'documented'))}</span>`;
  if (b.indexOf('inherited') >= 0) return `<span class="chip warn">${esc(g2('สืบทอดจากสูตรต้นทาง', 'inherited from the parent drink'))}</span>`;
  if (b.indexOf('house') >= 0) return `<span class="chip warn">${esc(g2('ธรรมเนียมของร้าน ไม่ใช่ตำรา', 'house convention, not documented'))}</span>`;
  return `<span class="chip coming">${esc(g2('ไม่มีหลักฐาน', 'not established'))}</span>`;
}
function eraSection(d) {
  const e = eraOf(d);
  const rule = String((DR.eraRuleText || '') || '');
  const legend = rule ? `<p class="f" style="font-size:13px">${esc(rule)}</p>` : '';
  const srcs = (e && e.sources && e.sources.length) ? e.sources : [];
  const body = e
    ? `<div class="kv"><div class="k">${esc(g2('ยุค', 'Era'))}</div><div class="v">${esc(eraLabel(e))}</div></div>
       <div class="kv"><div class="k">${esc(g2('ปี', 'Year'))}</div><div class="v">${(e.year && e.year !== 'not established') ? `<b>${esc(e.year)}</b> · ${esc(precisionLabel(e.year_precision))}` : naVal(e.year, 'ไม่ทราบปี', 'not established')}</div></div>
       <div class="kv"><div class="k">${esc(g2('ผู้สร้าง', 'Creator'))}</div><div class="v">${naVal(e.creator, 'ไม่ทราบผู้สร้าง', 'not established')}</div></div>
       <div class="kv"><div class="k">${esc(g2('บาร์ / ที่มา', 'Bar / origin'))}</div><div class="v">${naVal(e.bar, 'ไม่ทราบที่มา', 'not established')}</div></div>
       ${e.era_note ? `<div class="kv"><div class="k">${esc(g2('หมายเหตุยุค', 'Era note'))}</div><div class="v" style="font-size:13px">${esc(e.era_note)}</div></div>` : ''}`
    : `<p class="f">${esc(g2('ยังไม่มีข้อมูลยุคของสูตรนี้', 'No era recorded for this recipe.'))}</p>`;
  const garnish = e
    ? `<div class="kv"><div class="k">${esc(g2('เกล็ด/เครื่องตกแต่ง', 'Garnish'))}</div><div class="v">${naVal(e.garnish, 'ไม่มีข้อมูลเครื่องตกแต่ง', 'not established')} ${garnishChip(e.garnish_basis)}</div></div>
       ${e.garnish_note ? `<div class="kv"><div class="k">${esc(g2('หมายเหตุเครื่องตกแต่ง', 'Garnish note'))}</div><div class="v" style="font-size:13px">${esc(e.garnish_note)}</div></div>` : ''}`
    : '';
  const history = e && e.history ? `<div class="kv"><div class="k">${esc(g2('ประวัติ', 'History'))}</div><div class="v" style="font-size:14px">${esc(e.history)}</div></div>` : `<div class="kv"><div class="k">${esc(g2('ประวัติ', 'History'))}</div><div class="v">${naVal('', 'ยังไม่มีข้อมูลที่ตรวจแล้ว', 'not established')}</div></div>`;
  const sourceRow = (srcs.length || (e && e.source)) ? `<div class="kv"><div class="k">${esc(g2('ที่มา', 'Sources'))}</div><div class="v src-list">${(srcs.length ? srcs : [e.source]).map(u2 => `<div><a href="${esc(u2)}" target="_blank" rel="noopener">${esc(u2)}</a></div>`).join('')}</div></div>` : '';
  return sec('drera', 'ERA AND GARNISH', 'drink.era', body + garnish + history + sourceRow + `<div class="subsec-label">${esc(g2('เกณฑ์ที่ใช้', 'The rule used'))}</div>${legend}${DR.generalSource ? `<div class="kv"><div class="k">${esc(g2('แหล่งอ้างอิงหลัก', 'General source'))}</div><div class="v src-list"><a href="${esc(DR.generalSource)}" target="_blank" rel="noopener">${esc(DR.generalSource)}</a></div></div>` : ''}`);
}

function drinkLink(name, cls) {
  const sl = drinkSlug(name);
  if (!sl) return esc(name);
  return `<a class="${cls || 'drinklink'}" href="#/drink/${sl}">${esc(name)}</a>`;
}
function needsBlock(d) {
  const needs = Array.isArray(d.needs_bottles) ? d.needs_bottles : [];
  const note = d.needs_note_th ? `<div class="kv"><div class="k">${esc(g2('ทำไมขวดนี้', 'Why this bottle'))}</div><div class="v" style="font-size:13px">${esc(d.needs_note_th)}</div></div>` : '';
  if (needs.length) {
    const cat = CATS.files[d.type] || {};
    const rows = needs.map((id, i) => {
      const b = (cat.brands || []).find(x => x.id === id);
      const nm = (isTH() && d.needs_bottles_th && d.needs_bottles_th[i]) ? d.needs_bottles_th[i] : (b ? (b.name_th || b.name) : id);
      const href = b ? `#/cat/${esc(d.type)}/brand/${esc(id)}` : `#/cat/${esc(d.type)}`;
      return `<a class="kv rowlink" href="${href}"><div class="k">${esc(nm)}</div><div class="v" style="font-size:13px">${esc(b ? (b.abv || '') : '')}</div></a>`;
    }).join('');
    return `<p class="f">${esc(g2('ขวดที่ต้องใช้', 'The bottle this needs'))}</p>${rows}${note}`;
  }
  if (d.needs_category_th) {
    return `<p class="f">${esc(d.needs_category_th)}</p>${note}`;
  }
  if (d.works_with_any_eau_de_vie) {
    return `<p class="f">${esc(g2('สูตรนี้ใช้โอเดอวีผลไม้อะไรก็ได้', 'This recipe works with any fruit eau de vie'))}</p>${note}`;
  }
  return `<p class="f">${esc(g2('สูตรนี้ใช้' + baseLabel(baseKeyOf(d)) + 'ได้ทุกขวด', 'This recipe works with any ' + baseKeyOf(d).toLowerCase()))} · <a href="#/drinks?base=${esc(baseKeyOf(d))}">${esc(baseLabel(baseKeyOf(d)))} →</a></p>${note}`;
}
function viewDrink(id) {
  const d = DR.idx && DR.idx[id];
  if (!d) return `<div class="empty">—</div>`;
  const th = (S.th.drinks && S.th.drinks[d.name]) || '';
  const parts = String(d.ratio || '').split(/,\s*/).filter(Boolean);
  const rows = parts.map(p => `<div class="kv"><div class="k">${esc(ingTH(p.replace(/^[\d.]+\s*(ml|tsp|tbsp|dashes|dash|drops?|parts?|oz|sprigs?|wedge|slice|peel|cup)?\s*/i, '').replace(/^fresh\s+/i, '')))}</div><div class="v"><b>${esc((p.match(/^[\d.]+\s*(ml|tsp|tbsp|dashes|dash|drops?|parts?|oz|sprigs?|wedge|slice|peel|cup)?/i) || [''])[0])}</b></div></div>`).join('');
  const mshort = /shake/i.test(d.method || '') ? g2('เขย่า', 'Shake') : /stir/i.test(d.method || '') ? g2('กวน', 'Stir') : /build/i.test(d.method || '') ? g2('เสิร์ฟในแก้ว', 'Build') : g2('วิธี', 'Method');
  const brands = (d.brands || []).map(b => `<a class="kv rowlink" href="${esc(brandHref(b.id))}"><div class="k">${esc(b.name)}</div><div class="v" style="font-size:13px">${esc(b.adjustment || '')}</div></a>`).join('');
  return `<div class="hero" style="padding:18px 0 4px">
    <a href="#" onclick="history.back();return false" class="chip">← ${esc(g2('กลับ', 'Back'))}</a>
    <div class="eyebrow" style="margin-top:14px">COCKTAIL · ${esc(g2('สูตร', 'RECIPE'))}</div>
    <h1 style="font-size:30px">${esc(d.name)}</h1>
    ${th ? `<div class="th-name" style="font-size:16px">${esc(th)}</div>` : ''}
    <div class="tags" style="margin-top:10px"><span class="chip gold">${esc(d.glass || '—')}</span><span class="chip">${esc(mshort)}</span>${d.n_brands ? `<span class="chip">${d.n_brands} ${esc(g2('ขวดที่ใช้ได้', 'bottles'))}</span>` : `<span class="chip gold">${esc(g2('ใช้' + baseLabel(baseKeyOf(d)) + 'อะไรก็ได้', 'works with any ' + baseKeyOf(d).toLowerCase()))}</span>`}${(d.type && d.type !== 'mixed' && typeLabel(d.type) !== baseLabel(baseKeyOf(d))) ? `<span class="chip">${esc(typeLabel(d.type))}</span>` : ''}${eraBadge(d)}</div>
  </div>
  ${sec('dring', 'RECIPE', 'drink.recipe', rows + ((d.n_brands !== 0 && d.variants && d.variants.length) ? `<div class="kv"><div class="k">${esc(g2('สัดส่วนอื่น', 'Other versions'))}</div><div class="v" style="font-size:13px">${d.variants.map(esc).join(' · ')}</div></div>` : ''))}
  ${sec('drmethod', 'METHOD', 'drink.method', `<div class="kv"><div class="k">${esc(g2('วิธี', 'Method'))}</div><div class="v">${esc(d.method || '')}</div></div><div class="kv"><div class="k">${esc(g2('แก้ว', 'Glass'))}</div><div class="v">${esc(d.glass || '')}</div></div>${d.source ? `<div class="kv"><div class="k">${esc(g2('ที่มา', 'Source'))}</div><div class="v src-list"><a href="${esc(d.source)}" target="_blank" rel="noopener">${esc(d.source)}</a></div></div>` : ''}`)}
  ${eraSection(d)}
  ${brands ? sec('drbrands', 'WHICH BOTTLE', 'drink.brands', brands) : sec('drbrands', 'WHICH BOTTLE', 'drink.brands', needsBlock(d))}`;
}


/* ---------------- cocktail list ---------------- */
function drinkBase(d) {
  const raw = String((d && (d.base || d.base_spirit || d.spirit || (BASE_KEYS[d && d.type] ? d.type : ''))) || '').trim().toLowerCase();
  if (raw && BASE_KEYS[raw]) return BASE_KEYS[raw];
  if (DR.base && d && DR.base[d.id]) return DR.base[d.id];
  const t = ((d.ratio || '') + ' ' + (d.name || '')).toLowerCase();
  if (/\bgin\b|negroni|martini|gimlet/.test(t)) return 'Gin';
  if (/\bvodka\b|moscow|cosmo/.test(t)) return 'Vodka';
  if (/\btequila\b|mezcal|margarita/.test(t)) return 'Tequila';
  if (/\bwhisk(e)?y\b|scotch|bourbon|\brye\b/.test(t)) return 'Whisky';
  if (/\bcognac\b|brandy|sidecar/.test(t)) return 'Brandy';
  if (/champagne|prosecco|sparkling/.test(t)) return 'Wine';
  if (/\brum\b|rhum|cachaca|cachaça|mai tai|mojito|daiquiri/.test(t)) return 'Rum';
  return 'Other';
}
const DRBASE_TH = { EauDeVie: 'โอ เดอ วี', Rum: 'รัม', Gin: 'จิน', Thai: 'เหล้าไทย', Vodka: 'วอดก้า', Tequila: 'เตกีลา', Whisky: 'วิสกี้', Brandy: 'บรั่นดี', Wine: 'ไวน์', Bitter: 'บิตเทอร์ / อะเปอริทิโว', Liqueur: 'ลิเคียว', Other: 'อื่น ๆ' };
function viewDrinks(q, base) {
  if (!DR.idx) return `<div class="empty">…</div>`;
  const all = Object.keys(DR.idx).map(k => DR.idx[k]);
  const bases = {};
  all.forEach(d => { const b = drinkBase(d); bases[b] = (bases[b] || 0) + 1; });
  const order = ['Rum', 'Gin', 'EauDeVie', 'Whisky', 'Bitter', 'Vodka', 'Tequila', 'Brandy', 'Liqueur', 'Wine', 'Thai', 'Other'].filter(b => bases[b]);
  const term = (q || '').toLowerCase();
  const chips = [`<a class="chip ${!base ? 'gold' : ''}" href="#/drinks">${esc(g2('ทั้งหมด', 'All'))} · ${all.length}</a>`]
    .concat(order.map(b => `<a class="chip ${base === b ? 'gold' : ''}" href="#/drinks?base=${esc(b)}">${esc(baseLabel(b))} · ${bases[b]}</a>`)).join('');
  const groups = order.filter(b => !base || b === base).map(b => {
    const list = all.filter(d => drinkBase(d) === b && (!term || (d.name + ' ' + ((S.th.drinks || {})[d.name] || '')).toLowerCase().indexOf(term) >= 0))
      .sort((x, y) => x.name.localeCompare(y.name));
    if (!list.length) return '';
    return `<div class="group-head"><h2>${esc(baseLabel(b))}</h2><div class="group-meta"><span class="group-count">${list.length} ${esc(g2('สูตร', 'recipes'))}</span></div></div>
      <div class="drinklist">${list.map(d => `<a class="drinkrow" href="#/drink/${esc(d.id)}">
        <b>${esc(d.name)}</b>${(S.th.drinks || {})[d.name] ? `<span class="dth">${esc(S.th.drinks[d.name])}</span>` : ''}
        <span class="dmeta">${esc(d.glass || '')}${d.n_brands ? ' · ' + d.n_brands + ' ' + esc(g2('ขวด', 'bottles')) : ''} · ${esc(eraLabel(eraOf(d)) + ((eraOf(d) && eraOf(d).year && eraOf(d).year !== 'not established') ? ' ' + eraOf(d).year : ''))}</span></a>`).join('')}</div>`;
  }).join('');
  return `<div class="hero" style="padding:18px 0 4px">
    <a href="#" onclick="history.back();return false" class="chip">← ${esc(g2('กลับ', 'Back'))}</a>
    <div class="eyebrow" style="margin-top:14px">COCKTAILS · ${all.length}</div>
    <h1 style="font-size:30px">${esc(g2('ค็อกเทลทั้งหมด', 'Every cocktail'))}</h1>
    <p>${esc(g2('ทุกสูตรที่อยู่ในคลัง แยกตามเหล้าหลัก แตะชื่อเพื่อเปิดสูตรเต็ม', 'Every recipe in the library, grouped by base spirit. Tap a name for the full recipe.'))}</p>
  </div>
  <div class="drinksearch"><input type="search" id="drinkq" placeholder="${esc(g2('ค้นหาชื่อค็อกเทล', 'Search a cocktail'))}" value="${esc(q || '')}" autocomplete="off"></div>
  <div class="chips">${chips}</div>
  ${groups || `<div class="empty">${esc(g2('ไม่พบสูตรที่ตรงกับคำค้น', 'No recipe matches that search'))}</div>`}`;
}

/* ---------------- router ---------------- */
function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, qs] = raw.split('?');
  return { seg: path.split('/').filter(Boolean), q: new URLSearchParams(qs || '') };
}
let ROUTE_TOKEN = 0;
async function render() {
  if (!S.en) return;
  const token = ++ROUTE_TOKEN;
  const seg0 = parseHash().seg;
  try {
    if (seg0[0] === 'brand' && seg0[1]) await ensureBrand(seg0[1]);
    else if (seg0[0] === 'regions') await ensureRegions();
    else if (seg0[0] === 'compare') await ensureCompare();
    else if (seg0[0] === 'mixer') await ensureMixer();
    else if (seg0[0] === 'gin') { location.replace('#/cat/gin' + (seg0.length > 1 ? '/' + seg0.slice(1).join('/') : '')); return; }
    else if (seg0[0] === 'spirits') { await ensureCats(); }
    else if (seg0[0] === 'nophoto') { await ensureGin(); await ensureCats(); for (const c of catList()) { await ensureCat(c.id); } }
    else if (seg0[0] === 'cat' && seg0[1]) { await ensureCats(); await ensureCat(seg0[1]); if (seg0[2] === 'compare') await ensureCatCompare(seg0[1]); if (seg0[2] === 'brand' && seg0[3]) await ensureCatBrand(seg0[1], seg0[3]); }
    else if (seg0[0] === 'drink' || seg0[0] === 'drinks') { await ensureDrinks(); const dd = DR.idx[seg0[1]]; await ensureCats(); if (dd && dd.type && catMeta(dd.type)) await ensureCat(dd.type); }
    else if (seg0[0] === 'search') { await ensureDrinks(); await ensureCats(); }
  } catch (err) { /* view renders with what it has */ }
  if (token !== ROUTE_TOKEN) return;
  renderNow();
}
function renderNow() {
  if (!S.en) return;
  const { seg, q } = parseHash();
  const v = $('#view');
  let html = '', tab = 'home';
  if (seg[0] === 'drinks') html = viewDrinks(q.get('q') || '', q.get('base') || '');
  else if (seg[0] === 'drink' && seg[1]) html = viewDrink(seg[1]);
  else if (seg[0] === 'gin') { if (seg[1] === 'brand' && seg[2]) html = viewGinBrand(seg[2]); else if (seg[1] === 'styles') html = viewGinStyles(); else html = viewGin(); }
  else if (seg[0] === 'brand') html = viewBrand(seg[1]);
  else if (seg[0] === 'regions') html = viewRegions(seg[1]);
  else if (seg[0] === 'compare') { html = viewCompare(); tab = 'compare'; }
  else if (seg[0] === 'mixer') {
    if (location.hash !== S.mixerHash && (q.get('dir') || q.get('str') || q.get('n'))) {
      S.mixerHash = location.hash;
      if (q.get('dir')) S.mixer.dir = q.get('dir');
      if (q.get('str')) S.mixer.strength = q.get('str');
      if (q.get('n')) S.mixer.count = Math.max(1, Math.min(5, parseInt(q.get('n'), 10) || 2));
      S.mixerResults = generate();
    }
    html = viewMixer(); tab = 'mixer';
  }
  else if (seg[0] === 'search') { html = viewSearch(q.get('q') || ''); tab = 'search'; }
  else if (seg[0] === 'spirits') { html = viewSpirits(); tab = 'spirits'; }
  else if (seg[0] === 'nophoto') { html = viewNoPhoto(); tab = 'spirits'; }
  else if (seg[0] === 'cat' && seg[1]) {
    if (seg[2] === 'styles') html = viewCatStyles(seg[1]);
    else if (seg[2] === 'compare') html = viewCatCompare(seg[1]);
    else if (seg[2] === 'brand' && seg[3]) html = viewCatBrand(seg[1], seg[3]);
    else html = viewCat(seg[1]);
    tab = 'spirits';
  }
  else if (seg[0] === 'basics') html = viewBasics();
  else html = viewHome();
  v.innerHTML = html;
  wireInstall();
  if (!DR.idx && document.getElementById('statDrinks')) {
    ensureDrinks().then(() => { const e = document.getElementById('statDrinks'); if (e && DR.idx) e.textContent = Object.keys(DR.idx).length; }).catch(() => { });
  }
  $$('.tabbar a').forEach(a => a.classList.toggle('active', a.dataset.tab === tab));
  window.scrollTo(0, 0);
  if (q.get('only')) {
    const id = q.get('only').indexOf('s-') === 0 ? q.get('only') : 's-' + q.get('only');
    const keep = document.getElementById(id);
    if (keep) {
      $$('.sec').forEach(x => { if (x !== keep) x.style.display = 'none'; });
      const j = $('.jump'); if (j) j.style.display = 'none';
    }
  }
  if (q.get('at')) {
    const el = document.getElementById(q.get('at'));
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 64;
      window.scrollTo(0, Math.max(0, y));
      setTimeout(() => window.scrollTo(0, Math.max(0, y)), 350);
    }
  }
}
function applyLang(l) {
  S.lang = l;
  document.body.dataset.lang = l;
  document.documentElement.lang = l;
  $$('[data-lang-btn]').forEach(b => b.classList.toggle('on', b.dataset.langBtn === l));
  try { localStorage.setItem('dl-lang', l); } catch (e) { }
  if (S.en) { S.mixerResults = null; render(); }
}

/* ---------------- events ---------------- */
function onClick(e) {
  const t = e.target;
  const langBtn = t.closest('[data-lang-btn]');
  if (langBtn) { applyLang(langBtn.dataset.langBtn); return; }

  const cmpBtn = t.closest('[data-toggle-all]');
  if (cmpBtn) {
    S.cmpAll = !S.cmpAll;
    render();
    const box = document.getElementById('cmpall');
    if (box && S.cmpAll) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  const enChip = t.closest('[data-toggle-en]');
  if (enChip) {
    const s = enChip.closest('.sec');
    if (s) { s.classList.toggle('show-en'); enChip.classList.toggle('on'); }
    return;
  }
  const jump = t.closest('[data-jump]');
  if (jump) {
    e.preventDefault();
    const el = document.getElementById(jump.dataset.jump);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  const dirBtn = t.closest('[data-dir]');
  if (dirBtn) { S.mixer.dir = dirBtn.dataset.dir; S.mixerResults = null; render(); return; }
  const strBtn = t.closest('[data-str]');
  if (strBtn) { S.mixer.strength = strBtn.dataset.str; S.mixerResults = null; render(); return; }
  const step = t.closest('[data-step]');
  if (step) {
    S.mixer.count = Math.max(1, Math.min(5, S.mixer.count + Number(step.dataset.step)));
    render();
    return;
  }
  if (t.closest('#build')) {
    S.mixerResults = generate();
    render();
    const el = $('.results');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
}
function onInput(e) {
  if (e.target.id === 'drinkq') {
    const term = e.target.value.toLowerCase().trim();
    document.querySelectorAll('#view .drinkrow').forEach(a => {
      a.style.display = (!term || a.textContent.toLowerCase().indexOf(term) >= 0) ? '' : 'none';
    });
    document.querySelectorAll('#view .group-head').forEach(h => {
      const list = h.nextElementSibling;
      if (!list) return;
      const any = [...list.querySelectorAll('.drinkrow')].some(a => a.style.display !== 'none');
      h.style.display = list.style.display = any ? '' : 'none';
      list.style.display = any ? '' : 'none';
    });
    return;
  }
  if (e.target.id !== 'q') return;
  const q = e.target.value;
  const box = $('#results');
  if (box) box.innerHTML = searchResults(q);
}

/* ---------------- install prompt ---------------- */
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  installEvt = e;
  document.body.classList.add('can-install');
});
window.addEventListener('appinstalled', () => {
  installEvt = null;
  document.body.classList.remove('can-install');
});
function wireInstall() {
  const btn = document.getElementById('installbtn');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    if (!installEvt) return;
    installEvt.prompt();
    try { await installEvt.userChoice; } catch (e) { }
    installEvt = null;
    document.body.classList.remove('can-install');
  });
}

/* ---------------- boot ---------------- */
function syncCounts() {
  const st = S.en.stats || {};
  const nB = st.brands || S.en.brands.length;
  const nD = st.drinks || 0;
  const nG = (S.en.groups || []).length;
  UI['home.allRums'] = ['ทั้ง ' + nB + ' ขวด', 'All ' + nB + ' bottles'];
  UI['home.regions'] = ['พื้นที่ผลิต ' + nG + ' กลุ่ม', nG + ' production groups'];
  UI['mixer.honest'] = ['เครื่องมือนี้เลือกจากค็อกเทล ' + nD + ' สูตรที่อยู่ในคลังของแอป ไม่ได้คิดสูตรใหม่ขึ้นมา และเลือกจากคะแนนรสของรัมแต่ละขวดกับวัตถุดิบในสูตร ไม่ได้สุ่ม',
                        'This picks from the ' + nD + ' cocktails already in the library. It does not invent new drinks, and it chooses from each rum\'s taste scores and the ingredients in the spec, not at random.'];
  UI['search.hint'] = ['พิมพ์เพื่อค้นหาทั่วทั้ง ' + nB + ' ขวดและ ' + nD + ' สูตร', 'Type to search all ' + nB + ' bottles and ' + nD + ' drinks'];
}

async function boot() {
  let saved = null;
  try { saved = localStorage.getItem('dl-lang'); } catch (e) { }
  if (saved === 'en' || saved === 'th') S.lang = saved;
  try {
    const enRes = await fetch(stamped('data/index.json'), { cache: 'no-cache' });
    if (!enRes.ok) throw new Error('data/index.json HTTP ' + enRes.status);
    S.en = await enRes.json();
    S.th = Object.assign({ fields: {}, drinks: {}, methods: {}, glasses: {} }, S.en.th || {});
    mergeTH(S.en.th);
    syncCounts();
    try { S.chunks = await ensureJSON('data/meta/chunks.json'); } catch (e) { S.chunks = S.en.chunks || {}; }
    try {
      const ex = await ensureJSON('data/meta/extra.json');
      (ex.groups || []).forEach(g => { if (!(S.en.groups || []).some(x => x.id === g.id)) S.en.groups.push(g); });
      (ex.brands || []).forEach(b => { if (!S.en.brands.some(x => x.id === b.id)) S.en.brands.push(b); });
      Object.keys(ex.chunks || {}).forEach(k => { S.chunks[k] = ex.chunks[k]; });
      if (ex.stats) ['brands', 'drinks', 'expr', 'sources'].forEach(k => { if (ex.stats[k]) S.en.stats[k] = (S.en.stats[k] || 0) + ex.stats[k]; });
      mergeTH(ex.th);
      syncCounts();
    } catch (e) { }
    try {
      const im = await ensureJSON('data/img-thai.json');
      Object.keys(im).forEach(id => {
        IMGX[id] = im[id];
        const sm = S.en.brands.find(b => b.id === id);
        if (sm) sm.images = { bottle_image_url: im[id], source: 'his own photo, cropped and converted' };
      });
    } catch (e) { }
    try { mergeTH(await ensureJSON('data/meta/th-names.json')); } catch (e) { }
    try {
      const its = await ensureJSON('data/img-thai-spirits.json');
      Object.keys(its || {}).forEach(id => {
        if (id === 'note' || id.charAt(0) === '_') return;
        const v = its[id] || {};
        const url = typeof v === 'string' ? v : v.url;
        if (!url) return;
        IMGX[id] = url;
        const b = (((CATS.files || {})['thai-spirits'] || {}).brands || []).find(x => x.id === id);
        if (b) b.images = Object.assign({}, b.images || {}, { bottle_image_url: url, source_page: v.source || '' });
      });
    } catch (e) { }
    try {
      const ish = await ensureJSON('data/img-shochu.json');
      Object.keys(ish || {}).forEach(id => {
        if (id === 'note' || id.charAt(0) === '_') return;
        const v = ish[id] || {};
        const url = typeof v === 'string' ? v : v.url;
        if (!url) return;
        IMGX[id] = url;
        const b = (((CATS.files || {}).shochu || {}).brands || []).find(x => x.id === id);
        if (b) b.images = Object.assign({}, b.images || {}, { bottle_image_url: url, source_page: v.source || '' });
      });
    } catch (e) { }
    try {
      const isj = await ensureJSON('data/img-soju.json');
      Object.keys(isj || {}).forEach(id => {
        if (id === 'note' || id.charAt(0) === '_') return;
        const v = isj[id] || {};
        const url = typeof v === 'string' ? v : v.url;
        if (!url) return;
        IMGX[id] = url;
        const b = (((CATS.files || {}).soju || {}).brands || []).find(x => x.id === id);
        if (b) b.images = Object.assign({}, b.images || {}, { bottle_image_url: url, source_page: v.source || '' });
      });
    } catch (e) { }
    try {
      const igr = await ensureJSON('data/img-grappa.json');
      Object.keys(igr || {}).forEach(id => {
        if (id === 'note' || id.charAt(0) === '_') return;
        const v = igr[id] || {};
        const url = typeof v === 'string' ? v : v.url;
        if (!url) return;
        IMGX[id] = url;
        const b = (((CATS.files || {}).grappa || {}).brands || []).find(x => x.id === id);
        if (b) b.images = Object.assign({}, b.images || {}, { bottle_image_url: url, source_page: v.source || '' });
      });
    } catch (e) { }
    try {
      const isk = await ensureJSON('data/img-sake.json');
      Object.keys(isk || {}).forEach(id => {
        if (id === 'note' || id.charAt(0) === '_') return;
        const v = isk[id] || {};
        const url = typeof v === 'string' ? v : v.url;
        if (!url) return;
        IMGX[id] = url;
        const b = (((CATS.files || {}).sake || {}).brands || []).find(x => x.id === id);
        if (b) b.images = Object.assign({}, b.images || {}, { bottle_image_url: url, source_page: v.source || '' });
      });
    } catch (e) { }
    try {
      const iv = await ensureJSON('data/img-vermouth.json');
      Object.keys(iv || {}).forEach(id => {
        if (id === 'note' || id.charAt(0) === '_') return;
        const v = iv[id] || {};
        const url = typeof v === 'string' ? v : v.url;
        if (!url) return;
        IMGX[id] = url;
        const b = (((CATS.files || {}).vermouth || {}).brands || []).find(x => x.id === id);
        if (b) b.images = Object.assign({}, b.images || {}, { bottle_image_url: url, source_page: v.source || '' });
      });
    } catch (e) { }
    try {
      const ig = await ensureJSON('data/img-gin.json');
      Object.keys(ig || {}).forEach(id => {
        if (id === 'note' || id.charAt(0) === '_') return;
        const v = ig[id] || {};
        const url = typeof v === 'string' ? v : v.url;
        if (!url) return;
        IMGX[id] = url;
        const b = (((CATS.files || {}).gin || {}).brands || []).find(x => x.id === id);
        if (b) b.images = Object.assign({}, b.images || {}, { bottle_image_url: url, source_page: v.source || '' });
      });
    } catch (e) { }
    try {
      const ic = await ensureJSON('data/img-cognac.json');
      Object.keys(ic || {}).forEach(id => {
        if (id === 'note' || id.charAt(0) === '_') return;
        const v = ic[id] || {};
        const url = typeof v === 'string' ? v : v.url;
        if (!url) return;
        IMGX[id] = url;
        const b = (((CATS.files || {}).cognac || {}).brands || []).find(x => x.id === id);
        if (b) b.images = Object.assign({}, b.images || {}, { bottle_image_url: url, source_page: v.source || '' });
      });
    } catch (e) { }
    try {
      const iz = await ensureJSON('data/img-mezcal.json');
      Object.keys(iz || {}).forEach(id => {
        if (id === 'note' || id.charAt(0) === '_') return;
        const v = iz[id] || {};
        const url = typeof v === 'string' ? v : v.url;
        if (!url) return;
        IMGX[id] = url;
        const b = (((CATS.files || {}).mezcal || {}).brands || []).find(x => x.id === id);
        if (b) b.images = Object.assign({}, b.images || {}, { bottle_image_url: url, source_page: v.source || '' });
      });
    } catch (e) { }
    try {
      const it = await ensureJSON('data/img-tequila.json');
      Object.keys(it || {}).forEach(id => {
        if (id === 'note' || id.charAt(0) === '_') return;
        const v = it[id] || {};
        const url = typeof v === 'string' ? v : v.url;
        if (!url) return;
        IMGX[id] = url;
        const b = (((CATS.files || {}).tequila || {}).brands || []).find(x => x.id === id);
        if (b) b.images = Object.assign({}, b.images || {}, { bottle_image_url: url, source_page: v.source || '' });
      });
    } catch (e) { }
    try {
      const iv = await ensureJSON('data/img-vodka.json');
      Object.keys(iv || {}).forEach(id => {
        if (id === 'note' || id.charAt(0) === '_') return;
        const v = iv[id] || {};
        const url = typeof v === 'string' ? v : v.url;
        if (!url) return;
        IMGX[id] = url;
        const b = (((CATS.files || {}).vodka || {}).brands || []).find(x => x.id === id);
        if (b) b.images = Object.assign({}, b.images || {}, { bottle_image_url: url, source_page: v.source || '' });
      });
    } catch (e) { }
    try {
      const iw = await ensureJSON('data/img-whisky.json');
      Object.keys(iw || {}).forEach(id => {
        if (id === 'note' || id.charAt(0) === '_') return;
        const v = iw[id] || {};
        const url = typeof v === 'string' ? v : v.url;
        if (!url) return;
        IMGX[id] = url;
        const b = ((CATS.files || {}).whisky || {}).brands ? CATS.files.whisky.brands.find(x => x.id === id) : null;
        if (b) b.images = Object.assign({}, b.images || {}, { bottle_image_url: url, source: v.source || '' });
      });
    } catch (e) { }
    try {
      const ib = await ensureJSON('data/img-brands.json');
      Object.keys(ib || {}).forEach(id => {
        const v = ib[id] || {};
        const url = typeof v === 'string' ? v : v.url;
        if (!url) return;
        IMGX[id] = url;
        const b = (S.en.brands || []).find(x => x.id === id);
        if (b) b.images = Object.assign({}, b.images || {}, { bottle_image_url: url, source: v.source || '', image_kind: v.kind || '' });
      });
    } catch (e) { }
    const qp = parseHash().q.get('lang');
    if (qp === 'en' || qp === 'th') S.lang = qp;
    buildIndex();
    document.addEventListener('click', onClick);
    document.addEventListener('input', onInput);
    window.addEventListener('hashchange', render);
    applyLang(S.lang);
  } catch (err) {
    $('#view').innerHTML = `<div class="empty">โหลดข้อมูลไม่สำเร็จ / Could not load data<br><span style="font-size:12px">${esc(err.message)}</span></div>`;
  }
}
boot();
