/* Armor set search: pick the skills, get armor + decoration combinations. Uses the globals of app.js (DB, ARM, DEC,
   T, N, lang, helpers). Torso Up (skill tree 1) repeats the chest's points, decorations included, once per piece
   that has it (confirmed in game). The search runs in small batches so the page stays responsive. */
'use strict';
const SS_KEY = 'mhtri-db-setsearch';
const SS_PARTS = ['Body', 'Helm', 'Arm', 'Waist', 'Leg'];   // the chest first: Torso Up pieces need its points
const ssLoad = () => { try { return Object.assign(ssDefault(), JSON.parse(localStorage.getItem(SS_KEY)) || {}); } catch { return ssDefault(); } };
const ssDefault = () => ({ cls: 'b', sx: 'm', hr: true, wslots: 0, tal: { sk: [[0, 0], [0, 0]], slots: 0 }, acts: [], noNeg: false });
const ssSave = s => localStorage.setItem(SS_KEY, JSON.stringify(s));
let ssResults = null, ssRunning = null;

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
  return { targets, trees, decos, cand, talV, talTorso, best, pts };
}

// fill the slot groups ([size, multiplier]) with decorations to cover the deficits; returns a deco list per group or null
function ssFill(P, groups, deficit) {
  const n = P.trees.length, out = groups.map(() => []);
  const gv = P.decos.map(d => P.trees.map(t => P.pts(d.sk, t)));
  let found = null;
  const rec = (gi, left, def) => {
    if (found) return;
    if (def.every(x => x <= 0)) { found = out.map(l => l.slice()); return; }
    if (gi >= groups.length) return;
    // bound: what the remaining capacity could still add at the best ratio
    let cap = left * groups[gi][1]; for (let j = gi + 1; j < groups.length; j++) cap += groups[j][0] * groups[j][1];
    for (let i = 0; i < n; i++) if (def[i] > 0 && cap * P.best[i] < def[i]) return;
    const [, mul] = groups[gi];
    let any = false;
    for (let d = 0; d < P.decos.length; d++) {
      const dz = P.decos[d].sz; if (dz > left) continue;
      if (!gv[d].some((p, i) => p > 0 && def[i] > 0)) continue;
      any = true;
      out[gi].push(P.decos[d]);
      rec(gi, left - dz, def.map((x, i) => x - gv[d][i] * mul));
      out[gi].pop();
      if (found) return;
    }
    rec(gi + 1, gi + 1 < groups.length ? groups[gi + 1][0] : 0, def);
  };
  if (!groups.length) return deficit.every(x => x <= 0) ? [] : null;
  rec(0, groups[0][0], deficit);
  return found;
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
function ssTalText(tal) {
  return tal.sk.filter(x => x[0]).map(([t, p]) => `${esc(DB.skills[lang][t])} ${p > 0 ? '+' : ''}${p}`).join(', ') || T.none;
}
function viewSetSearch(arg) {
  const st = ssLoad();
  if (arg === 'run' && !ssRunning && !ssResults && st.acts.length) { history.replaceState(null, '', '#/setsearch'); ssRun(st); return; }
  chrome({ title: T.setSearch, top: true, active: 'setsearch', fab: ssRunning ? null : { icon: 'search', run: () => ssRun(st) } });
  let h = secH(T.skills, st.acts.length + '/5') + '<div class="list asb">';
  h += st.acts.map((a, i) => { const x = DB.acts.find(y => y[2] === a); return x ? `<div class="li dense"><span class="ic">${svg('star')}</span><div class="tx"><div class="nm">${esc(DB.actn[lang][a])}</div><div class="sub">${esc(DB.skills[lang][x[0]])} ${x[1]}</div></div><button class="xbtn" data-rm="${i}">${svg('close')}</button></div>` : ''; }).join('');
  if (st.acts.length < 5) h += `<a class="li dense sub-li add" id="ss-add">${svg('add', 'ic')}<div class="tx"><div class="nm">${T.addSkill}</div></div></a>`;
  h += '</div>' + secH(T.options) + '<div class="list asb">'
    + `<label class="li dense"><span class="ic">${svg('shield')}</span><div class="tx"><div class="nm">${T.class}</div></div><select class="bg-sel" data-opt="cls"><option value="b" ${st.cls === 'b' ? 'selected' : ''}>${T.blade}</option><option value="g" ${st.cls === 'g' ? 'selected' : ''}>${T.gun}</option></select></label>`
    + `<label class="li dense"><span class="ic">${svg('info')}</span><div class="tx"><div class="nm">${T.gender}</div></div><select class="bg-sel" data-opt="sx"><option value="m" ${st.sx === 'm' ? 'selected' : ''}>${T.male}</option><option value="f" ${st.sx === 'f' ? 'selected' : ''}>${T.female}</option></select></label>`
    + `<label class="li dense"><span class="ic">${svg('star')}</span><div class="tx"><div class="nm">${T.includeHR}</div></div><input type="checkbox" data-opt="hr" ${st.hr ? 'checked' : ''}></label>`
    + `<label class="li dense"><span class="ic">${svg('close')}</span><div class="tx"><div class="nm">${T.noNeg}</div></div><input type="checkbox" data-opt="noNeg" ${st.noNeg ? 'checked' : ''}></label>`
    + `<div class="li dense"><span class="ic">${svg('sword')}</span><div class="tx"><div class="nm">${T.weapon} · ${T.slots}</div></div><div class="qty"><button data-ws="-1">−</button><b>${st.wslots}</b><button data-ws="1">+</button></div></div>`
    + `<a class="li dense" id="ss-tal">${eqIcon('talisman', 5)}<div class="tx"><div class="nm">${T.talisman}</div><div class="sub">${ssTalText(st.tal)} · <span class="slots">${slotsTxt(st.tal.slots)}</span></div></div></a>`
    + '</div>';
  if (ssRunning) h += `<div class="empty">${T.searching} ${ssRunning.found}…</div>`;
  else if (ssResults) {
    const r = ssResults;
    h += secH(T.results, r.list.length) + (r.stopped ? `<div class="note">${T.stoppedEarly}</div>` : '');
    if (!r.list.length) h += `<div class="empty">${T.noSets}</div>`;
    r.list.slice(0, 40).forEach((x, i) => {
      const set = x.set, decoCount = {};
      for (const l of Object.values(set.decos)) for (const d of l) decoCount[d] = (decoCount[d] || 0) + 1;
      h += `<div class="list ss-res">` + ['Helm', 'Body', 'Arm', 'Waist', 'Leg'].map(k => { const a = ARM[set.parts[k]];
        return a ? row({ h: href('armor-piece', a.id), icon: eqIcon(a.k, a.rar), nm: esc(N(a.n)), sub: `${T.defense} ${a.df} · <span class="slots">${slotsTxt(a.sl)}</span>`, cls: 'dense' })
          : row({ icon: eqIcon(k, 1), nm: `<span style="color:var(--text2)">${T.none}</span>`, cls: 'dense' }); }).join('')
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
  $('#ss-tal').onclick = () => {
    const trees = DB.skills[lang].map((n, i) => [i, n]).filter(([i]) => i > 0 && DB.acts.some(a => a[0] === i)).sort((a, b) => a[1].localeCompare(b[1], lang));
    const sel = i => `<div style="display:flex;gap:8px;margin:8px 0"><select id="sst${i}" style="flex:1;font:inherit"><option value="0">—</option>${trees.map(([t, n]) => `<option value="${t}" ${st.tal.sk[i][0] === t ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select><input id="ssp${i}" type="number" min="-10" max="14" value="${st.tal.sk[i][1]}" style="width:64px"></div>`;
    dialog(T.talisman, sel(0) + sel(1) + `<div style="display:flex;align-items:center;gap:8px;margin-top:8px">${T.slots}<input id="sstsl" type="number" min="0" max="3" value="${st.tal.slots}" style="width:64px"></div>`, [[T.cancel, () => {}], ['OK', () => {
      st.tal.sk = [0, 1].map(i => [+$('#sst' + i).value, +$('#ssp' + i).value || 0]);
      st.tal.slots = Math.max(0, Math.min(3, +$('#sstsl').value || 0)); redo();
    }]]);
  };
}
function ssRun(st) {
  if (!st.acts.length) { snack(T.searchHint); return; }
  const it = ssSearch(st), list = [], t0 = Date.now(), seen = new Set();
  ssRunning = { found: 0 };
  route();
  const step = () => {
    const end = Date.now() + 60;
    let done = false;
    while (Date.now() < end) {
      const n = it.next();
      if (n.done) { done = true; break; }
      const r = n.value; if (!r) continue;
      const set = ssToSet(st, r, '');
      const key = JSON.stringify([set.parts, set.decos]); if (seen.has(key)) continue; seen.add(key);
      const pts = asbPoints(set);
      const act = Object.entries(pts).map(([t, p]) => [+t, asbActive(+t, p)]).filter(x => x[1]);
      if (st.noNeg && act.some(([, a]) => a[1] < 0)) continue;
      const df = Object.values(set.parts).reduce((s, id) => s + (ARM[id] ? ARM[id].df : 0), 0);
      list.push({ set, df, extra: act.filter(([, a]) => !st.acts.includes(a[2])).map(([, a]) => DB.actn[lang][a[2]]) });
      ssRunning.found = list.length;
    }
    const stopped = !done && (Date.now() - t0 > 15000 || list.length >= 200);
    if (done || stopped) {
      list.sort((a, b) => b.df - a.df || a.extra.length - b.extra.length);
      ssResults = { list, stopped };
      ssRunning = null;
      if (location.hash.startsWith('#/setsearch')) route();
      return;
    }
    if (location.hash.startsWith('#/setsearch')) { const e = V.querySelector('.empty'); if (e) e.textContent = `${T.searching} ${list.length}…`; }
    setTimeout(step, 0);
  };
  setTimeout(step, 0);
}