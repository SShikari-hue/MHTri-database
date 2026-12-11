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
for (const n of ['DATA', 'I18N', 'OFFICIAL', 'ZONES', 'BREAKS', 'RANKHP', 'ALT', 'WEAPONS', 'ELICON', 'AILICON', 'TRAPICON'])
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
  elicon: W.ELICON, ailicon: W.AILICON, trapicon: W.TRAPICON,
  kinds, terms: M.terms,
  monsters, items, weapons,
  armor: M.armor, series: M.series, decos: M.decos,
  skills: M.skills, acts: M.acts, actn: M.actn,
};

// Optional data extracted straight from the disc by tools/disc (quests, full item list, rewards...).
if (fs.existsSync(EXTRA)) for (const f of fs.readdirSync(EXTRA).filter(f => f.endsWith('.json'))) {
  DB[path.basename(f, '.json')] = JSON.parse(read(path.join(EXTRA, f)));
}

const out = path.join(ROOT, 'app', 'data.js');
fs.writeFileSync(out, '/* Generated by tools/build.js - do not edit */\nwindow.DB=' + JSON.stringify(DB) + ';\n');
console.log('wrote', path.relative(ROOT, out), (fs.statSync(out).size / 1024 / 1024).toFixed(2) + ' MB',
  '| monsters', monsters.length, 'items', Object.keys(items).length, 'weapons', weapons.length,
  'armor', M.armor.length, 'decos', M.decos.length, 'extra', fs.existsSync(EXTRA) ? fs.readdirSync(EXTRA).join(',') : '-');
