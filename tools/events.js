#!/usr/bin/env node
// Event quests and online Arena quests ("Grudge Match") -> data/events.json
//
// These were downloaded from Capcom's servers and are not on the disc. The only collection is the one the MH3SP fan
// server project rebuilt (https://github.com/sepalani/MH3SP, branch dev, folder event/, AGPL-3.0-or-later): each quest
// was reconstructed from videos of the original events and archived pages (dump_quest.py names the source of each),
// so texts, monsters, maps and the reward items are what the videos show, while the reward chances are estimates (the
// game never shows them) and some requirements were changed to make a quest winnable. The app shows the reward items
// without chances and says where the data comes from. Left out: the server's own quests ("[MH3SP] ..."), its config
// files, and "Jump Fourty-Eight Jaggi" (a fan variant of Jump Four Jaggi built from the same video).
// The record fields are the quest record's (quest/quest_types.h): the same map ids, monster (team) ids, goal kinds
// (low byte 1 hunt, 0x81 capture, 2 deliver an item) and supply list numbers as the disc quests, so the supply box is
// read from the disc's lists (q_item_pair_tbl_low/high, as tools/disc/quests.js does).
// Usage: node tools/events.js --mh3sp <MH3SP clone, branch dev> [--disc <extracted disc DATA dir>]
'use strict';
const fs = require('fs');
const path = require('path');
const { discDir, writeJson } = require('./disc/lib');

const ai = process.argv.indexOf('--mh3sp');
const SRC = ai > 0 ? process.argv[ai + 1] : path.resolve(__dirname, '../../mhtri-work/mh3sp');
const EV = path.join(SRC, 'event');
if (!fs.existsSync(EV)) throw new Error('pass --mh3sp <MH3SP clone on branch dev> (the folder with event/)');
const SKIP = new Set(['quest_rotation.json', 'trading_post.json', 'Jump Fourty-Eight Jaggi.json']);

// supply lists from the disc (see tools/disc/quests.js)
const disc = discDir();
const dol = fs.readFileSync(path.join(disc, 'sys/main.dol'));
const secs = [];
for (let i = 0; i < 18; i++) secs.push({ off: dol.readUInt32BE(i * 4), addr: dol.readUInt32BE(0x48 + i * 4), size: dol.readUInt32BE(0x90 + i * 4) });
const a2f = a => { for (const s of secs) if (s.size && a >= s.addr && a < s.addr + s.size) return s.off + a - s.addr; return null; };
const supLow = a2f(0x805E6470 + 0x7C0), supHigh = a2f(0x805E6544 + 0x7C0);
const supPtrs = [...Array.from({ length: 53 }, (_, i) => dol.readUInt32BE(supLow + i * 4)), ...Array.from({ length: 45 }, (_, i) => dol.readUInt32BE(supHigh + i * 4))];
const supEnds = [...new Set(supPtrs.filter(Boolean))].sort((x, y) => x - y);
function supplyOf(id, rank) { // the box at the start of the quest: 24 pairs, 16 in High Rank (low table)
  const p = id >= 100 ? supPtrs[53 + id - 100] : supPtrs[id]; if (!p) return [];
  const end = supEnds.find(e => e > p) || p + 160, n = Math.min(40, (end - p) / 4), first = id < 100 && rank === 1 ? 16 : 24, out = [];
  for (let k = 0; k < Math.min(n, first); k++) { const f = a2f(p) + k * 4, it = dol.readUInt16BE(f), c = dol.readInt16BE(f + 2);
    if (!it || c <= 0) continue; const e = out.find(x => x[0] === it); if (e) e[1] += c; else out.push([it, c, 0]); }
  return out;
}

