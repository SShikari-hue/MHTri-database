/* Armor set search: pick the skills, get armor + decoration combinations. Uses the globals of app.js (DB, ARM, DEC,
   T, N, lang, helpers). Torso Up (skill tree 1) repeats the chest's points, decorations included, once per piece
   that has it (confirmed in game). The search runs in small batches so the page stays responsive. */
'use strict';
const SS_KEY = 'mhtri-db-setsearch';
const SS_PARTS = ['Body', 'Helm', 'Arm', 'Waist', 'Leg'];   // the chest first: Torso Up pieces need its points
const ssLoad = () => { try { return Object.assign(ssDefault(), JSON.parse(localStorage.getItem(SS_KEY)) || {}); } catch { return ssDefault(); } };
const ssDefault = () => ({ cls: 'b', sx: 'm', hr: true, wslots: 0, tal: { sk: [[0, 0], [0, 0]], slots: 0 }, talMode: 'one', acts: [], noNeg: false });
const ssSave = s => localStorage.setItem(SS_KEY, JSON.stringify(s));
let ssResults = null, ssRunning = null;
let ssFillCache = { key: null };

// ---------- engine
function ssPrepare(st) {
  const targets = st.acts.map(a => DB.acts.find(x => x[2] === a)).filter(Boolean).map(([t, need, a]) => ({ t, need, a }));
  const trees = targets.map(x => x.t);
  const ok = a => a.cl.includes(st.cls) && a.sx.includes(st.sx) && (st.hr || !a.hr);
  const pts = (sk, t) => sk.reduce((s, [u, p]) => s + (u === t ? p : 0), 0);
  // decorations that help a target: per tree and size, the one with most points (least harm to the other targets)
  const decos = [];
  for (const t of trees) for (let sz = 1; sz <= 3; sz++) {
    const c = DB.decos.filter(d => d.sz === sz && pts(d.sk, t) > 0)
      .sort((a, b) => pts(b.sk, t) - pts(a.sk, t) || trees.reduce((s, u) => s + pts(a.sk, u) - pts(b.sk, u), 0) * -1)[0];
    if (c && !decos.includes(c)) decos.push(c);
  }
  const vec = sk => trees.map(t => pts(sk, t));
  const cand = {};
  for (const k of SS_PARTS) {
    const all = DB.armor.filter(a => a.k === k && ok(a));
    const torso = a => k !== 'Body' && a.sk.some(([t]) => t === 1);
    const useful = all.filter(a => torso(a) || vec(a.sk).some(p => p > 0) || a.sl > 0);
    // drop dominated pieces (same Torso Up, no more slots, no more points in any target), then keep the best defense
    const keep = useful.filter(a => !useful.some(b => b !== a && torso(b) === torso(a) && b.sl >= a.sl
      && vec(b.sk).every((p, i) => p >= vec(a.sk)[i]) && (b.sl > a.sl || vec(b.sk).some((p, i) => p > vec(a.sk)[i]) || b.df > a.df || (b.df === a.df && b.id < a.id))));
    cand[k] = (keep.length ? keep : all.slice(0, 1)).map(a => ({ a, v: vec(a.sk), sl: a.sl, torso: torso(a) })).concat([{ a: null, v: trees.map(() => 0), sl: 0, torso: false }]);
  }
  const talV = trees.map(t => st.tal.sk.reduce((s, [u, p]) => s + (u === t ? p : 0), 0));
  const talTorso = st.tal.sk.filter(([u]) => u === 1).length;
  const best = trees.map((t, i) => Math.max(0, ...decos.map(d => pts(d.sk, t) / d.sz)));
  const gv = decos.map(d => trees.map(t => pts(d.sk, t)));
  // fillings and their memo depend only on the decorations in play and the wanted skills: shared by every talisman
  const ck = trees.join(',') + '|' + decos.map(d => d.id).join(',');
  if (ssFillCache.key !== ck) ssFillCache = { key: ck, opts: new Map(), memo: new Map() };
  return { targets, trees, decos, gv, cand, talV, talTorso, best, pts, opts: ssFillCache.opts, memo: ssFillCache.memo };
}

