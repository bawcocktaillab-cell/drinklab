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
        /* a row can carry its own Thai wording for the strength cell (v297) */
        if (isTH() && r.abv_th) return `<td class="abvcell">${esc(r.abv_th)}</td>`;
        const bid = ROW_BRAND[r.brand];
        const th = bid && ABV_TH[bid];
        if (th && isTH()) {
          return `<td class="abvcell"><b>${esc(th)}</b> <span class="abvth">ไทย</span><br><span class="abveu">${esc(r[c])}</span></td>`;
        }
        return `<td class="abvcell">${esc(r[c])}</td>`;
      }
      if (CMP_NUM.indexOf(c) >= 0) {
        /* a field the data does not hold stays blank rather than printing a made-up zero (v295) */
        if (r[c] === null || r[c] === undefined || r[c] === '') return `<td class="num"><span class="dots"></span><b>—</b></td>`;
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
      <div class="sec-head"><span class="sec-label">${esc(cnt(rows.length, 'รัม', 'RUMS'))}</span><h2>${groupLabel(gi, grp)}</h2></div>
      ${cmpTable(rows, ri)}
    </section>`;
  }).join('');
  /* a bottle whose group string matches no region group used to vanish from the page while the
     counts still included it: it gets its own section (v262) */
  const unmatched = t.rows.filter(r => gOf(r) === -1);
  const extra = unmatched.length ? `<section class="sec" id="c-other">
      <div class="sec-head"><span class="sec-label">${esc(cnt(unmatched.length, 'รัม', 'RUMS'))}</span><h2>${esc(isTH() ? 'อื่น ๆ' : 'Other')}</h2></div>
      ${cmpTable(unmatched, ri)}
    </section>` : '';
  const cmpLabel = `<div class="hint" style="margin:10px 0 4px">${esc(g2(
    `ตัวเลขในหน้านี้ = เฉพาะขวดที่มีข้อมูลเทียบ ${t.rows.length} ขวด ไม่ใช่ทั้งคลัง`,
    `The numbers here count only the ${t.rows.length} bottles that have comparison data, not the whole library`))}</div>`;
  const toggle = `<button type="button" class="chip gold cmptoggle" data-toggle-all>${esc(S.cmpAll ? u('compare.allHide') : u('compare.all'))} · ${t.rows.length}</button>`;
  const all = S.cmpAll ? `<section class="sec" id="cmpall">
      <div class="sec-head"><span class="sec-label">${esc(isTH() ? 'ทั้งหมด ' + t.rows.length : 'ALL ' + t.rows.length)}</span><h2>${biU('compare.all')}</h2></div>
      ${cmpTable(t.rows, ri)}
      <div class="scrollhint">↔ ${esc(u('compare.scrollHint'))}</div>
    </section>` : '';
  const notes = Object.keys(t.column_notes).map(k => `<div class="kv"><div class="k">${esc(k.replace('_0_5', ''))}</div><div class="v" style="font-size:14px">${fld('t.column_notes.' + k, t.column_notes[k], 'span')}</div></div>`).join('');
  const gl = (arr, key, cls) => (arr || []).length ? list(arr.map((x, i) => fld('c.category_selection_guide.' + key + '[' + i + ']', x, 'span', '')), cls) : '';
  return `<div class="hero" style="padding:22px 0 6px">
      <div class="eyebrow">${esc(lb('COMPARE'))} · ${esc(cnt(t.rows.length, 'รัม', 'RUMS'))}</div>
      <h1 style="font-size:30px">${biU('compare.title')}</h1>
      <p>${esc(u('compare.lead'))}</p>
      <div class="heroacts" style="margin-top:14px">${toggle}</div>
      ${cmpLabel}
    </div>
    ${sections}
    ${extra}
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
/* a chip such as "37.5% (UK/EU label)" is English inside a Thai page: the word label is the
   only part that needs Thai (v270) */
function abvChip(v) {
  const s = String(v == null ? '' : v);
  return isTH() ? s.replace(/\(([^)]*)\blabel\b([^)]*)\)/gi, (m, a, b) => '(ฉลาก ' + (a + b).replace(/\s+/g, ' ').trim() + ')') : s;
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
const STR_TARGET = { light: 9, medium: 17, strong: 27 };
const GLASSES = ['Coupe', 'Rocks', 'Highball', 'Collins', 'Hurricane', 'Tiki mug', 'Copper mug', 'Toddy', 'Copita'];
const GLASS_TH_EXTRA = {
  'Copper mug': 'ถ้วยทองแดง',
  'Champagne flute': 'ฟลุตแชมเปญ',
  'Flute': 'ฟลุต',
  'Chilled coupe': 'คูเป้แช่เย็น',
  'Chilled coupe or nick and nora': 'คูเป้แช่เย็นหรือนิกแอนด์นอรา',
  'Coupe': 'คูเป้',
  'Collins': 'คอลลินส์',
  'Highball': 'ไฮบอล',
  'Rocks': 'แก้วร็อกส์',
  'Rocks with one big cube': 'ร็อกส์กับน้ำแข็งก้อนใหญ่หนึ่งก้อน',
  'Copita or small tulip': 'คอปิตาหรือทิวลิปเล็ก',
  'Copita or small tulip, or a wine glass': 'คอปิตาหรือทิวลิปเล็ก หรือแก้วไวน์',
  'Wine glass': 'แก้วไวน์',
  "Coupe glass": "แก้วคูเป้",
  "Old-fashioned glass": "แก้วโอลด์แฟชันด์",
  "beer glass": "แก้วเบียร์",
  "Collins glass": "แก้วคอลลินส์",
  "Tulip": "แก้วทิวลิป",
  "espresso cup": "ถ้วยเอสเปรสโซ",
  "choko": "ถ้วยโชโกะ",
  "Hurricane": "แก้วเฮอริเคน",
  "Tiki mug": "แก้วทิกิ",
  "Toddy": "แก้วทอดดี",
  "Copita": "คอปิตา",
  "Highball (max 10oz/300ml)": "แก้วไฮบอล (ไม่เกิน 10 ออนซ์/300 มล.)",
  "Rocks glass": "แก้วร็อกส์",
  "Julep cup": "ถ้วยจูเลป",
  "Rocks or coupe": "แก้วร็อกส์หรือคูเป้",
  "As listed": "ตามที่ระบุ",
  "As the base drink": "ตามสูตรต้นทาง",
  "Fizz or Highball (8oz to 10oz)": "แก้วฟิซหรือไฮบอล (8-10 ออนซ์)",
  "Heatproof Irish coffee glass": "แก้วไอริชคอฟฟีทนความร้อน",
  "Goblet glass": "แก้วกอบเล็ต",
  "Flute glass": "แก้วฟลุต",
  "Sling glass": "แก้วสลิง",
  "Hurricane glass": "แก้วเฮอริเคน",
  "Double old-fashioned": "แก้วดับเบิลโอลด์แฟชันด์",
  "A chilled coupe": "คูเป้แช่เย็น",
  "A rocks glass or a small glass": "แก้วร็อกส์หรือแก้วเล็ก",
  "small tulip glass": "แก้วทิวลิปเล็ก",
  "choko or a small glass": "ถ้วยโชโกะหรือแก้วเล็ก",
  "Mug": "แก้วมัค",
  "Copper mug or highball": "ถ้วยทองแดงหรือไฮบอล",
  "Stemmed Irish coffee glass": "แก้วไอริชคอฟฟีแบบมีก้าน",
};
function glassTH(g) { return S.th.glasses[g] || GLASS_TH_EXTRA[g] || ''; }

function toggleIn(arr, v) {
  const i = arr.indexOf(v);
  if (i >= 0) arr.splice(i, 1); else arr.push(v);
}
function glassKey(g) {
  if (!g) return '';
  if (/toddy|heatproof/i.test(g)) return 'Toddy';
  if (/tiki/i.test(g)) return 'Tiki mug';
  if (/copper/i.test(g)) return 'Copper mug';
  if (/collins/i.test(g)) return 'Collins';
  if (/highball/i.test(g)) return 'Highball';
  if (/coupe/i.test(g)) return 'Coupe';
  if (/rocks/i.test(g)) return 'Rocks';
  if (/hurricane/i.test(g)) return 'Hurricane';
  if (/copita/i.test(g)) return 'Copita';
  return '';
}
/* a strength pick is a range, not a point: Light 5-12, Medium 14-24, Strong 25-35.
   A single target let a 25% card answer a Medium request, which is not what the words mean. */
const STR_RANGE = { light: [4, 14], medium: [14, 24], strong: [24, 40] };
function strBand(strs) {
  const vals = (strs || []).map(k => STR_RANGE[k]).filter(Boolean);
  if (!vals.length) return { lo: 0, hi: 99, any: true };
  return {
    lo: Math.min.apply(null, vals.map(v => v[0])),
    hi: Math.max.apply(null, vals.map(v => v[1])),
    any: false
  };
}
/* ingredient text -> match terms. Thai input is mapped back through the LEX
   lexicon so "มะนาว" finds "lime juice"; anything unmatched stays as-is and is
   reported to the user instead of silently doing nothing. */
