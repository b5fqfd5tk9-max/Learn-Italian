/* Comprehension: finds the questions for a conversation or a longer text, and marks the typed answers.
   The app always marks these itself. Keys for reviews: c:<text>:<list><row>, list q (first questions), e (ear) or l (looking closer). */
const Comp = (function () {
  const LISTS = { q: 'questions', e: 'ear', l: 'close' };
  function piece(id) {
    const s = SITUATIONS.find(x => x.id === id); if (s) return { id, title: s.title, lines: s.lines, questions: s.questions.map(q => ['mc', null, q[0], q[1], q[2], q[3]]), ear: COMP[id].ear, close: COMP[id].close, voice: l => Speech.voiceOf(l[0]) };
    const t = STORIES.find(x => x.id === id); return t ? { id, title: t.title, lines: t.lines, questions: [], ear: t.ear, close: t.close, story: t, voice: l => l[0] ? Speech.voiceOf(l[0]) : t.v } : null;
  }
  const range = (p, at) => at === null ? [0, p.lines.length - 1] : Array.isArray(at) ? at : [at, at];
  const LETTER = "a-z\u00e0\u00e8\u00e9\u00ec\u00f2\u00f9", gapped = (line, w) => { const t = Speech.plain(line), m = t.match(new RegExp('(^|[^' + LETTER + '])' + w + '(?![' + LETTER + '])', 'i')); return m ? t.slice(0, m.index + m[1].length) + '_____' + t.slice(m.index + m[0].length) : ''; };
  const TF = { T: 'True', F: 'False', N: 'Not mentioned' };
  /* One question, ready for the screen. */
  function question(key) {
    const [, id, k] = key.split(':'), p = piece(id), r = p && LISTS[k[0]] && p[LISTS[k[0]]][+k.slice(1)]; if (!r) return null;
    const [kind, at] = r, q = { key, p, kind, at: range(p, at), all: at === null, close: k[0] === 'l' };
    if (kind === 'tf') return Object.assign(q, { prompt: r[2], ans: [TF[r[3]]], choices: Object.values(TF), fixed: true, note: r[4], lang: 'en-GB' });
    if (kind === 'mc' || kind === 'mi') return Object.assign(q, { prompt: r[2], ans: [r[3]], choices: [r[3]].concat(r[4]), note: r[5], topic: r[6], lang: kind === 'mi' ? 'it' : 'en-GB', itq: kind === 'mi' });
    if (kind === 'gap') return Object.assign(q, { prompt: 'Which word is missing?', gap: gapped(p.lines[at][1], r[2]), ans: [r[2]], note: r[3] });
    if (kind === 'it') return Object.assign(q, { prompt: r[2], ans: [r[3]], keys: r[4], note: r[5], itq: true });
    return Object.assign(q, { prompt: r[2], ans: r[3], note: r[4], topic: r[5] });
  }
  const keys = (id, close) => { const p = piece(id); return (close ? ['l'] : ['q', 'e']).flatMap(k => p[LISTS[k]].map((_, i) => 'c:' + id + ':' + k + i)); };
  const tidy = t => QE.norm(t).replace(/[^\p{L}\p{M}\d']+/gu, ' ').replace(/\s+/g, ' ').trim();
  /* 'ok', 'near' (only an accent) or 'no'. A short answer is right when it holds every key point, whatever else it says. */
  function mark(q, given, spoken) {
    const all = [given].concat(Heard.words(given)).map(tidy);
    if (q.keys) return all.some(t => q.keys.every(k => new RegExp("(^|[^a-z0-9])(" + k + ")(?![a-z0-9])").test(QE.strip(t)))) ? 'ok' : 'no';
    const want = q.ans.map(tidy); if (all.some(t => want.includes(t)) || (spoken && Heard.fits(given, q.ans))) return 'ok';
    return all.some(t => want.some(w => QE.strip(w) === QE.strip(t))) ? 'near' : 'no';
  }
  return { piece, question, keys, mark };
})();
