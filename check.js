/* DrinkLab card check: every recipe, every card the Mixer can produce, every row and every
   method. Run before deploy:  node tools/check.js   (exit 1 when anything is wrong)

   It is deliberately a script, not a reading: the same questions are asked of every card, so
   a fix can be re-checked in one command. The compatibility table lives here and the app's own
   rule table is imported from recipes.js, so both read the same rules. */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');

/* ---------- the app's own environment, stubbed ---------- */
let S = { lang: 'th', mix: [], mixer: {}, th: { glasses: {} }, bar: [], barCounts: {} };
const stubs = `
function isTH(){return S.lang==='th';}
function g2(a,b){return isTH()?a:b;}
function normIng(s){return String(s==null?'':s).toLowerCase().replace(/[^a-z0-9ก-๙ ]/g,' ').replace(/\\s+/g,' ').trim();}
function ingLabel(p){return isTH()?p.th:(p.en||p.th);}
function glassTH(g){return '';}
function enOf(x){return x;}
function bothLangs(fn){const c=S.lang;S.lang='th';const th=fn();S.lang='en';const en=fn();S.lang=c;return{th,en};}
function strBand(strs){const T={light:[4,14],medium:[14,24],strong:[24,40]};const v=(strs||[]).map(k=>T[k]).filter(Boolean);if(!v.length)return{lo:0,hi:99,any:true};return{lo:Math.min(...v.map(x=>x[0])),hi:Math.max(...v.map(x=>x[1])),any:false};}
let COMPS = [];
function invInputList(){return COMPS.map(c=>c.th);}
function invSlotsActive(){return true;}
function invParse(){return {comps:COMPS};}
function invParseSlots(){return {comps:COMPS,notes:[]};}
function invSpiritWord(c){return c.filter(x=>x.r==='base')[0]||null;}
function invNamedBottle(){return null;}
function invAbvOf(b){return Number(String(b&&b.abv||'40%').replace('%',''))||40;}
function setComps(list){ COMPS = list; }
function brandAbv(b){return Number(String((b&&b.abv)||'40%').replace('%',''))||40;}
function u(k){return String(k);}
`;

const vm = require('vm');
const ctx = vm.createContext({ console, S, JSON, Math, Date, RegExp, String, Number, Array, Object });
vm.runInContext(stubs, ctx);
vm.runInContext(
  fs.readFileSync(path.join(ROOT, 'recipes.js'), 'utf8') + '\n' +
  fs.readFileSync(path.join(ROOT, 'invent.js'), 'utf8') +
  '\n;globalThis.__api = { invAllRaw: invAll, RX_LIB, RX_CAT_WORDS, rxParts, rxTotals, rxBottleFor, rxBottleForCategoryWord, rxEnName, invAll, strBand, rxVermouthBottle, rxPickBottle, rxHasDirection, rxIndexMatch };',
  ctx);
