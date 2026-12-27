/* Exercise engine. The topic files in content/ were written for a page-based site and call QE.quiz, QE.bank and so on.
   Here those calls are recorded instead of drawn, so the app can ask a topic for questions whenever it needs them. */
const TOPICS = {};
const QE = (function () {
  const S = { noAccents: false };
  function h(tag, props, ...kids) {
    const e = document.createElement(tag);
    for (const k in (props || {})) {
      const v = props[k];
      if (k === 'class') e.className = v;
      else if (k === 'text') e.textContent = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (v === true) e.setAttribute(k, '');
      else if (v !== false && v != null) e.setAttribute(k, v);
    }
    for (const c of kids.flat()) { if (c == null || c === false) continue; e.append(c.nodeType ? c : document.createTextNode(c)); }
    return e;
  }
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (a, n) => shuffle(a).slice(0, n);

  const norm = s => String(s).trim().toLowerCase().replace(/[‘’ʼ´`]/g, "'").replace(/\s*'\s*/g, "'").replace(/\s+/g, ' ');
  const strip = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
  function judge(input, accepted) {
    const n = norm(input), acc = accepted.map(norm);
    if (acc.includes(n)) return { ok: true };
    if (n && acc.some(a => strip(a) === strip(n))) return { ok: S.noAccents, accent: true };
    return { ok: false };
  }


  /* What the topic being loaded or sampled has asked for. */
  let rec = null;

  function seg(label, name, options, value, onChange) {
    if (rec) rec.segs[name] = onChange;
    const fs = h('fieldset', { class: 'seg' }, h('legend', { text: label }));
    const row = h('div', { class: 'opts-row' });
    options.forEach(([val, text]) => {
      const inp = h('input', { type: 'radio', name, value: val });
      inp.checked = val === value;
      const lab = h('label', { class: inp.checked ? 'on' : '' }, inp, text);
      inp.addEventListener('change', () => { row.querySelectorAll('label').forEach(l => l.classList.remove('on')); lab.classList.add('on'); onChange(val); });
      row.append(lab);
    });
    fs.append(row);
    return fs;
  }

  /* Choices that are verb persons keep the textbook order (io, tu, lui / lei, noi, voi, loro); everything else is shuffled. */
  const PERSON_RANK = { 'io': 0, 'io / tu': 0.5, 'io / tu / lui / lei': 0.5, 'tu': 1, 'lui / lei': 2, 'lui / lei / lei': 2, 'lei': 2, 'noi': 3, 'voi': 4, 'loro': 5 };
  function arrange(opts) {
    const rank = opts.map(o => PERSON_RANK[norm(o).replace(/^che /, '')]);
    if (opts.length > 1 && rank.every(r => r !== undefined)) return opts.map((o, i) => [rank[i], o]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    return shuffle(opts);
  }


  function report(it, given, ok) { if (QE.onReport) QE.onReport(it, given, ok); }
  function quiz(host, o) { if (rec) rec.ids = o.ids.slice(); }
  function shell(cfg) { rec.cfg = cfg; const ctx = { level: 'core', style: 'type', mode: cfg.modes[0].id }; return { ctx, redraw() {}, retry() {} }; }
  function connect() {}
  function ready() {}
  function models(host, list) { rec.models = list; }
  function reading(host, cfg) { rec.reading = cfg; }
  function writing(host, list) { rec.writing = list; }
  function understand(host, list) {
    const items = list.map((r, n) => ({ id: 'u:' + n, kind: 'understand', lang: 'en-GB', prompt: r[0], answers: [r[1]], choices: [r[1]].concat(r[2]), explain: r[3] }));
    rec.understand = items;
    const make = id => { const x = items.find(i => i.id === id); return x ? Object.assign({}, x, { choices: x.choices.slice() }) : null; };
    return { items, make };
  }
  const listenBtn = () => null;

  /* Tables as grids of cells. spec: {rows:[{label,cells:[{id,label,value,answers}]}], itemFor(id)} */
  function grid(host, spec) {
    const cells = spec.rows.flatMap(r => r.cells);
    const state = {}; cells.forEach(c => state[c.id] = 'show');
    const inputs = {}; const msg = h('div', { role: 'status', 'aria-live': 'polite', class: 'muted gmsg' });
    const body = h('div', { class: 'tg' });
    function draw() {
      body.replaceChildren();
      spec.rows.forEach(r => {
        const row = h('div', { class: 'tg-row', role: 'group', 'aria-label': r.label });
        row.append(h('div', { class: 'rh', text: r.label }));
        const wrap = h('div', { class: 'tg-cells' });
        r.cells.forEach(c => {
          const st = state[c.id];
          if (st === 'input') {
            const inp = h('input', { class: 'inp', type: 'text', lang: 'it', id: 'c-' + c.id.replace(/\W/g, '_'), autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', enterkeyhint: 'done', value: (inputs[c.id] && inputs[c.id].value) || '' });
            inp.addEventListener('keydown', ev => { if (ev.key === 'Enter' && !ev.isComposing) { ev.preventDefault(); check(); } });
            inputs[c.id] = inp;
            wrap.append(h('div', { class: 'tc' }, h('label', { class: 'tl', for: inp.id }, c.label), inp));
          } else {
            const cls = 'tc' + (st === 'ok' ? ' ok' : st && st.bad ? ' bad' : '');
            const kids = [h('span', { class: 'tl', text: c.label }), h('span', { class: 'tv', lang: 'it', text: c.value })];
            if (st === 'ok') kids.push(h('span', { class: 'tm', text: 'correct' }));
            if (st && st.bad) kids.push(h('span', { class: 'tm', text: st.given ? 'you wrote: ' + st.given : 'not answered' }));
            wrap.append(h('div', { class: cls }, kids));
          }
        });
        row.append(wrap); body.append(row);
      });
    }
    function hide(ids) { ids.forEach(id => { state[id] = 'input'; delete inputs[id]; }); draw(); msg.textContent = ids.length + ' cells hidden. Fill them in, then press Check or Enter.'; const f = body.querySelector('input'); if (f) f.focus(); }
    function showAll() { cells.forEach(c => state[c.id] = 'show'); draw(); msg.textContent = ''; }
    function check() {
      const ids = Object.keys(state).filter(id => state[id] === 'input');
      if (!ids.length) { msg.textContent = 'Press Hide first, then fill in the cells.'; return; }
      let good = 0;
      ids.forEach(id => {
        const c = cells.find(x => x.id === id); const given = inputs[id].value.trim();
        const j = given ? judge(given, c.answers || [c.value]) : { ok: false };
        const it = spec.itemFor(id); if (it) report(it, given, j.ok);
        if (j.ok) { good++; state[id] = 'ok'; } else state[id] = { bad: true, given };
      });
      draw(); msg.textContent = good + ' of ' + ids.length + ' correct.' + (good < ids.length ? ' The correct forms are shown in the cells marked in red.' : ' Well done.'); msg.scrollIntoView({ block: 'nearest' });
    }
    const bar = h('div', { class: 'row', style: 'margin-bottom:1rem' },
      h('button', { type: 'button', class: 'btn primary', onclick: () => hide(sample(cells, Math.max(1, Math.round(cells.length / 2))).map(c => c.id)) }, 'Hide half'),
      h('button', { type: 'button', class: 'btn', onclick: () => hide(cells.map(c => c.id)) }, 'Hide all'),
      h('button', { type: 'button', class: 'btn', onclick: check }, 'Check'),
      h('button', { type: 'button', class: 'btn', onclick: showAll }, 'Show all'));
    host.append(bar, msg, body); draw();
  }

  /* Data-driven page. cfg: {items:[{id,lvl,type:'id'|'mk',grp,prompt,gloss,answers,choices|wrong,explain,say,accentNote}],
     tables:[{id,label,rows:[{label,cells:[{id,label,value,answers,prompt,gloss,explain,accentNote}]}]}], groups:[[key,label]]}
     type 'id' is choose-only (needs choices); type 'mk' can be typed or chosen (wrong gives the distractors). */
  function bank(cfg) {
    const byId = {};
    cfg.items.forEach(i => { byId[i.id] = i; });
    if (cfg.understand) understand(null, cfg.understand).items.forEach(i => { byId[i.id] = Object.assign({ type: 'id' }, i); });
    (cfg.tables || []).forEach(t => t.rows.forEach(r => r.cells.forEach(c => {
      byId[c.id] = { id: c.id, kind: 'table', prompt: c.prompt || (r.label + ': ' + c.label), gloss: c.gloss, answers: c.answers || [c.value], explain: c.explain || '', accentNote: c.accentNote };
    })));
    const make = id => {
      const s = byId[id]; if (!s) return null;
      const it = { id: s.id, kind: s.kind || s.type, lang: s.lang, prompt: s.prompt, gloss: s.gloss, answers: s.answers, explain: s.explain, say: s.say, accentNote: s.accentNote };
      if (s.type === 'id') it.choices = s.choices.slice();
      else if (s.wrong && s.wrong.length) it.opts = () => [s.answers[0]].concat(sample(s.wrong, Math.min(3, s.wrong.length)));
      return it;
    };
    const lv = (l, a) => a.filter(i => l === 'extended' || i.lvl !== 'e');
    const state = { grp: 'all', tbl: cfg.tables && cfg.tables.length ? cfg.tables[0].id : null };
    const modes = [];
    if (cfg.items.some(i => i.type === 'id')) modes.push({ id: 'identify', label: 'Identify', style: false, render(stage, ctx) {
      const pool = lv(ctx.level, cfg.items.filter(i => i.type === 'id'));
      quiz(stage, { ids: sample(pool, 10).map(i => i.id), make, mode: 'choice', onNew: () => sh.redraw() }); } });
    if (cfg.items.some(i => i.type === 'mk')) modes.push({ id: 'make', label: cfg.makeLabel || 'Make the form', style: true, render(stage, ctx) {
      const q = h('div'), all = cfg.items.filter(i => i.type === 'mk');
      const start = () => { const pool = lv(ctx.level, all).filter(i => state.grp === 'all' || i.grp === state.grp); quiz(q, { ids: sample(pool, 10).map(i => i.id), make, mode: ctx.style, onNew: start }); };
      if (cfg.groups && cfg.groups.length) stage.append(h('div', { style: 'margin-bottom:1rem' }, seg('Focus', 'focus', [['all', 'Mixed']].concat(cfg.groups), state.grp, v => { state.grp = v; start(); })));
      stage.append(q); start(); } });
    if (cfg.tables && cfg.tables.length) modes.push({ id: 'tables', label: 'Tables', style: false, render(stage, ctx) {
      const g = h('div'), draw = () => { g.replaceChildren(); const t = cfg.tables.find(x => x.id === state.tbl); grid(g, { rows: t.rows.map(r => ({ label: r.label, cells: r.cells.filter(c => ctx.level === 'extended' || c.lvl !== 'e') })).filter(r => r.cells.length), itemFor: make }); };
      if (cfg.tables.length > 1) stage.append(h('div', { style: 'margin-bottom:.5rem' }, seg('Table', 'tbl', cfg.tables.map(t => [t.id, t.label]), state.tbl, v => { state.tbl = v; draw(); })));
      stage.append(g); draw(); } });
    const sh = shell({ controls: null, stage: null, modes, make });
    connect(sh);
    return sh;
  }


  // Sentence bank: each row is [group, level, sentence with one ___, cue, English, right (alternatives with /), wrongs (separated by |), explanation]
  function sbank(cfg) {
    const items = [];
    cfg.lines.forEach((r, n) => {
      const answers = r[5].split('/'), wrong = r[6].split('|').filter(x => x && !answers.includes(x));
      const base = { lvl: r[1] === 'c' ? 'c' : 'e', grp: r[0], gloss: r[4], explain: r[7], say: r[2].replace('___', answers[0]) };
      if (/[àèéìòù]/.test(answers[0])) base.accentNote = 'Do not forget the written accent.';
      items.push(Object.assign({ id: 'm' + n, type: 'mk', prompt: r[2] + (r[3] ? '  ' + r[3] : ''), answers, wrong }, base));
      items.push(Object.assign({ id: 'c' + n, type: 'id', prompt: 'Choose the correct form: ' + r[2], answers: [answers[0]], choices: [answers[0]].concat(wrong.slice(0, 3)) }, base));
    });
    (cfg.extra || []).forEach(x => items.push(x));
    return bank(Object.assign({}, cfg, { items }));
  }


  /* Load a topic once and keep what it recorded. */
  const cache = {};
  function topic(id) {
    if (cache[id]) return cache[id];
    const def = TOPICS[id];
    rec = { segs: {}, ids: [] };
    const extra = def.run(QE, { getElementById: () => h('div') });
    const t = Object.assign({ id, def, extra }, rec); rec = null;
    t.byU = {}; (t.understand || []).forEach(i => { t.byU[i.id] = i; });
    t.make = qid => { const it = t.cfg.make(qid); return it && it.answers ? it : null; };
    return (cache[id] = t);
  }

  /* Ask a topic for up to n question ids. mode: 'make' or 'identify'; focus: a focus key of that topic; only: RegExp the id must match. */
  function draw(id, n, o) {
    const t = topic(id), out = new Set(), m = t.cfg.modes.find(x => x.id === (o.mode || 'make'));
    if (!m) return [];
    for (let tries = 0; tries < 12 && out.size < n; tries++) {
      rec = { segs: {}, ids: [] };
      m.render(h('div'), { level: o.level || 'core', style: 'type', mode: m.id });
      if (o.focus && rec.segs.focus) rec.segs.focus(o.focus);
      rec.ids.forEach(q => { if (!o.only || o.only.test(q)) out.add(q); });
      rec = null;
    }
    return shuffle([...out]).slice(0, n);
  }

  /* Draw the topic's tables (with the hide and check tools) into host. */
  function tables(id, host, level) {
    const m = topic(id).cfg.modes.find(x => x.id === 'tables'); if (!m) return false;
    m.render(host, { level: level || 'core', style: 'type', mode: 'tables' }); return true;
  }

  return { h, shuffle, sample, norm, strip, judge, seg, quiz, grid, shell, connect, ready, bank, sbank, understand, models, reading, writing, listenBtn, arrange, topic, draw, tables, S, onReport: null };
})();