// fill the slot groups ([size, multiplier]) with decorations to cover the deficits; returns a deco list per group or null.
// Each group's possible fillings are listed once per size and multiplier (ssGroupOpts, only the ones no other filling
// beats). Then a depth-first search over the groups with a memo of (remaining groups, remaining deficit): a deficit is
// floored where the remaining groups could no longer push it back above zero, so equal cases share one entry. The memo
// lives as long as the decorations in play, so it serves every armor combination and every talisman of a search.
function ssGroupOpts(P, sz, mul) {
  const key = sz * 16 + mul;
  let o = P.opts.get(key);
  if (o) return o;
  const n = P.trees.length, raw = [];
  const rec = (start, left, v, l) => {
    raw.push({ v: v.map(x => x * mul), l: l.slice() });
    for (let d = start; d < P.decos.length; d++) {
      if (P.decos[d].sz > left) continue;
      l.push(P.decos[d]); rec(d, left - P.decos[d].sz, v.map((x, i) => x + P.gv[d][i]), l); l.pop();
    }
  };
  rec(0, sz, new Array(n).fill(0), []);
  raw.sort((a, b) => a.l.length - b.l.length);   // among equal vectors keep the one with fewer jewels
  o = ssPareto(raw);
  o.neg = P.trees.map((_, i) => Math.min(0, ...o.map(x => x.v[i])));   // the most a filling of this group can take away
  o.max = P.trees.map((_, i) => Math.max(...o.map(x => x.v[i])));
  P.opts.set(key, o);
  return o;
}
// keep the entries whose vector `v` no other one reaches in every component (the first of equal ones)
function ssPareto(l) {
  const out = [];
  for (const a of l) {
    if (out.some(b => b.v.every((p, i) => p >= a.v[i]))) continue;
    for (let k = out.length - 1; k >= 0; k--) if (a.v.every((p, i) => p >= out[k].v[i])) out.splice(k, 1);
    out.push(a);
  }
  return out;
}
function ssFill(P, groups, deficit) {
  if (deficit.every(x => x <= 0)) return groups.map(() => []);
  const G = groups.length, n = deficit.length;
  const opts = groups.map(([sz, mul]) => ssGroupOpts(P, sz, mul));
  // maxS[g][i]: the most groups g.. can add to skill i; negS[g][i]: the most they can take away
  const maxS = [new Array(n).fill(0)], negS = [new Array(n).fill(0)];
  for (let g = G - 1; g >= 0; g--) {
    maxS.unshift(maxS[0].map((x, i) => x + opts[g].max[i]));
    negS.unshift(negS[0].map((x, i) => x - opts[g].neg[i]));
  }
  const sig = groups.map(g => g[0] * 16 + g[1]);
  if (P.memo.size > 400000) P.memo.clear();
  const rec = (g, def) => {
    if (def.every(x => x <= 0)) return [];
    if (g === G) return null;
    for (let i = 0; i < n; i++) if (maxS[g][i] < def[i]) return null;
    const key = sig.slice(g).join(',') + '|' + def.join(',');
    const c = P.memo.get(key);
    if (c !== undefined) return c;
    // most useful fillings first: the points they bring towards what is missing, then fewer jewels
    const use = o => o.v.reduce((s, x, i) => s + Math.max(0, Math.min(x, def[i])), 0);
    const order = opts[g].map(o => [use(o), o]).sort((a, b) => b[0] - a[0] || a[1].l.length - b[1].l.length);
    let res = null;
    for (const [, o] of order) {
      const r = rec(g + 1, def.map((x, i) => Math.max(x - o.v[i], -negS[g + 1][i])));
      if (r) { res = [o.l, ...r]; break; }
    }
    P.memo.set(key, res);
    return res;
  };
  const r = rec(0, deficit);
  return r ? groups.map((_, k) => r[k] || []) : null;
}

