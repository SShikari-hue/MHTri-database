#!/usr/bin/env node
// Builds app/data.js from the data already extracted from the PAL disc (RMHP08) and published in
// the two sibling projects:
//   - MHTri-matscalculator (weapons, armor, decorations, skills, item names, recipes, drop rarity)
//   - MHTri-weakness       (hitzones, ailments, traps, HP, breakable parts, weapon stats, icons)
// Usage: node tools/build.js [--mats <dir with mio-set.html>] [--weak <MHTri-weakness/docs/index.html>]
'use strict';
const fs = require('fs');
const path = require('path');

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const ROOT = path.resolve(__dirname, '..');
const MATS = arg('--mats', path.resolve(ROOT, '../../MHTri-matscalculator/docs'));
const WEAK = arg('--weak', path.resolve(ROOT, '../MHTri-weakness/docs/index.html'));
const EXTRA = path.join(ROOT, 'data'); // JSON produced by tools/disc/*.js (optional)

// ---------- helpers ----------
const read = f => fs.readFileSync(f, 'utf8');
function jsonScript(html, id) {
  const m = html.match(new RegExp(`<script[^>]*id="${id}"[^>]*>([\\s\\S]*?)</script>`));
  if (!m) throw new Error(`script#${id} not found`);
  return JSON.parse(m[1]);
}
// Evaluate a top-level `const NAME = <literal>;` declaration from an inline script.
function constLiteral(src, name) {
  const re = new RegExp(`(^|\\n)const ${name}\\s*=`);
  const m = re.exec(src);
  if (!m) throw new Error(`const ${name} not found`);
  const rest = src.slice(m.index + m[0].length);
  const end = rest.search(/\n(const|let|function|var|\/\/) /);
  // eslint-disable-next-line no-new-func
  return new Function('return (' + (end < 0 ? rest : rest.slice(0, end)).trim().replace(/;$/, '') + ')')();
}
const LANGS = ['it', 'en', 'fr', 'es', 'de'];
const byLang = arr => Object.fromEntries(LANGS.map((l, i) => [l, arr[i]])); // [it,en,fr,es,de] -> {it,...}

// ---------- matscalculator ----------
const matsHtml = read(path.join(MATS, 'mio-set.html'));
const M = jsonScript(matsHtml, 'data');
const matsIdx = read(path.join(MATS, 'index.html'));
const TXT = constLiteral(matsIdx, 'TXT');

// ---------- weakness ----------
const weakHtml = read(WEAK);
const weakJs = [...weakHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).find(s => s.includes('const DATA'));
const W = {};
for (const n of ['DATA', 'I18N', 'OFFICIAL', 'ZONES', 'BREAKS', 'RANKHP', 'ALT', 'WEAPONS', 'ELICON', 'AILICON'])
  W[n] = constLiteral(weakJs, n);

