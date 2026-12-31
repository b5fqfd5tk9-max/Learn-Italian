/* Lessons in small pages, and explanations that cannot be misread. The same file in the Italian and the Polish app: what differs is in Explain
   (`knows`: is this a word of the language?), in the grammar terms and in content/lessons.js, which this file reads (its format is explained there). */
function readLessons(src) {
  const L = {}; let step = null, page = null, table = false;
  src.split('\n').forEach(l => {
    l = l.trim(); const cells = () => l.slice(1).replace(/\|$/, '').split('|').map(x => x.trim());
    if (!l) { table = false; return; }
    if (l.startsWith('# ')) { step = L[l.slice(2).trim()] = []; page = null; }
    else if (l.startsWith('== ')) step.push(page = { t: l.slice(3).trim(), body: [], ask: [] });
    else if (l.startsWith('? ')) { const c = ('|' + l.slice(2)).slice(1).split('|').map(x => x.trim()); page.ask.push({ q: c[0], right: c[1], wrong: c.slice(2, -1), why: c[c.length - 1] }); }
    else if (l[0] === '|') { if (table) table.rows.push(cells()); else page.body.push(table = { rows: [cells()] }); return; }
    else page.body.push({ p: l });
    table = false;
  });
  /* The first row is a heading, unless the table is a plain list of pairs: "me", *mi*. */
  Object.values(L).forEach(ps => ps.forEach(p => p.body.forEach(b => { if (b.rows && !/^(\*|(with me|a man|to me|future|has been sold)$)/.test(b.rows[0][0])) b.head = b.rows.shift(); })));
  return L;
}