function* ssSearch(st) {
  const P = ssPrepare(st);
  if (!P.targets.length) return;
  const need = P.targets.map(x => x.need);
  const n = P.trees.length;
  // per part, the most each target can still get (armor) and the most slots
  const maxV = SS_PARTS.map(k => P.trees.map((_, i) => Math.max(0, ...P.cand[k].map(c => c.v[i]))));
  const maxSl = SS_PARTS.map(k => Math.max(...P.cand[k].map(c => c.sl)));
  const torsoPossible = SS_PARTS.filter(k => P.cand[k].some(c => c.torso)).length + P.talTorso;
  const pick = new Array(5);
  let steps = 0, found = 0;
  const results = [];
  function* rec(pi, sum, slots, torso) {
    if (++steps % 400 === 0) yield null;
    if (pi === 5) {
      const mul = 1 + torso + P.talTorso;
      const total = sum.map((x, i) => x + pick[0].v[i] * mul + P.talV[i]);
      const groups = [];
      pick.forEach((c, j) => { if (c.sl) groups.push([c.sl, j === 0 ? mul : 1]); });
      if (st.wslots) groups.push([st.wslots, 1]);
      if (st.tal.slots) groups.push([st.tal.slots, 1]);
      groups.sort((a, b) => b[1] - a[1] || b[0] - a[0]);
      const deficit = need.map((x, i) => x - total[i]);
      const fill = ssFill(P, groups, deficit);
      if (!fill) return;
      found++;
      results.push({ pieces: pick.map(c => c.a && c.a.id), groups, fill, mul });
      yield results[results.length - 1];
      return;
    }
    const k = SS_PARTS[pi];
    for (const c of P.cand[k]) {
      // the chest's points are added at the end, multiplied by the Torso Up count
      const nsum = pi === 0 ? sum : sum.map((x, i) => x + c.v[i]);
      const nt = torso + (c.torso ? 1 : 0);
      // bound: body points at the best Torso Up count, the rest at their maximum, all slots at the best deco ratio
      const bodyV = pi === 0 ? c.v : pick[0].v;
      const tMax = 1 + nt + (torsoPossible - nt);
      let restSl = st.wslots + st.tal.slots; for (let j = pi + 1; j < 5; j++) restSl += maxSl[j];
      let usedSl = c.sl; for (let j = 0; j < pi; j++) usedSl += pick[j].sl;
      let fail = false;
      for (let i = 0; i < n && !fail; i++) {
        let rest = 0; for (let j = pi + 1; j < 5; j++) rest += maxV[j][i];
        const ub = nsum[i] + bodyV[i] * tMax + rest + P.talV[i] + (usedSl + restSl) * P.best[i] * tMax;
        if (ub < need[i]) fail = true;
      }
      if (fail) continue;
      pick[pi] = c;
      yield* rec(pi + 1, pi === 0 ? sum : nsum, slots, nt);
    }
  }
  yield* rec(0, P.trees.map(() => 0), 0, 0);
}

// the set a result describes, in the Armor Set Builder's format
function ssToSet(st, r, name) {
  const parts = {}, decos = {};
  SS_PARTS.forEach((k, j) => { if (r.pieces[j]) parts[k] = r.pieces[j]; });
  // map the slot groups back to their owners: groups were sorted, so match them by size and multiplier
  const owners = [];
  SS_PARTS.forEach((k, j) => { const a = ARM[r.pieces[j]]; if (a && a.sl) owners.push([k, a.sl, j === 0 ? r.mul : 1]); });
  if (st.wslots) owners.push(['wpn', st.wslots, 1]);
  if (st.tal.slots) owners.push(['tal', st.tal.slots, 1]);
  const used = new Set();
  r.groups.forEach(([sz, mul], gi) => {
    const o = owners.findIndex((x, i) => !used.has(i) && x[1] === sz && x[2] === mul);
    if (o < 0) return; used.add(o);
    if (r.fill[gi].length) decos[owners[o][0]] = r.fill[gi].map(d => d.id);
  });
  return { id: Date.now(), name, cls: st.cls, parts, wslots: st.wslots, decos, tal: JSON.parse(JSON.stringify(st.tal)) };
}

// the points of a result, with the same rules as the Armor Set Builder
const ssPoints = (st, r) => asbPoints(ssToSet(st, r, ''));

