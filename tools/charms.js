// Charms and shards from the sibling project MHTri-charms (data/charms.json + the roll of app/charms_core.py, ported).
// ran_suu channel 1: s = max(s,1) * 176 % 65363, one step per game cycle, a loop of 5400 values; a charm or shard is
// rolled from whatever value the loop is at, so the results that can actually come out are the rolls from those 5400
// values (about 30% of what the tables allow). Each result gets the number of loop values that give it.
'use strict';
const MOD = 65363, MUL = 176;
const lcg = v => ((v || 1) * MUL) % MOD;

function loopValues() {
  const out = [];
  let v = 16;                      // every channel starts at 16 and stays on the same loop
  do { out.push(v); v = lcg(v); } while (v !== 16 && out.length < 70000);
  return out;
}

function talismanRoll(D, r, table) {
  const rows = D.talisman.tables[table];
  let roll = r() % rows.reduce((s, x) => s + x.w, 0), row;
  for (row of rows) { if (roll < row.w) break; roll -= row.w; }
  const m = row.slot;
  const slots = m <= 1 ? m : m === 2 ? (r() & 1 ? 2 : 1) : (r() & 1 ? (r() % 100 < 20 ? 3 : 2) : 1);
  const skills = []; let n = slots;
  const pick = (group, exclude) => {
    const L = D.talisman.groups[group], at = exclude ? L.indexOf(exclude) : -1;
    return at < 0 ? L[r() % L.length] : L[(at + r() % (L.length - 1) + 1) % L.length];
  };
  if (n < 3 && row.p1 !== 0 && row.g1) {
    skills.push([pick(row.g1 - 1, 0), row.p1]); n++;
    if (n < 3 && row.p2 !== 0 && row.g2) skills.push([pick(row.g2 - 1, skills[0][0]), row.p2]);
  }
  return { id: row.id, slots, skills };
}
function shardRoll(D, r, table) {
  const rows = D.shard.tables[table];
  let roll = r() % rows.reduce((s, x) => s + x.w, 0);
  for (const row of rows) { if (roll < row.w) return row; roll -= row.w; }
}

// -> { names, charms: {440: [[type, slots, t1, p1, t2, p2, count], ...]}, shards: {110: [[kind, id, weight, count]]}, loop }
function build(D) {
  const loop = loopValues();
  const charms = {}, shards = {};
  for (const [i, item] of [440, 441, 442].entries()) {
    const seen = new Map();
    for (const v of loop) {
      let s = v; const r = () => (s = lcg(s));
      const x = talismanRoll(D, r, i);
      const sk = x.skills.slice().sort((a, b) => b[1] - a[1] || a[0] - b[0]);
      const key = [x.id, x.slots, ...(sk[0] || [0, 0]), ...(sk[1] || [0, 0])].join(',');
      seen.set(key, (seen.get(key) || 0) + 1);
    }
    charms[item] = [...seen].map(([k, c]) => [...k.split(',').map(Number), c]);
  }
  for (const [i, item] of [110, 111].entries()) {
    const count = new Map();
    for (const v of loop) { let s = v; const row = shardRoll(D, () => (s = lcg(s)), i); count.set(row, (count.get(row) || 0) + 1); }
    shards[item] = D.shard.tables[i].map(row => [row.kind, row.id, row.w, count.get(row) || 0]);
  }
  return { names: D.talisman.names, charms, shards, loop: loop.length };
}
module.exports = { build };