if (process.env.NOSHAPE) vm.runInContext('globalThis.RX_NO_SHAPE=1', ctx);
if (!process.env.SPREADFULL) vm.runInContext('globalThis.RX_SPREAD_CAP=6; globalThis.RX_SPREAD_EVERY=24', ctx);
const { RX_LIB, rxParts, rxTotals, rxBottleFor, rxBottleForCategoryWord, rxEnName, invAll } = ctx.__api;
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/cats/search.json'), 'utf8'));
S.bar = data.brands.map(b => ({ id: b.id, name: b.name, abv: b.abv, style: b.style, cat: b.cat, bot: b.bot }));
const barNames = new Set(S.bar.map(b => b.name));
const setComps = list => vm.runInContext('setComps(' + JSON.stringify(list) + ')', ctx);
/* the same resolution the card uses, so the checker cannot invent a difference */
const api = ctx.__api;
if (process.env.PROBE_TWO) {
  const [b1, b2] = process.env.PROBE_TWO.split('+');
  const dirs = (process.env.PROBE_DIRS || '').split(',').filter(Boolean);
  const strs = (process.env.PROBE_STRS || '').split(',').filter(Boolean);
  setComps([{ th: b1, raw: b1, r: 'base', abv: 40 }, { th: b2, raw: b2, r: 'base', abv: 40 }]);
  S.mixer = { dirs: dirs, strs: strs, slots: { base: b1, sec: b2 }, others: [], ings: [], glass: [], count: 3 };
  S.invResults = null; S.invGap = null; S.invShort = null; S.invSpiritPick = null; S.invBandOffer = null;
  let dbgShape = [];
  try { dbgShape = vm.runInContext('rxComposeShape(3, "agave", {name:"เตกีลา",abv:40}, ' + JSON.stringify(dirs) + ', strBand(' + JSON.stringify(strs) + '), [], [{th:"เตกีลา",raw:"เตกีลา",r:"base",abv:40},{th:"วอดก้า",raw:"วอดก้า",r:"base",abv:40}]).map(function(c){return c.name+"|"+(c.parts||[]).map(function(p){return p.th+p.ml}).join(",")})', ctx) || []; } catch (e) { dbgShape = ['ERR ' + e.message]; }
  const out = api.invAll() || [];
  console.log(JSON.stringify({ dbgShape, n: out.length, names: out.map(c => c.name), parts: out.map(c => (c.parts || []).map(p => p.th + ' ' + p.ml).join(', ')), abv: out.map(c => c.bal && Number(c.bal.abv.toFixed(1))), short: S.invShort && S.invShort.th, gap: S.invGap && S.invGap.th }, null, 1));
  process.exit(0);
}
if (process.env.PROBE_CAT) {
  const out = {};
  ['สาเก', 'Dassai 45 Junmai Daiginjo', 'แองกอสตูรา'].forEach(q => {
    out[q] = {
      bottle: vm.runInContext('(function(){ var b = (typeof rxBottleFor==="function") ? rxBottleFor(' + JSON.stringify(q) + ') : null; return b ? b.name + "/" + b.cat : null; })()', ctx),
      cat: vm.runInContext('(function(){ var b = (typeof rxBottleForCategoryWord==="function") ? rxBottleForCategoryWord(' + JSON.stringify(q) + ') : null; return b ? b.name + "/" + b.cat : null; })()', ctx)
    };
  });
  console.log(JSON.stringify(out, null, 1));
  process.exit(0);
}
if (process.env.PROBE_TRACE) {
  const base = process.env.PROBE_TRACE;
  const typed = process.env.PROBE_TYPED || '';
  setComps([{ th: base, raw: base, r: 'base', abv: 40 }].concat(typed ? [{ th: typed, raw: typed, r: 'base', abv: 40 }] : []));
  S.mixer = { dirs: [], strs: [], slots: { base: base, sec: typed || undefined }, others: [], ings: typed ? [typed] : [], glass: [], count: 3 };
  S.invResults = null; S.invGap = null; S.invShort = null; S.invSpiritPick = null; S.invBandOffer = null;
  vm.runInContext('globalThis.__RT = []', ctx);
  const out = api.invAll() || [];
  const rt = vm.runInContext('globalThis.__RT || []', ctx);
  console.log(JSON.stringify({ cards: out.map(c => ({ name: c.name, parts: (c.parts || []).map(p => p.th + ' ' + p.ml + ' [' + p.role + ']') })), trace: rt }, null, 1));
  process.exit(0);
}
if (process.env.PROBE_BARE) {
  const base = process.env.PROBE_BARE;
  const dirs = (process.env.PROBE_DIRS || '').split(',').filter(Boolean);
  const strs = (process.env.PROBE_STRS || '').split(',').filter(Boolean);
  setComps([{ th: base, raw: base, r: 'base', abv: 40 }]);
  S.mixer = { dirs: dirs, strs: strs, slots: { base: base }, others: [], ings: [], glass: [], count: Number(process.env.PROBE_CNT || 3) };
  S.invResults = null; S.invGap = null; S.invShort = null; S.invSpiritPick = null; S.invBandOffer = null;
  let dbg = {};
  try {
    dbg.acid = vm.runInContext('ilxFind("มะนาว").map(h=>h.e.r+":"+h.e.th)', ctx);
    dbg.sweet = vm.runInContext('ilxFind("น้ำเชื่อม").map(h=>h.e.r+":"+h.e.th)', ctx);
    dbg.juice = vm.runInContext('ilxFind("น้ำสับปะรด").map(h=>h.e.r+":"+h.e.th)', ctx);
    dbg.real = vm.runInContext('(function(){ var h=ilxFind("น้ำเชื่อม").filter(x=>x.e.r==="sweet")[0]; if(!h) return "no syrup"; var c = invMake(0,"sour",{name:"วอดก้า",abv:40},[{th:"วอดก้า",raw:"วอดก้า",r:"base",abv:40},{th:"มะนาว",raw:"มะนาว",r:"acid",abv:0,acid:1},h.e?{th:h.e.th,raw:"น้ำเชื่อม",r:"sweet",abv:h.e.abv||0,sugar:h.e.sugar||0,acid:h.e.acid||0}:null].filter(Boolean), ["sweet","sour"], strBand(["medium"]), [], 5); return c ? JSON.stringify({sugar:h.e.sugar, acid:h.e.acid, ml:(c.parts||[]).map(p=>p.th+":"+p.ml).join(","), bal:c.bal}) : "null"; })()', ctx);
    dbg.mk = vm.runInContext('(function(){ try { var c = invMake(0, "sour", {name:"วอดก้า",abv:40}, [{th:"วอดก้า",raw:"วอดก้า",r:"base",abv:40},{th:"มะนาว",raw:"มะนาว",r:"acid",abv:0,acid:1},{th:"น้ำสับปะรด",raw:"น้ำสับปะรด",r:"juice",abv:0},{th:"น้ำเชื่อม",raw:"น้ำเชื่อม",r:"sweet",abv:0,sugar:1}], ["sweet","sour","fruity"], strBand(["medium"]), [], 5); return c ? c.name+"|"+c.parts.map(p=>p.th+p.ml).join(",")+"|"+JSON.stringify(c.bal) : "null"; } catch(e) { return "ERR "+e.message; } })()', ctx);
  } catch (e) { dbg.err = e.message; }
  let made = [];
  try { made = vm.runInContext('rxComposeShape(3, "", {name:"' + base + '", abv: 40}, ' + JSON.stringify(dirs) + ', strBand(' + JSON.stringify(strs) + '), [], [{th:"' + base + '", raw:"' + base + '", r:"base", abv:40}])', ctx) || []; } catch (e) { made = ['ERR ' + e.message]; }
  const out = api.invAll() || [];
  console.log(JSON.stringify({ dbg, shapeN: made.length, shapeNames: made.map(c => (c && c.name) || String(c)), n: out.length, names: out.map(c => c.name + (c.near ? ' (near)' : '')), styles: out.map(c => c.styleKey), short: S.invShort && S.invShort.th, gap: S.invGap && S.invGap.th, dirOffer: !!S.invDirOffer, bandOffer: !!S.invBandOffer }, null, 1));
  process.exit(0);
}
if (process.env.PROBE_SPREAD) {
  const dirs = (process.env.PROBE_DIRS || '').split(',').filter(Boolean);
  const strs = (process.env.PROBE_STRS || '').split(',').filter(Boolean);
  const base = process.env.PROBE_SPREAD;
  setComps([{ th: base, raw: base, r: 'base', abv: 40 }]);
  S.mixer = { dirs: dirs, strs: strs, slots: { base: base }, others: [], ings: [], glass: [], count: Number(process.env.PROBE_CNT || 3) };
  S.invResults = null; S.invGap = null; S.invShort = null; S.invSpiritPick = null; S.invBandOffer = null;
  const t0 = Date.now();
  const out = api.invAll() || [];
  const ms = Date.now() - t0;
  const SWEET = /น้ำเชื่อม|ไซรัป|น้ำผึ้ง|เกรนาดีน|น้ำตาล/;
  const CUT = /โซดา|โทนิก|น้ำขิง|ginger beer|soda|tonic/i;
  const rows = out.map(c => {
    const parts = (c.parts || []).map(p => p.th + ' ' + p.ml);
    const baseRow = (c.parts || [])[0];
    const main = (c.parts || []).slice(1).filter(p => !SWEET.test(p.th) && !CUT.test(p.th) && !/มะนาว|เลมอน|มะนาวควาย/.test(p.th))[0];
    const sweet = (c.parts || []).filter(p => SWEET.test(p.th))[0];
    const cut = (c.parts || []).filter(p => CUT.test(p.th))[0];
    return { name: c.name, shape: c.spreadShape || (c.classic ? 'library' : (c.styleKey || '?')), base: baseRow ? baseRow.th : '', main: main ? main.th : '-', sweet: sweet ? sweet.th : '-', cut: cut ? cut.th : '-', abv: c.bal ? Number(c.bal.abv.toFixed(1)) : null, parts: parts.join(', ') };
  });
  const names = {}, sigs = {};
  let dupName = 0, dupSig = 0, noBase = 0;
  rows.forEach((r, i) => {
    if (names[r.name]) dupName++; names[r.name] = 1;
    const sg = out[i].parts.map(p => p.th + p.ml).join(',');
    if (sigs[sg]) dupSig++; sigs[sg] = 1;
    const glass = out[i].parts.map(p => String(p.th || '') + ' ' + String(p.en || '')).join(' ');
    if (glass.indexOf(base) < 0) noBase++;
  });
  console.log(JSON.stringify({ ms, n: out.length, dupName, dupSig, noBase, rows }, null, 1));
  process.exit(0);
}
if (process.env.PROBE_GRID) {
  const dirs = (process.env.PROBE_DIRS || '').split(',').filter(Boolean);
  const strs = (process.env.PROBE_STRS || '').split(',').filter(Boolean);
  const base = process.env.PROBE_GRID;
  const t0 = Date.now();
  const res = vm.runInContext('(function(){' +
    'var dirs=' + JSON.stringify(dirs) + ', band=strBand(' + JSON.stringify(strs) + ');' +
    'var base={name:' + JSON.stringify(base) + ',abv:40,bottle:true};' +
    'var out=[], seen={}, tries=0;' +
    'var styles=["rocks","highball","collins","sour","fizz","mule","rickey","smash","julep","tiki","v_sour_up","v_tiki_juice","v_juice_sour","v_spice_lime","sf_float"];' +
    'var juices=ILX_JUICE_POOL.sharp.concat(ILX_JUICE_POOL.mid,ILX_JUICE_POOL.sweet);' +
    'var sweets=ILX.filter(function(e){return e.r==="sweet";}).slice(0,4);' +
    'var cuts=ILX.filter(function(e){return e.r==="fizz";}).slice(0,4);' +
    'var acids=ILX.filter(function(e){return e.r==="acid";}).slice(0,3);' +
    'var mk=function(e,r){return {th:e.th,raw:e.th,r:r,abv:e.abv||0,sugar:e.sugar||0,acid:e.acid||0};};' +
    'for (var si=0; si<styles.length; si++){' +
    ' for (var ji=0; ji<juices.length; ji++){' +
    '  for (var wi=0; wi<sweets.length; wi++){' +
    '   for (var ci=0; ci<cuts.length+1; ci++){' +
    '    var comps=[base, mk(juices[ji],"juice"), mk(sweets[wi],"sweet")];' +
    '    if (acids.length) comps.push(mk(acids[(si+ji)%acids.length],"acid"));' +
    '    if (ci<cuts.length) comps.push(mk(cuts[ci],"fizz"));' +
    '    tries++;' +
    '    var c=null; try { c=invMake(tries, styles[si], base, comps, dirs, band, [], 7); } catch(e) { c=null; }' +
    '    if (!c || !c.parts || c.parts.length<2) continue;' +
    '    var sg=c.name+"|"+c.parts.map(function(p){return p.th+p.ml;}).join(",");' +
    '    if (seen[sg]) continue; seen[sg]=1;' +
    '    out.push({name:c.name, style:c.styleKey||styles[si], parts:c.parts.map(function(p){return p.th+" "+p.ml;}).join(", "), abv:c.bal&&Number(c.bal.abv.toFixed(1))});' +
    '   }}}}' +
    'return {tries:tries, n:out.length, cards:out};' +
    '})()', ctx);
  console.log(JSON.stringify({ ms: Date.now() - t0, tries: res.tries, n: res.n, names: res.cards.map(c => c.name), sample: res.cards.slice(0, 6) }, null, 1));
  process.exit(0);
}
if (process.env.PROBE_NOB) {
  const dirs = (process.env.PROBE_DIRS || '').split(',').filter(Boolean);
  const strs = (process.env.PROBE_STRS || '').split(',').filter(Boolean);
  const cnt = Number(process.env.PROBE_CNT || 9);
  setComps([]);
  S.mixer = { dirs: dirs, strs: strs, slots: {}, others: [], ings: [], glass: [], count: cnt };
  S.invResults = null; S.invGap = null; S.invShort = null; S.invSpiritPick = null; S.invBandOffer = null;
  let out = [];
  try { out = api.invAll() || []; } catch (e) { console.log('CRASH ' + e.message + '\n' + e.stack); process.exit(0); }
  console.log(JSON.stringify({ n: out.length, names: out.map(c => c.name + (c.near ? ' (near)' : '')), parts: out.map(c => (c.parts || []).map(p => p.th + ' ' + p.ml).join(', ')) }, null, 1));
  process.exit(0);
}
if (process.env.PROBE_STYLES) {
  const base = process.env.PROBE_STYLES;
  setComps([{ th: base, raw: base, r: 'base', abv: 40 }, { th: 'มะนาว', raw: 'มะนาว', r: 'acid', abv: 0 }, { th: 'น้ำเชื่อม', raw: 'น้ำเชื่อม', r: 'sweet', abv: 0 }]);
  S.mixer = { dirs: [], strs: [], slots: { base: base, juice: 'มะนาว', syrup: 'น้ำเชื่อม' }, others: [], ings: [], glass: [], count: 3 };
  S.invResults = null; S.invGap = null; S.invShort = null; S.invSpiritPick = null; S.invBandOffer = null;
  const out = api.invAll() || [];
  console.log(JSON.stringify({ base: base, styles: out.map(c => (c.styleKey || '?') + ' / ' + c.glass + ' / ' + c.name) }, null, 1));
  process.exit(0);
}
if (process.env.PROBE_LOOKUP) {
  const q = process.env.PROBE_LOOKUP;
  const out = {};
  try { out.rxIndexMatch = JSON.stringify((typeof rxIndexMatch === 'function') ? (rxIndexMatch(q) || {}).bottle : 'nofn'); } catch (e) { out.rxIndexMatch = 'ERR ' + e.message; }
  try { out.rxBottleFor = JSON.stringify(ctx.__api.rxBottleFor(q)); } catch (e) { out.rxBottleFor = 'ERR ' + e.message; }
  try { const m = RX_LIB.filter(r => (r.en || '').toLowerCase().indexOf(q.toLowerCase()) >= 0)[0]; out.lib = m ? m.en : ''; } catch (e) { out.lib = ''; }
  console.log(JSON.stringify(out, null, 1));
  process.exit(0);
}
if (process.env.PROBE_BASE) {
  const base = process.env.PROBE_BASE;
  const dirs = (process.env.PROBE_DIRS || '').split(',').filter(Boolean);
  const strs = (process.env.PROBE_STRS || '').split(',').filter(Boolean);
  setComps([{ th: base, raw: base, r: 'base', abv: 40 }]);
  S.mixer = { dirs: dirs, strs: strs, slots: { base: base }, others: [], ings: [], glass: [], count: 3 };
  S.invResults = null; S.invGap = null; S.invShort = null; S.invSpiritPick = null; S.invBandOffer = null;
  let out = [];
  try { out = invAll() || []; } catch (e) { console.log('CRASH ' + e.message + '\n' + e.stack); process.exit(0); }
  console.log(JSON.stringify({ n: out.length, names: out.map(c => c.name + (c.near ? ' (near)' : '')), short: S.invShort && S.invShort.th, dirOffer: !!S.invDirOffer, gap: S.invGap && S.invGap.th, parts: out.map(c => (c.parts || []).map(p => p.th + ' ' + p.ml).join(', ')) }, null, 1));
  process.exit(0);
}
function resolvePart(name, card) {
  const n = String(name || '');
  if (/เวอร์มุตหวาน|เวอร์มุตแห้ง/.test(n)) return api.rxVermouthBottle(/หวาน/.test(n));
  if (/^เมซกัล$|^mezcal$/i.test(n)) return api.rxPickBottle('mezcal', /mezcal|espad[ií]n|tobala|tobalá/i, false);
  return api.rxBottleFor(n) || api.rxBottleForCategoryWord(n);
}