// ---------- screen
function ssTalText(tal) { return talText(tal); } // app.js loads after this file
// the talismans a search tries: the one entered, or each saved talisman that can help the targets
// (slots or points in a target skill); with "no negative skills" off, a talisman with no more points in any
// target and no more slots than another is dropped. Without a useful one the search runs without a talisman.
const SS_NO_TAL = () => ({ sk: [[0, 0], [0, 0]], slots: 0 });
// keep the talismans no other one beats: as many slots and as many points in every wanted skill. With "no negative
// skills" on, a talisman with negative points in other skills cannot beat one without. Among equals the more
// likely one stays (`n`, its share of the charm loop), then the first.
function ssPrune(l, noNeg) {
  return l.filter((a, i) => !l.some((b, j) => j !== i && b.sl >= a.sl && b.v.every((p, k) => p >= a.v[k])
    && (!noNeg || !b.neg || a.neg)
    && (b.sl > a.sl || b.v.some((p, k) => p > a.v[k]) || b.n > a.n || (b.n === a.n && j < i))));
}
// the talismans a search tries:
//   one:  the one entered
//   mine: each saved talisman that can help (slots or points in a wanted skill)
//   any:  every talisman a charm can give (MHTri-charms tables), the best ones for these skills, plus none at all
function ssTalismans(st) {
  if (st.talMode !== 'mine' && st.talMode !== 'any') return [st.tal];
  const trees = st.acts.map(a => (DB.acts.find(x => x[2] === a) || [])[0]).filter(Boolean);
  const item = tal => ({ tal, v: trees.map(u => tal.sk.reduce((s, [v, p]) => s + (v === u ? p : 0), 0)), sl: tal.slots,
    neg: tal.sk.some(([v, p]) => v && p < 0 && !trees.includes(v)), n: tal.src ? Object.values(tal.src).reduce((a, c) => a + c, 0) : 0 });
  let l;
  if (st.talMode === 'mine') l = mtLoad().map(t => item({ sk: t.sk.map(x => x.slice()), slots: t.slots }));
  else {
    if (!CH) return [SS_NO_TAL()];
    const map = new Map();
    for (const [it, rows] of Object.entries(CH.charms)) for (const r of rows) {
      const sk = [[r[2], r[3]], [r[4], r[5]]].map(x => x[0] && x[1] ? x : [0, 0]);
      const key = talKey(sk) + '|' + r[1];
      let t = map.get(key); if (!t) map.set(key, t = { sk, slots: r[1], src: {} });
      t.src[it] = (t.src[it] || 0) + r[6];
    }
    l = [...map.values()].map(item);
  }
  const keep = ssPrune(l.filter(x => x.sl > 0 || x.v.some(p => p > 0)), st.noNeg);
  if (st.talMode === 'any') return [SS_NO_TAL(), ...keep.sort((a, b) => b.n - a.n).map(x => x.tal)];
  return keep.length ? keep.map(x => x.tal) : [SS_NO_TAL()];
}
// a talisman's line on a result: its skills and slots, and for a game talisman the charms that give it
function ssTalLine(tal) {
  if (!tal.sk.some(x => x[0]) && !tal.slots) return `<div class="sub">${T.talNone}</div>`;
  const src = tal.src ? Object.entries(tal.src).map(([it, c]) => `${esc(DB.items[it] ? N(DB.items[it].n) : it)} ${talPct(c)}`).join(' · ') : '';
  return `<div class="sub">${ssTalText(tal)} · <span class="slots">${slotsTxt(tal.slots)}</span></div>${src ? `<div class="sub">${src}</div>` : ''}`;
}
function viewSetSearch(arg) {
  const st = ssLoad();
  if (arg === 'run' && !ssRunning && !ssResults && st.acts.length) { history.replaceState(null, '', '#/setsearch'); ssRun(st); return; }
  chrome({ title: T.setSearch, top: true, active: 'setsearch', fab: ssRunning ? null : { icon: 'search', run: () => ssRun(st) } });
  const mine = mtLoad();
  const talMode = st.talMode === 'mine' && mine.length ? 'mine' : st.talMode === 'any' && CH ? 'any' : 'one';
  let h = secH(T.skills, st.acts.length + '/5') + '<div class="list asb">';
  h += st.acts.map((a, i) => { const x = DB.acts.find(y => y[2] === a); return x ? `<div class="li dense"><span class="ic">${svg('star')}</span><div class="tx"><div class="nm">${esc(DB.actn[lang][a])}</div><div class="sub">${esc(DB.skills[lang][x[0]])} ${x[1]}</div></div><button class="xbtn" data-rm="${i}">${svg('close')}</button></div>` : ''; }).join('');
  if (st.acts.length < 5) h += `<a class="li dense sub-li add" id="ss-add">${svg('add', 'ic')}<div class="tx"><div class="nm">${T.addSkill}</div></div></a>`;
  h += '</div>' + secH(T.options) + '<div class="list asb">'
    + `<label class="li dense"><span class="ic">${svg('shield')}</span><div class="tx"><div class="nm">${T.class}</div></div><select class="bg-sel" data-opt="cls"><option value="b" ${st.cls === 'b' ? 'selected' : ''}>${T.blade}</option><option value="g" ${st.cls === 'g' ? 'selected' : ''}>${T.gun}</option></select></label>`
    + `<label class="li dense"><span class="ic">${svg('info')}</span><div class="tx"><div class="nm">${T.gender}</div></div><select class="bg-sel" data-opt="sx"><option value="m" ${st.sx === 'm' ? 'selected' : ''}>${T.male}</option><option value="f" ${st.sx === 'f' ? 'selected' : ''}>${T.female}</option></select></label>`
    + `<label class="li dense"><span class="ic">${svg('star')}</span><div class="tx"><div class="nm">${T.includeHR}</div></div><input type="checkbox" data-opt="hr" ${st.hr ? 'checked' : ''}></label>`
    + `<label class="li dense"><span class="ic">${svg('close')}</span><div class="tx"><div class="nm">${T.noNeg}</div></div><input type="checkbox" data-opt="noNeg" ${st.noNeg ? 'checked' : ''}></label>`
    + `<div class="li dense"><span class="ic">${svg('sword')}</span><div class="tx"><div class="nm">${T.weapon} · ${T.slots}</div></div><div class="qty"><button data-ws="-1">−</button><b>${st.wslots}</b><button data-ws="1">+</button></div></div>`
    + `<label class="li dense">${eqIcon('talisman', 5)}<div class="tx"><div class="nm">${T.talMode}</div></div><select class="bg-sel" data-opt="talMode">`
      + [['one', T.talOne], ...(mine.length ? [['mine', T.talMine(mine.length)]] : []), ...(CH ? [['any', T.talAny]] : [])].map(([v, l]) => `<option value="${v}" ${talMode === v ? 'selected' : ''}>${esc(l)}</option>`).join('') + '</select></label>'
    + (talMode === 'any' ? `<label class="li dense"><span class="ic">${svg('filter')}</span><div class="tx"><div class="nm">${T.sortBy}</div></div><select class="bg-sel" data-opt="ssSort"><option value="df" ${st.ssSort !== 'chance' ? 'selected' : ''}>${T.defense}</option><option value="chance" ${st.ssSort === 'chance' ? 'selected' : ''}>${T.easiestTal}</option></select></label>` : '')
    + (talMode !== 'one' ? '' : `<a class="li dense" id="ss-tal">${eqIcon('talisman', 5)}<div class="tx"><div class="nm">${T.talisman}</div><div class="sub">${ssTalText(st.tal)} · <span class="slots">${slotsTxt(st.tal.slots)}</span></div></div></a>`)
    + '</div>';
  if (ssRunning) h += `<div class="empty">${T.searching} ${ssRunning.found}…</div>`;
  else if (ssResults) {
    const r = ssResults;
    h += secH(T.results, r.list.length) + (r.stopped ? `<div class="note">${T.stoppedEarly}</div>` : '') + (r.noTal ? `<div class="note">${T.talNoneUseful}</div>` : '');
    if (!r.list.length) h += `<div class="empty">${T.noSets}</div>`;
    r.list.slice(0, 40).forEach((x, i) => {
      const set = x.set, decoCount = {};
      for (const l of Object.values(set.decos)) for (const d of l) decoCount[d] = (decoCount[d] || 0) + 1;
      h += `<div class="list ss-res">` + ['Helm', 'Body', 'Arm', 'Waist', 'Leg'].map(k => { const a = ARM[set.parts[k]];
        return a ? row({ h: href('armor-piece', a.id), icon: eqIcon(a.k, a.rar), nm: esc(N(a.n)), sub: `${T.defense} ${a.df} · <span class="slots">${slotsTxt(a.sl)}</span>`, cls: 'dense' })
          : row({ icon: eqIcon(k, 1), nm: `<span style="color:var(--text2)">${T.none}</span>`, cls: 'dense' }); }).join('')
        + (r.showTal ? `<div class="li dense">${eqIcon('talisman', 5)}<div class="tx">${ssTalLine(set.tal)}</div></div>` : '')
        + `<div class="li dense"><span class="ic">${svg('gem')}</span><div class="tx"><div class="sub">${Object.entries(decoCount).map(([d, c]) => `${esc(N(DEC[d].n))} ×${c}`).join(', ') || T.none}</div><div class="sub">${x.extra.map(esc).join(', ')}</div></div><div class="val">${x.df}<small>${T.defense}</small></div></div>`
        + `<a class="li dense sub-li add" data-save="${i}">${svg('build', 'ic')}<div class="tx"><div class="nm">${T.saveSet}</div></div></a></div>`;
    });
  } else h += `<div class="note">${T.searchHint}</div>`;
  render(h);
  const redo = () => { ssSave(st); ssResults = null; const y = window.scrollY; route(); window.scrollTo(0, y); };
  V.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { st.acts.splice(+b.dataset.rm, 1); redo(); });
  V.querySelectorAll('[data-opt]').forEach(el => el.onchange = () => { st[el.dataset.opt] = el.type === 'checkbox' ? el.checked : el.value; redo(); });
  V.querySelectorAll('[data-ws]').forEach(b => b.onclick = () => { st.wslots = Math.max(0, Math.min(3, st.wslots + +b.dataset.ws)); redo(); });
  V.querySelectorAll('[data-save]').forEach(b => b.onclick = () => {
    const x = ssResults.list[+b.dataset.save], l = asbLoad();
    const set = Object.assign({}, x.set, { id: Date.now(), name: `${T.set} ${l.length + 1}` });
    l.push(set); asbSave(l); location.hash = href('asb', set.id);
  });
  const add = $('#ss-add');
  if (add) add.onclick = () => {
    const opts = DB.acts.filter(a => a[1] > 0 && !st.acts.includes(a[2])).map(a => [a[2], `${DB.skills[lang][a[0]]} — ${DB.actn[lang][a[2]]}`]).sort((a, b) => a[1].localeCompare(b[1], lang));
    dialog(T.addSkill, `<select id="ss-pick" style="width:100%;font:inherit">${opts.map(([a, t]) => `<option value="${a}">${esc(t)}</option>`).join('')}</select>`,
      [[T.cancel, () => {}], ['OK', () => { st.acts.push(+$('#ss-pick').value); redo(); }]]);
  };
  const tb = $('#ss-tal');
  if (tb) tb.onclick = () => talDialog(T.talisman, st.tal, t => { st.tal = t; redo(); }, true);
}
function ssRun(st) {
  if (!st.acts.length) { snack(T.searchHint); return; }
  const tals = ssTalismans(st), mine = st.talMode === 'mine' && mtLoad().length > 0, any = st.talMode === 'any' && !!CH;
  const noTal = mine && tals.length === 1 && !tals[0].sk.some(x => x[0]) && !tals[0].slots;
  const chance = tal => tal.src ? Object.values(tal.src).reduce((a, c) => a + c, 0) : tal.sk.some(x => x[0]) || tal.slots ? 0 : Infinity;
  const gens = tals.map(tal => { const s = Object.assign({}, st, { tal }); return { s, it: ssSearch(s) }; });
  let gi = 0;
  // the talismans share the time in turns; the decoration memo makes even a search over many of them quick, so the
  // limits only stop an extreme case: then the sets shown are the first found, not surely the best
  const limit = 20000, maxSets = 20000;
  const list = [], t0 = Date.now(), seen = new Set();
  ssRunning = { found: 0 };
  route();
  const step = () => {
    const end = Date.now() + 60;
    let done = false;
    while (Date.now() < end) {
      if (!gens.length) { done = true; break; }
      gi %= gens.length;
      const g = gens[gi], n = g.it.next();
      if (n.done) { gens.splice(gi, 1); continue; }
      gi++;
      const r = n.value; if (!r) continue;
      const set = ssToSet(g.s, r, '');
      const key = JSON.stringify([set.parts, set.decos, set.tal]); if (seen.has(key)) continue; seen.add(key);
      const pts = asbPoints(set);
      const act = Object.entries(pts).map(([t, p]) => [+t, asbActive(+t, p)]).filter(x => x[1]);
      if (st.noNeg && act.some(([, a]) => a[1] < 0)) continue;
      const df = Object.values(set.parts).reduce((s, id) => s + (ARM[id] ? ARM[id].df : 0), 0);
      list.push({ set, df, ch: chance(set.tal), extra: act.filter(([, a]) => !st.acts.includes(a[2])).map(([, a]) => DB.actn[lang][a[2]]) });
      ssRunning.found = list.length;
    }
    const stopped = !done && (Date.now() - t0 > limit || list.length >= maxSets);
    if (done || stopped) {
      if (any && st.ssSort === 'chance') list.sort((a, b) => b.ch - a.ch || b.df - a.df || a.extra.length - b.extra.length);
      else list.sort((a, b) => b.df - a.df || b.ch - a.ch || a.extra.length - b.extra.length);
      ssResults = { list, stopped, showTal: (mine && !noTal) || any, noTal };
      ssRunning = null;
      if (location.hash.startsWith('#/setsearch')) route();
      return;
    }
    if (location.hash.startsWith('#/setsearch')) { const e = V.querySelector('.empty'); if (e) e.textContent = `${T.searching} ${list.length}…`; }
    setTimeout(step, 0);
  };
  setTimeout(step, 0);
}