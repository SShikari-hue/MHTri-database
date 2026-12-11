#!/usr/bin/env node
// Cross-checks app/data.js against independent data: mh3-data (github.com/maliciousbanjo/mh3-data, from the archived
// mhtri.stilltruth.com site). Prints every disagreement; exits 1 when there are any unless --soft is passed.
// Usage: node tools/check.js [--mh3 <mh3-data/raw-data dir>] [--soft]
'use strict';
const fs = require('fs');
const path = require('path');

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const ROOT = path.resolve(__dirname, '..');
const MH3 = arg('--mh3', process.env.MH3_DATA || path.resolve(ROOT, '../../mhtri-work/mh3-data/raw-data'));
global.window = {};
require(path.join(ROOT, 'app/data.js'));
const DB = global.window.DB;

let problems = 0, checked = 0;
const report = {};
// differences already looked at: the disc value is kept, mh3-data (an archived fan site) is wrong or names it differently
const KNOWN = [
  [/^Frame Aquamatic "Longshot" attack/, 'disc row 18 (150 raw); mh3-data repeats a lower value'],
  [/Aquamatic "Spark" rarity|Vulcannon rarity/, 'event parts: disc rarity kept'],
  [/price: ours 1000, mh3-data 0|price: ours 22230, mh3-data 0/, 'mh3-data has no price (0) for these'],
  [/Dancing Hellfire price|Morpheus Knife price|Rampart price/, 'disc price (com_data.rso) kept'],
  [/Bone Tomahawk attack/, 'disc raw 130 x 1.4 = 182'],
  [/War Hammer slots/, 'disc slots kept'],
  [/"(Thundracrus Rex|Wyvern Blade "FIRE"|Barbarian "Sharq" \(P\)|Gobulu Muraaka|Sharq Attack)" missing/, 'North American name or typo in mh3-data'],
];
const known = [];
const bad = (group, msg) => {
  const k = KNOWN.find(([re]) => re.test(msg));
  if (k) { known.push(`${msg}  (${k[1]})`); return; }
  problems++; (report[group] = report[group] || []).push(msg);
};
const eq = (group, what, ours, theirs) => { if (theirs === undefined) return; checked++; if (ours !== theirs) bad(group, `${what}: ours ${JSON.stringify(ours)}, mh3-data ${JSON.stringify(theirs)}`); };

// read a `const X = {...}` raw file of mh3-data (plain object literals)
function raw(file, name) {
  const src = fs.readFileSync(path.join(MH3, file), 'utf8');
  const start = src.indexOf(`const ${name} =`);
  const body = src.slice(src.indexOf('=', start) + 1, src.lastIndexOf('export')).trim().replace(/;\s*$/, '');
  return new Function('return (' + body + ')')();
}
if (!fs.existsSync(MH3)) { console.log(`mh3-data not found at ${MH3}: skipped (clone github.com/maliciousbanjo/mh3-data next to mhtri-work)`); process.exit(0); }

// ---- bowgun parts: stats and rounds per load
const SHOT = { normal: [0, 1, 2], pierce: [3, 4, 5], pellet: [6, 7, 8], crag: [9, 10, 11], clust: [12, 13, 14], flaming: [15], water: [16],
  thunder: [17], freeze: [18], dragon: [19], recovery: [20, 21], poison: [22, 23], para: [24, 25], sleep: [26, 27], tranq: [28], paint: [29],
  demon: [30, 31], armor: [32, 33], sub: [34, 35], exhaust: [36], slicing: [38], wyvernfire: [39, 40, 41] };
const guns = raw('guns_raw.ts', 'Guns');
for (const [group, kind] of [['Frames', 'Frame'], ['Barrels', 'Barrel'], ['Stocks', 'Stock']]) {
  const ours = DB.weapons.filter(w => w.k === kind && w.d);
  for (const g of guns[group].weapons) {
    const w = ours.find(x => x.n.en === g.name);
    if (!w) { bad('bowgun', `${kind} "${g.name}" missing`); continue; }
    const d = w.d, tag = `${kind} ${g.name}`;
    eq('bowgun', `${tag} attack`, d.atk, g.attack);
    eq('bowgun', `${tag} rarity`, d.rar, g.rarity);
    eq('bowgun', `${tag} slots`, d.slots, g.slots);
    eq('bowgun', `${tag} weight`, d.wt, g.weight);
    if (g.affinity != null) eq('bowgun', `${tag} affinity`, d.aff, g.affinity);
    if (g.range != null) eq('bowgun', `${tag} range`, d.rng, g.range);
    if (g.maxattack != null && d.grow) eq('bowgun', `${tag} max attack (all levels)`, Math.round((d.base + d.grow.reduce((a, x) => a + x, 0)) * 1.2), g.maxattack);
    for (const [k, list] of Object.entries(g.shots || {})) list.forEach((s, i) => {
      const sh = SHOT[k] && SHOT[k][i]; if (sh == null) return;
      eq('ammo', `${tag} ${k} ${i + 1}`, (d.ammo && d.ammo[sh]) || 0, s.clip || 0);
    });
  }
}

// ---- melee weapons: attack, rarity, slots, price
const MELEE = { 'Great Swords': 'GS', 'Long Swords': 'LS', Swords: 'SnS', Hammers: 'Hammer', Lances: 'Lance', 'Switch Axes': 'SwAxe' };
const weapons = raw('weapons_raw.ts', 'Weapons');
for (const [cat, kind] of Object.entries(MELEE)) {
  const ours = DB.weapons.filter(w => w.k === kind);
  for (const m of weapons[cat].weapons) {
    const w = ours.find(x => x.n.en === m.name);
    if (!w) { bad('melee', `${kind} "${m.name}" missing`); continue; }
    const tag = `${kind} ${m.name}`;
    if (w.s) eq('melee', `${tag} attack`, w.s.atk, m.attack);
    if (w.d) { eq('melee', `${tag} rarity`, w.d.rar, m.rarity); eq('melee', `${tag} slots`, w.d.slots, m.slots); eq('melee', `${tag} price`, w.d.price, m.price); }
  }
}

// ---- melee attack: the MHTri-weakness value must be the disc raw attack times the class multiplier
const CLASS = { GS: 4.8, SnS: 1.4, Hammer: 5.2, Lance: 2.3, LS: 3.3, SwAxe: 5.4 };
for (const w of DB.weapons.filter(x => CLASS[x.k] && x.d && x.s && x.d.raw != null))
  eq('melee', `${w.k} ${w.n.en} attack vs disc raw x ${CLASS[w.k]}`, w.s.atk, Math.round(w.d.raw * CLASS[w.k]));

if (known.length) console.log(`known differences (disc kept): ${known.length}\n` + known.map(m => '  ' + m).join('\n'));for (const [g, l] of Object.entries(report)) {
  console.log(`\n${g}: ${l.length} differences`);
  for (const m of l.slice(0, 40)) console.log('  ' + m);
  if (l.length > 40) console.log(`  ... and ${l.length - 40} more`);
}
console.log(`\ncheck: ${checked} values compared, ${problems} differences, ${known.length} known`);
if (problems && !process.argv.includes('--soft')) process.exitCode = 1;