/* ---------- the rules the report is measured against ---------- */
/* a finished drink is one ingredient: these may never appear as a flavour word plus a soda */
const SPLIT_WORDS = [/^ขิง$/, /^ginger$/i, /^โทนิก$/, /^tonic$/i, /^โคล่า$/, /^cola$/i, /^เลมอนเนด$/, /^lemonade$/];
/* a category is not a bottle */
const CATEGORY_WORDS = /^(aged rum|รัมบ่ม|วิสกี้พีต|peated islay malt|รัมขาว|white rum|วิสกี้|เหล้า|สปิริต|เจินเนเวอร์)$/i;
/* styles that are built in the glass, never shaken */
const BUILT_STYLES = /collins|highball|fizz|mojito|caipirinha|สปริตซ์|spritz/i;
/* garnish words that are not ingredients */
const FRUIT_WORDS = ['มะนาว','เลมอน','สับปะรด','ส้ม','เชอร์รี','ราสป์เบอร์รี','แอปเปิล','องุ่น','พีช','แครนเบอร์รี','เสาวรส','มะกรูด','กล้วย','มะพร้าว','มะม่วง','ลิ้นจี่','lime','lemon','pineapple','orange','cherry','raspberry','apple','grape','peach','cranberry','passion','banana','coconut','mango','lychee'];
/* The garnish rule in one place, so a fixture can prove it still fires.
   A garnish is wrong when it names a fruit that is not in the glass AND it is not the
   source recipe's own garnish. A source garnish is always allowed (a lime wheel on a
   Sea Breeze, a pineapple wedge on a Tia Mia), and a bar staple is never a question. */
function garnishWrong(gar, parts, sourceGar) {
  const g = String(gar || '');
  if (!g) return false;
  if (GARNISH_OK.test(g)) return false;
  const src = String(sourceGar || '');
  if (src && g.indexOf(src) === 0) return false;
  const fruit = FRUIT_WORDS.filter(w => g.toLowerCase().indexOf(w.toLowerCase()) >= 0);
  if (!fruit.length) return false;
  const inGlass = (parts || []).some(p => {
    const nm = ((p.th || '') + ' ' + (p.en || '')).toLowerCase();
    return fruit.some(w => nm.indexOf(w.toLowerCase()) >= 0);
  });
  return !inGlass;
}
/* a peel, a mint sprig or a cherry is a bar staple; a fruit slice has to be in the glass */
/* real fruit in the glass: juice, puree or a fruit syrup. An orange liqueur, a bitter or a
   peel is not fruit, and a lime squeeze is the acid. */
const REAL_FRUIT_RE = /น้ำส้ม|น้ำสับปะรด|น้ำเกรปฟรุต|น้ำแครนเบอร์รี|น้ำเสาวรส|น้ำราสป์เบอร์รี|น้ำแอปเปิล|น้ำองุ่น|น้ำพีช|น้ำมะม่วง|น้ำลิ้นจี่|น้ำทับทิม|น้ำมะพร้าว|น้ำส้มโอ|เกรนาดีน|สับปะรด|เสาวรส|แครนเบอร์รี|ราสป์เบอร์รี|ส้มโอ|ลิ้นจี่|มะม่วง|พีช(?!ชแนปส์)|กล้วย|ทับทิม|orange juice|pineapple|grapefruit|cranberry|passion ?fruit|raspberry|apple juice|grape juice|peach(?! schnapps)|mango|lychee|banana|grenadine|pomegranate|coconut/i;
const GARNISH_OK = /ผิวส้ม|ผิวเลมอน|เปลือก|peel|มินต์|สะระแหน่|mint|เชอร์รี|cherry|อบเชย|cinnamon|กานพลู|clove|จันทน์เทศ|nutmeg|น้ำตาล|sugar|เกลือ|salt/i;
/* ingredients that never belong together in a glass */
const INCOMPATIBLE = [
  [/ครีม|cream|นม|milk/i, /มะนาว|เลมอน|lime|lemon|เกรปฟรุต|grapefruit/i, 'cream with citrus curdles'],
  [/คาสซิส|cassis|เกรนาดีน|grenadine/i, /ครีม|cream/i, 'syrup and cream separate']
];
/* an ingredient whose flavour is buried by a stronger one of the same kind */
const SWEET_HEAVY = /น้ำเชื่อม|syrup|เกรนาดีน|grenadine|ลิ้นจี่|litchi|คาสซิส|cassis/i;
const BITTER_HEAVY = /คัมปารี|campari|อามาโร|amaro|ชาร์ทรูส|chartreuse|บิทเทอร์|bitters/i;