const Lesson = (function () {
  const LANG = document.documentElement.dataset.learn || 'pl', h = (...a) => QE.h(...a), word = t => h('i', { lang: LANG, text: t });
  /* An ending such as -a stays on one line. */
  const whole = s => String(s).replace(/(^|[\s("])-(?=\S)/g, '$1\u2011');

  /* ---------- text with *foreign words* marked ---------- */
  function rich(s) { const out = h('span'); String(s).split(/(\*[^*]+\*)/).forEach(p => { if (p) out.append(p[0] === '*' && p.length > 2 ? word(whole(p.slice(1, -1))) : whole(p)); }); return out; }
  const plain = s => String(s).replace(/\*/g, '');

  /* ---------- the proper terms, in colour ---------- */
  /* The notes of js/why.js and js/explain.js say who a form is for with its pronoun, [io] form. Shown to the learner it is the first person singular (io). */
  const NTH = ['first person singular', 'second person singular', 'third person singular', 'first person plural', 'second person plural', 'third person plural'];
  const WHO = {}; ['io|ja', 'tu|ty', 'lui / lei|on / ona', 'noi|my', 'voi|wy', 'loro|oni / one'].forEach((l, i) => l.split('|').forEach(w => { WHO[w] = '[' + NTH[i] + '] ({' + w + '})'; })); WHO.Lei = 'formal [' + NTH[2] + '] ({Lei})';
  Object.keys(WHO).filter(w => w !== 'Lei').forEach(w => { WHO[w[0].toUpperCase() + w.slice(1)] = WHO[w].replace(/[a-z]/, c => c.toUpperCase()); });   // at the start of a note
  const who = '(?:' + Object.keys(WHO).join('|') + ')', each = s => s.replace(/[[\]]/g, '').split(/(, | or )/).map(w => WHO[w] || w).join('');
  const PROPER = [[new RegExp('\\[(' + who + ')\\] \\[command\\]|\\[(' + who + ') command\\]', 'g'), (m, a, b) => WHO[a || b] + ' of the [imperative]'], [/\[command\]/g, () => '[imperative]'], [new RegExp('(\\[' + who + '(?:, ' + who + ')*(?: or ' + who + ')?\\](?: or \\[' + who + '\\])*) form\\b', 'g'), (m, a) => each(a)]];
  /* The same in plain sentences: the tu form, the negative tu imperative. */
  const PLAIN = [[new RegExp('\\b([Tt]he) (lui / lei / Lei|' + who + ') form\\b', 'g'), (m, t, w) => t + ' ' + (WHO[w] || '[' + NTH[2] + '] ({' + w + '})').replace(/[[\]]/g, '')], [new RegExp('\\b([Tt]he|affirmative|short) ((?:negative |affirmative |short )?)(' + who + ') imperative\\b(?! ending)', 'g'), (m, t, n, w) => t + ' ' + n + (w === 'Lei' ? 'formal imperative ({Lei})' : 'imperative of the ' + WHO[w].replace(/[[\]]/g, ''))]];
  const proper = s => PROPER.reduce((t, x) => t.replace(x[0], x[1]), String(s));
  /* Colours every grammar term inside el, except in foreign words and links. With link, the first mention of a term that has a page of its own opens it. */
  const GT = new RegExp('\\b(' + ['(?:first|second|third)(?: and (?:first|second|third))? persons? (?:singular|plural)', '(?:first|second|third) persons?(?: of the (?:singular|plural))?', '(?:in)?direct objects?(?: pronouns?)?', '(?:subject|object|reflexive|relative|stressed) pronouns?', '(?:in)?definite articles?', '(?:past |present |imperfect |pluperfect )?(?:subjunctive|participles?|conditional)', '(?:present |future )?(?:perfect tense|tense)', '(?:formal |informal |negative )?imperatives?',
    'passato (?:prossimo|remoto)', 'imperfect', 'pluperfect', 'future perfect', 'present indicative', 'indicative', 'infinitives?', 'gerunds?', 'auxiliar(?:y|ies)', 'conjugations?', 'finite', 'nominative', 'accusative', 'instrumental', 'genitive', 'vocative', 'dative', 'locative', 'masculine', 'feminine', 'neuter', 'singular', 'plural', 'animate', 'inanimate', 'adjectives?', 'adverbs?', 'prepositions?', 'conjunctions?', 'possessives?', 'demonstratives?', 'comparative', '(?:absolute )?superlative', 'cardinal numbers?', 'ordinal(?: numbers?)?', 'reflexive', 'impersonal', 'passive', 'agent', 'subjects?', 'cases?'].join('|') + ')\\b', 'gi');
  function tint(el, link) {
    const used = new Set(), walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), all = []; while (walk.nextNode()) all.push(walk.currentNode);
    all.forEach(n => { const up = n.parentElement; if (up && up.closest('i, button, a, .gt, .term, [lang]:not(html):not([lang^="en"])')) return; const t = n.nodeValue; GT.lastIndex = 0; if (!GT.test(t)) return; GT.lastIndex = 0;
      const out = document.createDocumentFragment(); let at = 0; t.replace(GT, (m, x, i) => { out.append(t.slice(at, i)); at = i + m.length; const id = link && (Words.find(m) || Words.find(m.replace(/s$/, ''))); if (id && !used.has(id)) { used.add(id); out.append(Words.link(id, m)); } else out.append(h('b', { class: 'gt', text: m })); }); out.append(t.slice(at)); n.replaceWith(out); });
    return el;
  }

  /* ---------- explanations ---------- */
  /* An explanation is a plain English sentence with words of the language in it. They are found and marked, so that Italian a or Polish to is never read as
     English. {x} in the text marks a word by hand, [x] a grammar term. Words that are also English are marked only where English could not have them. */
  const SAME = { it: /^(a|in|so|do|no|on|me|come|male|fine|care|due|one|i|are|per|pure|dove|data|base|mode|date|use|fare|vie|ore|sale|sole|pace|note|fame|dire|mare|more|rare|case|here|were|ago|time|like|have|state|alternative|decide|brave|camera|she|he|is|or|as|an|and|but|the)$/, pl: /^(a|to|on|o|i|w|z|one|my|no|go|do|ten|dam|pan|list|but|dam|most|lay|the|and|or|is|are|as|an|for|with|that|this|these|by|all|me|we|us|be|at|it|in|of|so)$/ }[LANG];
  const LOAN = /^(hotel|student|film|sport|cinema|pizza|bar|pasta|radio|problem|park|bank|telefon|menu|taxi|video|foto|computer|weekend|idea|area|opera|villa|studio|zero|euro|plus|normal|final|hobby|tenor|sweter|bus|internet|e-mail|euro|festival|jazz|dessert)$/;
  const NEXT = { it: { a: /^\s*[+,.;:)]|^ (before|for the person|for the|for both|shows|forms|becomes|and|or|with the|is said|at the)\b/, in: /^\s*[+,)]|^ forms\b|^\.$/, so: /^\.( |$)/, do: /^\.( |$)/, care: /^[.,]/, come: /^( stai|[.:,]| means|$)/, male: /^([.,]| is)/, fine: /^[.,]/, due: /./, per: /./, me: /^( before| lo| la| li| le| ne|, te|[.,)]| \+)/, dove: /./, ore: /./, dire: /./, fare: /./, mare: /./, sole: /./, pure: /^[.,]/, date: /^[.,]/, case: /^[.,]/, sale: /^[.,]/, state: /^\./, camera: /./ },
    pl: { to: /^( jest| nie| są|[,.;:])/, on: /^[,.;)]/, i: /^( is| softens|[,.;)]| before| after| and)/, o: /^[,.;:)]|^ (is|and|or|to)\b/, w: /^[,.;:)]|^ (is|and|or|takes|before)\b/, z: /^[,.;:)]|^ (is|and|or|takes|before|becomes)\b/, a: /^[,.;:)]|^ (is|and|or|becomes|before|changes)\b/, go: /^[,.;)]/, my: /^[,.;)]/, pan: /./, ten: /^[,.;)]|^ (is|and|or|for|goes|with)\b/ } }[LANG];
  const FIRST = { it: { me: /("|\bto |\bof |\bfor |\bis )$/, come: /\bto $/, a: /("|\bis |\bbe )$/, do: /\bto $/, dire: /\b(a|in) $/, camera: /\bA $/ }, pl: { pan: /$^/ } }[LANG];   // and not after these
  const known = {}, knows = w => { const k = w.toLowerCase(); return k in known ? known[k] : (known[k] = !!Explain.knows(k)); };
  function foreign(w, before, after) {
    const k = w.toLowerCase(), el = k.match(/^(.*?)['\u2019](.*)$/); if (el) return !/^(s|t|clock|re|ve|ll|d|m|)$/.test(el[2]) ? knows(el[2]) : !el[2] && /^(l|un|d|c|dell|all|nell|sull|dall|quell|bell|s|di|fa|da|va|sta|po|sant|buon|nessun)$/.test(el[1]);
    if (/[-\u2011]$/.test(before) && /(^|[\s("+/])[-\u2011]$/.test(before)) return true;   // an ending: -iamo
    if (/^-($|[\s,.;:)])/.test(after) && !/^-\w/.test(after)) return true;   // a stem: parl-
    if (LOAN.test(k)) return /^ (is|has|does|ends|begins|goes)\b/.test(after) || /: $/.test(before);
    if (SAME.test(k)) { const n = NEXT[k], f = FIRST[k]; return (w === k || /^ (means|is|takes|becomes)\b/.test(after)) && !!n && n.test(after) && !(f && f.test(before)); }
    return knows(k);
  }
  let names = null;
  const terms = () => names || (names = new RegExp('\\b(' + Object.values(TERMS).flatMap(t => [t.name].concat(t.also || [])).filter(n => n.length > 5 && /^[A-Za-z ]+$/.test(n)).sort((a, b) => b.length - a.length).join('|') + ')\\b', 'i'));
  /* bare: no links, for a place where a press must not open anything. */
  function note(s, bare) { const out = marks(PLAIN.reduce((t, x) => t.replace(x[0], x[1]), String(s)), bare); return bare ? out : tint(out); }
  function marks(s, bare) {
    const out = h('span'), used = new Set();
    const english = t => { while (t) { const m = !bare && t.match(terms()), id = m && Words.find(m[0]); if (!m) { out.append(t); return; } const a = m.index; out.append(t.slice(0, a)); if (id && !used.has(id)) { used.add(id); out.append(Words.explain('[' + m[0] + ']')); } else out.append(m[0]); t = t.slice(a + m[0].length); } };
    let skip = false;
    const run = t => {   // plain text: neighbouring words of the language are marked together
      const bits = t.split(/([A-Za-z\u00c0-\u017e]+(?:['\u2019][A-Za-z\u00c0-\u017e]*)?)/); let en = '', it = '', pos = 0;
      const flush = () => { if (en) english(whole(en)); en = ''; };
      bits.forEach((b, i) => { const at = pos; pos += b.length; if (!b) return;
        const yes = i % 2 && foreign(b, t.slice(0, at), t.slice(pos));
        if (yes) { let pre = ''; const m = en.match(/(^|[\s("+/])([-\u2011])$/); if (m && !it) { pre = '\u2011'; en = en.slice(0, -1); } if (it && /^[ ]$/.test(en) ) { it += en + b; en = ''; } else { if (it) { const e = en; en = ''; out.append(word(it)); en = e; } flush(); it = pre + b; } if (t[pos] === '-' && !/\w/.test(t[pos + 1] || '')) it += '\u2011', skip = true; }
        else { if (it) { if (/^ $/.test(b)) { en += b; return; } out.append(word(it)); it = ''; } en += skip && b[0] === '-' ? b.slice(1) : b; skip = false; } });
      if (it) out.append(word(it)); flush();
    };
    String(s).split(/(\{[^}]*\}|\[[^\]]*\]|"[^"]*")/).forEach(p => {
      if (!p) return; const x = p.slice(1, -1);
      if (p[0] === '{') out.append(word(whole(x))); else if (p[0] === '[') out.append(bare ? x : Words.explain(p));
      else if (p[0] === '"') { const ws = x.match(/[A-Za-z\u00c0-\u017e]+/g) || []; if (ws.length && ws.every(w => knows(w)) && ws.some(w => !SAME.test(w.toLowerCase()) && !LOAN.test(w.toLowerCase()))) out.append('\u201c', word(x), '\u201d'); else out.append('\u201c' + x + '\u201d'); }
      else run(p);
    });
    return out;
  }

  /* ---------- the pages of a step ---------- */
  const of = key => LESSONS[key] || [];
  const body = p => [...tint(h('div', {}, p.body.map(b => b.p ? h('p', {}, rich(b.p)) : h('div', { class: 'nt' }, h('table', {}, b.head ? h('thead', {}, h('tr', {}, b.head.map(x => h('th', { scope: 'col' }, rich(x))))) : null, h('tbody', {}, b.rows.map(r => h('tr', {}, r.map(x => h('td', {}, rich(x)))))))))), true).children];
  /* The questions of a page, in the shape that the session asks. */
  const asks = p => p.ask.map(a => ({ prompt: plain(a.q), rich: a.q, answers: [plain(a.right)], choices: [a.right].concat(a.wrong).map(plain), explain: a.why, stars: true, kind: 'understand', lang: tongue([a.right].concat(a.wrong)) }));
  const tongue = l => l.every(x => (plain(x).match(/[A-Za-z\u00c0-\u017e]+/g) || ['.']).every(w => w !== '.' && knows(w))) ? LANG : 'en-GB';
  const words = s => new Set((String(s).toLowerCase().match(/[a-z\u00c0-\u017e]+/g) || []).filter(w => w.length > 1));
  /* The page that has most to do with a question: the words of its answer count most. */
  function best(keys, answer, about) {
    const a = words(answer), b = words(about); let top = null;
    keys.forEach(key => of(key).forEach((p, i) => { const t = words(p.t + ' ' + p.body.map(x => x.p || (x.head || []).concat(...x.rows).join(' ')).join(' ') + ' ' + p.ask.map(q => q.q + ' ' + q.right + ' ' + q.why).join(' ')); let n = 0; a.forEach(w => { if (t.has(w)) n += 4; }); b.forEach(w => { if (t.has(w)) n += w.length > 3 ? 1 : 0.3; }); if (!top || n > top.n) top = { key, i, n }; }));
    return top;
  }
  /* All the pages of a step, one under another as folds: the page numbered `open` is open. */
  const folds = (key, open) => of(key).map((p, i) => { const d = h('details', { class: 'fold' }, h('summary', { text: p.t }), h('div', { class: 'notes' }, body(p))); d.open = i === open; return d; });
  return { of, body, asks, best, folds, rich, note, plain, tint, proper, NTH };
})();