// ---------- monsters ----------
// Zone labels in the weakness data are Italian keys; ZONES maps them to [en, fr, es, de].
const zoneName = it => {
  const z = W.ZONES[it];
  return z ? { it, en: z[0], fr: z[1], es: z[2], de: z[3] } : { it, en: it, fr: it, es: it, de: it };
};
// Monster ids used by the game (em###). Order of the in-game Hunter's Notes is not on disc in a
// convenient form, so the list follows the size/progression order used by MHGU Database: small
// to large, with Elder Dragons last.
const ORDER = [12, 3, 16, 8, 14, 4, 18, 1, 15, 5, 19, 9, 2, 6, 7, 20, 24, 25];
const CLASS = { // in-game classification, shown under the name like the GHS monster list
  12: 'bird', 14: 'bird', 3: 'bird', 16: 'lev', 15: 'lev', 18: 'lev', 19: 'lev', 4: 'flying', 1: 'flying', 2: 'flying', 5: 'flying', 6: 'flying',
  8: 'brute', 9: 'brute', 7: 'brute', 20: 'elder', 24: 'elder', 25: 'elder',
};
const monByName = {};
const monsters = ORDER.map(id => W.DATA.find(m => m.id === id)).filter(Boolean).map(m => {
  const mon = {
    id: m.id,
    n: m.n,
    cls: CLASS[m.id] || 'other',
    icon: m.icon,
    img: m.sprite ? m.sprite.png : null,
    // per-pixel zone map of the render (from MHTri-weakness: run-length pairs value,count; 255 = background,
    // otherwise the index into zones), packed as base64 bytes so the Damage tab can light up the tapped part
    // under: same packing, the zones the drawing cannot show (inside the mouth, under the beard...) where their hitboxes lie
    zmap: m.sprite && m.sprite.rle ? { w: m.sprite.w, h: m.sprite.h, rle: Buffer.from(m.sprite.rle).toString('base64'),
      ...(m.sprite.under ? { under: Buffer.from(m.sprite.under).toString('base64') } : {}) } : null,
    hp: m.hp,
    rankhp: W.RANKHP[m.id] || null,
    zones: m.rows.map(r => ({ n: zoneName(r.label), v: r.v, alt: r.alt })),
    altn: W.ALT[m.id] ? Object.fromEntries(LANGS.map(l => [l, W.ALT[m.id][l][0]])) : null,
    altd: W.ALT[m.id] ? Object.fromEntries(LANGS.map(l => [l, W.ALT[m.id][l][1]])) : null,
    ail: m.ail,
    traps: m.traps,
    breaks: W.BREAKS[m.id] ? Object.entries(W.BREAKS[m.id]).map(([z, k]) => ({ n: zoneName(z), k })) : [],
  };
  monByName[m.n.en] = mon.id;
  return mon;
});

// ---------- items ----------
// Item ids are the game's own ids (same as the save file). Drop source: "mon" is a monster name or
// "A + B"; "r" is LR/HR; "p" the estimated chance to get it from one hunt (carve+capture+break+reward).
const items = {};
for (const [id, it] of Object.entries(M.items)) {
  const src = !it.mon ? [] : /^Draghi anziani/.test(it.mon) ? [20, 24, 25]
    : it.mon.split(' + ').map(n => monByName[n]).filter(Boolean);
  items[id] = { n: it.n, g: it.g, r: it.r || null, mon: src, p: it.p ?? null };
}

// ---------- weapons ----------
const WK = { GS: 'gs', SnS: 'sns', Hammer: 'hammer', Lance: 'lance', LS: 'ls', SwAxe: 'swaxe' };
const stat = {};
for (const [k, rows] of Object.entries(W.WEAPONS)) for (const r of rows)
  stat[k + ':' + r[0]] = { atk: r[2], aff: r[3], el: r[4], ev: r[5], ehid: r[6], st: r[7], sv: r[8], shid: r[9], sh: r[10], sh1: r[11], ph: r[12] };
const weapons = M.w.map(w => {
  const num = +w.id.split(':')[1];
  const o = { id: w.id, k: w.k, n: w.n, cr: w.cr, up: w.up, p: w.p, c: w.c };
  if (w.buy) o.buy = w.buy;
  if (w.cap != null) o.cap = w.cap;
  if (w.lv) o.lv = w.lv;
  if (w.hrf) o.hrf = w.hrf;
  const s = WK[w.k] && stat[WK[w.k] + ':' + num];
  if (s) o.s = s;
  return o;
});

// ---------- terms ----------
const kinds = {};
for (const l of LANGS) kinds[l] = TXT[l] && TXT[l].kinds;

const DB = {
  v: new Date().toISOString().slice(0, 10),
  langs: { it: 'Italiano', en: 'English', fr: 'Français', es: 'Español', de: 'Deutsch' },
  el: W.OFFICIAL.el, ailn: W.OFFICIAL.ail,
  elicon: W.ELICON, ailicon: W.AILICON,
  kinds, terms: M.terms,
  monsters, items, weapons,
  armor: M.armor, series: M.series, decos: M.decos,
  skills: M.skills, acts: M.acts, actn: M.actn,
};

// Optional data extracted straight from the disc by tools/disc (quests, full item list, rewards...).
const X = {};
if (fs.existsSync(EXTRA)) for (const f of fs.readdirSync(EXTRA).filter(f => f.endsWith('.json'))) {
  X[path.basename(f, '.json')] = JSON.parse(read(path.join(EXTRA, f)));
}

