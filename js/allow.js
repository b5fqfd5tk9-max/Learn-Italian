/* What else is right. The question lists the bare answer; this also accepts a fuller one that is just as good:
   a subject pronoun that fits (lui compra), the words around a gap (in macchina), the whole phrase (la casa), or the indefinite article of a noun.
   A pronoun of the wrong person, or a wrong word in the phrase, is still wrong. */
const Allow = (function () {
  const tidy = s => QE.norm(s).replace(/[.,;:!?"\u201c\u201d\u00ab\u00bb]/g, ' ').replace(/'/g, "' ").replace(/\s+/g, ' ').trim(), W = s => tidy(s).split(' ').filter(Boolean), same = x => x;
  const PRON = ['io', 'tu', 'lui', 'lei', 'noi', 'voi', 'loro'];
  /* The persons a question asks for: "lui / lei / Lei + comprare", "che noi + capire", "(io, avere)". */
  function asked(it) {
    const p = it.prompt || '', m = p.match(/^(?:che )?((?:io|tu|lui|lei|noi|voi|loro)(?: \/ (?:lui|lei))*)(?: \([^)]*\))? \+ /i) || p.match(/\((io|tu|lui|lei|noi|voi|loro)(?:, [^)]*)?\)\s*$/i);
    return m ? [...new Set(m[1].toLowerCase().split(' / '))] : [];
  }
  /* The answer without its pronoun. wrong: a pronoun that the question did not ask for. */
  function core(it, given) {
    const who = asked(it), g = String(given).trim(); if (!who.length) return { word: g };
    const m = g.match(/^(che\s+)?(io|tu|lui|lei|noi|voi|loro)\s+(.+)$/i); if (!m || (m[1] && !/^che /i.test(it.prompt))) return { word: g };
    return who.includes(m[2].toLowerCase()) ? { word: m[3] } : { word: m[3], wrong: m[2].toLowerCase(), who };
  }
  function gap(line, answers, given, f) {
    f = f || same; const g = W(given).map(f).join(' '), at = line.indexOf('_'); if (at < 0 || !g) return false;
    const A = W(line.slice(0, at)).map(f), B = W(line.replace(/^[^_]*_+/, '').replace(/\s+\([^)]*\)\s*$/, '')).map(f);
    return answers.some(a => { const M = W(a).map(f); for (let i = 0; i <= A.length; i++) for (let j = 0; j <= B.length; j++) if (A.slice(i).concat(M, B.slice(0, j)).join(' ') === g) return true; return false; });
  }
  function noun(it, g, f) {   // un libro for il libro
    const m = String(it.id || '').match(/^ei:(\d+)$/), e = m && Why.data().V.ENTRIES[+m[1]]; if (!e || !/^[mf]$/.test(e.code)) return false;
    const w = QE.norm(e.it), v = /^[aeiou\u00e0\u00e8\u00e9\u00ec\u00f2\u00f9h]/.test(w), a = e.code === 'f' ? (v ? "un' " : 'una ') : /^(z|x|gn|ps|pn|y|s[^aeiou])/.test(w) ? 'uno ' : 'un ';
    return W(a + w).map(f).join(' ') === g;
  }
  function fits(it, given, f) {
    f = f || same; const c = core(it, given); if (c.wrong) return false;
    const ans = it.answers.map(a => W(a).map(f).join(' ')), is = x => { const g = W(x).map(f).join(' '); return !!g && (ans.includes(g) || noun(it, g, f) || gap(it.prompt || '', it.answers, x, f) || (it.lang !== 'en-GB' && !!it.say && W(it.say).map(f).join(' ') === g && ans.some(a => (' ' + g + ' ').includes(' ' + a + ' ')))); };
    return is(c.word) || is(given);
  }
  /* A whole sentence with or without its subject pronoun: Io vado al mare, Vado al mare. */
  function sentence(given, answers) {
    const g = W(given), forms = Explain.data().forms;
    const drop = l => { if (!PRON.includes(l[0])) return null; const p = Explain.SUBJ[l[0]]; let i = 1; while (/^(non|mi|ti|si|ci|vi|lo|la|li|le|ne|gli|me|te|ce|ve|l'|c'|glie(lo|la|li|le|ne))$/.test(l[i] || '')) i++; return (forms.get(l[i]) || []).some(r => p.includes(r.p) && r.T !== 'imp') ? l.slice(1).join(' ') : null; };
    const mine = drop(g), full = g.join(' '); return answers.some(a => { const x = W(a); return mine === x.join(' ') || (drop(x) !== null && drop(x) === full); });
  }
  return { fits, core, gap, sentence, asked, strip: x => QE.strip(x) };
})();