/* the header says "ขอ N ได้ M": M has to be the number of cards actually returned */
const RX_PROBE_LINE = (txt, n) => {
  const m = String(txt || '').match(/ได้\s*(\d+)/);
  return !!m && Number(m[1]) === n;
};
const findings = [];
const EMIT_SAMPLE = process.env.EMIT_SAMPLE ? process.env.EMIT_SAMPLE.split(',') : [];
const bump = (dim, kind, card, detail) => { findings.push({ dim, kind, card, detail }); if (EMIT_SAMPLE.indexOf(kind) >= 0 && findings.filter(f => f.kind === kind).length <= 4) console.log('SAMPLE ' + kind + ' :: ' + card + ' :: ' + detail); };

/* ---------- 1. every recipe in the library, every row ---------- */
let recipeRows = 0;
RX_LIB.forEach(r => {
  const parts = rxParts(r);
  parts.forEach((p, i) => {
    recipeRows++;
    const nm = String(p.th || '');
    if (CATEGORY_WORDS.test(nm) && !rxBottleFor(nm) && !rxBottleForCategoryWord(nm))
      bump('ingredient', 'category-row', r.en, `${r.en}: row "${nm}" and no bottle in the index carries it`);
    if (SPLIT_WORDS.some(re => re.test(nm)) && !/ginger beer|ginger ale|โซดา|soda|โทนิก|tonic|โคล่า|cola|เลมอนเนด|lemonade/i.test(nm))
      bump('ingredient', 'split-ingredient', r.en, `${r.en}: row "${nm}" is a flavour word, not a finished drink`);
    if (i > 0 && p.abv > 0 && !barNames.has(nm) && !rxBottleFor(nm) && !rxBottleForCategoryWord(nm))
      bump('ingredient', 'no-bottle', r.en, `${r.en}: row "${nm}" ${p.ml} ml has no bottle in the index`);
  });
  /* a row that names a kind of spirit may only be filled by a bottle of that kind: a
     "ginger beer" row must never come back as gin */
  parts.forEach(p => {
    const nm = String(p.th || '');
    const hit = api.RX_CAT_WORDS.filter(x => x[0].test(nm))[0];
    if (!hit) return;
    const b = api.rxBottleFor(nm) || api.rxBottleForCategoryWord(nm);
    if (b && b.cat !== hit[1]) bump('category', 'cross-category', r.en, `${r.en}: row "${nm}" (${hit[1]}) resolved to ${b.name} (${b.cat})`);
  });
  /* one bottle, one row */
  const seen = {};
  parts.forEach((p, i) => {
    if (i === 0) return;
    const k = String(p.th || '').toLowerCase().replace(/\s*\(.*\)$/, '');
    if (seen[k]) bump('ingredient', 'duplicate-row', r.en, `${r.en}: "${p.th}" appears twice`);
    seen[k] = 1;
  });
  /* the method against what is in the glass */
  const txt = parts.map(p => (p.th || '') + ' ' + (p.en || '')).join(' ');
  const hasFizz = /โซดา|soda|โทนิก|tonic|ginger beer|ginger ale|แชมเปญ|champagne|prosecco|โปรเซกโก|โคล่า|cola/i.test(txt);
  if (hasFizz && r.method === 'shake' && !/คอลลินส์|collins|ฟิซซ์|fizz/i.test(r.en))
    bump('method', 'shake-with-fizz', r.en, `${r.en} is shaken although the glass holds a sparkling drink`);
  if (/ไข่ขาว|egg white/i.test(txt) && !/dry shake|เดรย์เชก|เขย่าแห้ง/i.test(String(r.method) + ' ' + JSON.stringify(r.sp)))
    bump('method', 'egg-no-dry-shake', r.en, `${r.en} has egg white but no dry shake in the recipe`);
  if (BUILT_STYLES.test(r.en) && r.method === 'shake')
    bump('method', 'built-drink-shaken', r.en, `${r.en} is a built drink but the recipe says shake`);
  /* the glass has to fit the drink */
  const t = rxTotals(parts, r.dil);
  const cap = { Coupe: 150, Cocktail: 150, Martini: 180, Rocks: 300, Highball: 350, Collins: 350, Flute: 200, Nick: 120, Tiki: 400, Mug: 400 }[r.glass] || 300;
  if (t.total > cap) bump('glass', 'glass-too-small', r.en, `${r.en}: ${Math.round(t.total)} ml in a ${r.glass}`);
  if (/คูเป้|Coupe|Cocktail|Nick/.test(r.glass) && t.total > 160)
    bump('glass', 'coupe-overfilled', r.en, `${r.en}: ${Math.round(t.total)} ml in a ${r.glass}`);
  /* the garnish must belong to the drink */
  const gar = String(r.gar[0] || '') + ' ' + String(r.gar[1] || '');
  const garFruit = FRUIT_WORDS.filter(w => gar.toLowerCase().indexOf(w.toLowerCase()) >= 0);
  const garInGlass = !garFruit.length || parts.some(p => {
    const nm = ((p.th || '') + ' ' + (p.en || '')).toLowerCase();
    return garFruit.some(w => nm.indexOf(w.toLowerCase()) >= 0);
  });
  if (garnishWrong(gar, parts, String(r.gar[0] || '')))
    bump('garnish', 'garnish-not-in-recipe', r.en, `${r.en}: garnish "${gar}" is neither in the glass nor the recipe's own`);
  /* the source line has to be a name and an era, not a promise */
  /* a recipe with no citable source carries no source claim at all: that is allowed.
     What is not allowed is a source line that names no year, no era and nobody. */
  const src = String(r.src[1] || '');
  if (src && !/\d{3,4}s?|century|traditional|the old way|standard bar practice|Campari|Difford|Saveur|Remy Martin|Rémy Martin|Ivy Mix|Milk & Honey|Pegu Club|Mr\. Boston|Salvatore Calabrese|Phil Ward|Audrey Saunders|Sam Ross|Michael McIlroy|Enzo Enrico|Gary Regan/i.test(src))
    bump('source', 'no-era', r.en, `${r.en}: "${src}" names no year or era`);
});

/* ---------- 2. every card the Mixer can produce ---------- */
/* --wide counts the way the audit counted: every bottle in the index as the base, every
   single taste direction, two strength choices. Without it the run uses the 8 main spirits,
   32 taste sets and 4 strengths, which is the quick pass. */
const WIDE = process.argv.indexOf('--wide') >= 0;
/* The phone builds from a real bottle name, not from a category word, so the checker has to
   run that way too: --bottles swaps the seven words for real bottles from every category in
   the index. Both modes are the same rules. */
const BOTTLES_MODE = process.argv.indexOf('--bottles') >= 0;
const FULL_GRID = process.argv.indexOf('--full') >= 0;
const BASE_CATS = ['rum', 'gin', 'whisky', 'tequila', 'mezcal', 'cognac', 'vodka', 'grappa', 'eau-de-vie', 'thai-spirits', 'soju', 'shochu', 'sake'];
const REAL_BOTTLES = (() => {
  const out = [];
  BASE_CATS.forEach(cat => {
    S.bar.filter(b => b.cat === cat).slice(0, 2).forEach(b => out.push(b.name));
  });
  return out;
})();
const SPIRITS = BOTTLES_MODE
  ? REAL_BOTTLES
  : (WIDE
    ? Array.from(new Set(S.bar.map(b => b.name))).sort()
    : ['จิน', 'รัม', 'วิสกี้', 'เตกีลา', 'เมซกัล', 'คอนยัค', 'วอดก้า']);
/* the full grid does not fit one run: --chunk 0/4 runs a quarter of the bottles, and the
   four runs are added together */
const CHUNK = (() => {
  const a = process.argv.indexOf('--chunk');
  if (a < 0 || !process.argv[a + 1]) return null;
  const m = String(process.argv[a + 1]).split('/').map(Number);
  return (m.length === 2 && m[1] > 0) ? { k: m[0], n: m[1] } : null;
})();
const DIRS = ['sweet', 'sour', 'bitter', 'smoky', 'spicy', 'fruity', 'spirit'];
/* the audit's grid: every subset of the 7 taste directions (128, including none) x every
   subset of the 3 strengths (8) x 7 main spirits = 7,168 builds. --wide swaps the spirits for
   every bottle in the index. */