// small monsters (tools/disc/smallmon.js): name, ecology, in-game icon; carves come with the rewards below
if (X.smallmon) {
  for (const s of X.smallmon) monsters.push({ id: s.id, n: s.n, small: true, icon: s.icon, eco: s.eco, hp: 0, zones: [], breaks: [] });
  delete X.smallmon;
}
// full item table (tools/disc/items.js): every item, with the matscalculator grouping kept where known
if (X.itemtable) {
  const T = X.itemtable;
  DB.itemIcons = { colors: T.colors, cell: T.cell, cols: T.cols, atlas: T.atlas };
  const full = {};
  for (const [id, it] of Object.entries(T.items)) {
    const old = items[id] || {};
    full[id] = {
      n: it.n, d: it.d, rar: it.rar, max: it.max, buy: it.buy, sell: it.sell, ic: it.ic, col: it.col,
      g: old.g || (it.t === 3 ? 'deco' : it.t === 1 || it.t === 2 ? 'ammo' : 'oth'),
      r: old.r || null, mon: old.mon || [], p: old.p ?? null,
    };
  }
  DB.items = full;
  delete X.itemtable;
}
// monster rewards (tools/disc/rewards.js): attach to monsters and index item sources
if (X.rewards) {
  const zoneOf = z => z ? zoneName(z) : null;
  for (const m of DB.monsters) {
    const R = X.rewards[m.id]; if (!R) continue;
    // only the ranks the monster actually appears in (quest HP by rank from MHTri-weakness)
    const rh = m.rankhp || {};
    const ranks = { lr: !!(rh.lr || rh.v), hr: !!rh.hr };
    if (!rh.lr && !rh.v && !rh.hr) { ranks.lr = true; ranks.hr = true; }
    m.rew = {};
    for (const k of ['lr', 'hr']) if (R[k] && ranks[k]) {
      m.rew[k] = R[k];
      for (const b of R[k].breaks) { b.zn = zoneOf(b.z); delete b.z; }
      // severable tail: second carve point is the tail
      m.rew[k].tail = m.breaks.some(b => /c/.test(b.k));
      const add = (lot, how) => { for (const [it, , ch] of lot) { const I = DB.items[it]; if (!I) continue; if (!I.mon.includes(m.id)) I.mon.push(m.id); (I.src = I.src || []).push([m.id, k, how, ch]); if (!I.r && I.g === 'oth') I.g = 'm'; } };
      R[k].carve.forEach((c, i) => add(c.lot, 'carve' + c.k));
      if (R[k].shiny) add(R[k].shiny, 'shiny');
      if (R[k].capture) add(R[k].capture, 'capture');
      R[k].breaks.forEach(b => add(b.lot, 'break'));
      if (R[k].reward) add(R[k].reward, 'reward');
    }
  }
  delete X.rewards;
}
// weapon details (tools/disc/weapons.js): rarity, price, slots, real sharpness bars, bowgun part stats
if (X.weapons) {
  // bowgun parts: every part must carry the disc's name for its kind and number (data00 block 2 tables 0-2); this caught
  // MHTri-matscalculator filing barrels as stocks and stocks as barrels (fixed there on 2026-12-12)

  for (const k of ['Frame', 'Barrel', 'Stock']) {
    for (const w of DB.weapons.filter(x => x.k === k)) {
      const d = X.weapons[k][w.id.split(':')[1]];
      if (!d || !d.n || d.n.en !== w.n.en) throw new Error(`bowgun part ${w.id} "${w.n.en}" does not match the disc row "${d && d.n && d.n.en}"`);
    }
    // parts the matscalculator does not list (no recipe known): added from the disc rows
    for (const [num, d] of Object.entries(X.weapons[k])) {
      if (!d.n || d.n.en === 'Dummy' || DB.weapons.some(x => x.id === `${k}:${num}`)) continue;
      DB.weapons.push({ id: `${k}:${num}`, k, n: d.n, cr: null, up: null, p: [], c: [] });
    }
  }
  for (const w of DB.weapons) {
    const [k, num] = w.id.split(':');
    const d = X.weapons[k] && X.weapons[k][num];
    if (d) w.d = d;
  }
  DB.gunText = X.weapons.gunText;
  DB.shots = X.weapons.shots;
  DB.felyne = X.weapons.felyne;
  delete X.weapons;
}
// blademaster damage data (tools/disc/motions.js): motion values, cut/blunt rates, sharpness tables
if (X.motions) { DB.motions = X.motions; delete X.motions; }
// quests (tools/disc/quests.js) + monster ecology text
if (X.quests) {
  const Q = X.quests;
  DB.maps = Q.maps; DB.hpScale = Q.hpScale; DB.quests = Q.quests;
  DB.defScale = Q.defScale; DB.angerDef = Q.angerDef;
  for (const m of DB.monsters) if (Q.weakHP && Q.weakHP[m.id]) m.weak = Q.weakHP[m.id];  // [weak %, capture %]
  // data00 block 5 table 0 order (checked against the texts)
  const ECO = ['Aptonoth', 'Kelbi', 'Epioth', 'Popo', 'Bnahabra', 'Altaroth', 'Felyne', 'Melynx', 'Fish', 'Giggi', 'Jaggi', 'Jaggia', 'Baggi',
    'Ludroth', 'Uroktor', 'Delex', 'Rhenoplos', 'Great Jaggi', 'Great Baggi', 'Barroth', 'Uragaan', 'Qurupeco', 'Rathian', 'Rathalos', 'Diablos',
    'Gigginox', 'Barioth', 'Royal Ludroth', 'Gobul', 'Lagiacrus', 'Agnaktor', 'Ceadeus', 'Deviljho', 'Jhen Mohran', 'Alatreon'];
  for (const m of DB.monsters) { const i = ECO.indexOf(m.n.en); if (i >= 0) m.eco = Q.ecology[i]; }
  // quest rewards as item sources
  for (const q of Q.quests) q.rows.forEach((lot, r) => lot.forEach(([it, , ch]) => { const I = DB.items[it]; if (I) (I.qsrc = I.qsrc || []).push([q.id, r, ch]); }));
  // supply box (sup: [item, count, 1 = by a supply drop]) -> per item the quests that give it: [quest, count, drop]
  for (const q of Q.quests) for (const [it, n, late] of q.sup || []) { const I = DB.items[it]; if (I) (I.supsrc = I.supsrc || []).push([q.id, n, late]); }
  delete X.quests;
}
// event quests and online Arena quests (tools/events.js, rebuilt by the MH3SP project from videos): same record shape,
// region 'e'; their reward chances are estimates, so the item sources carry no chance (null) and r 3 marks the second
// main row
if (X.events && DB.quests) {
  DB.eventSource = { url: X.events.source, rev: X.events.rev };
  for (const q of X.events.quests) {
    DB.quests.push(q);
    [...q.rows, q.rows2 || []].forEach((lot, r) => lot.forEach(([it]) => { const I = DB.items[it]; if (I && !(I.qsrc || []).some(x => x[0] === q.id && x[1] === r)) (I.qsrc = I.qsrc || []).push([q.id, r, null]); }));
    for (const [it, n, late] of q.sup || []) { const I = DB.items[it]; if (I) (I.supsrc = I.supsrc || []).push([q.id, n, late]); }
  }
  delete X.events;
}
// fishing spots (tools/disc/fishing.js) become points of the gathering areas: quest spots in the Low and High Rank sets,
// the Moga Woods ones in the free-hunt set; each special bait that changes the fish is one more point
if (X.fishing && X.gathering) {
  for (const f of X.fishing) {
    const g = X.gathering.find(x => x.map === f.map); if (!g) continue;
    for (const s of g.sets.filter(x => f.k === 'free' ? x.k === 'free' : x.k !== 'free')) {
      let ar = s.areas.find(x => x.a === f.a);
      if (!ar) { ar = { a: f.a, pts: [] }; s.areas.push(ar); s.areas.sort((x, y) => x.a - y.a); }
      ar.pts.push({ t: 'fish', g: 0, lot: f.fish }, ...f.bait.map(b => ({ t: 'fish', g: 0, bait: b.b, lot: b.fish })));
    }
  }
  delete X.fishing;
}
// fishing fleet voyages (tools/disc/fleet.js): kept as they are, and indexed as item sources
if (X.fleet) {
  DB.fleet = X.fleet;
  for (const v of X.fleet.voyages) for (const [it, , ch] of v.lot) { const I = DB.items[it]; if (I) (I.fsrc = I.fsrc || []).push([v.id, ch]); }
  delete X.fleet;
}
// farm (tools/disc/farm.js): its four sections with their goods and boost items, indexed as item sources
if (X.farm) {
  DB.farm = X.farm;
  for (const [it, z] of X.farm.buy || []) if (DB.items[it]) DB.items[it].vbuy = z;
  X.farm.sections.forEach((s, i) => { for (const [it, price] of s.goods) { const I = DB.items[it]; if (I) (I.farmsrc = I.farmsrc || []).push([i, price]); } });
  // farm extras: the filler a missed harvest gives, and the Saturnians of the Saturnian Trap
  (X.farm.filler || []).forEach((it, sec) => { const I = DB.items[it]; if (I) (I.special = I.special || []).push(['filler', sec]); });
  if (X.farm.trap) for (const [it, a, b] of X.farm.trap.bonus) { const I = DB.items[it]; if (I) (I.special = I.special || []).push(['trap', a, b]); }
  DB.farm.trapItem = X.farm.trap && X.farm.trap.item;
  delete X.farm;
}
// Guild Card awards (tools/disc/awards.js); items that count toward one link back to it
// special cases, from the game's code (InusualZ/mhtri-decomp):
// - meat on a spit (Pl/pl_act_step.cpp): Raw Meat (29) is cooked by stage; stage 1 gives Rare Steak (27), or Well-done
//   Steak (26) with BBQ Expert (skill activation 0xB5); stages 2-3 Well-done Steak; stage 4 Burnt Meat (28)
// - a failed combination gives Garbage (376, menu/menu_combo.cpp); Normal S Lv1 (53) never runs out (its game text)
// - Prize Gold Sword (605): online Trading Post only (lb_quest_ui.cpp lb_trade_*: offers from the server notice, 15
//   instead of 10 during the sandstorm, one price of up to 3 paid); trade from MH3SP res/trading_post.py (wiki + videos)
for (const [it, sp] of [[605, ['tpost', [[611, 15], [615, 8]]]], [47, ['nosource']], [27, ['spit', 1]], [26, ['spit', 2]], [28, ['spit', 4]], [376, ['combofail']], [53, ['unlimited']]]) {
  const I = DB.items[it]; if (I) (I.special = I.special || []).push(sp);
}
// shops by progress (tools/disc/shops.js): every row carries its unlock condition; items, weapons and armor list
// the shops that sell them
if (X.shops) {
  const S = X.shops;
  DB.shops = { shops: S.shops.map(({ npc, n, items, net }) => ({ npc, n, items, net })), conds: S.conds, npcNames: S.npcNames, huntPay: S.huntPay, eqw: S.weapons, eqa: S.armor };
  for (const sh of S.shops) for (const [list, online] of [[sh.items, 0], [sh.net || [], 1]])
    for (const [it, c] of list) { const I = DB.items[it]; if (I) (I.shop = I.shop || []).push([sh.npc, c, online]); }
  const byId = Object.fromEntries([...DB.weapons, ...DB.armor].map(x => [x.id, x]));
  for (const [k, rows] of [...Object.entries(S.weapons), ...Object.entries(S.armor)])
    for (const [id, off, on] of rows) { const x = byId[`${k}:${id}`]; if (x) x.shop = [off, on]; else console.warn('shop row without equipment', k, id); }
  delete X.shops;
}
// the Argosy and the Moga Woods drops (tools/disc/argosy.js): items list the Argosy offers that give them
// (arg: [land, 0 Trade / 1 Rare Trade, price, condition, count]), what they are worth as payment (argpay: [Trade
// value, wanted-able] / argrare: Rare Trade value) and the Moga Woods monsters that drop them (mw: [monster, row 0 /
// 1, chance per roll])
if (X.argosy) {
  const A = X.argosy;
  DB.argosy = A;
  const I = it => DB.items[it];
  A.trade.forEach((l, land) => { for (const [it, price, c] of l) if (I(it)) (I(it).arg = I(it).arg || []).push([land, 0, price, c, 1]); });
  A.rare.forEach((l, land) => { for (const r of l) if (Array.isArray(r) && I(r[0])) (I(r[0]).arg = I(r[0]).arg || []).push([land, 1, r[2], r[3], r[1]]); });
  for (const [it, v, w] of A.payTrade) if (I(it)) I(it).argpay = [v, w];
  for (const [it, v] of A.payRare) if (I(it)) I(it).argrare = v;
  for (const d of A.drops) for (const [k, row] of [[0, d.row], [1, d.alt || []]]) for (const [it, ch] of row) if (I(it)) (I(it).mw = I(it).mw || []).push([d.em, k, ch]);
  delete X.argosy;
}
if (X.awards) {
  DB.awards = X.awards;
  for (const a of X.awards) for (const it of a.items || []) if (DB.items[it]) (DB.items[it].award = DB.items[it].award || []).push(a.id);
  delete X.awards;
}
// gathering points (tools/disc/gathering.js): per item, map, rank set and area, the best chance and the point count
if (X.gathering) {
  for (const g of X.gathering) for (const s of g.sets) for (const { a, pts } of s.areas) for (const pt of pts.filter(p => !p.bait)) for (const [it, , w] of pt.lot) {
    const I = DB.items[it]; if (!I) continue;
    I.gsrc = I.gsrc || [];
    const e = I.gsrc.find(x => x[0] === g.map && x[1] === s.k && x[2] === a);
    if (e) { e[3] = Math.max(e[3], w); e[4]++; } else I.gsrc.push([g.map, s.k, a, w, 1]);
  }
}
// charms and shards (MHTri-charms data/charms.json, rolled over the 5400 values of the generator by tools/charms.js)
const CHARMS = arg('--charms', path.resolve(ROOT, '../MHTri-charms/data/charms.json'));
if (fs.existsSync(CHARMS)) {
  DB.charms = require('./charms.js').build(JSON.parse(read(CHARMS)));
  if (X.talismans) DB.charms.names = X.talismans.names;
  // shard weapons must exist in the weapon list under the same kind and number
  for (const l of Object.values(DB.charms.shards)) for (const [k, id] of l)
    if (!DB.weapons.some(w => w.id === `${k}:${id}`)) throw new Error(`shard weapon ${k}:${id} not in the weapon list`);
} else console.warn('MHTri-charms not found at ' + CHARMS + ': no talisman data');
delete X.talismans;
// Decor Center (MHTri-furnishings data/furnishings.json): genres, their six furnishings (items of the game), the 39
// goods the offers are drawn from with their base points; the range comes from its dice tables (furnishings_core.py
// offers(): kinds 0, 1, 4, 5 add their value, kinds 2 and 3 only their negative ones, positives go to another genre)
const FURN = arg('--furnishings', path.resolve(ROOT, '../MHTri-furnishings/data/furnishings.json'));
if (fs.existsSync(FURN)) {
  const F = JSON.parse(read(FURN));
  const byEn = new Map(Object.entries(DB.items).map(([id, it]) => [it.n.en, +id]));
  const furn = F.furn.map(g => g.map(n => { const id = byEn.get(n.en); if (!id) throw new Error('furnishing not in the item list: ' + n.en); return id; }));
  let lo = 0, hi = 0, bonus = 0;
  F.dice.forEach((d, kind) => { for (let k = 0; d[2 * k]; k++) { const v = d[2 * k + 1];
    if (kind === 2 || kind === 3) { if (v <= 0) lo = Math.min(lo, v); else bonus = Math.max(bonus, v); } else { lo = Math.min(lo, v); hi = Math.max(hi, v); } } });
  DB.decor = { genres: F.genres, furn, goods: F.goods, delta: [lo, hi + 5], bonus };
} else console.warn('MHTri-furnishings not found at ' + FURN + ': no Decor Center data');
// full map names (tools/disc/mapnames.js) over the short ones, matched by the English short name
if (X.mapnames) {
  const full = o => o && X.mapnames[o.en] ? { ...o, ...X.mapnames[o.en] } : o;
  if (DB.maps) DB.maps = DB.maps.map(full);
  for (const g of X.gathering || []) { if (g.n) g.n = full(g.n); for (const s of g.sets) if (s.n) s.n = full(s.n); }
  delete X.mapnames;
}
// element and status icons of the equipment status sheet (tools/disc/menuicons.js) replace the HUD variants
if (X.menuicons && X.menuicons.el) {
  X.menuicons.el.forEach((u, i) => { DB.elicon[3 + i] = u; });
  X.menuicons.hit.forEach((u, i) => { DB.elicon[i] = u; });
  Object.assign(DB.ailicon, X.menuicons.ail);
  delete X.menuicons.el; delete X.menuicons.ail; delete X.menuicons.hit;
}
Object.assign(DB, X);

