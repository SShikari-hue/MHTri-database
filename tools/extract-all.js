#!/usr/bin/env node
// Runs every disc extractor, then the build and the checks.
// Usage: node tools/extract-all.js [--disc <extracted disc DATA dir>]   (or set MHTRI_DISC)
'use strict';
const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const pass = process.argv.slice(2);
const run = (file, args = []) => {
  console.log(`\n> node ${path.relative(process.cwd(), file)} ${args.join(' ')}`);
  execFileSync(process.execPath, [file, ...args], { stdio: 'inherit' });
};
const disc = path.join(__dirname, 'disc');
// items first (the others name items through it); mapnames before the build
for (const t of ['items', 'rewards', 'quests', 'weapons', 'smallmon', 'gathering', 'fishing', 'combos', 'mapnames', 'talismans', 'fleet', 'farm', 'awards', 'argosy'])
  run(path.join(disc, t + '.js'), pass);
for (const t of fs.readdirSync(disc).filter(f => f.endsWith('.js') && !['lib.js', 'brres.js'].includes(f)))
  if (!['items', 'rewards', 'quests', 'weapons', 'smallmon', 'gathering', 'fishing', 'combos', 'mapnames', 'talismans', 'fleet', 'farm', 'awards', 'argosy'].includes(t.slice(0, -3))) run(path.join(disc, t), pass);
run(path.join(__dirname, 'build.js'));
if (fs.existsSync(path.join(__dirname, 'check.js'))) run(path.join(__dirname, 'check.js'));