function normIng(s) {
  return String(s == null ? '' : s).toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9ก-๙ ]/g, ' ').replace(/\s+/g, ' ').trim();
}
function ingTerms(raw) {
  const t = normIng(raw);
  if (!t) return [];
  if (/[ก-๙]/.test(t)) {
    const hits = [];
    LEX_KEYS.forEach(k => {
      const th = normIng(LEX[k]);
      if (th && th.length >= 2 && t.indexOf(th) >= 0 && hits.indexOf(normIng(k)) < 0) hits.push(normIng(k));
    });
    return hits.length ? hits : [t];
  }
  return [t];
}
function partHas(name, term) {
  if (!term) return false;
  const p = normIng(name);
  if (!p) return false;
  if (p.indexOf(term) >= 0) return true;
  /* the typed name may be longer than the part's own name ("... Monin"), but a part that is
     only "น้ำเชื่อม" is not what he typed when he typed the popcorn syrup: a reverse match has
     to carry most of the name it is standing in for (v437) */
  if (term.length >= 4 && p.length >= 6 && term.indexOf(p) >= 0 && p.length >= term.length - 8) return true;
  return false;
}
function ingHitNames(a, raw) {
  const terms = ingTerms(raw);
  if (!terms.length) return [];
  return (a.parts || []).filter(p => terms.some(t => partHas(p.name, t))).map(p => p.name);
}
function hitCount(a, raws) {
  return (raws || []).filter(raw => ingHitNames(a, raw).length).length;
}
function ingLexicon() {
  if (S.ingLex) return S.ingLex;
  const count = {};
  (S.mix || []).forEach(b => (b.cocktails || []).forEach(c => {
    parseParts(c.ratio).forEach(p => {
      const n = String(p.name || '').trim();
      if (n.length >= 3 && n.length <= 28) count[n] = (count[n] || 0) + 1;
    });
  }));
  S.ingLex = Object.keys(count).sort((x, y) => count[y] - count[x]).slice(0, 260);
  return S.ingLex;
}
function dirScoreOf(b, c, a, dir, pair) {
  const s = b.intensity_scores || {};
  const bonus = pair.length ? 0.12 : 0;
  if (dir === 'spirit') {
    const rumPart = ((Number(s.alcohol_heat || 0) + Number(s.woody || 0)) / 10);
    const mixPart = Math.min(1, Math.max(0, (a.spiritShare - 0.5) * 2.2));
    return { sc: Math.min(1, 0.44 * rumPart + 0.46 * mixPart + bonus), rumPart, mixPart, dim: 'alcohol_heat', mixShare: 0 };
  }
  const rumPart = Number(s[dir] || 0) / 5;
  const mixPart = a.f[dir] || 0;
  return { sc: Math.min(1, 0.44 * rumPart + 0.46 * mixPart + bonus), rumPart, mixPart, dim: dir, mixShare: a.share[dir] || 0 };
}
function scoreDrink(b, c, dirs, band, raws) {
  const a = analyse(b, c);
  const pair = pairingHit(b, a);
  let dirScore = 0, best = null;
  (dirs || []).forEach(d => {
    const r = dirScoreOf(b, c, a, d, pair);
    dirScore += r.sc;
    if (!best || r.sc > best.sc) best = r;
  });
  if (dirs && dirs.length) dirScore = dirScore / dirs.length;
  let strScore;
  if (band.any) strScore = 1;
  else if (band.lo === band.hi) strScore = Math.max(0, 1 - Math.abs(a.abv - band.lo) / 11);
  else if (a.abv >= band.lo && a.abv <= band.hi) strScore = 1;
  else strScore = Math.max(0, 1 - Math.min(Math.abs(a.abv - band.lo), Math.abs(a.abv - band.hi)) / 11);
  const quality = (dirs && dirs.length) ? (0.62 * dirScore + 0.38 * strScore) : strScore;
  return {
    b, c, a, dirScore, strScore, quality, pair,
    hit: hitCount(a, raws),
    dimUsed: best ? best.dim : 'sweet',
    rumPart: best ? best.rumPart : 0,
    mixPart: best ? best.mixPart : 0,
    mixShare: best ? best.mixShare : 0
  };
}
/* how many specs the library mode can actually pick from: the same pool generate() walks */
function libPoolCount() {
  let n = 0;
  (S.mix || []).forEach(b => (b.cocktails || []).forEach(c => {
    if (/not recommended|^neat/i.test(c.name)) return;
    n++;
  }));
  return n;
}
function generate() {
  const dirs = (S.mixer.dirs || []).slice();
  const band = strBand(S.mixer.strs);
  const glass = (S.mixer.glass || []).slice();
  const raws = (S.mixer.ings || []).slice();
  const n = S.mixer.count;
  const pool = [];
  (S.mix || []).forEach(b => (b.cocktails || []).forEach(c => {
    if (/not recommended|^neat/i.test(c.name)) return;
    pool.push(scoreDrink(b, c, dirs, band, raws));
  }));
  let cand = pool, glassRelaxed = false, ingRelaxed = false;
  if (glass.length) {
    const g = pool.filter(r => glass.indexOf(glassKey(r.c.glass)) >= 0);
    if (g.length >= Math.max(3, n)) cand = g; else glassRelaxed = true;
  }
  if (raws.length) {
    const full = cand.filter(r => r.hit > 0);
    if (full.length >= Math.max(2, Math.min(n, 3))) cand = full; else ingRelaxed = true;
  }
  cand.sort((x, y) => (raws.length && y.hit !== x.hit) ? (y.hit - x.hit) : (y.quality - x.quality));
  const seen = new Set(), first = [], rest = [], usedB = new Set();
  for (const s of cand) {
    const k = s.c.name.toLowerCase().replace(/\s*\(.*?\)/g, '');
    if (seen.has(k)) continue;
    seen.add(k);
    if (!usedB.has(s.b.id)) { usedB.add(s.b.id); first.push(s); } else rest.push(s);
  }
  const out = first.slice(0, n);
  while (out.length < n && rest.length) out.push(rest.shift());
  const unmatched = raws.filter(raw => !pool.some(r => ingHitNames(r.a, raw).length));
  if (unmatched.length === raws.length) ingRelaxed = false;
  /* the glass can match and the dedupe still come up short (two bottles, two mules), so the
     count asked for is not met: say so instead of silently returning fewer (v250) */
  const shortBy = out.length < n ? { got: out.length, want: n } : null;
  S.mixerNotes = { glassRelaxed, ingRelaxed, unmatched, shortBy };
  return out;
}
function mixerNotes() {
  const n = S.mixerNotes || {};
  const out = [];
  /* these lines are written from the library pool, so they can contradict a card that was
     built from the set: the pool has no popcorn drink, yet the composed card under the line
     pours 15 ml of popcorn syrup. With a composed card on screen, judge the glass (v436). */
  const inv = (S.mixer.mode === 'invent' && S.invResults && S.invResults.length) ? S.invResults : null;
  let unmatched = (n.unmatched || []).slice();
  let ingRelaxed = n.ingRelaxed;
  let shortBy = n.shortBy;
  if (inv) {
    const glass = normIng(inv.map(d => {
      const nm = [d.th && d.th.name, d.name, d.en && d.en.name, d.baseName].filter(Boolean).join(' ');
      return nm + ' ' + JSON.stringify(d.parts || []) + ' ' + ((d.notes && d.notes.th) || []).join(' ') + ' ' + ((d.notes && d.notes.en) || []).join(' ');
    }).join(' '));
    unmatched = (S.mixer.ings || []).filter(x => glass.indexOf(normIng(x)) < 0);
    ingRelaxed = false;
    const want = S.mixer.count || 0;
    /* a nearest card does not "fit the choice": the line above the cards already says it is
       the closest one and what it misses (v443) */
    const allNear = inv.every(c => c.near);
    shortBy = (!allNear && inv.length < want) ? { got: inv.length, want: want } : null;
  }
  if (n.glassRelaxed) out.push(esc(u('mixer.glassRelaxed')));
  if (ingRelaxed) out.push(esc(u('mixer.ingRelaxed')));
  unmatched.forEach(x => out.push(esc(u('mixer.noIng')) + ' "' + esc(x) + '"'));
  if (shortBy) out.push(esc(g2(`มีสูตรที่เข้ากับตัวเลือกนี้ ${shortBy.got} สูตร จาก ${shortBy.want} ที่ขอ`,
    `only ${shortBy.got} drinks fit this build, of the ${shortBy.want} you asked for`)));
  return out.length ? `<div class="mixnote">${out.join('<br>')}</div>` : '';
}
function whyText(r) {
  const dimTH = u('intensity.' + r.dimUsed);
  const pct = Math.min(100, Math.round((r.mixShare || 0) * 100));
  const hn = (S.mixer.ings || []).filter(raw => ingHitNames(r.a, raw).length);
  if (isTH()) {
    const bits = [];
    /* never print "about 0% of the glass" next to a claim that the spec pulls the dimension (v260) */
    if (r.mixPart >= 0.35) bits.push(pct >= 5 ? `ส่วนผสมในสูตรดึงรส${dimTH}อยู่แล้ว (ราว ${pct}% ของแก้ว)` : `ส่วนผสมในสูตรดึงรส${dimTH}อยู่แล้ว`);
    if (r.rumPart >= 0.4) bits.push(`รัมขวดนี้ได้คะแนน${dimTH} ${Math.round(r.rumPart * 5)}/5`);
    if (hn.length) bits.push(`มี ${hn.map(ingTH).join(', ')} ตามที่เลือก`);
    if (r.pair) bits.push(`วัตถุดิบ ${r.pair.map(ingTH).join(', ')} อยู่ในคู่จับคู่ที่บันทึกไว้ของขวดนี้`);
    if (!bits.length) bits.push(`คะแนนรวมใกล้ที่สุดในบรรดาสูตรที่เหลือ`);
    return bits.join(' · ');
  }
  const bits = [];
  if (r.mixPart >= 0.35) bits.push(pct >= 5 ? `the spec already pulls ${dimTH} (about ${pct}% of the glass)` : `the spec already pulls ${dimTH}`);
  if (r.rumPart >= 0.4) bits.push(`this rum scores ${Math.round(r.rumPart * 5)}/5 on ${dimTH}`);
  if (hn.length) bits.push(`it uses ${hn.join(', ')} as you asked`);
  if (r.pair) bits.push(`${r.pair.join(', ')} is a recorded pairing for this bottle`);
  if (!bits.length) bits.push('closest overall score among the remaining drinks');
  return bits.join(' · ');
}
/* Library cards print two prose bits: the adjustment note and (from v253) a tasting line.
   Many adjustment notes are bare fragments ("10 ml raspberry syrup."), which read as if a word
   went missing, so a bare quantity is turned into a sentence that names the ingredient and says
   what it does. Notes that are already sentences are left exactly as written. */
