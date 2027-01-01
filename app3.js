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
      DR.eraRuleTextTh = mt.era_rule_th || '';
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
/* place names in the bar/origin row read Thai; venue names stay Latin (v281) */
const PLACE_TH = {"United States": "สหรัฐอเมริกา", "Don the Beachcomber, Hollywood": "Don the Beachcomber, ฮอลลีวูด", "Havana, Cuba": "ฮาวานา, คิวบา", "Cuba": "คิวบา", "El Floridita, Havana": "El Floridita, ฮาวานา", "Hotel Nacional, Havana": "Hotel Nacional, ฮาวานา", "Trader Vic's, Oakland, California": "Trader Vic's, โอ๊กแลนด์, แคลิฟอร์เนีย", "Soho Brasserie, London": "Soho Brasserie, ลอนดอน", "Paris, France": "ปารีส, ฝรั่งเศส", "Harry's New York Bar, Paris": "Harry's New York Bar, ปารีส", "New Orleans, Louisiana": "นิวออร์ลีนส์, ลุยเซียนา", "New York City": "นิวยอร์กซิตี้", "Milk & Honey, New York City": "Milk & Honey, นิวยอร์กซิตี้", "Martinique and Guadeloupe": "มาร์ตินีกและกวาเดอลูป", "Daiquiri iron mine, Santiago de Cuba": "เหมืองเหล็กไดกิริ, ซานติอาโกเดอกูบา", "Sloppy Joe's Bar, Havana": "Sloppy Joe's Bar, ฮาวานา", "Berlin, Germany": "เบอร์ลิน, เยอรมนี", "Soggy Dollar Bar, Jost Van Dyke, British Virgin Islands": "Soggy Dollar Bar, จอสต์แวนไดก์, หมู่เกาะบริติชเวอร์จิน", "Death & Co., New York": "Death & Co., นิวยอร์ก", "London": "ลอนดอน", "Royal Navy": "ราชนาวีอังกฤษ", "Barbados": "บาร์เบโดส", "Los Angeles": "ลอสแอนเจลิส", "Kuala Lumpur Hilton, Malaysia": "Kuala Lumpur Hilton, มาเลเซีย", "Caribbean": "แคริบเบียน", "Bermuda": "เบอร์มิวดา", "Piracicaba, Sao Paulo, Brazil": "ปิราซีกาบา, เซาเปาโล, บราซิล", "Caribe Hilton, San Juan, Puerto Rico": "Caribe Hilton, ซานฮวน, เปอร์โตริโก", "Metropolitan Hotel, Brussels": "Metropolitan Hotel, บรัสเซลส์", "Jamaica": "จาเมกา", "LAB, London": "LAB, ลอนดอน", "Britain": "อังกฤษ", "Sontaya, Thailand": "Sontaya, ไทย", "VinExpo, Bordeaux, France": "VinExpo, บอร์โด, ฝรั่งเศส", "British India (army and colonial service)": "อินเดียสมัยอังกฤษ (กองทัพและราชการอาณานิคม)", "Caffe Casoni, Florence, Italy": "Caffe Casoni, ฟลอเรนซ์, อิตาลี", "New York": "นิวยอร์ก", "Detroit Athletic Club, Detroit": "Detroit Athletic Club, ดีทรอยต์", "Grosvenor House, London": "Grosvenor House, ลอนดอน", "Philadelphia": "ฟิลาเดลเฟีย", "Savoy Hotel, London": "Savoy Hotel, ลอนดอน", "Milan, Italy": "มิลาน, อิตาลี", "Veneto, Italy": "เวเนโต, อิตาลี", "Bar Basso, Milan": "Bar Basso, มิลาน", "Italy": "อิตาลี", "Caffe Campari, Milan": "Caffe Campari, มิลาน", "Cock'n'Bull, Hollywood (credit disputed)": "Cock'n'Bull, ฮอลลีวูด (เครดิตยังโต้แย้ง)", "Imperial Cabinet Saloon, New Orleans": "Imperial Cabinet Saloon, นิวออร์ลีนส์", "Shoemaker's Bar, Washington DC": "Shoemaker's Bar, วอชิงตัน ดี.ซี.", "London, England": "ลอนดอน, อังกฤษ", "New York Bar (later Harry's), Paris": "New York Bar (ต่อมาคือ Harry's), ปารีส", "Foynes flying-boat terminal, Ireland": "ท่าอากาศยานเครื่องบินทะเลฟอยนส์, ไอร์แลนด์", "Ritz Hotel, Paris": "Ritz Hotel, ปารีส", "Harry's Bar, Venice": "Harry's Bar, เวนิส", "Morris' Bar, Lima, Peru": "Morris' Bar, ลิมา, เปรู", "Rancho La Gloria, Baja California, Mexico": "Rancho La Gloria, บาฮากาลิฟอร์เนีย, เม็กซิโก", "Tommy's, San Francisco": "Tommy's, ซานฟรานซิสโก", "Palms In The Jungle, Anaheim, California": "Palms In The Jungle, แอนาไฮม์, แคลิฟอร์เนีย", "Don the Beachcomber, Palm Springs": "Don the Beachcomber, ปาล์มสปริงส์"};
function placeTH(p){ const k=String(p||'').trim(); return (isTH() && PLACE_TH[k]) ? PLACE_TH[k] : p; }
function eraSection(d) {
  const e = eraOf(d);
  const rule = String((isTH() ? (DR.eraRuleTextTh || DR.eraRuleText) : DR.eraRuleText) || '');
  const legend = rule ? `<p class="f" style="font-size:13px">${esc(rule)}</p>` : '';
  const srcs = (e && e.sources && e.sources.length) ? e.sources : [];
  const body = e
    ? `<div class="kv"><div class="k">${esc(g2('ยุค', 'Era'))}</div><div class="v">${esc(eraLabel(e))}</div></div>
       <div class="kv"><div class="k">${esc(g2('ปี', 'Year'))}</div><div class="v">${(e.year && e.year !== 'not established') ? `<b>${esc(e.year)}</b> · ${esc(precisionLabel(e.year_precision))}` : naVal(e.year, 'ไม่ทราบปี', 'not established')}</div></div>
       <div class="kv"><div class="k">${esc(g2('ผู้สร้าง', 'Creator'))}</div><div class="v">${naVal(e.creator, 'ไม่ทราบผู้สร้าง', 'not established')}</div></div>
       <div class="kv"><div class="k">${esc(g2('บาร์ / ที่มา', 'Bar / origin'))}</div><div class="v">${esc(placeTH(naVal(e.bar, 'ไม่ทราบที่มา', 'not established')))}</div></div>
       ${(isTH() ? (e.era_note_th || e.era_note) : e.era_note) ? `<div class="kv"><div class="k">${esc(g2('หมายเหตุยุค', 'Era note'))}</div><div class="v" style="font-size:13px">${esc(isTH() ? (e.era_note_th || e.era_note) : e.era_note)}</div></div>` : ''}`
    : `<p class="f">${esc(g2('ยังไม่มีข้อมูลยุคของสูตรนี้', 'No era recorded for this recipe.'))}</p>`;
  const garnish = e
    ? `<div class="kv"><div class="k">${esc(g2('เกล็ด/เครื่องตกแต่ง', 'Garnish'))}</div><div class="v">${esc(isTH() && e.garnish && !/[\u0e00-\u0e7f]/.test(e.garnish) ? ingTH(e.garnish) : naVal(e.garnish, 'ไม่มีข้อมูลเครื่องตกแต่ง', 'not established'))} ${garnishChip(e.garnish_basis)}</div></div>
       ${e.garnish_note ? `<div class="kv"><div class="k">${esc(g2('หมายเหตุเครื่องตกแต่ง', 'Garnish note'))}</div><div class="v" style="font-size:13px">${esc(e.garnish_note)}</div></div>` : ''}`
    : '';
  /* drink histories are written in Thai first and the English kept as the translation, so Thai
     mode shows the Thai text and English mode discloses that it is translated (v280) */
  const hTh = e && e.history_th;
  const hTxt = hTh ? (isTH() ? hTh : (e.history || '')) : (e && e.history ? e.history : '');
  const hNote = hTh ? `<p class="f" style="font-size:12px;opacity:.8">${esc(g2('ประวัตินี้เขียนขึ้นเป็นภาษาไทย ฉบับภาษาอังกฤษเป็นการแปลจากต้นฉบับไทย', 'This history was written in Thai; the English here is the translation.'))}</p>` : '';
  const history = hTxt ? `<div class="kv"><div class="k">${esc(g2('ประวัติ', 'History'))}</div><div class="v" style="font-size:14px">${esc(hTxt)}</div></div>${hNote}` : `<div class="kv"><div class="k">${esc(g2('ประวัติ', 'History'))}</div><div class="v">${naVal('', 'ยังไม่มีข้อมูลที่ตรวจแล้ว', 'not established')}</div></div>`;
  const sourceRow = (srcs.length || (e && e.source)) ? `<div class="kv"><div class="k">${esc(g2('ที่มา', 'Sources'))}</div><div class="v src-list">${(srcs.length ? srcs : [e.source]).map(u2 => `<div><a href="${esc(u2)}" target="_blank" rel="noopener">${esc(u2)}</a></div>`).join('')}</div></div>` : '';
  return sec('drera', 'ERA AND GARNISH', 'drink.era', body + garnish + history + sourceRow + `<div class="subsec-label">${esc(g2('เกณฑ์ที่ใช้', 'The rule used'))}</div>${legend}${DR.generalSource ? `<div class="kv"><div class="k">${esc(g2('แหล่งอ้างอิงหลัก', 'General source'))}</div><div class="v src-list"><a href="${esc(DR.generalSource)}" target="_blank" rel="noopener">${esc(DR.generalSource)}</a></div></div>` : ''}`);
}