const combos = [];
for (let mask = 0; mask < (1 << DIRS.length); mask++) {
  /* the composer runs on every bare build now, so the grid is sampled: every bottle, both
     strengths, and every other taste mask (odd masks still pair each direction with its
     neighbours). Full grid stays one flag away with --full (v454) */
  const bits = (mask.toString(2).match(/1/g) || []).length;
  if (BOTTLES_MODE && !FULL_GRID && bits > 1 && mask % 16 !== 0 && mask !== (1 << DIRS.length) - 1) continue;
  combos.push(DIRS.filter((d, i) => mask & (1 << i)));
}
if (false) {
for (let i = 0; i < DIRS.length; i++) for (let j = i + 1; j < DIRS.length; j++) combos.push([DIRS[i], DIRS[j]]);
combos.push(['sweet', 'sour', 'smoky'], ['sweet', 'sour', 'spicy'], ['spirit', 'smoky', 'spicy'], ['sweet', 'bitter', 'fruity']);
}
const STRENGTHS = [];
const STRENGTH_MASKS = BOTTLES_MODE ? [0, 7] : [0, 1, 2, 3, 4, 5, 6, 7];
for (const mask of STRENGTH_MASKS) {
  STRENGTHS.push(['light', 'medium', 'strong'].filter((k, i) => mask & (1 << i)));
}