function capFirst(t) { const x = String(t || ''); return x ? x.charAt(0).toUpperCase() + x.slice(1) : x; }
function adjRoleWord(name) {
  const n = ' ' + String(name || '').toLowerCase() + ' ';
  if (/\b(lime|lemon|grapefruit|juice|vinegar|citrus)\b/.test(n)) return 'acid';
  if (/\b(bitters?|amaro|campari|absinthe|fernet|chinato)\b/.test(n)) return 'bitter';
  /* a dry vermouth or a fino sherry is not a sweetener; naming it as one made the tasting
     line say something untrue about the glass (v276) */
  if (/\bdry\b/.test(n) && /\b(vermouth|sherry)\b/.test(n)) return 'other';
  if (/\b(syrup|sugar|honey|grenadine|liqueur|triple sec|curaçao|curacao|amaretto|vermouth|sherry|port|sloe)\b/.test(n)) return 'sweet';
  if (/\b(soda|tonic|ginger|cola|beer|champagne|prosecco|water)\b/.test(n)) return 'fizz';
  if (/\b(rum|gin|vodka|whisky|whiskey|tequila|mezcal|cognac|brandy|bourbon|rye|pisco|sake|soju|aquavit|akvavit)\b/.test(n)) return 'spirit';
  return 'other';
}
function adjSentence(txt) {
  const raw = String(txt || '').trim();
  if (!raw) return '';
  const t = raw.replace(/\.$/, '');
  if (/[;:]|\b(is|are|keeps?|use|taste|reduce|swap|replace|without|must|needs?|stays?|turns?|lifts?|cuts?|lengthens?|rounds?|holds?|lets?|so|if|more|less)\b/i.test(t)) return raw;
  const m = t.match(/^([\d.\/]+)\s*(ml|dash|dashes|tsp|tbsp)?\s*(.*)$/i);
  if (!m || !m[3]) return raw;
  const qty = m[1], unit = (m[2] || '').toLowerCase();
  /* "20 ml with ginger beer" names ginger beer; the preposition is not part of the ingredient */
  const name = m[3].trim().replace(/^(with|of|over|plus|and)\s+/i, '').trim();
  /* a bare quantity is a pour size, not an ingredient list */
  if (!name) {
    if (!/^ml$/i.test(unit || 'ml')) return raw;
    return isTH() ? `เท ${qty} มล. เป็นขนาดที่พอดี` : `${qty} ml is the whole pour`;
  }
  /* anything carrying prose ("and a small float of the same whisky", "if the malt is sherried")
     is already a sentence, so it is left alone */
  if (/\b(as|if|so|and|the|a|of|with|same|float)\b/i.test(name)) return raw;
  const role = adjRoleWord(name);
  if (isTH()) {
    const nm = ingTH(name);
    const un = unit ? (UNITS[unit] || unit) : 'มล.';
    const clause = role === 'sweet' ? 'ให้ความหวานเพิ่มโดยไม่ทำให้แก้วหนัก'
      : role === 'spirit' ? 'เพิ่มความแรงและดันรสหลักให้ชัดขึ้น'
      : role === 'acid' ? 'ให้ความสดและตัดความหวาน'
      : role === 'bitter' ? 'ปิดท้ายด้วยความขมให้แก้วมีมิติ'
      : role === 'fizz' ? 'ยืดแก้วให้ยาวขึ้นและคงความซ่า'
      : 'ปิดท้ายให้แก้วสมบูรณ์';
    return `เติม${nm} ${qty} ${un} ${clause}`;
  }
  const clause = role === 'sweet' ? 'adds sweetness without weighing the drink down'
    : role === 'spirit' ? 'lifts the strength and keeps the base in front'
    : role === 'acid' ? 'keeps the drink fresh and cuts the sweetness'
    : role === 'bitter' ? 'closes with a bitter edge'
    : role === 'fizz' ? 'lengthens the drink and keeps it lively'
    : 'rounds out the build';
  return `${qty}${unit ? ' ' + unit : ' ml'} ${name} ${clause}`;
}
/* an adjustment note that is already a sentence can still be English on a Thai page: translate
   its opening verb and run the rest through the vocabulary (v255) */