const DRINK_NAME_TH = {
  'Sipping neat': 'ดื่มเพียว', 'Whisky Highball': 'ไฮบอลวิสกี้', 'Old Fashioned': 'ออลด์แฟชั่น',
  'Whisky Sour': 'วิสกี้ซาวร์', 'Rob Roy': 'ร็อบรอย', 'Rusty Nail': 'รัสตีเนล',
  'Godfather': 'กอดฟาเธอร์', 'Manhattan': 'แมนฮัตตัน', 'Boulevardier': 'บูเลอวาร์ดิเย',
  'Mint Julep': 'มินต์จูเลป', 'Penicillin': 'เพนิซิลลิน', 'Blood and Sand': 'บลัดแอนด์แซนด์',
  'Hot Toddy': 'ฮอตทอดดี', 'Whisky Soda': 'วิสกี้โซดา',
  'Moscow Mule': 'มอสโกมูล', 'Vodka Martini': 'วอดก้ามาร์ตินี', 'Vodka Soda': 'วอดก้าโซดา',
  'Bloody Mary': 'บลัดดีแมรี', 'Cosmopolitan': 'คอสโมโพลิแทน', 'Espresso Martini': 'เอสเปรสโซมาร์ตินี',
  'Screwdriver': 'สกรูดไรเวอร์', 'White Russian': 'ไวต์รัสเซียน', 'Black Russian': 'แบล็กรัสเซียน',
  'Sea Breeze': 'ซีบรีซ', 'Cape Cod': 'เคปคอด', 'French Martini': 'เฟรนช์มาร์ตินี',
  'Vesper': 'เวสเปอร์', 'Gimlet': 'กิมเล็ต', 'Mule': 'มูล', 'Vodka Tonic': 'วอดก้าโทนิก',
  'Sidecar': 'ไซด์คาร์', 'French 75': 'เฟรนช์ 75', 'Brandy Alexander': 'แบรนดีอเล็กซานเดอร์',
  'Between the Sheets': 'บีทวีนเดอะชีตส์', 'Vieux Carré': 'วีเยอคาเร', 'Sazerac': 'ซาซีแรก',
  'Japanese Cocktail': 'เจแปนีสค็อกเทล', 'Stinger': 'สติงเกอร์', 'Alexander': 'อเล็กซานเดอร์',
  'Corpse Reviver #2': 'คอร์ปส์รีไวเวอร์ #2', 'Champs-Élysées': 'ชองเซลิเซ',
  'Cognac and tonic': 'คอนยัคโทนิก', 'Sipping neat': 'ดื่มเพียว',
  'Mezcal Margarita': 'เมซกัลมาการิต้า', 'Mezcal Negroni': 'เมซกัลเนโกรนี',
  'Oaxaca Old Fashioned': 'โออาฮากาออลด์แฟชั่น', 'Naked and Famous': 'เนกด์แอนด์เฟมัส',
  'Mezcal Mule': 'เมซกัลมูล', 'Mezcal Sour': 'เมซกัลซาวเออร์', 'Tia Mia': 'เทียมีอา',
  'Division Bell': 'ดิวิชันเบลล์', 'El Diablo': 'เอลเดียโบล'
};
function drinkTH(name) { return (S.th.drinks || {})[name] || DRINK_NAME_TH[name] || ''; }
function drinkLink(name, cls) {
  const sl = drinkSlug(name);
  const label = (isTH() && drinkTH(name)) || name;
  if (!sl) return esc(label);
  return `<a class="${cls || 'drinklink'}" href="#/drink/${sl}">${esc(label)}</a>`;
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
/* Thai for the method strings the drink records carry; exact-match, English stays the fallback */
const METHOD_TH = {"Build over ice": "เทส่วนผสมลงในแก้วที่มีน้ำแข็ง", "Shake, double strain": "เขย่าแล้วกรองสองชั้น", "Shake": "เขย่า", "Shake all ingredients with ice. Fine strain into chilled glass.": "เขย่าส่วนผสมทั้งหมดกับน้ำแข็ง กรองละเอียดลงแก้วที่แช่เย็น", "Shake over crushed ice": "เขย่ากับน้ำแข็งบด", "Build over plenty of ice": "เทลงในแก้วที่ใส่น้ำแข็งเต็มแก้ว", "Press, build, top with soda": "กดสมุนไพรให้แตก เทลงแก้ว เติมโซดา", "Stir over a large cube, express the peel": "กวนกับน้ำแข็งก้อนใหญ่ บีบเปลือกส้มให้หอม", "Stir, strain": "กวนแล้วกรอง", "Build over ice, churn": "เทลงในแก้วที่มีน้ำแข็ง คนให้เย็น", "Shake, strain over ice": "เขย่าแล้วกรองลงบนน้ำแข็ง", "Build over ice, churn, nutmeg": "เทลงในแก้วที่มีน้ำแข็ง คนให้เย็น โรยลูกจันทน์เทศ", "Float on the back of a spoon": "รินลงบนหลังช้อนให้ลอยเป็นชั้น", "Serve in a copita": "เสิร์ฟในแก้วโคปิตา", "Shake, strain": "เขย่าแล้วกรอง", "Build over ice, stir": "เทลงในแก้วที่มีน้ำแข็งแล้วคน", "Stir": "กวน", "Shake and top": "เขย่าแล้วเติมโซดา", "Pour all ingredients into ice-filled glass. Briefly stir.": "เทส่วนผสมทั้งหมดลงแก้วที่ใส่น้ำแข็ง คนสั้น ๆ", "Shake all ingredients with ice. Strain back into shaker. Dry shake (without ice). Fine strain into ice-filled glass.": "เขย่าส่วนผสมกับน้ำแข็ง เทกลับลงเชกเกอร์ เขย่าแห้ง (ไม่ใส่น้ำแข็ง) กรองละเอียดลงแก้วที่ใส่น้ำแข็ง", "Shake all ingredients with ice and strain back into shaker. Dry shake (without ice). Fine strain into chilled glass.": "เขย่าส่วนผสมกับน้ำแข็งแล้วกรองกลับลงเชกเกอร์ เขย่าแห้ง (ไม่ใส่น้ำแข็ง) กรองละเอียดลงแก้วที่แช่เย็น", "Shake all ingredients with ice. Strain into ice-filled glass.": "เขย่าส่วนผสมกับน้ำแข็ง กรองลงแก้วที่ใส่น้ำแข็ง", "Shake all ingredients with ice. Strain into glass filled with crushed ice.": "เขย่าส่วนผสมกับน้ำแข็ง กรองลงแก้วที่ใส่น้ำแข็งบด", "Build in the glass, express the disc, drop it in": "เทลงในแก้ว บีบเปลือกส้มให้หอมแล้วหย่อนลงไป", "Shake hard with ice, double strain into a chilled coupe": "เขย่าแรงกับน้ำแข็ง กรองสองชั้นลงแก้วคูเป้ที่แช่เย็น", "Build, churn": "เทลงในแก้ว คนให้เย็น", "Stir, strain into a chilled coupe": "กวนแล้วกรองลงแก้วคูเป้ที่แช่เย็น", "Build, top with soda": "เทลงในแก้ว เติมโซดา", "Build over ice, slap the basil": "เทลงในแก้วที่มีน้ำแข็ง ตบใบโหระพาให้หอม", "Stir, strain over a cube": "กวนแล้วกรองลงบนน้ำแข็งก้อน", "Build": "เทส่วนผสมลงในแก้ว", "Serve": "เสิร์ฟ", "Build over crushed ice": "เทส่วนผสมลงในแก้วที่ใส่น้ำแข็งบด", "Drop": "หย่อนลงไป", "Shake, strain over crushed ice, mint and spent lime shell": "เขย่าแล้วกรองลงบนน้ำแข็งบด ใส่ใบมิ้นต์และเปลือกมะนาวที่คั้นแล้ว", "Build or shake as listed": "เทลงแก้วหรือเขย่าตามที่ระบุ", "Shake hard, double strain": "เขย่าแรง กรองสองชั้น", "Build over ice, squeeze the lime in, stir once": "เทลงในแก้วที่มีน้ำแข็ง บีบมะนาวลงไป คนหนึ่งครั้ง", "Muddle lime and sugar, add cachaça and ice, churn": "ตำมะนาวกับน้ำตาล เติมคาชาซาและน้ำแข็ง คนให้เย็น", "Blend or shake": "ปั่นหรือเขย่า", "Serve in a copita with water": "เสิร์ฟในแก้วโคปิตาพร้อมน้ำเปล่า", "Shake, strain over crushed ice": "เขย่าแล้วกรองลงบนน้ำแข็งบด", "Churn with crushed ice": "คนกับน้ำแข็งบดให้เย็น", "Blend with crushed ice": "ปั่นกับน้ำแข็งบด", "Batch ahead, serve over ice": "ผสมเป็นชุดไว้ล่วงหน้า เสิร์ฟบนน้ำแข็ง", "Build over ice, grate nutmeg": "เทลงในแก้วที่มีน้ำแข็ง ขูดลูกจันทน์เทศโรย", "Build in a heatproof glass": "เทส่วนผสมลงในแก้วทนความร้อน", "Build in a glass": "เทส่วนผสมลงในแก้ว", "Dry shake, then shake with ice": "เขย่าแห้งก่อน แล้วเขย่ากับน้ำแข็ง", "Stir over a cube": "กวนกับน้ำแข็งก้อน", "Shake and pour into a rocks glass; rosemary and dried pineapple garnish": "เขย่าแล้วเทลงแก้วร็อกส์ แต่งด้วยโรสแมรีและสับปะรดอบแห้ง", "Build over ice, slap the aromatics": "เทลงในแก้วที่มีน้ำแข็ง ตบสมุนไพรให้หอม", "Stir all ingredients with ice. Strain into ice-filled glass (preferably over a large cube or chunk of block ice).": "กวนส่วนผสมทั้งหมดกับน้ำแข็ง กรองลงแก้วที่ใส่น้ำแข็ง (ถ้าได้ ให้กรองลงบนน้ำแข็งก้อนใหญ่หรือน้ำแข็งแท่ง)", "Pour all ingredients into chilled glass. Fill glass with ice.": "เทส่วนผสมทั้งหมดลงแก้วที่แช่เย็น เติมน้ำแข็งให้เต็มแก้ว", "Squeeze orange juice using pillar or elbow press and fine strain to remove any flesh. Dry blend the freshly squeezed juice at high speed (without ice) to make \"fluffy\". Pour bitter liqueur, sugar syrup and half of the orange juice into glass over 2 cubes of ice and stir. Fill glass with more ice (3 cubes) and fill with rest of fluffy orange juice.": "คั้นน้ำส้มด้วยเครื่องคั้นแบบกดหรือแบบคันโยก แล้วกรองละเอียดเอาเนื้อออก ปั่นน้ำส้มที่คั้นสดด้วยความเร็วสูงแบบไม่ใส่น้ำแข็งให้เป็นเนื้อฟู เทลิเคียวร์ขม น้ำเชื่อม และน้ำส้มครึ่งหนึ่งลงในแก้วที่มีน้ำแข็ง 2 ก้อน คนให้เข้ากัน เติมน้ำแข็งเพิ่ม 3 ก้อนให้เต็มแก้ว แล้วเติมน้ำส้มฟูที่เหลือ", "Stir all ingredients with ice. Strain into ice-filled glass (preferably a large cube or chunk of block ice).": "กวนส่วนผสมทั้งหมดกับน้ำแข็ง กรองลงแก้วที่ใส่น้ำแข็ง (ถ้าได้ ให้ใช้น้ำแข็งก้อนใหญ่หรือน้ำแข็งแท่ง)", "Pour first 3 ingredients into copper mug/glass and stir. Two-thirds fill vessel with cubed ice. Top with ginger beer and crown with crushed ice.": "เทส่วนผสมสามอย่างแรกลงในแก้วทองแดง คนให้เข้ากัน เติมน้ำแข็งก้อนให้ได้สองในสามของแก้ว เติมเบียร์ขิง แล้วโปะปากแก้วด้วยน้ำแข็งบด", "Shake first 3 ingredients with ice. Strain into chilled glass. (No ice in glass.) top with soda.": "เขย่าส่วนผสมสามอย่างแรกกับน้ำแข็ง กรองลงแก้วที่แช่เย็น (ไม่ใส่น้ำแข็งในแก้ว) แล้วเติมโซดา", "Shake first 8 ingredients with ice and strain back into shaker. Dry shake (without ice) to emulsify. Slowly pour two-thirds of the shaker's contents from a higher-than-normal height into a chilled empty glass (no ice in the glass) while simultaneously pouring soda with your other hand. (The cocktail and soda should form a single stream of liquid falling into the glass.) As when pouring a Guinness, to achieve a perfect head on a Ramos Gin Fizz, leave TO settle for at least a minute. Ideally, during this settling period, the glass should be placed in a glass-froster/fridge/freezer. Pour the final contents of the shaker into the glass. As you do so, the head should rise like a souffle.": "เขย่าส่วนผสมแปดอย่างแรกกับน้ำแข็ง แล้วกรองกลับลงเชกเกอร์ เขย่าแห้ง (ไม่ใส่น้ำแข็ง) ให้เข้ากันเป็นเนื้อเดียว ค่อย ๆ รินส่วนผสมสองในสามจากที่สูงกว่าปกติลงในแก้วเปล่าที่แช่เย็น (ไม่ใส่น้ำแข็ง) พร้อมรินโซดาด้วยมืออีกข้าง ตัวค็อกเทลกับโซดาควรไหลเป็นสายเดียวลงในแก้ว เพื่อให้ได้ฟองสวยเหมือนรินกินเนสส์ ให้ตั้งทิ้งไว้อย่างน้อยหนึ่งนาที ระหว่างนั้นควรวางแก้วในช่องแช่แข็งหรือตู้เย็น แล้วจึงเทส่วนผสมที่เหลือในเชกเกอร์ลงแก้ว ฟองจะพองขึ้นเหมือนซูเฟล่", "Shake first 3 ingredients with ice. Strain into ice-filled glass. Top with soda.": "เขย่าส่วนผสมสามอย่างแรกกับน้ำแข็ง กรองลงแก้วที่ใส่น้ำแข็ง เติมโซดา", "Pour pimm's into glass half filled with ice. Add fruit and fill glass with more ice. Top with equal parts lemonade and ginger ale (or just use lemonade, or ginger ale). Briefly stir.": "เทพิมส์ลงแก้วที่ใส่น้ำแข็งครึ่งแก้ว ใส่ผลไม้แล้วเติมน้ำแข็งให้เต็มแก้ว เติมเลมอนเนดกับจินเจอร์เอลปริมาณเท่ากัน (หรือใช้เลมอนเนดอย่างเดียว หรือจินเจอร์เอลอย่างเดียว) คนสั้น ๆ", "Roll (rotate shaker over and over, rather than shake) all ingredients with ice. Strain into ice-filled glass. Use ice from freezer (rather than ice machine/chest) to fill glass to avoid unwanted dilution.": "โรลล์ (กลิ้งเชกเกอร์ไปมาแทนการเขย่า) ส่วนผสมทั้งหมดกับน้ำแข็ง กรองลงแก้วที่ใส่น้ำแข็ง ใช้น้ำแข็งจากช่องแช่แข็งแทนน้ำแข็งจากตู้แช่หรือถัง เพื่อไม่ให้เจือจางเกินไป", "Separately warm cream and whip or shake (ideally, use a milk frother to heat and whip cream). Briefly stir. Float heated and aerated cream (over the back of a warmed spoon).": "อุ่นครีมแยกไว้ แล้วตีหรือเขย่า (ถ้าได้ ใช้เครื่องตีฟองนมช่วยอุ่นและตีครีม) คนสั้น ๆ แล้วรินครีมที่อุ่นและตีฟองแล้วลอยหน้าบนหลังช้อนที่อุ่นไว้", "Pour first half of the sparkling wine and orange juice into ice-filled glass. Briefly stir. Top with the rest of the sparkling wine.": "เทสปาร์กลิงไวน์ครึ่งหนึ่งกับน้ำส้มลงแก้วที่ใส่น้ำแข็ง คนสั้น ๆ เติมสปาร์กลิงไวน์ที่เหลือ", "Pour prosecco into chilled glass. Shake other ingredients with ice. Fine strain into prosecco-charged glass.": "เทโปรเซกโกลงแก้วที่แช่เย็น เขย่าส่วนผสมที่เหลือกับน้ำแข็ง กรองละเอียดลงแก้วที่มีโปรเซกโกอยู่", "Shake all ingredients with ice. Fine strain into ice-filled glass.": "เขย่าส่วนผสมทั้งหมดกับน้ำแข็ง กรองละเอียดลงแก้วที่ใส่น้ำแข็ง", "Gently muddle mint in base of shaker (just to bruise). Add next 4 ingredients and shake with ice. Fine strain into chilled glass. Top with chilled soda from a bottle/can or just the merest squirt from a chilled soda siphon.": "ตำใบมิ้นต์เบา ๆ ที่ก้นเชกเกอร์ (แค่ให้ช้ำ) เติมส่วนผสมอีกสี่อย่าง แล้วเขย่ากับน้ำแข็ง กรองละเอียดลงแก้วที่แช่เย็น เติมโซดาเย็นจากขวดหรือกระป๋อง หรือฉีดจากไซฟอนโซดาเย็นแค่นิดเดียว", "Flash-blend all ingredients with 7oz scoop of crushed ice and pour into Tiki mug / collins or sling glass.": "ปั่นเร็วส่วนผสมทั้งหมดกับน้ำแข็งบดหนึ่งสคูป 7 ออนซ์ แล้วเทลงแก้วทิกิหรือแก้วคอลลินส์", "Dry blend the gin, falernum, orgeat, passion fruit syrup and lemon juice without ice, add a 7oz scoop of crushed ice and blend, then pour into a chilled sling glass.": "ปั่นจิน เฟลอร์นัม ออร์โฌ น้ำเชื่อมเสาวรส และน้ำมะนาวแบบไม่ใส่น้ำแข็งก่อน เติมน้ำแข็งบดหนึ่งสคูป 7 ออนซ์ แล้วปั่นต่อ เทลงแก้วสลิงที่แช่เย็น", "Shake first 7 ingredients with ice. Strain into glass filled with crushed ice. Float sherry.": "เขย่าส่วนผสมเจ็ดอย่างแรกกับน้ำแข็ง กรองลงแก้วที่ใส่น้ำแข็งบด แล้วรินเชอร์รีลอยหน้า", "Shake all ingredients with ice. Strain into ice-filled glass (preferably over a large cube or chunk of block ice).": "เขย่าส่วนผสมทั้งหมดกับน้ำแข็ง กรองลงแก้วที่ใส่น้ำแข็ง (ถ้าได้ ให้กรองลงบนน้ำแข็งก้อนใหญ่หรือน้ำแข็งแท่ง)", "Regal shake all ingredients (including grapefruit zest). Fine strain into ice-filled glass.": "รีเกิลเชก (เขย่าพร้อมเปลือกส้ม) ส่วนผสมทั้งหมดรวมเปลือกเกรปฟรุต กรองละเอียดลงแก้วที่ใส่น้ำแข็ง", "Shake first 3 ingredients with ice. Strain into glass filled with crushed ice. Top with more crushed ice and compact ice to form a volcano-shaped mound. Drizzle liqueur over this mound to create a 'bleeding' effect in the glass.": "เขย่าส่วนผสมสามอย่างแรกกับน้ำแข็ง กรองลงแก้วที่ใส่น้ำแข็งบด เติมน้ำแข็งบดเพิ่มแล้วกดให้เป็นเนินรูปภูเขาไฟ ราดลิเคียวร์ลงบนเนินให้เป็นเอฟเฟกต์เลือดไหลในแก้ว", "Stir all ingredients with ice and strain into a chilled coupe.": "กวนส่วนผสมทั้งหมดกับน้ำแข็ง แล้วกรองลงแก้วคูเป้ที่แช่เย็น", "Fill glass with ice and set aside. In another glass, stir other ingredients with ice. Empty ice from the glass you set aside and rinse this now chilled glass with absinthe (or Herbsaint). Strain the cocktail into the absinthe/Herbsaint-washed glass.": "เติมน้ำแข็งในแก้วแล้วพักไว้ ในอีกแก้วหนึ่ง กวนส่วนผสมที่เหลือกับน้ำแข็ง เทน้ำแข็งออกจากแก้วที่พักไว้ แล้วล้างแก้วที่เย็นแล้วด้วยแอ็บซินธ์ (หรือเฮิร์บแซงต์) กรองค็อกเทลลงในแก้วที่ล้างแอ็บซินธ์แล้ว", "Stir all ingredients with ice. Strain into ice-filled glass.": "กวนส่วนผสมทั้งหมดกับน้ำแข็ง กรองลงแก้วที่ใส่น้ำแข็ง", "Stir all ingredients with ice. Strain into chilled glass.": "กวนส่วนผสมทั้งหมดกับน้ำแข็ง กรองลงแก้วที่แช่เย็น", "Gently muddle mint in base of shaker (just to bruise). Add other ingredients and shake with ice. Fine strain into glass (or julep cup) filled with crushed ice.": "ตำใบมิ้นต์เบา ๆ ที่ก้นเชกเกอร์ (แค่ให้ช้ำ) เติมส่วนผสมที่เหลือ แล้วเขย่ากับน้ำแข็ง กรองละเอียดลงแก้ว (หรือถ้วยจูเลป) ที่ใส่น้ำแข็งบด", "Stir first 2 ingredients with ice. Strain into ice-filled glass. Carefully float cream. (Lightly whip or shake sealed container before pouring cream to aerate.)": "กวนส่วนผสมสองอย่างแรกกับน้ำแข็ง กรองลงแก้วที่ใส่น้ำแข็ง ค่อย ๆ รินครีมลอยหน้า (เขย่าหรือตีเบา ๆ ในภาชนะปิดก่อนรินครีมเพื่อให้มีอากาศ)", "Shake all ingredients with ice. Strain into chilled glass.": "เขย่าส่วนผสมทั้งหมดกับน้ำแข็ง กรองลงแก้วที่แช่เย็น", "Shake, float": "เขย่าแล้วรินลอยหน้า", "Shake แล้วเติมโซดา": "เขย่าแล้วเติมโซดา", "Stir เบา ๆ": "คนเบา ๆ", "Drop แก้วช็อตโซจูลงในแก้วเบียร์": "หย่อนแก้วช็อตโซจูลงในแก้วเบียร์", "Build ในโถ punch แช่เย็น 1-2 ชม.": "ผสมในโถ punch แช่เย็น 1-2 ชม.", "Shake (แห้งก่อนถ้าใส่ไข่ขาว)": "เขย่า (เขย่าแห้งก่อนถ้าใส่ไข่ขาว)", "Shake แรง": "เขย่าแรง", "Build, no ice": "เทลงในแก้ว ไม่ใส่น้ำแข็ง", "Build in the glass, no ice": "เทลงในแก้ว ไม่ใส่น้ำแข็ง", "Dry shake แล้วเขย่ากับน้ำแข็ง กรอง": "เขย่าแห้ง แล้วเขย่ากับน้ำแข็ง กรอง", "เขย่าแรง กรองลงแก้ว chilled": "เขย่าแรง กรองลงแก้วที่แช่เย็น"};
function methodTH(m){ const k = String(m||'').trim(); return (isTH() && METHOD_TH[k]) ? METHOD_TH[k] : String(m||''); }
function viewDrink(id) {
  const d = DR.idx && DR.idx[id];
  if (!d) return `<div class="empty">—</div>`;
  const th = (S.th.drinks && S.th.drinks[d.name]) || '';
  /* some ratios separate their parts with semicolons, not commas (Ramos Gin Fizz); splitting on
     commas alone left the whole list as one row with the pour size underneath it (v278) */
  const parts = String(d.ratio || '').split(/\s*[;,]\s*/).filter(Boolean);
  const rows = parts.map(p => {
    const m = p.match(/^\s*([\d.\/]+)\s*(ml|tsp|tbsp|dashes|dash|drops?|parts?|oz|sprigs?|wedge|slice|peel|cup)?\s*(.*)$/i);
    let qty = m ? (m[1] + (m[2] ? ' ' + (isTH() ? (UNITS[m[2].toLowerCase()] || m[2].toLowerCase()) : m[2].toLowerCase()) : '')) : '';
    let name = (m ? m[3] : p).trim();
    const toTop = /^(.+?)\s+to\s+(top|fill|taste)$/i.exec(name);
    if (toTop) { name = toTop[1].trim(); qty = /taste/i.test(toTop[2]) ? (isTH() ? 'ตามชอบ' : 'to taste') : (isTH() ? 'เติมให้เต็ม' : 'to top'); }
    name = name.replace(/^fresh\s+/i, '').trim();
    const nm = isTH() ? ingTH(name) : name;
    return `<div class="kv"><div class="k ing">${esc(nm)}</div><div class="v"><b>${esc(qty)}</b></div></div>`;
  }).join('');
  const mshort = /shake/i.test(d.method || '') ? g2('เขย่า', 'Shake') : /stir/i.test(d.method || '') ? g2('กวน', 'Stir') : /build/i.test(d.method || '') ? g2('เสิร์ฟในแก้ว', 'Build') : g2('วิธี', 'Method');
  const brands = (d.brands || []).map(b => `<a class="kv rowlink" href="${esc(brandHref(b.id))}"><div class="k">${esc(b.name)}</div><div class="v" style="font-size:13px">${esc(b.adjustment || '')}</div></a>`).join('');
  return `<div class="hero" style="padding:18px 0 4px">
    <a href="#" onclick="history.back();return false" class="chip">← ${esc(g2('กลับ', 'Back'))}</a>
    <div class="eyebrow" style="margin-top:14px">${esc(g2('ค็อกเทล', 'COCKTAIL'))} · ${esc(g2('สูตร', 'RECIPE'))}</div>
    <h1 style="font-size:30px">${esc(d.name)}</h1>
    ${th ? `<div class="th-name" style="font-size:16px">${esc(th)}</div>` : ''}
    <div class="tags" style="margin-top:10px"><span class="chip gold">${esc(isTH() ? (glassTH(d.glass) || ingTH(d.glass || '') || (d.glass || '—')) : (d.glass || '—'))}</span><span class="chip">${esc(mshort)}</span>${d.n_brands ? `<span class="chip">${d.n_brands} ${esc(g2('ขวดที่ใช้ได้', 'bottles'))}</span>` : `<span class="chip gold">${esc(g2('ใช้' + baseLabel(baseKeyOf(d)) + 'อะไรก็ได้', 'works with any ' + baseKeyOf(d).toLowerCase()))}</span>`}${(d.type && d.type !== 'mixed' && typeLabel(d.type) !== baseLabel(baseKeyOf(d))) ? `<span class="chip">${esc(typeLabel(d.type))}</span>` : ''}${eraBadge(d)}</div>
  </div>
  ${(() => { const t = libTasteLine({ ratio: d.ratio }); return t ? `<p class="f" style="margin:10px 0 2px">${esc(t)}</p>` : ''; })()}
  ${sec('dring', 'RECIPE', 'drink.recipe', rows + ((d.n_brands !== 0 && d.variants && d.variants.length) ? `<div class="kv"><div class="k">${esc(g2('สัดส่วนอื่น', 'Other versions'))}</div><div class="v" style="font-size:13px">${d.variants.map(v => esc(isTH() ? ingTH(v) : v)).join(' · ')}</div></div>` : ''))}
  ${sec('drmethod', 'METHOD', 'drink.method', `<div class="kv"><div class="k">${esc(g2('วิธี', 'Method'))}</div><div class="v">${esc(methodTH(d.method))}</div></div><div class="kv"><div class="k">${esc(g2('แก้ว', 'Glass'))}</div><div class="v">${esc(isTH() ? (glassTH(d.glass) || ingTH(d.glass || '') || (d.glass || '')) : (d.glass || ''))}</div></div>${d.source ? `<div class="kv"><div class="k">${esc(g2('ที่มา', 'Source'))}</div><div class="v src-list"><a href="${esc(d.source)}" target="_blank" rel="noopener">${esc(d.source)}</a></div></div>` : ''}`)}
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
        <b>${esc(d.name)}</b>${isTH() && (S.th.drinks || {})[d.name] ? `<span class="dth">${esc(S.th.drinks[d.name])}</span>` : ''}
        <span class="dmeta">${esc(d.glass || '')}${d.n_brands ? ' · ' + d.n_brands + ' ' + esc(g2('ขวด', 'bottles')) : ''} · ${esc(eraLabel(eraOf(d)) + ((eraOf(d) && eraOf(d).year && eraOf(d).year !== 'not established') ? ' ' + eraOf(d).year : ''))}</span></a>`).join('')}</div>`;
  }).join('');
  return `<div class="hero" style="padding:18px 0 4px">
    <a href="#" onclick="history.back();return false" class="chip">← ${esc(g2('กลับ', 'Back'))}</a>
    <div class="eyebrow" style="margin-top:14px">${esc(g2('ค็อกเทล', 'COCKTAILS'))} · ${all.length}</div>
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
/** Ids that were merged into another record; old links keep working. */
const BRAND_ALIAS = { 'mezcal-400-espadin': 'mezcal-400-conejos' };
async function render() {
  if (!S.en) return;
  const token = ++ROUTE_TOKEN;
  const seg0 = parseHash().seg;
  try {
    if (seg0[0] === 'brand' && seg0[1]) {
      const bid = seg0[1];
      const isRum = (S.en.brands || []).some(b => b.id === bid);
      if (!isRum) {
        try { await ensureCats(); } catch (e) { }
        const c = (typeof catOfBrand === 'function') ? catOfBrand(bid) : null;
        if (c) { location.replace('#/cat/' + c + '/brand/' + bid); return; }
      }
      await ensureBrand(bid);
    }
    else if (seg0[0] === 'regions') await ensureRegions();
    else if (seg0[0] === 'compare') await ensureCompare();
    else if (seg0[0] === 'mixer') { await ensureMixer(); if (typeof ensureBar === 'function') await ensureBar(); }
    else if (seg0[0] === 'gin') { location.replace('#/cat/gin' + (seg0.length > 1 ? '/' + seg0.slice(1).join('/') : '')); return; }
    else if (seg0[0] === 'rum' && seg0[1] === 'cocktails') { await ensureRumCocktails(); }
    else if (seg0[0] === 'spirits') { await ensureCats(); }
    else if (seg0[0] === 'nophoto') { await ensureGin(); await ensureCats(); for (const c of catList()) { await ensureCat(c.id); } }
    else if (seg0[0] === 'cat' && seg0[1]) {
      if (seg0[2] === 'brand' && seg0[3] && BRAND_ALIAS[seg0[3]]) { location.replace('#/cat/' + seg0[1] + '/brand/' + BRAND_ALIAS[seg0[3]]); return; }
      await ensureCats(); await ensureCat(seg0[1]); if (seg0[2] === 'compare') await ensureCatCompare(seg0[1]); if (seg0[2] === 'brand' && seg0[3]) await ensureCatBrand(seg0[1], seg0[3]); }
    else if (seg0[0] === 'drink' || seg0[0] === 'drinks') { await ensureDrinks(); const dd = DR.idx[seg0[1]]; await ensureCats(); if (dd && dd.type && catMeta(dd.type)) await ensureCat(dd.type); }
    else if (seg0[0] === 'search') { await ensureDrinks(); await ensureCats(); }
  } catch (err) { /* view renders with what it has */ }
  if (token !== ROUTE_TOKEN) return;
  renderNow();
}
function renderNow() {
  /* a bare category address such as #/whisky or #/tequila used to fall through to the rum home
     page, so a shared or typed link showed rum instead of the spirit asked for. Send it to the
     real category address, which loads that category's data the normal way (v268). */
  try {
    const s0 = (location.hash.replace(/^#\/?/, '').split('?')[0] || '').split('/')[0];
    const slugs = ['whisky', 'tequila', 'vodka', 'cognac', 'mezcal', 'sake', 'brandy', 'cachaca', 'pisco', 'soju'];
    if (s0 && s0 !== 'gin' && s0 !== 'cat' && slugs.indexOf(s0) >= 0) {
      location.replace('#/cat/' + s0 + location.hash.slice(location.hash.indexOf(s0) + s0.length));
      return;
    }
  } catch (e) { }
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
    if (location.hash !== S.mixerHash && (q.get('dir') || q.get('dirs') || q.get('str') || q.get('strs') || q.get('ing') || q.get('glass') || q.get('n') || q.get('mode') || q.get('syrup'))) {
      S.mixerHash = location.hash;
      const qd = q.get('dirs') || q.get('dir'), qs = q.get('strs') || q.get('str');
      if (qd) S.mixer.dirs = qd.split(',').map(x => x.trim()).filter(x => DIRS.indexOf(x) >= 0);
      if (qs) S.mixer.strs = qs.split(',').map(x => x.trim()).filter(x => STR_TARGET[x] !== undefined);
      if (q.get('ing')) S.mixer.ings = q.get('ing').split(',').map(x => x.trim()).filter(Boolean);
      if (q.get('glass')) S.mixer.glass = q.get('glass').split(',').map(x => x.trim()).filter(x => GLASSES.indexOf(x) >= 0);
      if (q.get('n')) S.mixer.count = Math.max(1, Math.min(12, parseInt(q.get('n'), 10) || 3));
      if (q.get('mode')) S.mixer.mode = q.get('mode') === 'library' ? 'library' : 'invent';
      /* a syrup picked from the stock page lands in the syrup slot and the results are rebuilt */
      if (q.get('syrup')) S.mixer.slots.syrup = q.get('syrup');
      if (S.mixer.mode === 'invent') S.invResults = invAll(); else S.mixerResults = generate();
    }
    html = viewMixer(); tab = 'mixer';
  }
  else if (seg[0] === 'search') { html = viewSearch(q.get('q') || ''); tab = 'search'; }
  else if (seg[0] === 'rum' && seg[1] === 'cocktails') html = viewRumCocktails();
  else if (seg[0] === 'spirits') { html = viewSpirits(); tab = 'spirits'; }
  else if (seg[0] === 'techniques') { html = viewTechniques(); tab = 'spirits'; }
  else if (seg[0] === 'syrups') { html = viewSyrupStock(); tab = 'mixer'; }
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
  $$('.tabbar a').forEach(a => a.classList.toggle('active', a.dataset.tab === ((tab === 'home' || tab === 'gin') ? 'spirits' : tab)));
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
  /* switching language used to throw the results away: rebuild them in the new language instead (v252) */
  if (S.en) {
    if (S.mixer.mode === 'invent') { if (invWantsRun()) S.invResults = invAll(); }
    else if (S.mixerResults) S.mixerResults = generate();
    render();
  }
}

/* ---------------- events ---------------- */
/* a panel with inputs in it always recomputes: an empty result list is still an answer, and
   it must never fall back to the "nothing chosen yet" message */
function invWantsRun() {
  return S.invResults || (typeof invHasInput === 'function' && invHasInput());
}
function mixerChanged() {
  if (S.mixer.mode === 'invent') { if (invWantsRun()) S.invResults = invAll(); }
  else if (S.mixerResults) S.mixerResults = generate();
  render();
}
function invRefresh() {
  if (S.mixer.mode === 'invent') { if (invWantsRun()) S.invResults = invAll(); }
  else S.mixerResults = generate();
}
/* After Invent, take the reader to the first card itself, not to the empty top of the
   results block: wait until a card is in the DOM so the scroll cannot land on nothing. */
function scrollToFirstResult() {
  const jump = () => {
    const el = document.querySelector('.results .result') || document.querySelector('.result.inv') || document.querySelector('.result');
    if (!el) return false;
    /* scrollIntoView works whichever element actually scrolls; the card's scroll-margin-top
       in styles.css keeps it clear of the sticky top bar */
    el.scrollIntoView({ block: 'start', behavior: 'auto' });
    return true;
  };
  let tries = 0;
  const step = () => {
    if (jump()) {
      /* the results can re-render a beat later (data still arriving), so settle twice more */
      setTimeout(jump, 150);
      setTimeout(jump, 450);
      return;
    }
    if (tries++ < 60) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function addIngName(value) {
  const raw = String(value || '').trim().replace(/\s+/g, ' ');
  if (!raw) return;
  const terms = ingTerms(raw);
  const dup = (S.mixer.ings || []).some(x => {
    const t = ingTerms(x);
    return t.length && t.length === terms.length && t.every(v => terms.indexOf(v) >= 0);
  });
  if (!dup && S.mixer.ings.length < 8) S.mixer.ings.push(raw.slice(0, 32));
  invRefresh();
  render();
}
function addOther() {
  const box = $('#othering');
  if (!box) return;
  const raw = String(box.value || '').trim().replace(/\s+/g, ' ');
  if (!raw) return;
  S.mixer.slots = S.mixer.slots || {};
  const list = S.mixer.slots.other || (S.mixer.slots.other = []);
  const n = normIng(raw);
  if (!list.some(x => normIng(x) === n)) list.push(raw.slice(0, 40));
  box.value = '';
  invRefresh();
  render();
  const again = $('#othering');
  if (again) again.focus();
}
function addIngredient() {
  const box = $('#inging');
  if (!box) return;
  const v = box.value;
  box.value = '';
  addIngName(v);
  const again = $('#inging');
  if (again) again.focus();
}
function copyInv(i, btn) {
  const d = (S.invResults || [])[i];
  if (!d) return;
  const txt = invText(d);
  const done = () => {
    if (!btn) return;
    const old = btn.textContent;
    btn.textContent = u('inv.copied');
    setTimeout(() => { btn.textContent = old; }, 1600);
  };
  const fallback = () => {
    const ta = document.createElement('textarea');
    ta.value = txt;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { }
    document.body.removeChild(ta);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done).catch(fallback);
  else fallback();
}
/* ---------------- slot typeahead ----------------
   The dropdown lives inside the field's own box, so it can never cover the field being
   typed in, and it moves with the page. Items come from invTypeahead(), which filters the
   library to that slot's kind and matches Thai and English names on substrings. */
const TA = { el: null, input: null, items: [], active: -1 };
function taEl() {
  if (!TA.el) {
    const d = document.createElement('div');
    d.className = 'typeahead';
    d.setAttribute('role', 'listbox');
    d.hidden = true;
    d.addEventListener('mousedown', ev => ev.preventDefault());
    d.addEventListener('click', ev => {
      const b = ev.target.closest('.ta-item');
      if (!b) return;
      ev.preventDefault();
      taPick(Number(b.dataset.i));
    });
    TA.el = d;
  }
  return TA.el;
}
function taHost(input) {
  const host = input.parentElement;
  if (host && getComputedStyle(host).position === 'static') host.style.position = 'relative';
  return host;
}
function taShow(input, term) {
  const k = input.dataset.slot || 'other';
  const items = invTypeahead(term, k, 8);
  const el = taEl();
  if (!items.length) { taHide(); return; }
  const host = taHost(input);
  if (!host) return;
  if (el.parentElement !== host) host.appendChild(el);
  TA.input = input;
  TA.items = items;
  TA.active = 0;
  el.innerHTML = items.map((it, i) => {
    const badge = it.own ? `<span class="ta-badge">${esc(g2('ของฉัน', 'mine'))}</span>` : '';
    const note = it.note ? `<span class="ta-note">${esc(it.note)}</span>` : '';
    return `<button type="button" class="ta-item${i === 0 ? ' active' : ''}" role="option" data-i="${i}">
      <span class="ta-name">${esc(it.label)}${badge}</span>${note}</button>`;
  }).join('');
  /* below the field normally, above it when the field sits low on the screen */
  const r = input.getBoundingClientRect();
  const below = window.innerHeight - r.bottom > 220;
  el.classList.toggle('up', !below);
  el.style.maxHeight = Math.min(window.innerHeight * 0.42, 320) + 'px';
  el.hidden = false;
  input.setAttribute('aria-expanded', 'true');
}
function taHide() {
  if (TA.el) TA.el.hidden = true;
  if (TA.input) TA.input.setAttribute('aria-expanded', 'false');
  TA.input = null; TA.items = []; TA.active = -1;
}
function taMove(delta) {
  if (!TA.el || TA.el.hidden || !TA.items.length) return;
  TA.active = (TA.active + delta + TA.items.length) % TA.items.length;
  [...TA.el.querySelectorAll('.ta-item')].forEach((b, i) => b.classList.toggle('active', i === TA.active));
  const act = TA.el.querySelector('.ta-item.active');
  if (act && act.scrollIntoView) act.scrollIntoView({ block: 'nearest' });
}
function taPick(i) {
  const it = TA.items[i];
  const input = TA.input;
  if (!it || !input) return;
  const k = input.dataset.slot;
  input.value = it.label;
  if (k) {
    S.mixer.slots = S.mixer.slots || {};
    S.mixer.slots[k] = it.v;
  } else {
    input.value = it.v;
    input.dataset.pending = it.v;
  }
  taHide();
  if (k) { invRefresh(); render(); }
}

document.addEventListener('focusin', e => {
  const t = e.target;
  if (t && t.dataset && t.dataset.slot) taShow(t, t.value || '');
  else if (t && t.id === 'othering') taShow(t, t.value || '');
});

function onChange(e) {
  if (e.target && e.target.dataset && e.target.dataset.slot) {
    /* the slot value is already committed on input; re-rendering on blur used to replace the
       chip under the finger, so the first tap on a taste or strength chip was swallowed (v475) */
    const slot = e.target.dataset.slot;
    const val = String(e.target.value || '').slice(0, 40);
    const cur = (S.mixer.slots || {})[slot];
    if (cur === val) return;
    invRefresh(); render();
  }
}
function onKey(e) {
  const inTA = TA.el && !TA.el.hidden && TA.input === e.target;
  if (inTA) {
    if (e.key === 'ArrowDown') { e.preventDefault(); taMove(1); return; }
    if (e.key === 'ArrowUp') { e.preventDefault(); taMove(-1); return; }
    if (e.key === 'Enter') { e.preventDefault(); taPick(TA.active < 0 ? 0 : TA.active); return; }
    if (e.key === 'Escape') { e.preventDefault(); taHide(); return; }
  }
  if (e.target && e.target.id === 'othering' && e.key === 'Enter') {
    e.preventDefault();
    addOther();
    return;
  }
  if (e.target && e.target.dataset && e.target.dataset.slot && e.key === 'Enter') {
    e.preventDefault();
    invRefresh();
    render();
    return;
  }
  if (e.target && e.target.id === 'inging' && e.key === 'Enter') {
    e.preventDefault();
    addIngredient();
  }
}
function onClick(e) {
  const t = e.target;
  if (!(t.closest && t.closest('.ta-item')) && !(t.dataset && t.dataset.slot) && !(t.id === 'othering')) taHide();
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
  const modeBtn = t.closest('[data-mode]');
  if (modeBtn) {
    S.mixer.mode = modeBtn.dataset.mode === 'library' ? 'library' : 'invent';
    invRefresh();
    render();
    return;
  }
  if (t.closest('[data-shuffle]')) {
    S.mixer.seed = (S.mixer.seed || 0) + 1;
    S.invResults = invAll();
    render();
    return;
  }
  const sugBtn = t.closest('[data-sug]');
  if (sugBtn) {
    if (S.mixer.mode === 'invent') {
      const k = invSugSlot(sugBtn.dataset.sug);
      S.mixer.slots = S.mixer.slots || {};
      S.mixer.slots[k] = sugBtn.dataset.sug;
      invRefresh();
      render();
      return;
    }
    addIngName(sugBtn.dataset.sug);
    return;
  }
  const rmOther = t.closest('[data-rmother]');
  if (rmOther) {
    if (S.mixer.slots && S.mixer.slots.other) S.mixer.slots.other.splice(Number(rmOther.dataset.rmother), 1);
    invRefresh();
    render();
    return;
  }
  if (t.closest('#otheradd')) { addOther(); return; }
  const clearBtn = t.closest('[data-clearslot]');
  if (clearBtn) {
    if (S.mixer.slots) S.mixer.slots[clearBtn.dataset.clearslot] = '';
    invRefresh();
    render();
    return;
  }
  const setDirs = t.closest('[data-setdirs]');
  if (setDirs) {
    S.mixer.dirs = String(setDirs.dataset.setdirs || '').split(',').filter(Boolean);
    S.invDirOffer = null;
    S.invResults = invAll();
    render();
    return;
  }
  const clearAll = t.closest('[data-clearall]');
  if (clearAll) {
    S.mixer.dirs = []; S.mixer.strs = [];
    S.invDirOffer = null; S.invBandOffer = null;
    S.invResults = invAll();
    render();
    return;
  }
  const clearDir = t.closest('[data-cleardir]');
  if (clearDir) {
    const d0 = clearDir.dataset.cleardir, d1 = clearDir.dataset.cleardir2 || '';
    S.mixer.dirs = (S.mixer.dirs || []).filter(x => x !== d0 && x !== d1);
    S.invDirOffer = null;
    S.invResults = invAll();
    render();
    return;
  }
  const setBand = t.closest('[data-setband]');
  if (setBand) {
    S.mixer.strs = [setBand.dataset.setband];
    S.invBandOffer = null;
    S.invResults = invAll();
    render();
    return;
  }
  const addOther = t.closest('[data-addother]');
  if (addOther) {
    if (!S.mixer.slots) S.mixer.slots = {};
    S.mixer.slots.other = (S.mixer.slots.other || []).slice();
    const v = addOther.dataset.addother;
    if (S.mixer.slots.other.indexOf(v) < 0) S.mixer.slots.other.push(v);
    S.invResults = null; S.invGap = null; S.invShort = null; S.invBandOffer = null; S.invDirOffer = null; S.invSodaOffer = null;
    S.invResults = invAll();
    render();
    return;
  }
  const moreBtn = t.closest('[data-more]');
  if (moreBtn) {
    const next = Math.max(5, Number(moreBtn.dataset.more) || 5);
    S.invShown = next;
    /* the pool is used up: build the next set before the page draws */
    if (S.invResults && next > S.invResults.length && typeof invGrowPool === 'function') invGrowPool();
    render();
    return;
  }
  const pickSpirit = t.closest('[data-pickspirit]');
  if (pickSpirit) {
    if (!S.mixer.slots) S.mixer.slots = {};
    S.mixer.slots.base = pickSpirit.dataset.pickspirit;
    S.invSpiritPick = null;
    S.invResults = invAll();
    render();
    return;
  }
  const copyBtn = t.closest('[data-copy]');
  if (copyBtn) { copyInv(Number(copyBtn.dataset.copy), copyBtn); return; }
  const dirBtn = t.closest('[data-dir]');
  if (dirBtn) { toggleIn(S.mixer.dirs, dirBtn.dataset.dir); mixerChanged(); return; }
  const strBtn = t.closest('[data-str]');
  if (strBtn) { toggleIn(S.mixer.strs, strBtn.dataset.str); mixerChanged(); return; }
  const glassBtn = t.closest('[data-glass]');
  if (glassBtn) { toggleIn(S.mixer.glass, glassBtn.dataset.glass); mixerChanged(); return; }
  const rmIng = t.closest('[data-rming]');
  if (rmIng) { S.mixer.ings.splice(Number(rmIng.dataset.rming), 1); mixerChanged(); return; }
  if (t.closest('#inggo')) { addIngredient(); return; }
  const step = t.closest('[data-step]');
  if (step) {
    S.mixer.count = Math.max(1, Math.min(12, S.mixer.count + Number(step.dataset.step)));
    if (S.mixerResults) S.mixerResults = generate();
    render();
    return;
  }
  if (t.closest('#build')) {
    if (S.mixer.mode === 'invent') S.invResults = invAll();
    else S.mixerResults = generate();
    render();
    scrollToFirstResult();
    return;
  }
}
function onInput(e) {
  if (e.target && e.target.dataset && e.target.dataset.slot) {
    S.mixer.slots = S.mixer.slots || {};
    S.mixer.slots[e.target.dataset.slot] = String(e.target.value || '').slice(0, 40);
    taShow(e.target, e.target.value);
    return;
  }
  if (e.target && e.target.id === 'othering') {
    taShow(e.target, e.target.value);
    return;
  }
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
    const enRes = await fetch(stamped('data/pool-en.json'), { cache: 'no-cache' });
    if (!enRes.ok) throw new Error('data/pool-en.json HTTP ' + enRes.status);
    S.en = await enRes.json();
    S.th = Object.assign({ fields: {}, drinks: {}, methods: {}, glasses: {} }, S.en.th || {});
    mergeTH(S.en.th);
    /* the production group names for the last two groups live in the regions overlay, and the
       home shelf draws those groups too: without this the cachaça header fell back to English
       in Thai mode while every group above it was Thai */
    try { mergeTH(await ensureJSON('data/th/regions.json')); } catch (e) { }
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
      const tn = await ensureJSON('data/meta/rum-thainames.json');
      Object.keys(tn.names || {}).forEach(id => {
        const th = tn.names[id];
        if (!th) return;
        S.th.fields['b.' + id + '.name_th'] = th;
        const sm = (S.en.brands || []).find(x => x.id === id);
        if (sm) sm.name_th = th;
      });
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
      const ir = await ensureJSON('data/img-rum.json');
      Object.keys(ir || {}).forEach(id => {
        if (id === 'note' || id.charAt(0) === '_') return;
        const v = ir[id] || {};
        const url = typeof v === 'string' ? v : v.url;
        if (!url) return;
        IMGX[id] = url;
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
        if (IMGX[id]) return; /* a per-type manifest already has a better packshot; do not downgrade it */
        IMGX[id] = url;
        const b = (S.en.brands || []).find(x => x.id === id);
        if (b) b.images = Object.assign({}, b.images || {}, { bottle_image_url: url, source: v.source || '', image_kind: v.kind || '' });
      });
    } catch (e) { }
    /* Rum records load from data/groups/*.json chunks that can arrive before the manifests,
       so fill any record that still has no image from IMGX. Only fills gaps: a record that
       already has a bottle image is left exactly as it is. */
    try {
      const fill = (b) => {
        if (!b || !b.id) return;
        if (b.images && b.images.bottle_image_url) return;
        if (!IMGX[b.id]) return;
        b.images = Object.assign({}, b.images || {}, { bottle_image_url: IMGX[b.id] });
      };
      (S.en.brands || []).forEach(fill);
      Object.keys(S.full || {}).forEach(k => fill(S.full[k]));
    } catch (e) { }
    const qp = parseHash().q.get('lang');
    if (qp === 'en' || qp === 'th') S.lang = qp;
    buildIndex();
    document.addEventListener('click', onClick);
    document.addEventListener('input', onInput);
    document.addEventListener('change', onChange);
    document.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', render);
    applyLang(S.lang);
    /* Rum packshots live in data/img-rum.json but the rum records render before it loads,
       so re-render once on a rum brand page after the manifests are in. */
    try {
      const h = location.hash || '';
      if (h.indexOf('#/brand/') === 0 || h.indexOf('#/rum') === 0 || h === '' || h === '#/') await render();
    } catch (e) { }
  } catch (err) {
    $('#view').innerHTML = `<div class="empty">โหลดข้อมูลไม่สำเร็จ / Could not load data<br><span style="font-size:12px">${esc(err.message)}</span></div>`;
  }
}
boot();

/* ---------- "a new version is up" bar ----------
   A phone that keeps the app open can still be running yesterday's files, and nothing on screen
   says so. Once per build we show a thin bar just above the tab bar: it names the new version and
   reloads into it on tap. It never blocks the page, never covers the tab bar, and once dismissed
   for a version it does not come back for that version. */
(function () {
  var BUILD = (function () {
    var tags = Array.prototype.slice.call(document.scripts);
    for (var i = 0; i < tags.length; i++) {
      var m = String(tags[i].src || '').match(/app\.js\?v=(\d+)/);
      if (m) return Number(m[1]);
    }
    return 0;
  })();
  if (!BUILD || !document.body) return;

  var KEY = 'dl.seenbuild';
  function seen() { try { return Number(localStorage.getItem(KEY) || 0); } catch (e) { return 0; } }
  function mark(v) { try { localStorage.setItem(KEY, String(v)); } catch (e) { } }

  var bar = document.createElement('div');
  bar.id = 'vbar';
  bar.className = 'vbar';
  bar.hidden = true;
  document.body.appendChild(bar);

  function paint() {
    bar.innerHTML =
      '<span class="vbar-msg">' + (isTH() ? 'มีเวอร์ชันใหม่ของแอป' : 'A newer version is available') + '</span>' +
      '<button type="button" class="vbar-go">' + (isTH() ? 'อัปเดต' : 'Update') + '</button>' +
      '<button type="button" class="vbar-x" aria-label="' + (isTH() ? 'ปิด' : 'Dismiss') + '">×</button>';
    bar.querySelector('.vbar-go').addEventListener('click', function () { reload(Number(bar.dataset.v)); });
    bar.querySelector('.vbar-x').addEventListener('click', function () {
      mark(Number(bar.dataset.v)); bar.hidden = true;
      document.body.classList.remove('has-vbar');
    });
  }

  function show(v) {
    bar.dataset.v = v;
    paint();
    bar.hidden = false;
    /* make room at the end of the page so the bar never sits on top of the last card */
    document.body.classList.add('has-vbar');
  }

  /* the reload has to drop the worker and its caches before the page goes, or the phone re-opens
     the same old files; we wait for that to settle, but never longer than a moment */
  function reload(v) {
    mark(v);
    var wait = [];
    try {
      if (window.caches) {
        wait.push(caches.keys().then(function (ks) {
          return Promise.all(ks.map(function (k) { return caches.delete(k); }));
        }));
      }
      if ('serviceWorker' in navigator) {
        wait.push(navigator.serviceWorker.getRegistrations().then(function (rs) {
          return Promise.all(rs.map(function (r) { return r.unregister(); }));
        }));
      }
    } catch (e) { }
    var go = function () { location.replace(location.pathname + '?fresh=' + v + (location.hash || '')); };
    Promise.race([Promise.all(wait), new Promise(function (r) { setTimeout(r, 800); })]).then(go, go);
  }

  function check() {
    if (document.hidden || !navigator.onLine) return;
    fetch('index.html?vcheck=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (t) {
        var m = String(t || '').match(/app\.js\?v=(\d+)/);
        if (!m) return;
        var served = Number(m[1]);
        if (served > BUILD && seen() < served) show(served);
      })
      .catch(function () { });
  }

  setTimeout(check, 8000);
  setInterval(check, 15 * 60 * 1000);
  var last = 0;
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) return;
    var now = Date.now();
    if (now - last < 5 * 60 * 1000) return;
    last = now;
    setTimeout(check, 2500);
  });
})();