const EMPTY = [];
let builds = 0, cards = 0, cardRows = 0, uniqCount = 0, offers = 0, nearCards = 0, emptyBuilds = 0, chipBuilds = 0, nearBuilds = 0, dirChips = 0, dirChipsExact = 0;
const dirCards = {}, dirUnique = {}, smokyBySpirit = {};
const matrix = {};
SPIRITS.forEach(sp => { matrix[sp] = {}; DIRS.forEach(d => { matrix[sp][d] = { n: 0, u: new Set() }; }); });
SPIRITS.forEach(sp => { smokyBySpirit[sp] = { n: 0, u: new Set() }; });
DIRS.forEach(d => { dirCards[d] = 0; dirUnique[d] = new Set(); });
const uniqNames = new Set();
const seenCard = {};
SPIRITS.forEach((base, bi) => {
  if (CHUNK && (bi % CHUNK.n) !== CHUNK.k) return;
  combos.forEach(dirs => {
    STRENGTHS.forEach(strs => {
      builds++;
      setComps([{ th: base, raw: base, r: 'base', abv: 40 }]);
      S.mixer = { dirs: dirs.slice(), strs: strs.slice(), slots: { base }, others: [], ings: [], glass: [], count: 3 };
      S.invResults = null; S.invGap = null; S.invShort = null; S.invSpiritPick = null; S.invBandOffer = null;
      let out = [];
      try { out = invAll() || []; } catch (e) { bump('method', 'crash', base + '/' + dirs.join('+'), 'invAll threw: ' + e.message); return; }
      /* the header belongs to this build: read it before any probe build overwrites it */
      const shortLine = S.invShort;
      const offerAtBuild = S.invBandOffer;
      const noteAtBuild = S.invBandNote;
      const dirOfferAtBuild = S.invDirOffer;
      if (!out.length) { emptyBuilds++; EMPTY.push(`${base} | ${dirs.join('+') || 'none'} | ${strs[0] || 'any'} | ${S.invShort && S.invShort.th || ''}`); }
      if (out.some(c => c.near)) { nearBuilds++; if (offerAtBuild) chipBuilds++; }
      /* a taste chip is a promise too: the target build, at the strength on screen, has to
         hand back that exact card */
      if (dirOfferAtBuild) {
        dirChips++;
        const keep = (dirs || []).filter(d => d !== dirOfferAtBuild.dir && d !== dirOfferAtBuild.dir2);
        const hasSet = dirOfferAtBuild.setDirs !== undefined && dirOfferAtBuild.setDirs !== null;
        const target = hasSet ? (dirOfferAtBuild.setDirs === '' ? [] : [dirOfferAtBuild.setDirs]) : keep;
        const saveDirs2 = S.mixer.dirs;
        let alt2 = [];
        try { S.mixer.dirs = target; alt2 = invAll() || []; } catch (e) { alt2 = []; }
        S.mixer.dirs = saveDirs2;
        if (alt2.some(c => c.name === dirOfferAtBuild.name && !c.near)) dirChipsExact++;
        else
          bump('offer', 'dir-offer-not-exact', `${base} · ${dirs.join('+') || 'none'} · ${strs[0] || 'any'}`, `taste chip promises "${dirOfferAtBuild.name}", which that build does not return as an exact card`);
      }
      if (!out.length && !offerAtBuild && !dirOfferAtBuild && !((S.invSpiritPick || []).length)) bump('offer', 'empty-without-chip', `${base} · ${dirs.join('+') || 'none'} · ${strs[0] || 'any'}`, 'nothing came back and there is no suggestion button');
      /* a strength suggestion is a promise to the user: build the other band and check it */
      if (S.invBandOffer) {
        offers++;
        const off = { band: S.invBandOffer.band, label: S.invBandOffer.label, name: S.invBandOffer.name };
        const saveStrs = S.mixer.strs;
        let alt = [];
        try { S.mixer.strs = [off.band]; alt = invAll() || []; } catch (e) { alt = []; }
        S.mixer.strs = saveStrs;
        if (!alt.length) bump('offer', 'offer-empty', `${base} · ${dirs.join('+') || 'none'} · ${strs[0] || 'any'}`, `suggests ${off.label} but that band returns nothing`);
        else if (!alt.length) bump('offer', 'offer-empty', `${base} · ${dirs.join('+') || 'none'} · ${strs[0] || 'any'}`, `suggests ${off.label} but that band returns nothing`);
        else if (off.name && !alt.some(c => c.name === off.name)) { if (process.env.OFFERDBG) console.log('ODBG band=' + off.band + ' want=' + off.name + ' got=' + JSON.stringify(alt.map(c => c.name + (c.near ? '(near)' : '')))); bump('offer', 'offer-wrong-name', `${base} · ${dirs.join('+') || 'none'} · ${strs[0] || 'any'}`, `suggests "${off.name}", which that band does not return`); }
      }
      /* the line above the cards has to count the cards under it */
      if (shortLine && !RX_PROBE_LINE(shortLine.th, out.length))
        bump('short', 'count-mismatch', `${base} · ${dirs.join('+') || 'none'} · ${strs[0] || 'any'}`, `says "${shortLine.th.slice(0, 60)}" but ${out.length} card(s) came back`);
      if (out.length && out.some(d => (d.notes && d.notes.th || []).some(x => /^ไม่ได้เพราะ/.test(x))))
        bump('short', 'reason-with-cards', `${base} · ${dirs.join('+') || 'none'} · ${strs[0] || 'any'}`, 'a card carries a "did not come back" reason');
      out.forEach(d => {
        cards++;
        if (d.near) nearCards++;
        const tag = `${base} · ${dirs.join('+') || 'none'} · ${strs[0] || 'any'} · ${d.name}`;
        const sig = base + '|' + dirs.join('+') + '|' + strs.join('+') + '|' + d.name + '|' + d.parts.map(p => p.th + p.ml).join(',');
        if (seenCard[sig]) { if (process.env.DUP) console.log('DUP ' + tag + ' :: ' + JSON.stringify(out.map(c => (c.name || '') + ' [' + (c.parts || []).map(p => p.th + p.ml).join(',') + ']'))); bump('name', 'same-card-twice', tag, 'the same card came back twice in one build'); }
        seenCard[sig] = 1;
        /* the audit's rule: a card is its name plus its exact ingredients (bottle and ml).
           Method, glass and which boxes were ticked do not make a new card. */
        const uniqKey = d.name + '|' + d.parts.map(p => p.th + ' ' + p.ml).join(',');
        uniqNames.add(uniqKey);
        dirs.forEach(dir => { dirCards[dir]++; dirUnique[dir].add(uniqKey); });
        if (dirs.indexOf('smoky') >= 0 && smokyBySpirit[base]) { smokyBySpirit[base].n++; smokyBySpirit[base].u.add(uniqKey); }
        if (dirs.length === 1 && matrix[base]) { matrix[base][dirs[0]].n++; matrix[base][dirs[0]].u.add(uniqKey); }
        /* rows */
        const rowSeen = {};
        d.parts.forEach((p, i) => {
          cardRows++;
          const nm = String(p.th || '');
          if (CATEGORY_WORDS.test(nm)) bump('ingredient', 'category-row', tag, `row "${nm}"`);
          if (p.abv > 0 && !barNames.has(nm)) bump('ingredient', 'not-a-bottle', tag, `row "${nm}" ${p.ml} ml is not a bottle in the index`);
          if (i > 0) {
            const k = String(nm).toLowerCase().replace(/\s*\(.*\)$/, '');
            if (rowSeen[k]) bump('ingredient', 'duplicate-row', tag, `"${nm}" appears twice`);
            rowSeen[k] = 1;
          }
          if (/ขิง$/.test(nm) && !/ginger beer/i.test(nm)) bump('ingredient', 'split-ingredient', tag, `row "${nm}" is ginger, not ginger beer`);
          const bb = S.bar.filter(x => x.name === nm)[0];
          if (bb) {
            const barAbv = Number(String(bb.abv || '').replace('%', ''));
            if (barAbv && p.abv && Math.abs(barAbv - Number(p.abv)) > 0.6)
              bump('ingredient', 'abv-mismatch', tag, `row "${nm}" says ${p.abv}% but the index says ${barAbv}%`);
          }
        });
        /* a nearest card is allowed to miss the build, but its own line has to name every
           criterion it misses: the strength if it is outside, each taste not in the glass */
        if (d.near) {
          const bandN = api.strBand(strs);
          const line = ((d.notes && d.notes.th) || []).filter(x => /^ใกล้ที่สุด/.test(x))[0] || '';
          if (!line) bump('offer', 'near-without-note', tag, 'a nearest card came back without a line saying what it misses');
          else {
            const rec3 = RX_LIB.filter(x => x.id === d.rxId)[0] || {};
            const abv3 = (d.bal && d.bal.abv) || 0;
            if (!bandN.any && (abv3 < bandN.lo - 0.3 || abv3 > bandN.hi + 0.3) && !/ความแรง/.test(line))
              bump('offer', 'near-line-missing-band', tag, `line does not mention the strength (${abv3.toFixed(1)}% outside ${bandN.lo}-${bandN.hi})`);
            if (!bandN.any && abv3 >= bandN.lo - 0.3 && abv3 <= bandN.hi + 0.3 && /ความแรง/.test(line))
              bump('offer', 'near-line-wrong-band', tag, `line claims the strength is wrong but ${abv3.toFixed(1)}% is inside ${bandN.lo}-${bandN.hi}`);
            const DIRTH = { sweet: 'หวาน', sour: 'เปรี้ยว', bitter: 'ขม', smoky: 'รมควัน', spicy: 'เผ็ด', fruity: 'ผลไม้', spirit: 'สปิริตฟอร์เวิร์ด' };
            dirs.forEach(dir => {
              const carries = api.rxHasDirection({ fam: rec3.fam, sf: rec3.sf, dil: rec3.dil }, d.parts, dir, []);
              if (!carries && line.indexOf('ไม่มีรส' + (DIRTH[dir] || dir)) < 0)
                bump('offer', 'near-line-missing-dir', tag, `line does not mention the missing ${dir}`);
            });
          }
          if (!bandN.any && !offerAtBuild && !noteAtBuild) bump('offer', 'near-without-chip', tag, 'nearest cards came back with neither a chip nor a sentence about the strength');
        }
        /* every picked direction has to hold on the finished glass, by the app's own rule */
        const rec2 = RX_LIB.filter(x => x.id === d.rxId)[0];
        dirs.forEach(dir => {
          if (!rec2 || d.near) return;
          if (!api.rxHasDirection({ fam: rec2.fam, sf: rec2.sf, dil: rec2.dil }, d.parts, dir, []))
            bump('ingredient', 'direction-not-in-glass', tag, `picked "${dir}" and the glass does not carry it`);
        });
        /* the sweetness the card itself prints has to reach the direction */
        if (!d.near && dirs.indexOf('sweet') >= 0 && d.bal) {
          const per100 = d.bal.total > 0 ? d.bal.sugar / d.bal.total * 100 : 0;
          if (per100 < 6) bump('ingredient', 'sweet-below-label', tag, `card says lightly sweet (${per100.toFixed(1)} g/100 ml) but sweet was picked`);
        }
        /* one base and one secondary spirit at most */
        if (d.parts.filter(p => p.role === 'base' || p.role === 'spirit2').length > 2)
          bump('ingredient', 'three-spirits', tag, 'more than one base and one secondary spirit in the glass');
        /* the picked taste directions have to be in the glass */
        if (!d.near && dirs.indexOf('spicy') >= 0) {
          const heat = /พริก|ขิง|chilli|chili|pepper|ginger|jalape|habanero|chipotle|harissa|sriracha/i;
          if (!d.parts.some(p => heat.test((p.th || '') + ' ' + (p.en || ''))))
            bump('ingredient', 'spicy-without-heat', tag, 'a spicy card with no chilli or ginger in the glass');
        }
        /* the strength band is a filter */
        const band = api.strBand(strs);
        if (!d.near && !band.any && d.bal && (d.bal.abv < band.lo - 0.3 || d.bal.abv > band.hi + 0.3))
          bump('method', 'outside-band', tag, `${d.bal.abv.toFixed(1)}% outside the ${strs.join(',')} band ${band.lo}-${band.hi}`);
        /* จ) the card is compared with the recipe it came from, not only with the index:
           nothing the recipe needs may vanish and nothing may be swapped for something else */
        const recipe = RX_LIB.filter(r => r.id === d.rxId)[0];
        /* a label has to be true on the finished glass */
        if (!d.near && dirs.indexOf('fruity') >= 0 && !d.parts.some(p => REAL_FRUIT_RE.test(String(p.th || '') + ' ' + String(p.en || ''))))
          bump('ingredient', 'fruity-without-fruit', tag, 'the card carries the fruity label with no real fruit in the glass');
        if (recipe) {
          /* the acid is never swapped: a White Lady needs lemon, not lime */
          const bookRows = rxParts(recipe);
          const bookAcid = bookRows.filter((p, i) => i > 0 && p.role === 'acid')[0];
          const cardAcid = d.parts.filter((p, i) => i > 0 && (p.role === 'acid' || p.role === 'juice'))[0];
          const cleanRow = x => String(x || '').replace(/\s*\(ทำเอง\)\s*$/, '').trim();
          if (bookAcid && cardAcid && cleanRow(bookAcid.th) !== cleanRow(cardAcid.th) && !cardAcid.typed)
            bump('ingredient', 'acid-swapped', tag, `the recipe says ${bookAcid.th} and the card pours ${cardAcid.th}`);
          /* "nothing changed" may only stand when nothing changed */
          const adText = String((d.adapted && d.adapted.en) || '') + ' ' + String((d.adapted && d.adapted.th) || '');
          const claimsUnchanged = /nothing changed|ใช้สูตรเดิมไม่เปลี่ยนอะไร/.test(adText);
          if (claimsUnchanged) {
            const same = d.parts.length === bookRows.length && d.parts.every((p, k) => String(p.th) === String(bookRows[k].th) && Math.abs((p.ml || 0) - (bookRows[k].ml || 0)) < 0.6);
            if (!same) bump('source', 'claims-unchanged', tag, 'the line says nothing changed while the glass differs from the book');
          }
          const rp = rxParts(recipe);
          const rowNames = d.parts.map(p => String(p.th || '').toLowerCase());
          rp.forEach((q, qi) => {
            if (qi === 0) return;
            const key = String(q.th || '').toLowerCase();
            const b = resolvePart(q.th);
            /* a row folded into another row of the same bottle is still in the glass: compare
               the resolved bottle, not just the spelling of the row */
            const found = rowNames.some(n => n.indexOf(key) >= 0 || (b && n === String(b.name).toLowerCase()))
              || (b && d.parts.some(pp => { const q2 = resolvePart(pp.th); return q2 && b && q2.name === b.name; }));
            if (!found) bump('ingredient', 'missing-ingredient', tag, `${recipe.en} needs "${q.th}" and the card does not have it`);
          });
          d.parts.forEach((p, pi) => {
            if (pi === 0 || p.typed || p.smoke) return;
            if (!(p.abv > 0)) return;
            const resolved = rp.slice(1).some(q => {
              const b = resolvePart(q.th);
              const cat = /^เมซกัล$|^mezcal$/i.test(q.th) ? 'mezcal' : (/เวอร์มุต/.test(q.th) ? 'vermouth' : null);
              const rowBottle = S.bar.filter(x => x.name === p.th)[0];
              if (cat && rowBottle && rowBottle.cat === cat) return true;
              return String(q.th || '').toLowerCase() === String(p.th || '').toLowerCase() || (b && b.name === p.th);
            });
            if (!resolved) bump('ingredient', 'substituted-ingredient', tag, `row "${p.th}" is not an ingredient of ${recipe.en}`);
          });
        }
        /* the name may not claim a spirit that is not in the glass */
        const shelf = d.parts.map(p => {
          const b = S.bar.filter(x => x.name === p.th)[0];
          return ((p.th || '') + ' ' + (p.en || '') + ' ' + (b ? b.cat : '')).toLowerCase();
        }).join(' | ');
        const inGlass = shelf;
        ['tequila', 'mezcal', 'gin', 'rum', 'whisky', 'cognac', 'vodka', 'grappa'].forEach(sp => {
          const claims = new RegExp('\\b' + sp + '\\b', 'i').test(d.name);
          if (claims && inGlass.indexOf(sp) < 0) bump('name', 'claims-absent-spirit', tag, `name says ${sp}, the glass does not`);
        });
        /* method, glass, ice, garnish */
        const txt = d.parts.map(p => (p.th || '') + ' ' + (p.en || '')).join(' ');
        const hasFizz = /โซดา|soda|โทนิก|tonic|ginger beer|ginger ale|แชมเปญ|champagne|prosecco|โปรเซกโก|โคล่า|cola/i.test(txt);
        if (hasFizz && /เขย่า|shake/i.test(String(d.method && (d.method.th || d.method.en))))
          bump('method', 'shake-with-fizz', tag, 'a sparkling drink is shaken');
        if (/ไข่ขาว|egg white/i.test(txt) && !/dry shake|เดรย์เชก|เขย่าแห้ง/i.test(String(d.method && (d.method.th || d.method.en))))
          bump('method', 'egg-no-dry-shake', tag, 'egg white with no dry shake');
        if (BUILT_STYLES.test(d.name) && /เขย่า|shake/i.test(String(d.method && (d.method.th || d.method.en))))
          bump('method', 'built-drink-shaken', tag, 'a built drink is shaken');
        const cap = { Coupe: 150, Cocktail: 150, Martini: 180, Rocks: 300, Highball: 350, Collins: 350, Flute: 200, Nick: 120, Tiki: 400, Mug: 400 }[d.glass] || 300;
        if (d.bal && d.bal.total > cap) bump('glass', 'glass-too-small', tag, `${Math.round(d.bal.total)} ml in a ${d.glass}`);
        if (!/น้ำแข็ง|ice/i.test(String(d.method && (d.method.th || d.method.en))))
          bump('ice', 'no-ice-stated', tag, 'the method never says what ice is used');
        const gar = String((d.garnish && d.garnish.th) || '');
        const garFruit = FRUIT_WORDS.filter(w => gar.toLowerCase().indexOf(w.toLowerCase()) >= 0);
        const garInGlass = !garFruit.length || d.parts.some(p => {
          const nm = ((p.th || '') + ' ' + (p.en || '')).toLowerCase();
          return garFruit.some(w => nm.indexOf(w.toLowerCase()) >= 0);
        });
        const rec = RX_LIB.filter(x => x.id === d.rxId)[0];
        if (garnishWrong(gar, d.parts, rec && rec.gar[0]))
          bump('garnish', 'garnish-not-in-recipe', tag, `garnish "${gar}" is neither in the glass nor the recipe's own`);
        /* one bottle fills one row, whatever role it was given: Dassai 45 at 75 ml as the base
           and again at 10 ml as a "flavour" is the same bottle twice */
        /* exact bottle only: the category fallback maps aromatic and orange bitters to the
           same bottle, and two different bitters are not a repeat */
        const bottleKey = nm => {
          const q = String(nm || '');
          /* the shelf's own name first: two bitters whose labels differ are two bottles, and
             the fuzzy lookup hands both the same first match */
          const exact = S.bar.filter(x => String(x.name).toLowerCase().trim() === q.toLowerCase().trim())[0];
          if (exact) return 'b:' + exact.name;
          const bb = api.rxBottleFor(q);
          return bb && bb.name ? ('b:' + bb.name) : ('n:' + q.toLowerCase().trim());
        };
        const seenB = {};
        (d.parts || []).forEach(p => {
          if (!p || !p.ml) return;
          const k = bottleKey(p.th);
          if (seenB[k]) bump('ingredient', 'same-bottle-twice', tag, `"${seenB[k]}" and "${p.th}" are the same bottle in one card`);
          else seenB[k] = p.th;
        });
        /* compatibility and balance */
        const names = d.parts.map(p => (p.th || '') + ' ' + (p.en || ''));
        INCOMPATIBLE.forEach(([a, b, why]) => {
          if (names.some(n => a.test(n)) && names.some(n => b.test(n))) bump('compat', 'clash', tag, why);
        });
        const sweets = d.parts.filter(p => SWEET_HEAVY.test((p.th || '') + ' ' + (p.en || '')));
        if (sweets.length > 1 && (d.bal.acidEq || 0) < 5) bump('compat', 'two-sweets-no-acid', tag, 'two sweeteners and no acid to cut them');
        const bitters = d.parts.filter(p => BITTER_HEAVY.test((p.th || '') + ' ' + (p.en || '')));
        if (bitters.length > 1 && d.parts.length <= 3) bump('compat', 'two-bitters', tag, 'two bitter ingredients and nothing to support them');
        if (d.bal && d.bal.total > 0) {
          const sugarPer100 = d.bal.sugar / d.bal.total * 100;
          if (sugarPer100 > 22 && (d.bal.acidEq || 0) < 4) bump('compat', 'too-sweet', tag, `${sugarPer100.toFixed(0)} g sugar per 100 ml with almost no acid`);
          if ((d.bal.acidEq || 0) > 12 && sugarPer100 < 3) bump('compat', 'too-sour', tag, 'acid with nothing to balance it');
        }
        /* an ingredient that does nothing: a tiny pour of something already buried */
        const big = d.parts.filter(p => (p.ml || 0) >= 20).map(p => (p.th || '') + ' ' + (p.en || '')).join(' ');
        d.parts.forEach(p => {
          if ((p.ml || 0) <= 3 && !/บิทเทอร์|bitters|แองกอสตูรา|angostura|เปย์โชด์|peychaud/i.test((p.th || '') + (p.en || '')))
            bump('compat', 'tiny-pour', tag, `"${p.th}" at ${p.ml} ml does nothing in the glass`);
        });
        /* a change line may not say one thing stands in for itself */
        const adTh = String((d.adapted && d.adapted.th) || '');
        const selfSwap = adTh.match(/ใช้\s*(.+?)\s*[\d.]+\s*มล\.\s*แทน\s*(.+?)\s*ตามที่พิมพ์/g) || [];
        selfSwap.forEach(x => {
          const m = x.match(/ใช้\s*(.+?)\s*[\d.]+\s*มล\.\s*แทน\s*(.+?)\s*ตามที่พิมพ์/);
          if (m && m[1].trim() === m[2].trim()) bump('source', 'swap-with-itself', tag, `the card says "${m[1]}" replaced "${m[2]}"`);
        });
        /* the source line on the card */
        const ad = String((d.adapted && d.adapted.en) || '');
        /* a recipe with no citable source carries no source line: that is allowed */
        const recSrc = (RX_LIB.filter(x => x.id === d.rxId)[0] || {}).src || ['', ''];
        if ((recSrc[1] || recSrc[0]) && !/Adapted from /.test(ad)) bump('source', 'no-source-on-card', tag, 'the card does not say what it was adapted from');
      });
    });
  });
});