// images: the large embedded ones (monster renders and icons) become files in app/img, named by content, so data.js
// stays small and the browser loads a picture only when a page shows it. The item icon atlas stays embedded: the app
// tints it on a canvas, which a file:// image would taint.
const crypto = require('crypto');
const IMG = path.join(ROOT, 'app', 'img');
fs.rmSync(IMG, { recursive: true, force: true });
fs.mkdirSync(IMG, { recursive: true });
const images = new Set();
(function externalize(o) {
  for (const [k, v] of Object.entries(o)) {
    if (typeof v === 'string' && v.startsWith('data:image/') && v.length > 4000 && o !== DB.itemIcons) {
      const m = v.match(/^data:image\/(png|jpeg|webp|gif|svg\+xml);base64,(.*)$/); if (!m) continue;
      const bin = Buffer.from(m[2], 'base64');
      const name = crypto.createHash('sha1').update(bin).digest('hex').slice(0, 12) + '.' + ({ jpeg: 'jpg', 'svg+xml': 'svg' }[m[1]] || m[1]);
      fs.writeFileSync(path.join(IMG, name), bin);
      images.add('img/' + name);
      o[k] = 'img/' + name;
    } else if (v && typeof v === 'object') externalize(v);
  }
})(DB);
const out = path.join(ROOT, 'app', 'data.js');
fs.writeFileSync(out, '/* Generated by tools/build.js - do not edit */\nwindow.DB=' + JSON.stringify(DB) + ';\n');
// service worker: precache list and a cache name that changes with the content, so an update is noticed
const appFiles = ['index.html', 'style.css', 'setsearch.js', 'app.js', 'data.js', 'icon-v2.svg', 'manifest.webmanifest',
  ...fs.readdirSync(path.join(ROOT, 'app', 'icons')).sort().map(f => 'icons/' + f)];
const ver = crypto.createHash('sha1');
for (const f of appFiles) ver.update(fs.readFileSync(path.join(ROOT, 'app', f)));
const swPath = path.join(ROOT, 'app', 'sw.js');
const sw = fs.readFileSync(swPath, 'utf8')
  .replace(/const CACHE = '[^']*';/, `const CACHE = 'mhtri-db-${ver.digest('hex').slice(0, 10)}';`)
  .replace(/const FILES = \[[^\]]*\];/, `const FILES = ${JSON.stringify(['./', ...appFiles.map(f => './' + f), ...[...images].sort().map(f => './' + f)])};`);
fs.writeFileSync(swPath, sw);
console.log('images', images.size, 'files in app/img');
console.log('wrote', path.relative(ROOT, out), (fs.statSync(out).size / 1024 / 1024).toFixed(2) + ' MB',
  '| monsters', monsters.length, 'items', Object.keys(items).length, 'weapons', weapons.length,
  'armor', M.armor.length, 'decos', M.decos.length, 'extra', fs.existsSync(EXTRA) ? fs.readdirSync(EXTRA).join(',') : '-');
