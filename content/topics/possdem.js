/* Possessives and demonstratives. Notes are in sections (one per heading); the function holds the exercise data and is run by js/engine.js. */
TOPICS['possdem'] = {
  title: 'Possessives and demonstratives',
  desc: `Mio, tuo, suo and the others, with and without the article; questo, quello and bello.`,
  latin: `<strong>Latin comparison.</strong> The possessives correspond to Latin <i>meus, tuus, suus, noster, vester</i>. Latin <i>suus</i> referred back to the subject, whereas Italian <i lang="it">suo</i> covers both "his own" and "somebody else's", which is why it can be ambiguous. <i lang="it">Loro</i> comes from the genitive plural <i>illorum</i>, which explains why it does not change. <i lang="it">Questo</i> and <i lang="it">quello</i> developed from <i>ecce</i> with <i>iste</i> and <i>ille</i>, and the article <i lang="it">il, lo, la</i> comes from <i>ille</i> too, so <i lang="it">quello</i> behaves like the article.`,
  sections: [
    { h: `Possessive adjectives`, html: `
<ul>
<li><i lang="it">mio</i> (my), <i lang="it">tuo</i> (your, one person, informal), <i lang="it">suo</i> (his, her, its; also "your" for one person addressed as <i lang="it">Lei</i>, then often written <i lang="it">Suo</i>), <i lang="it">nostro</i> (our), <i lang="it">vostro</i> (your, several people), <i lang="it">loro</i> (their).</li>
<li>They have four forms like <i lang="it">alto</i>: <i lang="it">mio, mia, miei, mie; tuo, tua, tuoi, tue; suo, sua, suoi, sue; nostro, nostra, nostri, nostre; vostro, vostra, vostri, vostre</i>. <i lang="it">Loro</i> never changes.</li>
<li>The form agrees with the <strong>thing owned</strong>, not with the owner. <i lang="it">Suo</i> therefore means "his" or "her": <i lang="it">sua madre</i> is his mother or her mother, and <i lang="it">il suo libro</i> is his book or her book. Context decides, or <i lang="it">di lui</i> and <i lang="it">di lei</i> can be added.</li>
</ul>` },
    { h: `The article`, html: `
<ul>
<li>Italian normally puts the definite article before the possessive: <i lang="it">il mio libro, la mia casa, i miei libri, le mie case</i>. Because the possessive begins with an ordinary consonant, the article is always <i lang="it">il, la, i</i> or <i lang="it">le</i>, never <i lang="it">lo, l'</i> or <i lang="it">gli</i>: <i lang="it">il mio amico, la mia amica, i miei amici, il mio studente</i>.</li>
<li>In standard Italian the article is left out with a <strong>singular</strong> noun for a close relative: <i lang="it">mia madre, mio padre, mio fratello, mia sorella, mio zio, mia nonna, mio marito, mia figlia</i>.</li>
<li>The article stays in these cases: with a plural (<i lang="it">i miei fratelli, le mie sorelle</i>), with <i lang="it">loro</i> (<i lang="it">il loro fratello, la loro sorella</i>), and when the relative noun is changed by a suffix or an adjective (<i lang="it">la mia sorellina, la mia sorella maggiore</i>). <i lang="it">Mamma</i> and <i lang="it">papà</i> usually keep the article too (<i lang="it">la mia mamma, il mio papà</i>). Only the first three cases are practised on this page.</li>
<li>Used alone as a pronoun, the possessive takes the article (<i lang="it">il mio è qui</i>), but after <i lang="it">essere</i> it often does not (<i lang="it">questo libro è mio</i>).</li>
</ul>` },
    { h: `Questo`, html: `
<p><i lang="it">Questo, questa, questi, queste</i> (this, these) have four forms like <i lang="it">alto</i>. Before a vowel the singular may be shortened, with an apostrophe (<i lang="it">quest'anno, quest'amica</i>), but the full form is also correct. Used alone it is a pronoun: <i lang="it">questo è mio</i>.</p>` },
    { h: `Quello and bello`, html: `
<p>Before a noun, <i lang="it">quello</i> (that) and <i lang="it">bello</i> (beautiful) change exactly as the definite article does. First find the article the noun would take, then use the matching form.</p>
<ul>
<li><i lang="it">il</i>: <i lang="it">quel, bel</i> (<i lang="it">quel libro, un bel libro</i>)</li>
<li><i lang="it">lo</i>: <i lang="it">quello, bello</i> (<i lang="it">quello studente, un bello zaino</i>)</li>
<li><i lang="it">l'</i> (masculine or feminine): <i lang="it">quell', bell'</i> (<i lang="it">quell'amico, quell'amica, una bell'isola</i>)</li>
<li><i lang="it">la</i>: <i lang="it">quella, bella</i></li>
<li><i lang="it">i</i>: <i lang="it">quei, bei</i> (<i lang="it">quei libri, dei bei libri</i>)</li>
<li><i lang="it">gli</i>: <i lang="it">quegli, begli</i> (<i lang="it">quegli studenti, quegli amici</i>)</li>
<li><i lang="it">le</i>: <i lang="it">quelle, belle</i></li>
</ul>
<p><i lang="it">Quello</i> used alone as a pronoun, and <i lang="it">bello</i> after the noun or after <i lang="it">essere</i>, have only the ordinary four endings: <i lang="it">questo libro è caro, quello è economico; i libri sono belli; la casa è bella</i>. The pronoun is <i lang="it">quello, quella, quelli, quelle</i>.</p>` },
    { h: `Pronunciation`, html: `
<ul>
<li>The elided forms are said as one word with the noun: <i lang="it">quell'amico, bell'amica</i>.</li>
<li><i lang="it">Quello</i> and <i lang="it">bello</i> have a double <i lang="it">l</i>, and <i lang="it">quel</i> and <i lang="it">bel</i> have a single one. <i lang="it">Miei</i> is one syllable.</li>
</ul>` },
  ],
  run: function (QE, document) {
const { h, sample, shuffle } = QE;
const uniq = a => a.filter((x, i) => a.indexOf(x) === i);
const FLAB = ['masculine singular', 'feminine singular', 'masculine plural', 'feminine plural'];
const ARTK = ['il', 'la', 'i', 'le'];
// [possessive, English, label for the owner]
const P = [['mio', 'my', 'io'], ['tuo', 'your (tu)', 'tu'], ['suo', 'his, her', 'lui / lei'], ['nostro', 'our', 'noi'], ['vostro', 'your (voi)', 'voi'], ['loro', 'their', 'loro']];
const PF = { mio: ['mio', 'mia', 'miei', 'mie'], tuo: ['tuo', 'tua', 'tuoi', 'tue'], suo: ['suo', 'sua', 'suoi', 'sue'], nostro: ['nostro', 'nostra', 'nostri', 'nostre'], vostro: ['vostro', 'vostra', 'vostri', 'vostre'], loro: ['loro', 'loro', 'loro', 'loro'] };
// [singular, plural, gender, English, close relative (article dropped in the singular), level]
const PN = [
  ['libro', 'libri', 'm', 'book', 0, 'c'], ['casa', 'case', 'f', 'house', 0, 'c'], ['amico', 'amici', 'm', 'friend (male)', 0, 'c'], ['amica', 'amiche', 'f', 'friend (female)', 0, 'c'],
  ['zaino', 'zaini', 'm', 'rucksack', 0, 'c'], ['scuola', 'scuole', 'f', 'school', 0, 'c'], ['macchina', 'macchine', 'f', 'car', 0, 'c'], ['borsa', 'borse', 'f', 'bag', 0, 'c'],
  ['cane', 'cani', 'm', 'dog', 0, 'c'], ['telefono', 'telefoni', 'm', 'telephone', 0, 'c'], ['giornale', 'giornali', 'm', 'newspaper', 0, 'e'], ['camera', 'camere', 'f', 'room', 0, 'e'],
  ['fratello', 'fratelli', 'm', 'brother', 1, 'c'], ['sorella', 'sorelle', 'f', 'sister', 1, 'c'], ['madre', 'madri', 'f', 'mother', 1, 'c'], ['padre', 'padri', 'm', 'father', 1, 'c'],
  ['zio', 'zii', 'm', 'uncle', 1, 'c'], ['zia', 'zie', 'f', 'aunt', 1, 'c'], ['nonno', 'nonni', 'm', 'grandfather', 1, 'c'], ['nonna', 'nonne', 'f', 'grandmother', 1, 'c'],
  ['marito', 'mariti', 'm', 'husband', 1, 'c'], ['moglie', 'mogli', 'f', 'wife', 1, 'c'], ['figlio', 'figli', 'm', 'son', 1, 'c'], ['figlia', 'figlie', 'f', 'daughter', 1, 'c'],
  ['cugino', 'cugini', 'm', 'cousin (male)', 1, 'e'], ['cugina', 'cugine', 'f', 'cousin (female)', 1, 'e']
].map(a => ({ sg: a[0], pl: a[1], g: a[2], en: a[3], fam: !!a[4], lvl: a[5] }));
// nouns used with questo, quello and bello
const DN = [
  ['libro', 'libri', 'm', 'book', 'c'], ['ragazzo', 'ragazzi', 'm', 'boy', 'c'], ['ragazza', 'ragazze', 'f', 'girl', 'c'], ['casa', 'case', 'f', 'house', 'c'], ['scuola', 'scuole', 'f', 'school', 'c'],
  ['amico', 'amici', 'm', 'friend (male)', 'c'], ['amica', 'amiche', 'f', 'friend (female)', 'c'], ['albero', 'alberi', 'm', 'tree', 'c'], ['isola', 'isole', 'f', 'island', 'c'],
  ['studente', 'studenti', 'm', 'student', 'c'], ['zaino', 'zaini', 'm', 'rucksack', 'c'], ['zio', 'zii', 'm', 'uncle', 'c'], ['negozio', 'negozi', 'm', 'shop', 'c'],
  ['stazione', 'stazioni', 'f', 'station', 'c'], ['uomo', 'uomini', 'm', 'man', 'c'], ['ospedale', 'ospedali', 'm', 'hospital', 'c'],
  ['specchio', 'specchi', 'm', 'mirror', 'e'], ['psicologo', 'psicologi', 'm', 'psychologist', 'e'], ['orologio', 'orologi', 'm', 'watch, clock', 'e'], ['aeroporto', 'aeroporti', 'm', 'airport', 'e'],
  ['macchina', 'macchine', 'f', 'car', 'e'], ['giornale', 'giornali', 'm', 'newspaper', 'e']
].map(a => ({ sg: a[0], pl: a[1], g: a[2], en: a[3], lvl: a[4] }));
const pn = s => PN.find(n => n.sg === s), dn = s => DN.find(n => n.sg === s);
const lv = (list, lvl) => list.filter(n => lvl === 'extended' || n.lvl === 'c');
const QM = { il: 'quel', lo: 'quello', "l'": "quell'", la: 'quella', i: 'quei', gli: 'quegli', le: 'quelle' };
const BM = { il: 'bel', lo: 'bello', "l'": "bell'", la: 'bella', i: 'bei', gli: 'begli', le: 'belle' };
const QZ = ['questo', 'questa', 'questi', 'queste'], QP = ['quello', 'quella', 'quelli', 'quelle'];
const AORDER = ['il', 'lo', "l'", 'la', 'i', 'gli', 'le'];
const kOf = (n, num) => (num === 'p' ? 2 : 0) + (n.g === 'f' ? 1 : 0);
const shown = (n, num) => (num === 'p' ? n.pl : n.sg);
const join = (w, s) => (w.endsWith("'") ? w + s : w + ' ' + s);
function onset(w) { if (/^[aeiouàèéìòù]/.test(w)) return 'v'; if (/^(z|gn|ps|pn|x|s[^aeiouàèéìòù])/.test(w)) return 's'; return 'c'; }
function defArt(n, num) {
  const o = onset(shown(n, num));
  if (num === 'p') return n.g === 'f' ? 'le' : (o === 'c' ? 'i' : 'gli');
  return n.g === 'f' ? (o === 'v' ? "l'" : 'la') : (o === 'v' ? "l'" : o === 'c' ? 'il' : 'lo');
}
const sound = o => (o === 'v' ? 'a vowel' : o === 's' ? 's + consonant, z, gn or ps' : 'an ordinary consonant');

function possPhrase(pi, n, num) {
  const w = P[pi][0], f = PF[w][kOf(n, num)], s = shown(n, num);
  return (n.fam && num === 's' && w !== 'loro') ? f + ' ' + s : ARTK[kOf(n, num)] + ' ' + f + ' ' + s;
}
function possWhy(pi, n, num) {
  const w = P[pi][0], k = kOf(n, num), f = PF[w][k], s = shown(n, num);
  let t = s + ' is ' + FLAB[k] + ', and the possessive agrees with the thing owned';
  t += w === 'loro' ? ' (loro never changes).' : ', so the form is ' + f + '.';
  if (w === 'suo') t += ' Suo means "his" or "her", whichever the owner is.';
  if (n.fam && num === 's' && w !== 'loro') t += ' In standard Italian the article is left out with a singular noun for a close relative.';
  else if (n.fam && num === 'p') t += ' The article stays with a plural: ' + ARTK[k] + ' ' + f + ' ' + s + '.';
  else if (n.fam && w === 'loro') t += ' With loro the article stays: ' + ARTK[k] + ' loro ' + s + '.';
  else t += ' The article is used before the possessive: ' + ARTK[k] + '.';
  return t;
}
function qbWhy(set, n, num) {
  const a = defArt(n, num), s = shown(n, num), m = set === 'q' ? QM : BM, o = onset(s);
  return s + ' takes ' + a + ' (it begins with ' + sound(o) + '), so ' + (set === 'q' ? 'quello' : 'bello') + ' becomes ' + m[a] + '.';
}

const UND = QE.understand(document.getElementById('understand'), [
 [
  "In \"sua madre\", what does the form sua agree with?",
  "madre, the thing owned, so it can mean his mother or her mother",
  [
   "The owner, so it can only mean her mother",
   "The owner, so it can only mean his mother",
   "The verb that follows"
  ],
  "A possessive agrees with the thing owned, not with the owner. Context decides who the owner is, or di lui and di lei can be added."
 ],
 [
  "Which is correct for \"my brother\" in standard Italian?",
  "mio fratello",
  [
   "il mio fratello",
   "la mio fratello",
   "i miei fratello"
  ],
  "In standard Italian the article is left out with a singular noun for a close relative: mio padre, mia sorella, mio zio."
 ],
 [
  "When does the article stay with a possessive and a relative noun?",
  "With a plural, with loro, and when the noun has a suffix or adjective: i miei fratelli, il loro fratello, la mia sorellina",
  [
   "Never",
   "Only with female relatives",
   "Only with tuo and suo"
  ],
  "The article is dropped only for a singular relative without a suffix or adjective, and not with loro."
 ],
 [
  "Which article goes with \"mio amico\" (my friend, masculine)?",
  "il: il mio amico",
  [
   "l': l'mio amico",
   "lo: lo mio amico",
   "gli: gli mio amico"
  ],
  "The possessive begins with an ordinary consonant, so the article is always il, la, i or le, never lo, l' or gli: il mio amico, il mio studente."
 ],
 [
  "How do you say \"that student\" (masculine)?",
  "quello studente",
  [
   "quel studente",
   "quella studente",
   "quelli studente"
  ],
  "Quello and bello change exactly as the definite article does. Lo studente takes lo, so quello studente. Il libro takes il, so quel libro."
 ],
 [
  "Which is correct for \"those books\"?",
  "quei libri",
  [
   "quelli libri",
   "quegli libri",
   "quel libri"
  ],
  "I libri takes i, so quei libri. Quegli goes with gli (quegli studenti), and quelli is the pronoun used alone."
 ],
 [
  "When may questo and questa be shortened to quest'?",
  "Before a vowel, in the singular: quest'anno",
  [
   "Before any masculine noun",
   "Before a vowel, in the plural",
   "Only at the end of a sentence"
  ],
  "The full form is also correct: questo anno."
 ]
]);
function makeItem(id) {
  if (id.startsWith('u:')) return UND.make(id);
  const p = id.split(':'), k = p[0];
  if (k === 'ph') {
    const pi = +p[1], n = pn(p[2]), num = p[3]; if (!n || !P[pi]) return null;
    const f = possPhrase(pi, n, num), w = P[pi][0], kk = kOf(n, num), s = shown(n, num);
    const opts = () => {
      const wr = [];
      // article error
      wr.push((n.fam && num === 's' && w !== 'loro') ? ARTK[kk] + ' ' + PF[w][kk] + ' ' + s : PF[w][kk] + ' ' + s);
      // agreement error
      if (w !== 'loro') { const j = sample([0, 1, 2, 3].filter(x => x !== kk), 1)[0]; wr.push(((n.fam && num === 's') ? '' : ARTK[kk] + ' ') + PF[w][j] + ' ' + s); }
      // another owner
      const pj = sample([0, 1, 2, 3, 4, 5].filter(x => x !== pi), 1)[0]; wr.push(possPhrase(pj, n, num));
      const w2 = uniq(wr).filter(x => x !== f);
      return [f].concat(sample(w2, Math.min(3, w2.length)));
    };
    return { id, kind: 'possessive', prompt: P[pi][1] + ' + ' + s, gloss: n.en + (num === 'p' ? ' (plural)' : ''), answers: [f], opts, explain: possWhy(pi, n, num), say: f };
  }
  if (k === 'pf') {
    const pi = +p[1], n = pn(p[2]), num = p[3]; if (!n || !P[pi] || P[pi][0] === 'loro') return null;
    const w = P[pi][0], kk = kOf(n, num), f = PF[w][kk];
    return { id, kind: 'agreement', prompt: 'Which form of "' + w + '" goes with "' + shown(n, num) + '"?', gloss: n.en + (num === 'p' ? ' (plural)' : ''), answers: [f], choices: PF[w].slice(),
      explain: possWhy(pi, n, num).split(' In standard')[0].split(' The article')[0], say: f + ' ' + shown(n, num) };
  }
  if (k === 'cmp') {
    const pi = +p[1], n = pn(p[2]), num = p[3]; if (!n || !P[pi]) return null;
    const f = possPhrase(pi, n, num), w = P[pi][0], kk = kOf(n, num), s = shown(n, num);
    const noart = PF[w][kk] + ' ' + s, art = ARTK[kk] + ' ' + PF[w][kk] + ' ' + s;
    const wrong = f === art ? noart : art;
    return { id, kind: 'article', prompt: 'Which is standard Italian?', gloss: P[pi][1] + ' ' + n.en + (num === 'p' ? ' (plural)' : ''), answers: [f], choices: [f, wrong], explain: possWhy(pi, n, num), say: f };
  }
  if (k === 'qb') {
    const set = p[1], n = dn(p[2]), num = p[3]; if (!n || (set !== 'q' && set !== 'b')) return null;
    const m = set === 'q' ? QM : BM, a = defArt(n, num), f = join(m[a], shown(n, num));
    const opts = () => { const wr = uniq(AORDER.map(x => join(m[x], shown(n, num)))).filter(x => x !== f); return [f].concat(sample(wr, 3)); };
    return { id, kind: 'demonstrative', prompt: num === 'p' ? 'Make it plural: ' + join(m[defArt(n, 's')], shown(n, 's')) : (set === 'q' ? 'quello' : 'bello') + ' + ' + shown(n, num), gloss: (set === 'q' ? 'that ' : 'beautiful ') + n.en, answers: [f], opts, explain: qbWhy(set, n, num), say: f };
  }
  if (k === 'dq') {
    const set = p[1], n = dn(p[2]), num = p[3]; if (!n || (set !== 'q' && set !== 'b')) return null;
    const m = set === 'q' ? QM : BM, a = defArt(n, num), f = m[a];
    const choices = [f].concat(sample(uniq(AORDER.map(x => m[x])).filter(x => x !== f), 3));
    return { id, kind: 'demonstrative', prompt: 'Which form of "' + (set === 'q' ? 'quello' : 'bello') + '" goes before "' + shown(n, num) + '"?', gloss: n.en + (num === 'p' ? ' (plural)' : ''), answers: [f], choices, explain: qbWhy(set, n, num), say: join(f, shown(n, num)) };
  }
  if (k === 'qs') {
    const n = dn(p[1]), num = p[2]; if (!n) return null;
    const kk = kOf(n, num), f = join(QZ[kk], shown(n, num));
    const opts = () => [f].concat(sample([0, 1, 2, 3].filter(x => x !== kk), 3).map(x => join(QZ[x], shown(n, num))));
    return { id, kind: 'demonstrative', prompt: num === 'p' ? 'Make it plural: ' + join(QZ[kOf(n, 's')], shown(n, 's')) : 'questo + ' + shown(n, num), gloss: 'this ' + n.en, answers: [f], opts,
      explain: shown(n, num) + ' is ' + FLAB[kk] + ', so questo becomes ' + QZ[kk] + '. Questo has four endings, like alto.', say: f };
  }
  if (k === 'pr') {
    const kk = +p[2], z = p[1] === 'z'; if (kk < 0 || kk > 3) return null;
    const f = (z ? QZ : QP)[kk];
    return { id, kind: 'pronoun', prompt: (kk > 1 ? (z ? 'these ones' : 'those ones') : z ? 'this one' : 'that one') + ' (' + FLAB[kk].split(' ')[0] + ')', answers: [f], opts: () => (z ? QZ : QP).slice(), explain: 'As a pronoun, ' + (z ? 'questo' : 'quello') + ' has the four forms ' + (z ? QZ : QP).join(', ') + '.', say: f };
  }
  if (k === 'tp') {
    const pi = +p[1], kk = +p[2]; if (!P[pi]) return null;
    const w = P[pi][0];
    return { id, kind: 'table', prompt: w + ': ' + FLAB[kk], gloss: P[pi][1], answers: [PF[w][kk]], explain: w === 'loro' ? 'Loro never changes.' : w + ' agrees with the thing owned: the ' + FLAB[kk] + ' form is ' + PF[w][kk] + '.' };
  }
  if (k === 'tq') {
    const m = p[1] === 'q' ? QM : BM, a = p[2]; if (!m[a] || (p[1] !== 'q' && p[1] !== 'b')) return null;
    const nm = p[1] === 'q' ? 'quello' : 'bello';
    return { id, kind: 'table', prompt: nm + ' before a noun that takes ' + a, answers: [m[a]], explain: nm + ' changes like the definite article: ' + a + ' gives ' + m[a] + '.' };
  }
  if (k === 'tz') {
    const kk = +p[2], z = p[1] === 'z'; if (kk < 0 || kk > 3) return null;
    return { id, kind: 'table', prompt: (z ? 'questo' : 'quello (pronoun)') + ': ' + FLAB[kk], answers: [(z ? QZ : QP)[kk]], explain: 'The ' + FLAB[kk] + ' form is ' + (z ? QZ : QP)[kk] + '.' };
  }
  return null;
}

let focus = 'mix', tbl = 'poss';
const NUMS = ['s', 'p'];
function poolMake(lvl, f) {
  const ph = [], qb = [], qs = [], pr = [];
  lv(PN, lvl).forEach(n => NUMS.forEach(w => P.forEach((_, pi) => ph.push('ph:' + pi + ':' + n.sg + ':' + w))));
  lv(DN, lvl).forEach(n => NUMS.forEach(w => { ['q', 'b'].forEach(s => qb.push('qb:' + s + ':' + n.sg + ':' + w)); if (w === 'p' || onset(n.sg) !== 'v') qs.push('qs:' + n.sg + ':' + w); }));
  [0, 1, 2, 3].forEach(kk => { pr.push('pr:z:' + kk); pr.push('pr:q:' + kk); });
  if (f === 'poss') return sample(ph, 10);
  if (f === 'qb') return sample(qb, 10);
  if (f === 'qz') return shuffle(sample(qs, 7).concat(sample(pr, 3)));
  return shuffle(sample(ph, 5).concat(sample(qb, 3), sample(qs, 1), sample(pr, 1)));
}
function poolIdentify(lvl) {
  const pf = [], cm = [], dq = [];
  lv(PN, lvl).forEach(n => NUMS.forEach(w => { P.forEach((_, pi) => { cm.push('cmp:' + pi + ':' + n.sg + ':' + w); if (pi < 5) pf.push('pf:' + pi + ':' + n.sg + ':' + w); }); }));
  lv(DN, lvl).forEach(n => NUMS.forEach(w => ['q', 'b'].forEach(s => dq.push('dq:' + s + ':' + n.sg + ':' + w))));
  return shuffle(sample(pf, 3).concat(sample(cm, 3), sample(dq, 4)));
}
function possRows() {
  return P.map((r, pi) => ({ label: r[0] + ' (' + r[1] + ', ' + r[2] + ')', cells: [0, 1, 2, 3].map(kk => ({ id: 'tp:' + pi + ':' + kk, label: FLAB[kk], value: PF[r[0]][kk], answers: [PF[r[0]][kk]] })) }));
}
function demRows() {
  const four = (key, arr) => [0, 1, 2, 3].map(kk => ({ id: 'tz:' + key + ':' + kk, label: FLAB[kk], value: arr[kk], answers: [arr[kk]] }));
  const art = (key, m) => AORDER.map(a => ({ id: 'tq:' + key + ':' + a, label: a, value: m[a], answers: [m[a]] }));
  return [
    { label: 'questo (this)', cells: four('z', QZ) },
    { label: 'quello before a noun, by the article of the noun', cells: art('q', QM) },
    { label: 'bello before a noun, by the article of the noun', cells: art('b', BM) },
    { label: 'quello as a pronoun (that one)', cells: four('q', QP) }
  ];
}

const sh = QE.shell({
  controls: document.getElementById('controls'), stage: document.getElementById('stage'), make: makeItem,
  modes: [
    { id: 'identify', label: 'Identify', style: false, render(stage, ctx) {
        QE.quiz(stage, { ids: poolIdentify(ctx.level), make: makeItem, mode: 'choice', onNew: () => sh.redraw() }); } },
    { id: 'make', label: 'Make the form', style: true, render(stage, ctx) {
        const q = h('div');
        const start = () => QE.quiz(q, { ids: poolMake(ctx.level, focus), make: makeItem, mode: ctx.style, onNew: start });
        stage.append(h('div', { style: 'margin-bottom:1rem' }, QE.seg('Focus', 'focus', [['mix', 'Mixed'], ['poss', 'Possessives'], ['qb', 'Quello and bello'], ['qz', 'Questo and pronouns']], focus, v => { focus = v; start(); })), q);
        start(); } },
    { id: 'tables', label: 'Tables', style: false, render(stage, ctx) {
        const g = h('div');
        const draw = () => { g.replaceChildren(); QE.grid(g, { rows: tbl === 'poss' ? possRows() : demRows(), itemFor: makeItem }); };
        stage.append(h('div', { style: 'margin-bottom:.5rem' }, QE.seg('Table', 'tbl', [['poss', 'Possessives'], ['dem', 'Questo, quello, bello']], tbl, v => { tbl = v; draw(); })), g);
        draw(); } }
  ]
});
QE.connect(sh);
QE.models(document.getElementById('models'), [
 [
  "{Il mio} amico abita a Milano.",
  "My friend lives in Milan.",
  "The possessive normally has the article, and it is always il, la, i or le: il mio amico, never lo mio amico."
 ],
 [
  "{Mia} sorella studia medicina.",
  "My sister studies medicine.",
  "The article is left out before a singular relative: mia sorella, mio padre."
 ],
 [
  "{I miei} fratelli giocano a calcio.",
  "My brothers play football.",
  "The article stays with a plural relative: i miei fratelli."
 ],
 [
  "{Il loro} fratello è molto simpatico.",
  "Their brother is very nice.",
  "Loro never changes, and it keeps the article even with a relative."
 ],
 [
  "Anna parla con {sua} madre ogni sera.",
  "Anna speaks to her mother every evening.",
  "Sua agrees with madre, the thing owned. Context shows that it means her mother."
 ],
 [
  "Questo libro è {mio}.",
  "This book is mine.",
  "After essere the article is often left out."
 ],
 [
  "{Quel} libro è caro, ma {quello} zaino è economico.",
  "That book is expensive, but that rucksack is cheap.",
  "Quello follows the article: il gives quel, and lo gives quello."
 ],
 [
  "Hanno comprato {quei} libri e {quegli} zaini.",
  "They bought those books and those rucksacks.",
  "I gives quei, and gli gives quegli."
 ]
]);
QE.reading(document.getElementById('reading'), {
 "title": "Read it: my family and our neighbours",
 "intro": "A short description with possessives and demonstratives.",
 "lines": [
  [
   "",
   "{Mia} madre e {mio} padre abitano a Torino.",
   "My mother and my father live in Turin."
  ],
  [
   "",
   "{I miei} fratelli studiano a Roma.",
   "My brothers study in Rome."
  ],
  [
   "",
   "{Il loro} [cane|dog] si chiama Leo.",
   "Their dog is called Leo."
  ],
  [
   "",
   "{Mia} sorella ha vent'anni e {la sua} amica ha ventidue anni.",
   "My sister is twenty and her friend is twenty-two."
  ],
  [
   "",
   "{Questo} libro è {mio}, ma {quella} [borsa|bag] è di Anna.",
   "This book is mine, but that bag is Anna's."
  ],
  [
   "",
   "{Quel} ragazzo e {quell'}amica sono {i nostri} [vicini|neighbours].",
   "That boy and that friend are our neighbours."
  ],
  [
   "",
   "Che {bella} [giornata|day] e che {bei} [fiori|flowers] in {quel} [giardino|garden]!",
   "What a lovely day and what lovely flowers in that garden!"
  ]
 ],
 "questions": [
  [
   "Where do the speaker's parents live?",
   "In Turin",
   [
    "In Rome",
    "In Naples",
    "In Florence"
   ],
   "Mia madre e mio padre abitano a Torino."
  ],
  [
   "Where do the speaker's brothers study?",
   "In Rome",
   [
    "In Turin",
    "In Milan",
    "At home"
   ],
   "I miei fratelli studiano a Roma."
  ],
  [
   "What is the dog called?",
   "Leo",
   [
    "Anna",
    "Rex",
    "Marco"
   ],
   "Il loro cane si chiama Leo."
  ],
  [
   "How old is the speaker's sister?",
   "Twenty",
   [
    "Twenty-two",
    "Eighteen",
    "Thirty"
   ],
   "Mia sorella ha vent'anni. Her friend (la sua amica) is twenty-two."
  ],
  [
   "Who owns the book?",
   "The speaker",
   [
    "Anna",
    "The neighbours",
    "The sister"
   ],
   "Questo libro è mio. The bag belongs to Anna."
  ]
 ]
});
QE.writing(document.getElementById('writing'), [
 [
  "My brother lives in Rome and his wife works in Milan.",
  [
   "Mio fratello abita a Roma e sua moglie lavora a Milano"
  ],
  "No article with a singular close relative: mio fratello, sua moglie."
 ],
 [
  "Their house is very big.",
  [
   "La loro casa è molto grande"
  ],
  "Loro keeps the article and never changes."
 ],
 [
  "This book is mine, not yours. (tu)",
  [
   "Questo libro è mio, non tuo"
  ],
  "After essere the article is often left out."
 ],
 [
  "Those flowers are beautiful.",
  [
   "Quei fiori sono belli"
  ],
  "Quei, like i: the plural of quel."
 ],
 [
  "Our friends live in that house.",
  [
   "I nostri amici abitano in quella casa"
  ],
  "The article stays with a plural: i nostri amici."
 ],
 [
  "That boy is her brother.",
  [
   "Quel ragazzo è suo fratello"
  ],
  "Suo fratello, with no article."
 ]
]);
QE.ready();
return { PF, P, QM, BM, QZ, QP };   // for js/why.js
  }
};