/* ---------- one ingredient, one row: the juice-equals-lime sweep ----------
   The grid above never puts lime in the juice slot, which is exactly how a card with มะนาว
   three times reached a phone. This sweep runs the shapes that made it: juice = lime,
   lime also picked as the acid, lime in the free-text line. Every card it makes is counted,
   and any repeated ingredient is a finding, not a note. */
const DUP_SETS = [
  { base: 'Havana Club Añejo 3 Años', juice: 'มะนาว', syrup: 'น้ำเชื่อม', extra: ['มะนาว'] },
  { base: 'Beefeater London Dry Gin', juice: 'มะนาว', syrup: 'น้ำเชื่อม', extra: ['มะนาว'] },
  { base: 'Absolut Vodka', juice: 'มะนาว', syrup: 'น้ำเชื่อม', extra: ['มะนาว'] },
  { base: 'Beefeater London Dry Gin', juice: 'น้ำส้ม', syrup: 'น้ำเชื่อม', extra: ['มะนาว'] },
  { base: 'Havana Club Añejo 3 Años', juice: 'สับปะรด', syrup: 'น้ำเชื่อม', extra: ['มะนาว'] },
  { base: 'Absolut Vodka', juice: 'มะนาว', syrup: 'น้ำเชื่อม', extra: ['มะนาว', 'สะระแหน่'] }
];
const DUP_DIRS = [[], ['sweet'], ['sour'], ['fruity'], ['sour', 'fruity'], ['spicy']];
let dupBuilds = 0, dupCards = 0, dupRows = 0, madeCards = 0;
DUP_SETS.forEach(st => {
  DUP_DIRS.forEach(dirs => {
    dupBuilds++;
    S.mixer = {
      dirs: dirs.slice(), strs: [],
      slots: { base: st.base, juice: st.juice, syrup: st.syrup, other: (st.extra || []).slice() },
      others: [], ings: [], glass: [], count: 9
    };
    S.invResults = null; S.invGap = null; S.invShort = null; S.invSpiritPick = null; S.invBandOffer = null;
    let out = [];
    try { out = invAll() || []; } catch (e) { bump('ingredient', 'crash-dup-sweep', st.base, 'invAll threw: ' + e.message); return; }
    out.forEach(c => {
      madeCards++;
      const seenRow = {};
      let repeated = false;
      (c.parts || []).forEach(p => {
        const k = String(p.th || '').toLowerCase().replace(/\s*\(.*\)$/, '');
        if (seenRow[k]) { repeated = true; dupRows++; bump('ingredient', 'duplicate-row', st.base + '/' + (c.nameTh || c.name), `"${p.th}" appears twice in one card`); }
        seenRow[k] = 1;
      });
      if (repeated) dupCards++;
    });
  });
});

