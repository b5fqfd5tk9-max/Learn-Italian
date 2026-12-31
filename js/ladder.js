/* From meeting a phrase to writing it, in stages: choose its meaning, choose its missing word, put its words in order, and only then type it. The same file
   in the Italian and the Polish app: Explain.others gives the wrong choices, because they depend on the language. */
const Ladder = (function () {
  const flat = t => QE.norm(t).replace(/[.,;:!?\u00bf\u00a1"\u201c\u201d]/g, ' ').replace(/\s+/g, ' ').trim();
  /* 0 the missing word, 1 the words in order, 2 typed. c: the saved card, if any. */
  const stage = c => !c ? 0 : Math.min(2, c.b);

  const dull = r => (r.it === 'favore' ? 2 : 0) + (r.k === 'a' ? 1 : 0);   // asked only if there is nothing better
  /* The phrase with one word missing, and four words to choose from. met(word): has the learner met it? null if no word of it can be asked. */
  function gap(ans, en, met) {
    const text = Speech.plain(ans[0]), good = ans.map(flat), rows = Explain.parse(text).filter(r => /^[nva]$/.test(r.k) && !/\s/.test(r.it) && r.it.length > 2);
    const all = QE.shuffle(rows).sort((a, b) => dull(a) - dull(b)).map(r => {
      const at = text.search(new RegExp('(^|[^A-Za-z\u00c0-\u017e])' + r.it + '(?![A-Za-z\u00c0-\u017e])')); if (at < 0) return null;
      const i = text.indexOf(r.it, at), low = i === 0 && r.it[0] !== r.it[0].toLowerCase(), put = w => text.slice(0, i) + w + text.slice(i + r.it.length);
      const wrong = [...new Set(Explain.others(r, met).map(w => low ? w[0].toUpperCase() + w.slice(1) : w))].filter(w => flat(w) !== flat(r.it) && !good.includes(flat(put(w)))).slice(0, 3);
      return wrong.length === 3 ? { prompt: put('___'), gloss: en, answers: [r.it], choices: [r.it].concat(wrong), say: text, kind: 'phrase' } : null;
    }).filter(Boolean);
    return all[0] || null;
  }
  /* What a phrase means, or which phrase says it: the wrong choices are other phrases of the same conversation. pool: [phrase, English]. */
  function choose(p, pool, toEnglish) {
    const a = toEnglish ? 1 : 0, others = QE.shuffle(pool.filter(x => flat(x[1]) !== flat(p[1]) && flat(x[0]) !== flat(p[0]))).sort((x, y) => Math.abs(x[a].length - p[a].length) - Math.abs(y[a].length - p[a].length)).slice(0, 6), w = [...new Set(QE.shuffle(others).map(x => x[a]))].slice(0, 3);
    return toEnglish ? { prompt: p[0], answers: [p[1]], choices: [p[1]].concat(w), lang: 'en-GB', plang: document.documentElement.dataset.learn, kind: 'meaning', say: p[0] } : { prompt: p[1], answers: [p[0]], choices: [p[0]].concat(w), kind: 'word', say: p[0] };
  }
  /* The words of a phrase to put in order, with one or two that do not belong. */
  function tiles(text, met) {
    const raw = Speech.plain(text).split(/\s+/), words = raw.map(w => w.replace(/^[^A-Za-z\u00c0-\u017e0-9]+|[^A-Za-z\u00c0-\u017e0-9'\u2019]+$/g, '')); const rows = Explain.parse(Speech.plain(text));
    /* No capital at the start of a sentence, or it would show the first word. */
    words.forEach((w, i) => { if (!w || (i && !/[.!?]["\u201d]?$/.test(raw[i - 1])) || /^\p{Lu}(\p{Lu}|$)/u.test(w)) return; const low = w[0].toLowerCase() + w.slice(1); if (Explain.knows(low) && !rows.some(r => r.it.split(' ').includes(w) && (r.en === 'a name' || /^\p{Lu}/u.test(r.lem || '')))) words[i] = low; });
    const have = words.map(flat), extra = []; QE.shuffle(rows.filter(r => /^[nva]$/.test(r.k) && !/\s/.test(r.it))).forEach(r => { const w = Explain.others(r, met).find(x => !have.includes(flat(x)) && !extra.map(flat).includes(flat(x))); if (w && extra.length < (words.length > 4 ? 2 : 1)) extra.push(w); });
    return { words: words.filter(Boolean), extra, all: QE.shuffle(words.filter(Boolean).concat(extra)) };
  }
  /* The tiles themselves. They write into `inp`, so that an answer is checked in the same way as a typed one. */
  function board(inp, T) {
    const h = QE.h, LANG = document.documentElement.dataset.learn, line = h('div', { class: 'built', role: 'group', 'aria-label': 'Your sentence', lang: LANG }), bank = h('div', { class: 'bank', role: 'group', 'aria-label': 'Words to use', lang: LANG }), out = [];
    const empty = h('span', { class: 'meta', lang: 'en-GB', text: 'Tap the words in order.' });
    const draw = () => { line.replaceChildren(...(out.length ? out.map(t => h('button', { type: 'button', class: 'tile', 'aria-label': t.w + ', take it back', onclick: () => { out.splice(out.indexOf(t), 1); t.b.disabled = false; draw(); t.b.focus({ preventScroll: true }); } }, t.w)) : [empty])); inp.value = out.map(t => t.w).join(' '); };
    T.all.forEach(w => { const t = { w }; t.b = h('button', { type: 'button', class: 'tile', onclick: () => { if (box.over) return; t.b.disabled = true; out.push(t); draw(); const next = bank.querySelector('.tile:not(:disabled)'); if (next) next.focus({ preventScroll: true }); } }, w); bank.append(t.b); });
    const box = h('div', { class: 'tiles' }, line, bank); draw(); box.stop = () => { box.over = true; box.querySelectorAll('.tile').forEach(b => { b.disabled = true; }); bank.remove(); };
    return box;
  }
  return { stage, gap, choose, tiles, board, flat };
})();
