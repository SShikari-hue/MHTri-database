#!/usr/bin/env node
// Skill descriptions from the PAL disc -> data/skilltext.json
//   data00 block 4 table 394: one text per skill activation, in the order of the activation names (table 2) from
//     row 1 on (row 0 of the names is "No Skills", which has no text): act[i] = table394[i - 1].
//   data00 block 4 table 393: one text per skill tree, in the order of the tree names (table 3) from row 1 on
//     (row 0 "--"): tree[t] = table393[t - 1]; the game's text ends with the activations and their points (dropped).
// Usage: node tools/disc/skilltext.js --disc <extracted disc DATA dir>
'use strict';
const { textTable, discDir, writeJson } = require('./lib');

const disc = discDir();
const flat = s => s.replace(/%%/g, '%').split('\n').map(x => x.trim()).filter(Boolean).join(' '); // the texts are printf formats: %% is one %
const per = (rows, lead) => Object.fromEntries(Object.keys(rows[0]).map(l => [l, [lead, ...rows.map(r => flat(r[l]))]]));
const names = textTable(disc, 'data00', 4, 2), trees = textTable(disc, 'data00', 4, 3);
const act = textTable(disc, 'data00', 4, 394), tree = textTable(disc, 'data00', 4, 393);
if (act.length !== names.length - 1 || tree.length !== trees.length - 1) throw new Error('skill text tables changed');
// the tree texts list the activations with their points after a blank line: the app shows those from the activation
// table, so only the first paragraph is kept
const treeText = rows => Object.fromEntries(Object.keys(rows[0]).map(l => [l, ['', ...rows.map(r => flat(r[l].split('\n\n')[0]))]]));
writeJson('skilltext', { actd: per(act, ''), treed: treeText(tree) });
console.log('skill texts', act.length, 'activations,', tree.length, 'trees');
