#!/usr/bin/env node
// Talisman names in the five languages -> data/talismans.json (data00 block 3 table 5: "No Equipment", Pawn ... Dragon).
// The charm and shard tables themselves come from the sibling project MHTri-charms (see tools/charms.js).
// Usage: node tools/disc/talismans.js --disc <extracted disc DATA dir>
'use strict';
const { textTable, discDir, writeJson } = require('./lib');
const names = textTable(discDir(), 'data00', 3, 5);
writeJson('talismans', { names: Object.fromEntries(names.map((n, i) => [i, n]).filter(([i]) => i > 0)) });
console.log(names.slice(1).map(n => n.en).join(', '));