/* ---------- garnish fixture: does the rule still fire? ----------
   Four cards with a known answer. If any case stops behaving, the rule has been loosened
   and the run says so instead of quietly reporting zero. */
const GARNISH_FIXTURE = [
  { why: 'a fruit garnish that is not the source\'s and not in the glass must be flagged', gar: 'สับปะรดหนึ่งชิ้น', parts: [{ th: 'จิน', en: 'gin' }, { th: 'มะนาว', en: 'lime juice' }], src: 'มะนาวฝานหนึ่งแว่น', want: true },
  { why: "the source recipe's own garnish must pass", gar: 'มะนาวฝานหนึ่งแว่น', parts: [{ th: 'จิน', en: 'gin' }, { th: 'มะนาว', en: 'lime juice' }], src: 'มะนาวฝานหนึ่งแว่น', want: false },
  { why: 'a fruit that is in the glass must pass', gar: 'สับปะรดหนึ่งชิ้น', parts: [{ th: 'จิน', en: 'gin' }, { th: 'สับปะรด', en: 'pineapple' }], src: '', want: false },
  { why: 'a made-up garnish with no source must be flagged', gar: 'ส้มฝาน', parts: [{ th: 'จิน', en: 'gin' }], src: '', want: true }
];
let garnishFixturePass = 0;
GARNISH_FIXTURE.forEach(f => {
  const got = garnishWrong(f.gar, f.parts, f.src);
  if (got === f.want) garnishFixturePass++;
  else bump('garnish', 'fixture-failed', 'fixture', `garnish fixture: ${f.why} — got ${got}, wanted ${f.want}`);
});

/* ---------- report ---------- */
const byDim = {};
findings.forEach(f => { byDim[f.dim] = byDim[f.dim] || {}; byDim[f.dim][f.kind] = (byDim[f.dim][f.kind] || 0) + 1; });
const lines = [];
lines.push(`recipes: ${RX_LIB.length} (${recipeRows} ingredient rows)`);
const lightCount = RX_LIB.filter(r => { const t = rxTotals(rxParts(r), r.dil); return t.abv >= 4 && t.abv <= 14; }).length;
lines.push(`recipes that land in the light band (4-14%): ${lightCount}`);
lines.push(`builds: ${builds} (${SPIRITS.length} ${BOTTLES_MODE ? 'real bottles' : 'spirit words'} x ${combos.length} taste sets x ${STRENGTHS.length} strengths)`);

lines.push(`cards: ${cards} card instances (${cardRows} ingredient rows), of which ${nearCards} are nearest-match cards that say what they miss`);
lines.push(`duplicate sweep: ${dupBuilds} builds, ${madeCards} composed cards, ${dupCards} cards with a repeated ingredient (${dupRows} repeated rows)`);
lines.push(`garnish fixture: ${garnishFixturePass}/${GARNISH_FIXTURE.length} cases behave as specified`);
uniqCount = uniqNames.size;
lines.push(`distinct cards: ${uniqCount} (name + exact ingredient list: bottle and ml; method, glass and the picked set do not count)`);
lines.push('');
const DIMS = ['ingredient', 'category', 'method', 'glass', 'ice', 'garnish', 'name', 'source', 'offer', 'short', 'compat'];
DIMS.forEach(dim => {
  const kinds = byDim[dim] || {};
  const total = Object.values(kinds).reduce((a, b) => a + b, 0);
  lines.push(`${dim}: ${total}`);
  Object.keys(kinds).sort((a, b) => kinds[b] - kinds[a]).forEach(k => {
    const all = findings.filter(f => f.dim === dim && f.kind === k);
    const ex = (k === 'no-bottle' ? all.slice(0, 20) : all.slice(0, 2)).map(f => `${f.card} — ${f.detail}`);
    lines.push(`  ${k}: ${kinds[k]}`);
    ex.forEach(e => lines.push(`     e.g. ${e}`));
  });
});
/* compatibility and balance are warnings until the rules are agreed: they are counted and
   reported, but they do not fail the build */
const warnings = findings.filter(f => f.dim === 'compat');
const errors = findings.filter(f => f.dim !== 'compat');
const totalFindings = errors.length;
lines.push('');
lines.push('SMOKY BY BASE SPIRIT (cards / distinct)');
SPIRITS.forEach(sp => lines.push(`  ${sp}: ${smokyBySpirit[sp].n} / ${smokyBySpirit[sp].u.size}`));
lines.push('');
lines.push('MATRIX 7 SPIRITS x 7 DIRECTIONS — one direction picked, any strength (cards / distinct)');
lines.push('  spirit | ' + DIRS.join(' | '));
SPIRITS.forEach(sp => lines.push('  ' + sp + ' | ' + DIRS.map(d => matrix[sp][d].n + ' / ' + matrix[sp][d].u.size).join(' | ')));
lines.push('');
lines.push('PER DIRECTION (cards that answered a build with that direction / distinct)');
DIRS.forEach(d => lines.push(`  ${d}: ${dirCards[d]} / ${dirUnique[d].size}`));
lines.push('');
lines.push(`builds with nearest cards: ${nearBuilds}, of which with a suggestion chip: ${chipBuilds}`);
lines.push(`builds that returned nothing at all: ${emptyBuilds}`);
if (process.env.EMPTY_DUMP) { const g = {}; EMPTY.forEach(e => { const k = e.split(' | ')[1] + ' / ' + e.split(' | ')[2]; g[k] = (g[k] || 0) + 1; }); Object.keys(g).sort((a,b)=>g[b]-g[a]).forEach(k => lines.push(`  EMPTYGROUP ${g[k]}  ${k}`)); EMPTY.slice(0, 25).forEach(e => lines.push('  EMPTYROW ' + e)); }
lines.push(`strength suggestions offered: ${offers}`);
lines.push(`taste chips offered: ${dirChips}, of which land on that exact card at the strength on screen: ${dirChipsExact}${dirChips ? ' (' + Math.round(dirChipsExact / dirChips * 1000) / 10 + '%)' : ''}`);
lines.push('shapegate hits: ' + vm.runInContext('globalThis.__SHG||0', ctx) + '  memo keys: ' + vm.runInContext('Object.keys(RX_SHAPE_MEMO).length', ctx));
lines.push(`errors: ${totalFindings}   warnings (compat/balance): ${warnings.length}`);
const outFile = path.join(ROOT, 'tools/check-report.txt');
if (warnings.length) {
  lines.push('');
  lines.push('WORST 20 COMPATIBILITY WARNINGS');
  const seenW = {};
  warnings.filter(w => {
    const name = w.card.split(' · ').pop();
    const k = w.kind + '|' + name;
    if (seenW[k]) return false;
    seenW[k] = 1; return true;
  }).slice(0, 20).forEach(w => lines.push(`  ${w.kind}: ${w.card} — ${w.detail}`));
}
fs.writeFileSync(outFile, lines.join('\n') + '\n');
console.log(lines.join('\n'));
process.exit(totalFindings ? 1 : 0);