// entry requirements (mh/quest_utils.py QuestRestrictionType); "join" = to join, "init" = to post the quest
const RESTR = { 1: 'HR 9+ to join', 2: 'HR 18+ to join', 3: 'HR 31+ to join', 4: 'HR 40+ to join', 5: 'HR 51+ to join', 6: 'HR 100+ to join',
  7: 'HR 9+ to post', 8: 'HR 18+ to post', 9: 'HR 31+ to post', 10: 'HR 40+ to post', 11: 'HR 51+ to post', 12: 'HR 100+ to post',
  13: 'HR 1-8 to post', 14: 'HR 1-17 to post', 15: 'HR 1-30 to post', 16: 'HR 31-39 to post', 17: 'HR 31-50 to post',
  18: 'Men only', 19: 'Ladies only', 20: 'No armor', 21: 'Cha-Cha required', 22: 'HR 5+ to join', 23: 'HR 14+ to join', 24: 'HR 27+ to join',
  25: 'HR 35+ to join', 26: 'HR 46+ to join' };

const txt = s => ({ en: String(s || '').replace(/-\n/g, '').replace(/\s*\n\s*/g, ' ').trim() });
const rows = r => (r || []).filter(x => x[0]).map(([it, n, ch]) => [it, n, ch]);
const quests = [], seen = new Set();
for (const f of fs.readdirSync(EV).filter(f => f.endsWith('.json') && !SKIP.has(f) && !f.startsWith('[MH3SP]')).sort()) {
  const d = JSON.parse(fs.readFileSync(path.join(EV, f), 'utf8'));
  const qi = d.quest_info, od = d.objective_details, m = od.main_quest;
  const arena = qi.resources === 2;
  let id = 'E' + qi.quest_id; while (seen.has(id)) id += 'b'; seen.add(id);
  const mons = Object.values(d.large_monsters).filter(x => x.spawn_count).map(x => ({ em: x.type, n: x.spawn_count, lv: x.level, roll: x.hp_spread }));
  const q = {
    id, qid: qi.quest_id, reg: 'e', kind: arena ? 'arena' : 'event', rank: arena ? 2 : qi.resources, star: qi.quest_rank, map: qi.location,
    n: txt(qi.name), goal: txt(qi.description), client: txt(qi.client), desc: txt(qi.details), clear: txt(qi.success_message),
    time: qi.time_limit, fee: qi.quest_fee, reward: m.zenny_reward, hrp: m.hrp_reward, ko: qi.penalty_per_cart,
    subRw: [0, 0], mons, rows: [rows(m.rewards_row_1), [], []], rows2: rows(m.rewards_row_2), est: 1, src: f.replace(/\.json$/, ''),
  };
  ['subquest_1', 'subquest_2'].forEach((k, i) => { const s = od[k];
    if (s && s.description && s.description !== 'None') { q[i ? 'subB' : 'subA'] = txt(s.description); q.subRw[i] = s.zenny_reward; q.rows[i + 1] = rows(s.rewards_row_1); } });
  const gk = m.type & 0xFF;
  if (gk === 2) q.tgt = { it: m.objective_type }; else if (gk & 1) q.tgt = gk & 0x80 ? { em: m.objective_type, cap: 1 } : { em: m.objective_type };
  if (qi.hrp_restriction && RESTR[qi.hrp_restriction]) q.restr = RESTR[qi.hrp_restriction];
  if (qi.supply_set_number) { const s = supplyOf(qi.supply_set_number, q.rank); if (s.length) q.sup = s; }
  quests.push(q);
}
if (quests.length !== 36) console.warn('note: ' + quests.length + ' event quests (36 expected)');
let rev = ''; try { rev = require('child_process').execSync('git -C ' + JSON.stringify(SRC) + ' log -1 --format=%h', { encoding: 'utf8' }).trim(); } catch (e) { /* not a clone */ }
writeJson('events', { source: 'https://github.com/sepalani/MH3SP/tree/dev/event', rev, quests });
console.log('events', quests.filter(q => q.kind === 'event').length, '| online arena', quests.filter(q => q.kind === 'arena').length);