const ADJ_VERB_TH = {
  skip: 'ไม่ใส่', use: 'ใช้', reduce: 'ลด', keep: 'คง', add: 'เติม', no: 'ไม่ใส่', avoid: 'เลี่ยง',
  swap: 'เปลี่ยน', replace: 'แทนที่ด้วย', top: 'เติม', stir: 'คน', shake: 'เขย่า', double: 'เพิ่มเป็นสองเท่า',
  omit: 'ไม่ใส่', serve: 'เสิร์ฟ', taste: 'ชิม', build: 'ประกอบ', strain: 'กรอง', muddle: 'บด',
  rinse: 'ล้างแก้ว', float: 'ลอยหน้า', split: 'แบ่ง', cut: 'ลด', pour: 'เท', fill: 'เติม', cap: 'ปิดหน้า'
};
function adjTH(raw) {
  const t = String(raw || '')
    .replace(/\b(the|a|an)\b\s*/gi, '')
    .replace(/^([A-Za-z]+)/, w => ADJ_VERB_TH[w.toLowerCase()] || w);
  return ingTH(t).replace(/\s{2,}/g, ' ').trim();
}
/* the tasting line for a library card, built from that card's own ratio string */
function libTasteLine(c) {
  const head = String(c.ratio || '').split(';')[0];
  const parts = head.split(/,\s*/).map(p => {
    const m = p.match(/^\s*([\d.\/]+)\s*(ml|dash|dashes|tsp|tbsp)?\s*(.*)$/i);
    return m ? { name: (m[3] || '').trim(), ml: parseFloat(m[1]) || 0 } : { name: p.trim(), ml: 0 };
  }).filter(x => x.name);
  if (parts.length < 2) return '';
  const by = r => parts.filter(p => adjRoleWord(p.name) === r)[0];
  const nm = p => isTH() ? ingTH(p.name) : p.name;
  /* the backbone is the biggest spirit in the glass; a garnish such as mint must never be named
     as the backbone just because it was listed first (v256) */
  const isGarnish = p => /\b(mint|slice|twist|wheel|peel|wedge|sprig|zest|cherry|olive|leaf|leaves)\b/i.test(p.name);
  const poured = parts.filter(p => !isGarnish(p));
  const spirits = poured.filter(p => adjRoleWord(p.name) === 'spirit').sort((x, y) => y.ml - x.ml);
  /* a ratio lists the spirit first, so the first poured part is the backbone when no part
     matches the spirit vocabulary (Thai bottle names never do); the mixer is never the backbone */
  const b = spirits[0] || poured[0];
  const rest = parts.filter(p => p !== b);
  const s = rest.filter(p => adjRoleWord(p.name) === 'sweet')[0];
  const a = rest.filter(p => adjRoleWord(p.name) === 'acid')[0];
  const bi = rest.filter(p => adjRoleWord(p.name) === 'bitter')[0];
  const segs = [];
  const bLiq = b && (adjRoleWord(b.name) === 'sweet' || /liqueur|\u0e25\u0e34\u0e40\u0e04\u0e35\u0e22\u0e27|triple sec|curacao|curaçao|amaretto|schnapps|sloe|apricot brandy|maraschino/i.test(b.name));
  if (b) segs.push(bLiq
    ? g2(`${nm(b)} นำรสของแก้ว และมีเหล้าหลักหนุนอยู่ข้างหลัง`, `${nm(b)} leads the glass with the spirit sitting behind it`)
    : g2(`${nm(b)} เป็นแกนหลักของแก้ว`, `${nm(b)} is the backbone`));
  if (s) segs.push(g2(`${nm(s)} เพิ่มเนื้อและความหวาน`, `${nm(s)} adds body and sweetness`));
  if (a) segs.push(g2(`${nm(a)} ตัดความหวานให้สมดุล`, `${nm(a)} cuts the sweetness`));
  if (bi) segs.push(g2(`${nm(bi)} ปิดท้ายด้วยความขม`, `${nm(bi)} closes with a bitter edge`));
  if (segs.length < 2) return '';
  const line = segs.join(g2(' · ', ', ')) + '.';
  /* English sentences start with a capital, even when the first word is an ingredient name (v293) */
  return isTH() ? line : capFirst(line);
}
function resultCard(r, i) {
  const b = r.b, c = r.c;
  const nm = S.th.drinks[c.name];
  const raws = S.mixer.ings || [];
  const adjPath = 'b.' + b.id + '.cocktails[' + b.cocktails.indexOf(c) + '].adjustment';
  let adjOut = '';
  if (c.adjustment) {
    if (!isTH()) adjOut = capFirst(adjSentence(c.adjustment));
    else {
      const ov = S.th.fields[adjPath];
      if (ov) adjOut = ov;
      else {
        const s2 = adjSentence(c.adjustment);
        adjOut = /[\u0e00-\u0e7f]/.test(s2) ? s2 : adjTH(s2);
      }
    }
  }
  const taste = libTasteLine(c);
  const mine = raws.length ? `<div class="hits">${esc(u('mixer.matchSome'))} <b>${r.hit}/${raws.length}</b>${r.hit ? ' · ' + raws.filter(raw => ingHitNames(r.a, raw).length).map(esc).join(', ') : ''}</div>` : '';
  return `<div class="result">
    <div class="rank"><span>#${i + 1} · ${esc(u('mixer.why'))} ${esc(u('intensity.' + r.dimUsed))}</span>
      <span class="abvtag">${esc(g2('ประมาณ ' + r.a.abv.toFixed(0) + '% ดีกรี', '~' + r.a.abv.toFixed(0) + '% ABV'))}</span></div>
    <h3>${drinkLink(c.name, "dl")}</h3>
    
    <div class="by"><a href="#/brand/${b.id}" style="color:var(--gold-2)">${esc(b.name)}</a>${isTH() && thName(b) ? ' · ' + esc(thName(b)) : ''}</div>
    <div class="ratio">${biText(ratioTH(c.ratio), c.ratio)}</div>
    <div class="line"><b>${esc(u('labels.method'))}</b>${biText(thOr(S.th.fields['b.' + b.id + '.method'], S.th.methods[c.method]) || ingTH(c.method), c.method)}</div>
    ${c.glass ? `<div class="line"><b>${esc(u('labels.glass'))}</b>${biText(thOr(S.th.fields['b.' + b.id + '.glass'], S.th.glasses[c.glass]) || glassTH(c.glass) || ingTH(c.glass), c.glass)}</div>` : ''}
    ${taste ? `<div class="line"><b>${esc(g2('\u0e23\u0e2a\u0e43\u0e19\u0e41\u0e01\u0e49\u0e27', 'In the glass'))}</b>${esc(taste)}</div>` : ''}
    ${c.adjustment ? `<div class="adj">${esc(adjOut)}</div>` : ''}
    ${mine}
    <div class="why"><b>${esc(u('mixer.why'))}:</b> ${esc(whyText(r))}</div>
  </div>`;
}
function buildSummary() {
  const bits = [];
  const dirs = S.mixer.dirs || [], strs = S.mixer.strs || [], gl = S.mixer.glass || [];
  const raws = (S.mixer.mode === 'invent' && typeof invInputList === 'function') ? invInputList() : (S.mixer.ings || []);
  if (dirs.length) bits.push(dirs.map(d => u('mixer.dir.' + d)).join(' + '));
  if (strs.length) bits.push(strs.map(k => u('mixer.str.' + k)).join('–'));
  if (gl.length) bits.push(gl.map(g => (isTH() ? (glassTH(g) || g) : g)).join(' + '));
  /* the build line is read in the current language: a Thai ingredient name in an English
     build line is the same leak as Thai prose anywhere else */
  if (raws.length) bits.push(raws.map(r => isTH() ? r : (enOf(r) || r)).join(', '));
  return bits.join(' · ');
}
function viewMixer() {
  const dirs = DIRS.map(d => {
    const on = (S.mixer.dirs || []).indexOf(d) >= 0;
    return `<button type="button" class="opt ${on ? 'on' : ''}" data-dir="${d}" aria-pressed="${on ? 'true' : 'false'}">${biText((UI['mixer.dir.' + d] || ['', ''])[0], (UI['mixer.dir.' + d] || ['', ''])[1])}</button>`;
  }).join('');
  const strs = ['light', 'medium', 'strong'].map(k => {
    const on = (S.mixer.strs || []).indexOf(k) >= 0;
    return `<button type="button" class="opt ${on ? 'on' : ''}" data-str="${k}" aria-pressed="${on ? 'true' : 'false'}">${biText((UI['mixer.str.' + k] || ['', ''])[0], (UI['mixer.str.' + k] || ['', ''])[1])}</button>`;
  }).join('');
  const glassOpts = GLASSES.map(g => {
    const on = (S.mixer.glass || []).indexOf(g) >= 0;
    return `<button type="button" class="opt ${on ? 'on' : ''}" data-glass="${esc(g)}" aria-pressed="${on ? 'true' : 'false'}">${biText(glassTH(g), g)}</button>`;
  }).join('');
  const ingChips = (S.mixer.ings || []).map((x, i) =>
    `<button type="button" class="opt on ingchip" data-rming="${i}" aria-label="remove ${esc(x)}">${esc(x)}<span class="x">×</span></button>`).join('');
  const lex = ingLexicon().map(n => `<option value="${esc(n)}"></option>`).join('');
  const invent = S.mixer.mode === 'invent';
  const nLib = libPoolCount();
  const modeHint = g2(`คิดสูตรใหม่ = สร้างสูตรใหม่จากที่เลือก · เลือกจากคลัง = หาสูตรเดิมในคลัง ${nLib} สูตรที่ใกล้ที่สุด`,
    `Invent = build from the recipe library · From library = the closest of the ${nLib} cocktails already in the app`);
  const libHonest = g2(`เครื่องมือนี้เลือกจากค็อกเทล ${nLib} สูตรที่อยู่ในคลังของแอป ไม่ได้คิดสูตรใหม่ขึ้นมา และเลือกจากคะแนนรสของรัมแต่ละขวดกับวัตถุดิบในสูตร ไม่ได้สุ่ม`,
    `This picks from the ${nLib} cocktails already in the library. It does not invent new drinks, and it chooses from each rum's taste scores and the ingredients in the spec, not at random.`);
  const results = invent
    ? (S.invResults ? invResultsHTML() : `<div class="empty">${esc(u('inv.empty'))}</div>`)
    : (S.mixerResults
      ? (S.mixerResults.length ? S.mixerResults.map(resultCard).join('') : `<div class="empty">${esc(u('mixer.none'))}</div>`)
      : `<div class="empty">${esc(u('mixer.empty'))}</div>`);
  const summary = buildSummary();
  const sug = invent ? invSuggest() : [];
  const modeOpts = ['invent', 'library'].map(k =>
    `<button type="button" class="opt ${S.mixer.mode === k ? 'on' : ''}" data-mode="${k}" aria-pressed="${S.mixer.mode === k ? 'true' : 'false'}">${biText((UI[k === 'invent' ? 'inv.mInvent' : 'inv.mLibrary'] || ['', ''])[0], (UI[k === 'invent' ? 'inv.mInvent' : 'inv.mLibrary'] || ['', ''])[1])}</button>`).join('');
  const sugChips = sug.length
    ? `<div class="pick-label">${esc(u('inv.sug'))}</div><div class="opts sugg">${sug.map(x => `<button type="button" class="opt sugtag" data-sug="${esc(g2(x.th, x.en))}">＋ ${esc(g2(x.th, x.en))}</button>`).join('')}</div>`
    : '';
  return `<div class="hero" style="padding:22px 0 6px">
      <div class="eyebrow">${esc(lb('MIXER'))}</div>
      <h1 style="font-size:30px">${biU('nav.mixer')}</h1>
      ${invent ? `<p>${esc(u('inv.lead'))}</p>` : ''}
      <div class="chips" style="margin-top:10px"><a class="chip gold" href="#/syrups">${esc(g2('\u0e2a\u0e15\u0e47\u0e2d\u0e01\u0e19\u0e49\u0e33\u0e40\u0e0a\u0e37\u0e48\u0e2d\u0e21\u0e02\u0e2d\u0e07\u0e09\u0e31\u0e19', 'My syrup stock'))} \u00b7 ${ownSyrups().length} \u2192</a></div>
    </div>
    <div class="mixer-panel">
      <div class="pick-label">${esc(u('inv.mode'))}</div>
      <div class="opts modesel">${modeOpts}</div>
      <div class="hint">${esc(modeHint)}</div>
      <div class="pick-label">${esc(u('mixer.taste'))}</div>
      <div class="opts">${dirs}</div>
      <div class="pick-label">${esc(u('mixer.strength'))}</div>
      <div class="opts">${strs}</div>
      ${invent ? `<div class="pick-label">${esc(u('inv.slots'))}</div>
      ${invSlotHTML()}
      ${sugChips}
      <div class="hint">${esc(u('inv.slotsHint'))}</div>`
      : `<div class="pick-label">${esc(u('mixer.ings'))}</div>
      <div class="ingadd">
        <input id="inging" type="text" list="inglist" autocomplete="off" placeholder="${esc(u('mixer.ingsPh'))}">
        <button type="button" id="inggo">${esc(u('mixer.add'))}</button>
      </div>
      <datalist id="inglist">${lex}</datalist>
      ${ingChips ? `<div class="opts ingchips">${ingChips}</div>` : ''}
      ${sugChips}
      <div class="hint">${esc(u('mixer.ingsHint'))}</div>`}
      <div class="pick-label">${esc(u('mixer.glass'))}</div>
      <div class="opts">${glassOpts}</div>
      <div class="pick-label">${esc(u(invent ? 'inv.count' : 'mixer.count'))}</div>
      <div class="stepper">
        <button type="button" data-step="-1" aria-label="less">−</button>
        <output>${S.mixer.count}</output>
        <button type="button" data-step="1" aria-label="more">+</button>
      </div>
      <button type="button" class="go" id="build">${esc(u(invent ? 'inv.build' : 'mixer.build'))}</button>
      ${invent ? `<button type="button" class="shufflebtn" data-shuffle="1">${esc(u('inv.shuffle'))}</button>` : ''}
      <div class="honest">${esc(invent ? u('inv.honest') : libHonest)}</div>
      <div class="hint">${esc(g2(`Mixer หยิบใช้ได้ ${bottleCount()} ขวด = ขวดในดัชนีเดียวกับหน้า Spirits (รวมรัม)`,
        `The Mixer can pour ${bottleCount()} bottles: the same index the Spirits pages read, rum included`))}</div>
    </div>
    <div class="sec-head" style="margin-top:26px"><span class="sec-label">${esc(lb('RESULTS'))}</span><h2>${biU(invent ? 'inv.results' : 'mixer.results')}</h2></div>
    ${summary ? `<div class="buildline">${esc(u('mixer.buildLine'))}: <b>${esc(summary)}</b></div>` : ''}
    ${mixerNotes()}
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
    const hay = (b.name + ' ' + (b.name_th || '') + ' ' + (b.style || '') + ' ' + (b.bot || '')).toLowerCase();
    if (sMatch(hay, n)) out.push(b);
  });
  return out.slice(0, 20);
}
/* A query matches the start of a word, not any substring: "gin" was returning every bottle
   whose name contains "Original" (v263). Thai has no word spaces, so a Thai query still matches
   anywhere in the string. */
function sMatch(hay, n) {
  if (!n) return false;
  if (/[\u0e00-\u0e7f]/.test(n)) return hay.indexOf(n) >= 0;
  const e = n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp('(^|[^a-z0-9])' + e, 'i').test(hay);
}
/* The hint keeps the app's own accepted wording. The counts in it are the rum totals while
   search also reaches every other spirit, so the wording is a copy question for the owner, not
   something to rewrite with a number this agent cannot verify (v265). */
function searchHint() {
  /* no counts: a number here goes stale the moment a bottle is added, and a wrong one is worse
     than none (v266) */
  return g2('ค้นหาทั่วทุกชนิดเหล้าและทุกสูตร', 'Searches every spirit and every recipe');
}
function searchResults(q) {
  const n = q.trim().toLowerCase();
  if (!n) return `<div class="empty">${esc(searchHint())}</div>`;
  const hits = S.idx.filter(x => sMatch(x.hay, n)).map(x => {
    let rank = 2;
    if (x.name.toLowerCase().startsWith(n) || (x.th && x.th.startsWith(n))) rank = 0;
    else if (x.name.toLowerCase().includes(n)) rank = 1;
    return { x, rank: rank + (x.type === 'brand' ? 0 : 0.5) };
  }).sort((a, b) => a.rank - b.rank).slice(0, 40).map(h => h.x);
  /* library drinks that are not already in the rum index: either a recipe with no
     bottle of its own, or one whose bottles live in another category (whisky, eau de vie) */
  const stand = Object.keys(DR.idx || {}).map(k => DR.idx[k]).filter(d => {
    if (!sMatch((d.name + ' ' + ((S.th.drinks || {})[d.name] || '')).toLowerCase(), n)) return false;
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
      <div class="sub">${(isTH() && h.th) ? esc(h.th) : ''}${h.type === 'drink' ? ((isTH() && h.th) ? ' · ' : '') + '<b>' + esc(h.brand.name) + '</b>' : ''}</div></div>
    </a>`;
  const catRow = b => `<a class="res-item no-shelf" href="#/cat/${esc(b.cat)}/brand/${esc(b.id)}">
      <div><h4>${esc(isTH() ? (b.name_th || b.name) : b.name)}</h4>
      <div class="sub">${isTH() ? esc(b.name) : ''}${b.abv ? (isTH() ? ' · ' : '') + esc(isTH() ? b.abv : enData(b.abv)) : ''}${b.style ? ' · ' + esc(isTH() ? (thOf(b.style) || b.style) : (THAI_RE.test(b.style) ? '' : b.style)) : ''}</div></div>
    </a>`;
  /* each group is headed by the category of the bottles under it: a gin query was filed under
     "Other spirits", which named the group after something other than its contents (v266) */
  const byCat = {};
  cats.forEach(b => { const k = b.cat || 'other'; (byCat[k] = byCat[k] || []).push(b); });
  const catRows = Object.keys(byCat).map(cat => {
    const m = catMeta(cat) || {};
    const label = isTH() ? (m.name_th || m.name || cat) : (m.name_en || m.name || cat);
    return `<div class="res-group"><div class="sec-label">${esc(label)} · ${byCat[cat].length}</div>${byCat[cat].map(catRow).join('')}</div>`;
  }).join('');
  return `${catRows}
    ${brands.length ? `<div class="res-group"><div class="sec-label">${esc(u('search.brands'))} · ${brands.length}</div>${brands.map(item).join('')}</div>` : ''}
    ${(drinks.length + stand.length) ? `<div class="res-group"><div class="sec-label">${esc(u('search.drinks'))} · ${drinks.length + stand.length}</div>${drinks.map(item).join('')}${stand.map(h => `<a class="res-item" href="#/drink/${esc(h.id)}"><div><h4>${esc(h.name)}</h4><div class="sub">${esc(baseLabel(baseKeyOf(h)))}${(h.type && baseLabel(baseKeyOf(h)) !== typeLabel(h.type)) ? ' · ' + esc(typeLabel(h.type)) : ''} · ${esc(eraLabel(eraOf(h)))}${h.glass ? ' · ' + esc(h.glass) : ''}</div></div></a>`).join('')}</div>` : ''}`;
}
function viewSearch(q) {
  q = q || '';
  return `<div class="hero" style="padding:22px 0 4px"><div class="eyebrow">${esc(lb('SEARCH'))}</div>
      <h1 style="font-size:30px">${biU('nav.search')}</h1></div>
    <div class="searchbox">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="color:var(--muted)"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>
      <input id="q" type="search" inputmode="search" autocomplete="off" value="${esc(q)}" placeholder="${esc(u('search.placeholder'))}">
    </div>
    <div id="results">${q ? searchResults(q) : `<div class="empty">${esc(searchHint())}</div>`}</div>`;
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
  thRedraw();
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
      <div class="meta"><b>${esc(b.abv || '')}</b> · ${esc(isTH() ? countryTH(shortCountry(b.country || '')) : shortCountry(b.country || ''))}</div>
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
    <div class="eyebrow">${esc(g2('จิน', 'GIN'))} · ${esc(g2('คลังความรู้', 'KNOWLEDGE'))}</div>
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
    <div class="sec-head"><span class="sec-label">${esc(lb('STYLE'))}</span><h2>${esc(g.name)}</h2></div>
    ${g.what_it_is ? `<p class="f">${esc(g.what_it_is)}</p>` : ''}
    ${g.legal_position ? `<div class="kv"><div class="k">${esc(g2('กฎหมาย', 'Legal'))}</div><div class="v">${esc(g.legal_position)}</div></div>` : ''}
    ${g.drink_consequence ? `<div class="kv"><div class="k">${esc(g2('ผลในแก้ว', 'In the glass'))}</div><div class="v">${esc(g.drink_consequence)}</div></div>` : ''}
    ${g.botanicals ? `<div class="kv"><div class="k">botanicals</div><div class="v">${esc(g.botanicals)}</div></div>` : ''}
    ${g.examples ? `<div class="kv"><div class="k">${esc(g2('ตัวอย่าง', 'Examples'))}</div><div class="v">${esc(Array.isArray(g.examples) ? g.examples.join(' · ') : g.examples)}</div></div>` : ''}
    <a class="chip" href="#/gin">${esc(g2('ดูขวดในสไตล์นี้', 'Bottles in this style'))} →</a>
  </section>`).join('');
  return `<div class="hero" style="padding:22px 0 6px">
    <div class="eyebrow">${esc(lb('STYLES'))} · ${(gs.groups || []).length}</div>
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
      <div class="eyebrow">${esc(isTH() ? (thOf(full.gin_style_group || '') || full.gin_style_group || '') : (full.gin_style_group || ''))}</div>
      <h1>${esc(full.name)}</h1>
      <div class="tags"><span class="chip gold">${esc(full.abv || '')}</span><span class="chip">${esc(shortCountry(full.country || ''))}</span></div>
      <div class="style">${fld('b.' + id + '.style_family', full.style_family || '', 'span')}</div>
    </div></div>
  ${sec('ginbot', 'BOTANICALS', 'gin.botanicals', botList + `<div class="kv"><div class="k">${esc(g2('ที่มา', 'Source'))}</div><div class="v" style="font-size:12px">${esc(bot.source || '')}</div></div>`)}
  ${sec('ginprod', 'PRODUCTION', 'gin.production', `<div class="kv"><div class="k">${esc(g2('วิธี', 'Method'))}</div><div class="v">${esc(pr.method || '')}</div></div><div class="kv"><div class="k">${esc(g2('จุดที่ทำให้ต่าง', 'What sets it apart'))}</div><div class="v">${esc(pr.defining_step || '')}</div></div>`)}
  ${sec('gintaste', 'TASTING', 'gin.tasting', `<div class="kv"><div class="k">${esc(g2('กลิ่น', 'Nose'))}</div><div class="v">${esc(t.nose || '')}</div></div><div class="kv"><div class="k">${esc(g2('รส', 'Palate'))}</div><div class="v">${esc(t.palate || '')}</div></div><div class="kv"><div class="k">${esc(g2('ท้าย', 'Finish'))}</div><div class="v">${esc(t.finish || '')}</div></div>`)}
  ${sec('ginuse', 'HOW TO USE', 'gin.use', `<div class="kv"><div class="k">${esc(g2('บทบาท', 'Role'))}</div><div class="v">${esc(use.role || '')}</div></div>${(use.classic_drinks || []).length ? `<div class="chips">${use.classic_drinks.map(x => `<span class="chip">${esc(isTH() ? (drinkTH(x) || x) : x)}</span>`).join('')}</div>` : ''}<div class="kv"><div class="k">${esc(g2('ในไทย', 'In Thailand'))}</div><div class="v">${esc(use.thai_bar_note || '')}</div></div>`)}
  ${(full.cocktails || []).length ? sec('gincock', 'COCKTAILS', 'gin.cocktails', full.cocktails.map(c => `<div class="kv"><div class="k">${drinkLink(c.name, "dl")}</div><div class="v">${esc(c.ratio || '')}${c.adjustment ? ' — ' + esc(c.adjustment) : ''}</div></div>`).join('')) : ''}`;
}


/* ---------------- other spirit categories (scaffold: eau de vie, vermouth, grappa, shochu, soju, sake) ---------------- */
const CATS = { idx: null, files: {}, full: {}, loaded: {}, parts: {} };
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
  if (!chunk || CATS.loaded[slug + '/' + chunk] || CATS.parts[slug + '/' + id]) return base;
  try {
    /* The bottle's own part file first: it is a few KB, which is the size the uploader and a
       paste both handle. The chunk file stays as the fallback for bottles not split yet, and
       reading one part does not mark the whole chunk as loaded. */
    let j = null;
    try {
      const pr = await fetch(stamped('data/cats/' + slug + '/parts/' + chunk + '/' + id + '.json'), { cache: 'no-cache' });
      if (pr.ok) {
        const part = await pr.json();
        if (part && part.en) j = { en: [part.en], th: part.th };
      }
    } catch (e) { }
    if (j) {
      (j.en || []).forEach(b => { CATS.full[slug + '/' + b.id] = b; });
      if (j.th) mergeTH(j.th);
      CATS.parts[slug + '/' + id] = true;
    } else {
      const res = await fetch(stamped('data/cats/' + slug + '/' + chunk + '.json'), { cache: 'no-cache' });
      if (!res.ok) return base;
      j = await res.json();
      (j.en || []).forEach(b => { CATS.full[slug + '/' + b.id] = b; });
      if (j.th) mergeTH(j.th);
      CATS.loaded[slug + '/' + chunk] = true;
    }
    try { mergeTH(await ensureJSON('data/th/' + slug + '-' + chunk + '.json')); } catch (e) { }
    try { mergeTH(await ensureJSON('data/th/' + slug + '-' + chunk + '-th.json')); } catch (e) { }
    try { mergeTH(await ensureJSON('data/th/' + slug + '-' + chunk + '-ov.json')); } catch (e) { }
    thRedraw();
  } catch (e) { }
  return CATS.full[slug + '/' + id] || base;
}
function comingChip() { return `<span class="chip coming">${esc(g2('ข้อมูลกำลังมา', 'coming'))}</span>`; }
/* a cat bottle carries name (English) and name_th; show Thai first in Thai mode */
function catName(b) {
  const en = b.name_en || b.name || b.id;
  const th = b.name_th || S.th.fields['b.' + b.id + '.name_th'] || '';
  return { en: en, th: th, show: isTH() ? (th || en) : en, sub: isTH() ? (th ? en : '') : '' };
}
/* Thai overlay files arrive after the first paint on a cold load, so a brand view can
   render its notes in English while the Thai is already in memory. Redraw once when a
   Thai overlay lands. render() bumps ROUTE_TOKEN, so the stale first pass is discarded. */
let TH_REDRAW_BUSY = false;
function thRedraw() {
  if (typeof isTH !== 'function' || !isTH() || TH_REDRAW_BUSY) return;
  TH_REDRAW_BUSY = true;
  setTimeout(async () => {
    try { await render(); } catch (e) { } finally { TH_REDRAW_BUSY = false; }
  }, 0);
}
function catCard(b, slug) {
  const n = catName(b);
  return `<a class="card" href="#/cat/${esc(slug)}/brand/${esc(b.id)}">
    ${shelf(b)}
    <div class="body">
      <h3>${esc(isTH() ? n.show : nameOnly(n.show))}</h3>
      ${n.sub ? `<div class="th-name">${esc(n.sub)}</div>` : ''}
      <div class="meta"><b>${esc(isTH() ? (b.abv || '') : enData(b.abv || ''))}</b>${b.country ? ' · ' + esc(isTH() ? countryTH(shortCountry(b.country)) : shortCountry(b.country)) : ''}</div>
      <div class="style">${fld('b.' + b.id + '.style_family', b.style_family || b.style_group || '', 'span')}</div>
    </div>
  </a>`;
}
function catFams(c) { return (c && c.families && c.families.length) ? c.families : null; }
function catFam(c, id) { return (catFams(c) || []).find(f => f.id === id) || null; }
/* ---------------- bar techniques ---------------- */
function techPick(t, k) { return isTH() ? t[k + '_th'] : t[k + '_en']; }
function techUL(arr) {
  return `<ul class="clean">${(arr || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
}
function techCard(t, i) {
  const label = k => esc(g2(k[0], k[1]));
  return `<section class="card tech" id="t-${esc(t.id)}">
    <div class="rank"><span>#${i + 1} · ${esc(techPick(t, 'tag'))}</span></div>
    <h3>${esc(techPick(t, 'th') || '')}${isTH() ? '' : ''}</h3>
    <p class="f tech-lead">${esc(techPick(t, 'lead'))}</p>

    <div class="subsec-label">${label(['คืออะไร', 'What it is'])}</div>
    <p class="f">${esc(techPick(t, 'what'))}</p>

    <div class="subsec-label">${label(['ทำไมต้องทำ และเมื่อไรคุ้ม', 'Why and when'])}</div>
    <p class="f">${esc(techPick(t, 'why'))}</p>

    <div class="proscons">
      <div class="pc pros"><div class="subsec-label">${label(['ข้อดี', 'Advantages'])}</div>${techUL(isTH() ? t.pros_th : t.pros_en)}</div>
      <div class="pc cons"><div class="subsec-label">${label(['ข้อเสีย', 'Disadvantages'])}</div>${techUL(isTH() ? t.cons_th : t.cons_en)}</div>
    </div>

    <div class="subsec-label">${label(['วิธีทำ', 'Method'])}</div>
    <ol class="steps">${(isTH() ? t.steps_th : t.steps_en).map(x => `<li>${esc(x)}</li>`).join('')}</ol>

    <div class="subsec-label">${label(['สัดส่วน', 'Ratios'])}</div>
    ${techUL(isTH() ? t.ratios_th : t.ratios_en)}

    <div class="subsec-label">${label(['อุปกรณ์', 'Equipment'])}</div>
    ${techUL(isTH() ? t.kit_th : t.kit_en)}

    <div class="subsec-label">${label(['เก็บได้นานและวิธีเก็บ', 'Keeping and storage'])}</div>
    <p class="f">${esc(techPick(t, 'keeps'))}</p>

    <div class="subsec-label">${label(['ข้อผิดพลาดที่เจอบ่อย', 'Common mistakes'])}</div>
    ${techUL(isTH() ? t.notes_th : t.notes_en)}
  </section>`;
}
function viewTechniques() {
  const list = (typeof TECHNIQUES !== 'undefined') ? TECHNIQUES : [];
  return `<div class="crumbs"><a href="#/">← ${esc(u('common.back'))}</a></div>
  <div class="hero" style="padding-top:10px">
    <div class="eyebrow">${esc(g2('เทคนิคบาร์', 'BAR TECHNIQUES'))} · ${list.length}</div>
    <h1 style="font-size:30px">${esc(g2('เทคนิคหลังบาร์', 'Techniques behind the bar'))}</h1>
    <p>${esc(g2('สิบสองวิธีที่ใช้จริงในบาร์ แต่ละวิธีบอกว่าคืออะไร ทำไมต้องทำ คุ้มหรือไม่คุ้มสำหรับบาร์คนเดียว แล้วจึงเป็นขั้นตอน สัดส่วน อุปกรณ์ การเก็บ และข้อผิดพลาดที่เจอบ่อย ตัวเลขที่เป็นธรรมเนียมของวงการบอกว่าเป็นธรรมเนียม ตัวเลขที่ขึ้นกับวัตถุดิบบอกว่าขึ้นกับอะไร',
      'Twelve methods that get used behind a bar. Each one says what it is, why you bother, and whether it earns its place in a one-person bar, then the steps, ratios, equipment, storage and the mistakes people actually make. Where a number is a trade convention it says so; where it depends on the ingredient, it says what it depends on.'))}</p>
  </div>
  <div class="chips" style="margin-top:10px"><a class="chip gold" href="#/syrups">${esc(g2('\u0e2a\u0e15\u0e47\u0e2d\u0e01\u0e19\u0e49\u0e33\u0e40\u0e0a\u0e37\u0e48\u0e2d\u0e21\u0e02\u0e2d\u0e07\u0e09\u0e31\u0e19', 'My syrup stock'))} \u00b7 ${ownSyrups().length} \u2192</a></div>
  <div class="techlist">${list.map(techCard).join('')}</div>`;
}

/* ---------------- his own syrup stock ---------------- */
/* Every bottle he actually owns, from the same ingredient table the mixer reads, so the page
   and the syrup slot can never disagree about what is in the cupboard. */
function ownSyrups() {
  return (typeof ILX !== 'undefined' ? ILX : []).filter(e => e.own);
}
function stockGroupName(e) {
  const k = ((e.keys || []).join(' ') + ' ' + (e.th || '')).toLowerCase();
  if (k.indexOf('monin') >= 0) return 'Monin';
  if (k.indexOf('giffard') >= 0) return 'Giffard';
  if (k.indexOf('ding fong') >= 0 || k.indexOf('\u0e15\u0e34\u0e07\u0e1f\u0e07') >= 0) return 'Ding Fong';
  if (k.indexOf('cordial') >= 0) return g2('\u0e04\u0e2d\u0e23\u0e4c\u0e40\u0e14\u0e35\u0e22\u0e25\u0e17\u0e33\u0e40\u0e2d\u0e07', 'House cordials');
  return g2('\u0e2d\u0e37\u0e48\u0e19 \u0e46', 'Other');
}
function viewSyrupStock() {
  const all = ownSyrups();
  const order = ['Monin', 'Giffard', 'Ding Fong'];
  const groups = {};
  all.forEach(e => { const b = stockGroupName(e); (groups[b] = groups[b] || []).push(e); });
  const names = Object.keys(groups).sort((a, b) => {
    const ia = order.indexOf(a), ib = order.indexOf(b);
    return ((ia < 0 ? 90 : ia) - (ib < 0 ? 90 : ib)) || a.localeCompare(b);
  });
  const row = e => {
    const en = (e.keys && e.keys[0]) || e.th;
    const note = isTH() ? e.noteTh : e.noteEn;
    return `<div style="padding:12px 0;border-top:1px solid rgba(255,255,255,.07)">
      <div style="display:flex;align-items:baseline;gap:8px;flex-wrap:wrap">
        <span style="font-size:16px">${esc(isTH() ? e.th : en)}</span>
        <span class="chip gold" style="font-size:11px;padding:2px 8px;min-height:0">${esc(g2('\u0e02\u0e2d\u0e07\u0e09\u0e31\u0e19', 'Mine'))}</span>
        <span style="font-size:12px;opacity:.6">${e.sugar}% ${esc(g2('\u0e19\u0e49\u0e33\u0e15\u0e32\u0e25', 'sugar'))}</span>
      </div>
      ${note ? `<div style="font-size:14px;line-height:1.6;opacity:.85;margin-top:4px">${esc(note)}</div>` : ''}
      <a class="chip" style="margin-top:8px;font-size:12px" href="#/mixer?syrup=${encodeURIComponent(e.th)}">${esc(g2('\u0e43\u0e2a\u0e48\u0e43\u0e19\u0e0a\u0e48\u0e2d\u0e07\u0e19\u0e49\u0e33\u0e40\u0e0a\u0e37\u0e48\u0e2d\u0e21', 'Use in the syrup slot'))} \u2192</a>
    </div>`;
  };
  const body = names.map(n => `<div class="subsec-label" style="margin-top:22px">${esc(n)} \u00b7 ${groups[n].length}</div>
    ${groups[n].map(row).join('')}`).join('');
  return `<div class="crumbs"><a href="#/mixer">\u2190 ${esc(g2('\u0e01\u0e25\u0e31\u0e1a', 'Back'))}</a></div>
  <div class="hero" style="padding-top:10px">
    <div class="eyebrow">${esc(g2('\u0e2a\u0e15\u0e47\u0e2d\u0e01\u0e02\u0e2d\u0e07\u0e09\u0e31\u0e19', 'MY STOCK'))} \u00b7 ${all.length}</div>
    <h1 style="font-size:30px">${esc(g2('\u0e19\u0e49\u0e33\u0e40\u0e0a\u0e37\u0e48\u0e2d\u0e21\u0e17\u0e35\u0e48\u0e21\u0e35\u0e2d\u0e22\u0e39\u0e48\u0e08\u0e23\u0e34\u0e07', 'The syrups I actually have'))}</h1>
    <p>${esc(g2('\u0e17\u0e38\u0e01\u0e02\u0e27\u0e14\u0e17\u0e35\u0e48\u0e23\u0e30\u0e1a\u0e38\u0e44\u0e27\u0e49\u0e43\u0e19\u0e15\u0e39\u0e49 \u0e1e\u0e23\u0e49\u0e2d\u0e21\u0e42\u0e19\u0e49\u0e15\u0e0a\u0e34\u0e21\u0e41\u0e25\u0e30\u0e1b\u0e23\u0e34\u0e21\u0e32\u0e13\u0e19\u0e49\u0e33\u0e15\u0e32\u0e25 \u0e01\u0e14\u0e43\u0e2a\u0e48\u0e43\u0e19\u0e0a\u0e48\u0e2d\u0e07\u0e19\u0e49\u0e33\u0e40\u0e0a\u0e37\u0e48\u0e2d\u0e21\u0e44\u0e14\u0e49\u0e17\u0e31\u0e19\u0e17\u0e35 \u0e44\u0e21\u0e48\u0e15\u0e49\u0e2d\u0e07\u0e1e\u0e34\u0e21\u0e1e\u0e4c\u0e0a\u0e37\u0e48\u0e2d',
      'Every bottle on the shelf, with its tasting note and its sugar percentage. Tap one to drop it straight into the syrup slot, no typing.'))}</p>
  </div>
  ${body}`;
}
/* one number for every screen: distinct bottles in the index, counted the same way everywhere */
/* the count beside a category is the bottles the index actually holds for it, not a
   number typed into the category file that nobody updates */
function catBottleCount(id) {
  const seen = {};
  (CATS.search || []).forEach(b => { if (b && b.cat === id && b.id && !seen[b.id]) seen[b.id] = 1; });
  return Object.keys(seen).length;
}
/* the rum shelf has two lists: the index every screen counts, and the rum page's own brand
   file. The number shown is the index count, and when the page lists more it says so */
function rumIndexCount() { return catBottleCount('rum'); }
function rumIndexCachaca() {
  const seen = {};
  (CATS.search || []).forEach(b => { if (b && b.cat === 'rum' && b.id && !seen[b.id]) seen[b.id] = b; });
  return Object.keys(seen).filter(k => /cacha/i.test((seen[k].name || '') + ' ' + (seen[k].bot || '') + ' ' + (seen[k].style || ''))).length;
}
function bottleCount() {
  /* the same number everywhere: distinct bottles in the index, and when a screen has not
     loaded the index yet, the bar it drew from, counted the same way */
  const seen = {};
  const src = (CATS.search && CATS.search.length) ? CATS.search : (S.bar || []);
  src.forEach(b => { if (b && b.id && !seen[b.id]) seen[b.id] = 1; });
  return Object.keys(seen).length;
}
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
      <div class="style">${catBottleCount(c.id) ? esc(catBottleCount(c.id) + ' ' + g2('ขวด', 'bottles')) : comingChip()}</div>
    </div>
  </a>`;
  };
  const spirits = list.filter(c => c.kind !== 'modifier');
  const mods = list.filter(c => c.kind === 'modifier');
  /* rum is the app's home shelf, so it is not in the category index: it leads this page.
     The cachaça bottles live on that shelf in their own group, so this row has to say so. */
  const rumBrands = (S.en && S.en.brands) ? S.en.brands : [];
  /* count only the groups that actually hold a bottle: the shelf skips an empty group, so
     naming a group the reader cannot find would be a number that does not match the page */
  const nRumGroups = regionGroups().filter((g, gi) => rumBrands.some(b => groupIdxFor(b) === gi)).length;
  const nCachaca = rumBrands.filter(b => foldGroupName(b.rum_group).indexOf('brazilian') === 0).length;
  const rumRow = `<a class="card catrow" href="#/">
    <div class="body">
      <h3>${esc(g2('รัม', 'Rum'))}</h3>
      <div class="th-name">${esc(isTH() ? 'Rum' : '')}</div>
      <div class="meta">${esc(g2('เกาะและประเทศผู้ผลิต', 'islands and countries'))}${nRumGroups ? ' · ' + nRumGroups + ' ' + esc(g2('กลุ่ม', 'groups')) : ''}</div>
      <div class="style">${esc(rumIndexCount() + ' ' + g2('ขวด', 'bottles'))}${rumIndexCachaca() ? esc(isTH() ? ' · รวมกาชาซา ' + rumIndexCachaca() + ' ขวด' : ' · includes ' + rumIndexCachaca() + ' cachaça') : ''}${rumBrands.length && rumBrands.length !== rumIndexCount() ? esc(isTH() ? ' · หน้าหรัมมี ' + rumBrands.length + ' รายการ' : ' · the rum page lists ' + rumBrands.length) : ''}</div>
    </div>
  </a>`;
  const rows = rumRow + spirits.map(row).join('');
  const modRows = mods.map(row).join('');
  return `<div class="hero">
    <div class="eyebrow">${esc(g2('เหล้าอื่น', 'OTHER SPIRITS'))} · ${spirits.length + 1}</div>
    <h1>${esc(g2('เหล้าหลายชนิด หนึ่งคลัง', 'Every spirit, one library'))}</h1>
    <p>${esc(g2('แต่ละชนิดมีหน้าของตัวเอง แบ่งกลุ่มตามแกนที่สำคัญจริงของมัน พร้อมประวัติ การผลิต การชิม ค็อกเทล และคำพูดกับแขก และจะค่อย ๆ เติมขวดลงไปเมื่อข้อมูลผ่านการตรวจแล้ว',
      'Each spirit has its own page, grouped by the axis that actually matters for it, with history, production, tasting, cocktails and the words for a guest. Bottles land in as the researched data arrives.'))}</p>
  </div>
  <div class="heroacts">
    <a class="chip gold" href="#/techniques">${esc(g2('เทคนิคบาร์ 12 วิธี', 'Twelve bar techniques'))} →</a>
    <a class="chip gold" href="#/nophoto">${esc(g2('ขวดที่ยังไม่มีรูป', 'Bottles with no image yet'))} →</a>
  </div>
  <div class="hint" style="margin:10px 0 4px">${esc(g2(
    `ตัวเลขบนหน้านี้ = ขวดในดัชนีทั้งหมด ${bottleCount()} ขวด ในนั้นเป็นหมวดรัม ${rumIndexCount()} ขวด (รวมกาชาซา ${rumIndexCachaca()} ขวด) ไม่ใช่จำนวนสูตร`,
    `The numbers here count every bottle in the index: ${bottleCount()} bottles, ${rumIndexCount()} of them in the rum category (${rumIndexCachaca()} of those cachaça), not recipes`))}</div>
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
    <div class="eyebrow">${esc(catTH(c.name || ''))} · ${esc(g2('คลังความรู้', 'KNOWLEDGE'))}</div>
    <h1>${esc(isTH() ? (c.name_th || c.name) : c.name)}</h1>
    <p>${esc(isTH() ? ((d.styles || {}).intro_th || (d.styles || {}).intro || '') : ((d.styles || {}).intro_en || ''))}</p>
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
      <div class="sec-head"><span class="sec-label">${esc(lb('TRADITION'))}</span><h2>${esc(isTH() ? (f.name_th || f.name) : f.name)}</h2></div>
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
    <div class="eyebrow">${esc(lb('STYLES'))} · ${groups.length}</div>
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
  ['chill_filtration', 'กรองเย็น', 'Chill filtration'], ['colouring', 'การเติมสี', 'Colouring'],
  ['peat', 'พีท', 'Peat'], ['bottling_strength', 'ดีกรีบรรจุ', 'Bottling strength']
];
/* Jump chips must never point at a section this bottle does not render:
   each chip is emitted only when its section will actually be on the page. */
function catJump(b) {
  const j = (id, label) => `<button type="button" data-jump="s-${id}">${label}</button>`;
  const out = [j('script', esc(u('brand.guest')))];
  if (b.intensity_scores) out.push(j('intensity', esc(u('brand.intensity'))));
  out.push(j('tasting', esc(u('brand.tasting'))));
  if (b.production || b.distillation_detail || b.fermentation_and_cask || b.whisky_spec || b.specs) out.push(j('production', esc(u('brand.production'))));
  if (b.history) out.push(j('history', esc(u('brand.history'))));
  if ((b.category_comparison || []).length) out.push(j('rivals', esc(u('brand.rivals'))));
  if ((b.all_expressions || []).length) out.push(j('expressions', esc(g2('ทุกฉลากของแบรนด์', 'All expressions'))));
  if ((b.cocktails || []).length) out.push(j('cocktails', esc(g2('ค็อกเทลที่ใช้ขวดนี้', 'Cocktails with this bottle'))));
  if ((b.must_know_recipes || []).length) out.push(j('recipes', esc(g2('สูตรที่ควรรู้', 'Recipes to know'))));
  if ((b.label_glossary || []).length) out.push(j('glossary', esc(g2('คำบนฉลาก', 'Label words'))));
  if (b.selection_guide) out.push(j('selection', esc(u('brand.selection'))));
  return out.join('');
}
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
        <span class="chip gold">${esc(abvChip(b.abv))}</span>
        ${b.country ? `<span class="chip">${esc(isTH() ? countryTH(shortCountry(b.country)) : shortCountry(b.country))}</span>` : ''}
        ${fam ? `<span class="chip">${esc(isTH() ? (fam.name_th || fam.name) : fam.name)}</span>` : ''}
        <span class="chip">${fld('b.' + b.id + '.style_family', b.style_family || '', 'span', '')}</span>
      </div>
      ${b.abv_note ? `<div class="bar-note" style="margin-top:8px">${fld('b.' + b.id + '.abv_note', b.abv_note, 'span')}</div>` : ''}
      ${b.japan_compliance ? `<div class="bar-note" style="margin-top:8px"><span class="chip ${b.japan_compliance.status === 'compliant' ? 'gold' : 'warn'}">${esc(isTH() ? b.japan_compliance.label_th : b.japan_compliance.label_en)}</span> ${biText(b.japan_compliance.note_th, b.japan_compliance.note_en)}</div>` : ''}
    </div>
  </div>
  <div class="jump">
    ${catJump(b)}
  </div>`;
}
/* Where the ABV number came from. Renders only when the record carries it.
   The mezcal 'hay' field is deliberately NOT rendered: across the data it holds the
   brand's Thai name, not a roasting grass, so showing it as hay would state a false fact. */
function catSpecExtra(b) {
  const rows = [];
  const v = b.abv_verification;
  if (v) {
    const txt = isTH()
      ? (v.confidence === 'live_record' ? 'คัดจากฉลาก/ข้อมูลที่เผยแพร่ ยังไม่ได้ตรวจทานกับผู้ผลิตซ้ำในรอบนี้'
        : v.confidence === 'producer_verified' ? 'ตรวจกับผู้ผลิตแล้ว' : (v.confidence || ''))
      : (v.note || v.source || v.confidence || '');
    if (txt) rows.push([g2('ที่มาของดีกรี', 'ABV source'), txt]);
  }
  if (!rows.length) return '';
  return `<div class="subsec-label">${esc(g2('ข้อมูลเพิ่มเติม', 'Also on this bottle'))}</div>`
    + rows.map(([k, val]) => `<div class="kv"><div class="k">${esc(k)}</div><div class="v">${esc(String(val))}</div></div>`).join('');
}

function catSpec(b) {
  /* Tequila: the pair a bartender checks is the real distillery plus the NOM.
     A conflicting or unconfirmed NOM renders with its note rather than vanishing. */
  if (b.nom || b.distillery_real) {
    /* these four rows print the record value directly, so a value with no Thai overlay showed
       English in Thai mode; route them through the overlay first, then the vocabulary */
    const tv = (path, en) => {
      if (en == null || String(en).trim() === '') return en;
      const t = S.th.fields['b.' + b.id + '.' + path];
      if (isTH() && t) return t;
      return isTH() ? (thOf(String(en)) || en) : en;
    };
    const rows = [
      [g2('โรงกลั่นที่ผลิตจริง', 'Distillery'), tv('distillery_real', b.distillery_real || b.distillery)],
      ['NOM', b.nom],
      [g2('วิธีอบอากาเว', 'Cooking'), tv('cooking_method', b.cooking_method)],
      [g2('เมือง', 'Town'), tv('town', b.town)],
    ].filter(([, v]) => v != null && String(v).trim() !== '');
    const note = b.nom_note ? `<div class="bar-note" style="margin-top:6px">${esc(b.nom_note)}</div>` : '';
    /* Never let an unconfirmed NOM read as a settled fact: it carries a chip right on the row. */
    const cf = b.confidence || {};
    const badge = (state) => (state && state !== 'verified')
      ? ` <span class="chip warn">${esc(g2(state === 'none' ? 'ไม่มีข้อมูล' : 'ยังไม่ยืนยัน', state === 'none' ? 'no data' : 'unverified'))}</span>`
      : '';
    const abvV = b.abv_verification;
    const abvLine = abvV ? `<div class="bar-note" style="margin-top:6px">${esc(g2('ที่มาของดีกรี', 'ABV source'))}: ${esc(isTH() ? (abvV.confidence === 'live_record' ? 'คัดจากฉลาก/ข้อมูลที่เผยแพร่ ยังไม่ได้ตรวจทานกับผู้ผลิตซ้ำในรอบนี้' : (abvV.confidence === 'producer_verified' ? 'ตรวจกับผู้ผลิตแล้ว' : (abvV.confidence || ''))) : (abvV.note || abvV.source || abvV.confidence || ''))}</div>` : '';
    if (rows.length) return `<div class="subsec-label">${esc(g2('สเปกขวดนี้', 'This bottle in numbers'))}</div>`
      + rows.map(([k, v]) => `<div class="kv"><div class="k">${esc(k)}</div><div class="v">${esc(String(v))}${k === 'NOM' ? badge(cf.nom) : ''}</div></div>`).join('') + note + abvLine;
  }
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
  /* the value prints the record string directly, so it needs the Thai overlay first:
     without it a Thai-mode page showed "Single malt Scotch whisky" and "16 years minimum" */
  const spv = (k) => {
    const raw = String(sp[k]);
    if (!isTH()) return raw;
    const o = S.th.fields['b.' + b.id + '.whisky_spec.' + k];
    return o || thOf(raw) || raw;
  };
  const rows = SPEC_ROWS.filter(([k]) => sp[k]).map(([k, th, en]) => `<div class="kv"><div class="k">${esc(g2(th, en))}</div><div class="v">${esc(spv(k))}</div></div>`).join('');
  return `<div class="subsec-label">${esc(g2('ข้อเท็จจริงบนฉลาก', 'What the label states'))}</div>${rows}`;
}
function viewCatBrand(slug, id) {
  const c = catMeta(slug);
  const b = CATS.full[slug + '/' + id] || (((CATS.files[slug] || {}).brands) || []).find(x => x.id === id);
  if (!b || !c) return `<div class="empty">—</div>`;
  const deep = b.tasting || b.intensity_scores || b.history || b.all_expressions || b.cocktails;
  if (deep) {
    /* The disclosure says what is actually on screen: in Thai mode a translated bottle says it is
       a translation; in English mode the English is named as the source, unless the bottle was
       written in Thai first, in which case the English on screen is the translation. */
    const thDeep = !!(S.th.fields['b.' + b.id + '.history.why'] || S.th.fields['b.' + b.id + '.what_makes_it_different']);
    const thSource = b.i18n_source === 'th';
    const deepLine = thSource
      ? g2('โน้ตเชิงลึกของขวดนี้ (ประวัติ การกลั่น โน้ตชิม) เขียนขึ้นเป็นภาษาไทย',
        'The deep notes on this page (history, distillation, tasting) are translated from the Thai source.')
      : (thDeep
        ? g2('โน้ตเชิงลึกของขวดนี้ (ประวัติ การกลั่น โน้ตชิม) แปลจากต้นฉบับภาษาอังกฤษ',
          'The deep notes on this page (history, distillation, tasting) are the English source text.')
        : g2('โน้ตเชิงลึกของขวดนี้ (ประวัติ การกลั่น โน้ตชิม) แสดงเป็นภาษาอังกฤษตามต้นฉบับ ยังไม่ได้แปล',
          'The deep notes on this page (history, distillation, tasting) are the English source text, not yet translated.'));
    const deepNote = `<div class="bar-note" style="margin:10px 0 0">${esc(deepLine)}</div>`;
    return catBrandHero(slug, c, b) + deepNote
      + sec('script', 'SCRIPT', 'brand.guest', brandScript(b))
      + brandStorage(b)
      + (b.intensity_scores ? brandIntensity(b) : '')
      + brandTasting(b)
      + (b.production || b.distillation_detail || b.fermentation_and_cask
        ? brandProduction(Object.assign({}, b, { production: Object.assign({}, b.production, {}) })) : '')
      + catSpec(b)
      + catSpecExtra(b)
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
      <div class="eyebrow">${esc(isTH() ? (thOf(b.style_family || b.style_group || '') || b.style_family || b.style_group || catTH(c.name || '')) : (b.style_family || b.style_group || c.name || ''))}</div>
      <h1>${esc(catName(b).show)}</h1>
      <div class="tags"><span class="chip gold">${esc(abvChip(b.abv))}</span>${b.country ? `<span class="chip">${esc(isTH() ? countryTH(shortCountry(b.country)) : shortCountry(b.country))}</span>` : ''}</div>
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
      <div class="sec-head"><span class="sec-label">${esc(lb('COMPARE'))}</span><h2>${esc(fam ? (isTH() ? (fam.name_th || fam.name) : fam.name) : k)}</h2></div>
      <div class="tablewrap"><table class="cmp"><thead><tr>${t.columns.map(col => `<th>${esc(colLabel(t, col))}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>
    </section>`;
  }).join('');
  return `<div class="hero" style="padding:22px 0 6px">
    <div class="eyebrow">${esc(lb('COMPARE'))} · ${(d.brands || []).length}</div>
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

/* Rum cocktails: the one type that lives outside data/cats, so its list is an overlay
   file loaded at boot. Same content the other four categories show, at category level. */
let RUMCK = null;
async function ensureRumCocktails() {
  if (RUMCK) return RUMCK;
  try { const j = await ensureJSON('data/meta/rum-cocktails.json'); RUMCK = (j && j.cocktails) || {}; }
  catch (e) { RUMCK = {}; }
  return RUMCK;
}
function viewRumCocktails() {
  const c = RUMCK || {};
  const ids = Object.keys(c);
  const ing = x => (x.ingredients || []).map(i => {
    const nm = isTH() ? (i.item_th || i.item_en) : (i.item_en || i.item_th);
    return nm + (i.ml ? ' ' + i.ml + ' มล.' : '');
  }).join(' · ');
  const order = ['classic', 'modern', 'tiki'];
  const groups = {};
  ids.forEach(id => { const x = c[id]; const k = x.era || 'other'; (groups[k] = groups[k] || []).push(x); });
  const keys = Object.keys(groups).sort((a, b) => (order.indexOf(a) + 9) % 9 - (order.indexOf(b) + 9) % 9);
  const block = list => list.map(x => {
    const head = isTH() ? (x.name_th || x.name_en || x.id) : (x.name_en || x.name_th || x.id);
    const meta = [x.year, x.creator].filter(Boolean).join(' · ');
    const how = [x.method, x.glass, x.ice, x.garnish].filter(Boolean).join(' · ');
    return `<div class="kv"><div class="k">${esc(meta || '')}</div>
      <div class="v"><b>${esc(head)}</b></div>
      <div class="v" style="font-size:14px;margin-top:2px">${esc(ing(x))}</div>
      ${how ? `<div class="src-list">${esc(how)}</div>` : ''}
      ${x.notes_th ? `<div class="bar-note">${esc(isTH() ? x.notes_th : (x.notes_en || x.notes_th))}</div>` : ''}
      ${(x.needs_bottles_th || []).length ? `<div class="src-list">${esc(g2('ใช้ขวดในไฟล์นี้', 'Bottles in this file'))}: ${esc((isTH() ? x.needs_bottles_th : (x.needs_bottles || x.needs_bottles_th)).join(' · '))}</div>` : ''}
    </div>`;
  }).join('');
  return `<div class="hero">
    <div class="eyebrow">${esc(g2('รัม', 'RUM'))} · ${esc(g2('ค็อกเทล', 'COCKTAILS'))}</div>
    <h1>${esc(g2('ค็อกเทลรัม', 'Rum cocktails'))}</h1>
    <p>${esc(g2('สูตรที่บาร์ใช้จริง ' + ids.length + ' สูตร พร้อมอัตราส่วน วิธีทำ และขวดในไฟล์นี้ที่ใช้ได้',
      'The ' + ids.length + ' drinks a bar actually uses, with ratios, method and the bottles in this file that work.'))}</p>
    <div class="heroacts"><a class="chip gold" href="#/cat/rum">${esc(g2('กลับไปหน้ารัม', 'Back to rum'))} →</a></div>
  </div>
  ${keys.map(k => `<div class="subsec-label">${esc(isTH() ? ((groups[k][0].era_th) || k) : k)}</div>${block(groups[k])}`).join('')}`;
}
