/* Pronouns. Notes are in sections (one per heading); the function holds the exercise data and is run by js/engine.js. */
TOPICS['pronouns'] = {
  title: 'Pronouns',
  desc: `Direct, indirect, reflexive and stressed pronouns, the combined forms, and ne and ci.`,
  latin: `<strong>Latin comparison.</strong> The object pronouns are the Latin accusative of <i>ille</i>: <i>illum</i> gave <i lang="it">lo</i>, <i>illam</i> gave <i lang="it">la</i>, <i>illos</i> gave <i lang="it">li</i> and <i>illas</i> gave <i lang="it">le</i>. <i lang="it">Gli</i> comes from the dative <i>illi</i>, and <i lang="it">mi</i> and <i lang="it">ti</i> from <i>mihi</i> and <i>tibi</i>. <i lang="it">Ne</i> comes from <i>inde</i> ("from there") and <i lang="it">ci</i> from <i>ecce hic</i> ("here").`,
  sections: [
    { h: `The forms`, html: `
<ul>
<li><strong>Direct object</strong> (whom or what): <i lang="it">mi, ti, lo, la, ci, vi, li, le</i> (me, you, him or it, her or it, us, you, them masculine, them feminine).</li>
<li><strong>Indirect object</strong> (to whom): <i lang="it">mi, ti, gli, le, ci, vi, gli</i> (to me, to you, to him, to her, to us, to you, to them). In formal Italian "to them" is <i lang="it">loro</i>, placed after the verb (<i lang="it">telefoniamo loro</i>), but <i lang="it">gli</i> is normal in speech.</li>
<li><strong>Reflexive</strong>: <i lang="it">mi, ti, si, ci, vi, si</i> (<i lang="it">mi lavo, si lava</i>). The reflexive and impersonal uses of <i lang="it">si</i> have their own page.</li>
<li><strong>Stressed</strong> (after a preposition, or for emphasis): <i lang="it">me, te, lui, lei, noi, voi, loro</i> (<i lang="it">con me, per te, a lui; vedo te, non lui</i>).</li>
<li>The subject pronouns (<i lang="it">io, tu, lui, lei, noi, voi, loro</i>) are normally left out because the verb ending shows the person.</li>
</ul>` },
    { h: `Direct or indirect?`, html: `
<p>The Italian verb decides, not the English. <i lang="it">Aspettare</i> (to wait for), <i lang="it">ascoltare</i> (to listen to), <i lang="it">guardare</i> (to look at), <i lang="it">cercare</i> (to look for), <i lang="it">chiamare</i> and <i lang="it">aiutare</i> take a direct object: <i lang="it">la aspetto</i> (I wait for her). <i lang="it">Parlare, scrivere, telefonare, rispondere, dare, dire, mandare</i> and <i lang="it">piacere</i> take <i lang="it">a</i> before the person, so the pronoun is indirect: <i lang="it">le scrivo</i> (I write to her).</p>` },
    { h: `Position`, html: `
<ul>
<li>The weak pronouns (all the short ones) go <strong>before</strong> a conjugated verb: <i lang="it">lo compro, gli parlo</i>. In compound tenses they go before the auxiliary: <i lang="it">l'ho comprato</i>.</li>
<li>With an infinitive the pronoun is joined to its end, which loses the final <i lang="it">-e</i>: <i lang="it">comprarlo, vederla, dirglielo</i>. After <i lang="it">potere, volere, dovere</i> it may go either before the first verb or on the infinitive: <i lang="it">lo voglio comprare</i> or <i lang="it">voglio comprarlo</i>.</li>
<li><i lang="it">Lo</i> and <i lang="it">la</i> are shortened before a vowel or <i lang="it">h</i> (<i lang="it">l'ho, l'aspetto</i>); <i lang="it">li</i> and <i lang="it">le</i> never are.</li>
<li>The word <i lang="it">non</i> goes before the pronoun (<i lang="it">non lo vedo</i>). More on this is on the page for negation and word order.</li>
</ul>` },
    { h: `Agreement of the participle`, html: `
<p>In a compound tense, the past participle must agree with a preceding <i lang="it">lo, la, li</i> or <i lang="it">le</i>: <i lang="it">ho visto la ragazza</i> becomes <i lang="it">l'ho vista</i>; <i lang="it">ho preso le chiavi</i> becomes <i lang="it">le ho prese</i>; <i lang="it">ho comprato il libro</i> becomes <i lang="it">l'ho comprato</i>.</p>` },
    { h: `Combined pronouns`, html: `
<ul>
<li>The indirect pronoun comes first, then the direct one: <i lang="it">me lo dà</i> (he gives it to me).</li>
<li><i lang="it">Mi, ti, ci, vi</i> become <i lang="it">me, te, ce, ve</i> before <i lang="it">lo, la, li, le, ne</i>: <i lang="it">me la presti, ce li dà, ve ne parlo</i>.</li>
<li><i lang="it">Gli</i> and <i lang="it">le</i> (to him, to her) both become <i lang="it">glie-</i> and join the next pronoun into one word: <i lang="it">glielo, gliela, glieli, gliele, gliene</i>. The word does not show whether it is "to him" or "to her".</li>
<li><i lang="it">Si</i> becomes <i lang="it">se</i> in the same way (<i lang="it">se lo mette</i>, he puts it on).</li>
</ul>` },
    { h: `Ne and ci`, html: `
<ul>
<li><i lang="it">Ne</i> means "of it, of them, some". It is needed with numbers and quantities: <i lang="it">ho tre fratelli, ne ho tre; compro due chili di pane, ne compro due chili</i>.</li>
<li><i lang="it">Ci</i> means "there": <i lang="it">vado in Italia, ci vado; abito a Londra, ci abito</i>. With <i lang="it">essere</i> it gives <i lang="it">c'è</i> and <i lang="it">ci sono</i> (there is, there are). <i lang="it">Ci</i> also stands for "to it" or "about it" after some verbs (<i lang="it">ci penso</i>).</li>
</ul>` },
    { h: `Pronunciation`, html: `
<ul>
<li>A pronoun before the verb is said as one word with it (<i lang="it">lo vedo</i>). When it is joined to an infinitive, the stress does not move: <i lang="it">com-PRAR-lo</i>.</li>
<li><i lang="it">Gli</i> sounds like the <i lang="it">lli</i> in "million", so <i lang="it">glielo</i> is said roughly <i lang="it">LYEH-lo</i>. <i lang="it">Ce</i> and <i lang="it">ci</i> begin with the sound of English "ch".</li>
</ul>` },
  ],
  run: function (QE, document) {
const { h, sample, shuffle } = QE;
const uniq = a => a.filter((x, i) => a.indexOf(x) === i);

// forms: label, pronoun, and accepted alternatives
const OB = {
  d: { name: 'Direct object pronoun', labels: ['me', 'you (tu)', 'him, it (masculine)', 'her, it (feminine)', 'us', 'you (voi)', 'them (masculine)', 'them (feminine)'], forms: ['mi', 'ti', 'lo', 'la', 'ci', 'vi', 'li', 'le'], row: 'Direct object' },
  i: { name: 'Indirect object pronoun', labels: ['to me', 'to you (tu)', 'to him', 'to her', 'to us', 'to you (voi)', 'to them'], forms: ['mi', 'ti', 'gli', 'le', 'ci', 'vi', 'gli'], row: 'Indirect object' },
  r: { name: 'Reflexive pronoun', labels: ['myself', 'yourself (tu)', 'himself, herself, itself', 'ourselves', 'yourselves (voi)', 'themselves'], forms: ['mi', 'ti', 'si', 'ci', 'vi', 'si'], row: 'Reflexive' },
  s: { name: 'Stressed pronoun (after a preposition)', labels: ['me', 'you (tu)', 'him', 'her', 'us', 'you (voi)', 'them'], forms: ['me', 'te', 'lui', 'lei', 'noi', 'voi', 'loro'], row: 'Stressed, after a preposition' }
};
const ALTOB = { 'i:6': ['loro'] };
const WEAK = ['mi', 'ti', 'lo', 'la', 'ci', 'vi', 'li', 'le', 'gli', 'si', 'ne'];
const OBWHY = {
  d: 'The direct object pronouns are mi, ti, lo, la, ci, vi, li, le.',
  i: 'The indirect object pronouns are mi, ti, gli (to him), le (to her), ci, vi, gli (to them; loro after the verb in formal Italian).',
  r: 'The reflexive pronouns are mi, ti, si, ci, vi, si.',
  s: 'The stressed pronouns are me, te, lui, lei, noi, voi, loro, used after a preposition or for emphasis.'
};
const CBR = { mi: ['to me', 'me'], ti: ['to you (tu)', 'te'], gl: ['to him or her', 'glie'], ci: ['to us', 'ce'], vi: ['to you (voi)', 've'] };
const CBC = { lo: 'it (masculine)', la: 'it (feminine)', li: 'them (masculine)', le: 'them (feminine)', ne: 'of it, of them, some' };
const CBORIG = { mi: 'mi', ti: 'ti', gl: 'gli', ci: 'ci', vi: 'vi' };
const cbForm = (r, c) => (r === 'gl' ? 'glie' + c : CBR[r][1] + ' ' + c);

// Sentences: id, level, kind (d direct, c compound, i indirect, m combined, f infinitive, n ne or ci), prompt, accepted answers (without final punctuation),
// wrong answers, explanation, replaced words, gender and number code
const SN = [
  ['d1', 'c', 'd', 'Compro il libro.', ['Lo compro'], ['La compro', 'Li compro', 'Le compro'], 'Il libro is masculine singular, so the direct pronoun is lo, placed before the verb.', 'il libro', 'ms'],
  ['d2', 'c', 'd', 'Vedo la ragazza.', ['La vedo'], ['Lo vedo', 'Le vedo', 'Li vedo'], 'La ragazza is feminine singular, so the direct pronoun is la.', 'la ragazza', 'fs'],
  ['d3', 'c', 'd', 'Mangiamo i panini.', ['Li mangiamo'], ['Lo mangiamo', 'Le mangiamo', 'Gli mangiamo'], 'I panini is masculine plural, so the direct pronoun is li.', 'i panini', 'mp'],
  ['d4', 'c', 'd', 'Prendo le chiavi.', ['Le prendo'], ['Li prendo', 'La prendo', 'Gli prendo'], 'Le chiavi is feminine plural, so the direct pronoun is le.', 'le chiavi', 'fp'],
  ['d5', 'c', 'd', 'Ascolto la musica.', ['La ascolto', "L'ascolto"], ['Lo ascolto', 'Li ascolto', 'Le ascolto'], 'La musica is feminine singular, so la. It is usually shortened before a vowel: l\'ascolto. Ascoltare takes a direct object.', 'la musica', 'fs'],
  ['d6', 'c', 'd', 'Conosci Marco?', ['Lo conosci'], ['La conosci', 'Li conosci', 'Gli conosci'], 'Marco is masculine singular and conoscere takes a direct object, so lo.', 'Marco', 'ms'],
  ['d7', 'c', 'd', 'Aiuto i miei amici.', ['Li aiuto'], ['Gli aiuto', 'Le aiuto', 'Lo aiuto'], 'Aiutare takes a direct object, so the masculine plural pronoun is li (not gli).', 'i miei amici', 'mp'],
  ['d8', 'c', 'd', 'Chiamo Anna.', ['La chiamo'], ['Le chiamo', 'Lo chiamo', 'Li chiamo'], 'Chiamare takes a direct object and Anna is feminine, so la.', 'Anna', 'fs'],
  ['c1', 'c', 'c', 'Ho comprato il libro.', ["L'ho comprato"], ["L'ho comprata", 'Li ho comprato', 'La ho comprato'], 'Lo is shortened to l\' before ho. Il libro is masculine singular, so the participle stays comprato.', 'il libro', 'ms'],
  ['c2', 'c', 'c', 'Ho visto la ragazza.', ["L'ho vista"], ["L'ho visto", 'Li ho vista', 'Le ho vista'], 'The participle agrees with the preceding la (feminine singular), so vista.', 'la ragazza', 'fs'],
  ['c3', 'c', 'c', 'Ho mangiato i panini.', ['Li ho mangiati'], ['Li ho mangiato', 'Le ho mangiati', "L'ho mangiati"], 'The participle agrees with the preceding li (masculine plural), so mangiati. Li is never shortened.', 'i panini', 'mp'],
  ['c4', 'c', 'c', 'Ho preso le chiavi.', ['Le ho prese'], ['Le ho preso', 'Li ho prese', 'Le ho presi'], 'The participle agrees with the preceding le (feminine plural), so prese.', 'le chiavi', 'fp'],
  ['c5', 'e', 'c', 'Hai letto il giornale?', ["L'hai letto"], ["L'hai letta", 'Lo hai letti', 'La hai letto'], 'Lo is shortened before hai, and the participle agrees with il giornale (masculine singular): letto.', 'il giornale', 'ms'],
  ['c6', 'e', 'c', 'Ho comprato le scarpe.', ['Le ho comprate'], ['Le ho comprato', 'Li ho comprate', 'Le ho comprati'], 'The participle agrees with the preceding le (feminine plural), so comprate.', 'le scarpe', 'fp'],
  ['c7', 'e', 'c', 'Ho aperto la finestra.', ["L'ho aperta"], ["L'ho aperto", "L'ho aperte", 'Le ho aperta'], 'La is shortened to l\' before ho, and the participle agrees with la finestra: aperta.', 'la finestra', 'fs'],
  ['c8', 'e', 'c', 'Ho venduto i libri.', ['Li ho venduti'], ['Li ho venduto', 'Le ho venduti', 'Li ho vendute'], 'The participle agrees with the preceding li (masculine plural), so venduti.', 'i libri', 'mp'],
  ['i1', 'c', 'i', 'Parlo a Marco.', ['Gli parlo'], ['Le parlo', 'Lo parlo', 'Li parlo'], 'Parlare takes a, so the pronoun is indirect: gli (to him).', 'a Marco', 'ms'],
  ['i2', 'c', 'i', 'Scrivo a Lucia.', ['Le scrivo'], ['Gli scrivo', 'La scrivo', 'Lo scrivo'], 'Scrivere takes a, so the pronoun is indirect: le (to her).', 'a Lucia', 'fs'],
  ['i3', 'c', 'i', 'Rispondo a Maria.', ['Le rispondo'], ['Gli rispondo', 'La rispondo', 'Li rispondo'], 'Rispondere takes a, so the pronoun is indirect: le (to her).', 'a Maria', 'fs'],
  ['i4', 'c', 'i', 'Telefoniamo ai nonni.', ['Gli telefoniamo', 'Telefoniamo loro'], ['Li telefoniamo', 'Le telefoniamo', 'Lo telefoniamo'], 'Telefonare takes a, so the pronoun is indirect: gli (to them), or loro after the verb in formal Italian.', 'ai nonni', 'mp'],
  ['i5', 'e', 'i', 'Mando un messaggio a Paolo.', ['Gli mando un messaggio'], ['Lo mando un messaggio', 'Le mando un messaggio', 'Li mando un messaggio'], 'Mandare takes a before the person, so the pronoun is indirect: gli. Un messaggio stays as the direct object.', 'a Paolo', 'ms'],
  ['i6', 'e', 'i', 'Do un regalo a mia madre.', ['Le do un regalo'], ['Gli do un regalo', 'La do un regalo', 'Lo do un regalo'], 'Dare takes a before the person, so the pronoun is indirect: le (to her). Un regalo stays as the direct object.', 'a mia madre', 'fs'],
  ['m1', 'e', 'm', 'Mario dà il libro a me.', ['Mario me lo dà'], ['Mario mi lo dà', 'Mario lo mi dà', 'Mario te lo dà'], 'The indirect pronoun comes first, and mi becomes me before lo: me lo.', null, null],
  ['m2', 'e', 'm', 'Do il libro a Marco.', ['Glielo do'], ['Gli lo do', 'Lo gli do', 'Le lo do'], 'Gli and lo join into one word, glielo.', null, null],
  ['m3', 'e', 'm', 'Do la penna a Lucia.', ['Gliela do'], ['Le la do', 'Gli la do', 'Glielo do'], 'Le (to her) and la join into one word, gliela, which is the same for him and her.', null, null],
  ['m4', 'e', 'm', 'Mando i fiori ad Anna.', ['Glieli mando'], ['Gli li mando', 'Le li mando', 'Gliele mando'], 'Le (to her) and li (the flowers, masculine plural) join into glieli.', null, null],
  ['m5', 'e', 'm', 'Il professore dà i compiti a noi.', ['Il professore ce li dà'], ['Il professore ci li dà', 'Il professore li ci dà', 'Il professore ve li dà'], 'Ci becomes ce before li, and the indirect pronoun comes first: ce li.', null, null],
  ['m6', 'e', 'm', 'Presto la macchina a voi.', ['Ve la presto'], ['Vi la presto', 'La vi presto', 'Ce la presto'], 'Vi becomes ve before la: ve la.', null, null],
  ['m7', 'e', 'm', 'Compro le scarpe a mia figlia.', ['Gliele compro'], ['Le le compro', 'Gli le compro', 'Glieli compro'], 'Le (to her) and le (the shoes) join into gliele.', null, null],
  ['m8', 'e', 'm', 'Dico la verità a te.', ['Te la dico'], ['Ti la dico', 'La ti dico', 'Me la dico'], 'Ti becomes te before la: te la.', null, null],
  ['f1', 'e', 'f', 'Voglio comprare il libro.', ['Lo voglio comprare', 'Voglio comprarlo'], ['Voglio comprare lo', 'Voglio comprarla', 'La voglio comprare'], 'After volere the pronoun can go before it or on the infinitive (comprarlo, which loses the final -e). Il libro is masculine, so lo.', null, null],
  ['f2', 'e', 'f', 'Devo fare i compiti.', ['Li devo fare', 'Devo farli'], ['Devo fare li', 'Devo farle', 'Le devo fare'], 'After dovere the pronoun can go before it or on the infinitive (farli). I compiti is masculine plural, so li.', null, null],
  ['f3', 'e', 'f', 'Posso aprire la finestra?', ['La posso aprire', 'Posso aprirla'], ['Posso aprirlo', 'Lo posso aprire', 'Posso aprire la'], 'After potere the pronoun can go before it or on the infinitive (aprirla). La finestra is feminine, so la.', null, null],
  ['f4', 'e', 'f', 'Dobbiamo vedere i ragazzi.', ['Li dobbiamo vedere', 'Dobbiamo vederli'], ['Dobbiamo vederle', 'Le dobbiamo vedere', 'Dobbiamo vedere li'], 'After dovere the pronoun can go before it or on the infinitive (vederli). I ragazzi is masculine plural, so li.', null, null],
  ['f5', 'e', 'f', 'Puoi aiutare Anna?', ['La puoi aiutare', 'Puoi aiutarla'], ['Le puoi aiutare', 'Puoi aiutarle', 'Puoi aiutarlo'], 'Aiutare takes a direct object, so la (not le). After potere it can go before it or on the infinitive (aiutarla).', null, null],
  ['f6', 'e', 'f', 'Voglio parlare a Marco.', ['Gli voglio parlare', 'Voglio parlargli'], ['Lo voglio parlare', 'Voglio parlarlo', 'Le voglio parlare'], 'Parlare takes a, so the pronoun is indirect: gli, before volere or on the infinitive (parlargli).', null, null],
  ['n1', 'c', 'n', 'Ho tre fratelli.', ['Ne ho tre'], ['Li ho tre', 'Lo ho tre', 'Ne tre ho'], 'With a number, ne stands for "of them" and the number stays: ne ho tre.', null, null],
  ['n2', 'c', 'n', 'Compro due chili di pane.', ['Ne compro due chili'], ['Lo compro due chili', 'Li compro due chili', 'Ci compro due chili'], 'Ne replaces di pane ("of it") and the quantity stays: ne compro due chili.', null, null],
  ['n3', 'c', 'n', 'Mangio due mele.', ['Ne mangio due'], ['Le mangio due', 'Li mangio due', 'Ci mangio due'], 'With a number, ne stands for "of them" and the number stays: ne mangio due.', null, null],
  ['n4', 'c', 'n', 'Vado in Italia.', ['Ci vado'], ['Ne vado', 'Lo vado', 'Gli vado'], 'Ci stands for a place already mentioned: ci vado (I go there).', null, null],
  ['n5', 'c', 'n', 'Abito a Londra.', ['Ci abito'], ['Ne abito', 'La abito', 'Gli abito'], 'Ci stands for a place already mentioned: ci abito (I live there).', null, null],
  ['n6', 'c', 'n', 'Sono a Roma.', ['Ci sono'], ['Ne sono', 'Lo sono', 'La sono'], 'Ci stands for the place: ci sono (I am there).', null, null],
  ['n7', 'e', 'n', 'Voglio tre biscotti.', ['Ne voglio tre'], ['Li voglio tre', 'Ci voglio tre', 'Gli voglio tre'], 'With a number, ne stands for "of them" and the number stays: ne voglio tre.', null, null]
].map(a => ({ id: a[0], lvl: a[1], kind: a[2], prompt: a[3], ans: a[4], wrong: a[5], why: a[6], rep: a[7], gn: a[8] }));
const sn = id => SN.find(s => s.id === id);
const lvl = (list, l) => list.filter(s => l === 'extended' || s.lvl === 'c');
const punct = p => (/[?.!]$/.test(p) ? p.slice(-1) : '');
const withP = (t, p) => t + punct(p);
const GNL = { ms: 'masculine singular', fs: 'feminine singular', mp: 'masculine plural', fp: 'feminine plural' };

const UND = QE.understand(document.getElementById('understand'), [
 [
  "How do you say \"I wait for her\"?",
  "La aspetto",
  [
   "Le aspetto",
   "Gli aspetto",
   "Aspetto la"
  ],
  "Aspettare takes a direct object in Italian, even though English says \"wait for\": la aspetto. Verbs such as scrivere and telefonare take a before the person, so the pronoun is indirect: le scrivo."
 ],
 [
  "How do you attach a pronoun to an infinitive, as in \"I want to buy it\"?",
  "Voglio comprarlo",
  [
   "Voglio comprare lo",
   "Voglio lo comprare",
   "Voglio comprarelo"
  ],
  "The pronoun joins the end of the infinitive, which loses its final -e: comprarlo. After a modal verb it may also go before the first verb: lo voglio comprare."
 ],
 [
  "Where does the pronoun go in \"I have bought it\" (il libro)?",
  "Before the auxiliary: l'ho comprato",
  [
   "After the participle: ho comprato lo",
   "Between the auxiliary and the participle: ho lo comprato",
   "Joined to the auxiliary: holo comprato"
  ],
  "In compound tenses weak pronouns go before the auxiliary: l'ho comprato. Non goes before the pronoun: non l'ho comprato."
 ],
 [
  "What happens to the participle when \"ho visto la ragazza\" becomes \"l'ho ...\"?",
  "It agrees with the preceding pronoun: l'ho vista",
  [
   "It never changes: l'ho visto",
   "It becomes plural: l'ho viste",
   "It agrees with io only"
  ],
  "The past participle agrees with a preceding lo, la, li or le: ho visto la ragazza becomes l'ho vista; ho preso le chiavi becomes le ho prese."
 ],
 [
  "In what order do an indirect and a direct pronoun come when they are combined?",
  "Indirect first, then direct: me lo dà",
  [
   "Direct first, then indirect: lo mi dà",
   "Either order is correct",
   "The direct pronoun is dropped: mi dà"
  ],
  "The indirect pronoun comes first: me lo dà (he gives it to me), te la presto, ce li manda."
 ],
 [
  "What does glielo mean?",
  "It (masculine) to him or to her, with the two words joined",
  [
   "It to me",
   "It to us",
   "It to you (several people)"
  ],
  "Gli and le both become glie- before lo, la, li, le and ne, and join them into one word: glielo, gliela, glieli, gliele, gliene. Me lo, ce lo and ve lo are the other persons."
 ],
 [
  "When is ne needed?",
  "With numbers and quantities: ho tre fratelli, ne ho tre",
  [
   "To mean \"there\": vado in Italia, ne vado",
   "To make a verb negative",
   "Before a reflexive verb"
  ],
  "Ne means \"of it, of them, some\". Ci is the word for \"there\": ci vado."
 ]
]);
function makeItem(id) {
  if (id.startsWith('u:')) return UND.make(id);
  const p = id.split(':'), k = p[0];
  if (k === 'sn') {
    const s = sn(p[1]); if (!s) return null;
    const answers = s.ans.map(a => withP(a, s.prompt)).concat(s.ans);
    return { id, kind: 'sentence', prompt: s.prompt, gloss: 'Replace the object with a pronoun', answers, opts: () => [withP(s.ans[0], s.prompt)].concat(s.wrong.map(w => withP(w, s.prompt))),
      explain: s.why, say: s.ans[0] };
  }
  if (k === 'sp') {
    const s = sn(p[1]); if (!s || !s.rep) return null;
    const a = s.ans[0].split(' ')[0].toLowerCase();
    const choices = s.kind === 'i' ? ['gli', 'le', 'lo', 'la'] : ['lo', 'la', 'li', 'le'];
    return { id, kind: 'pronoun', prompt: 'Which pronoun replaces "' + s.rep + '" in "' + s.prompt + '"?', answers: [a], choices, explain: s.why, say: s.ans[0] };
  }
  if (k === 'pa') {
    const s = sn(p[1]); if (!s || s.kind !== 'c') return null;
    const words = s.ans[0].split(' '), part = words[words.length - 1], stem = part.slice(0, -1);
    const lead = words.slice(0, -1).join(' ');
    return { id, kind: 'participle', prompt: s.prompt + ' becomes "' + lead + ' ___"', gloss: 'Which participle completes it?', answers: [part], choices: ['o', 'a', 'i', 'e'].map(e => stem + e), explain: s.why, say: s.ans[0] };
  }
  if (k === 'ob') {
    const o = OB[p[1]], i = +p[2]; if (!o || i < 0 || i >= o.forms.length) return null;
    const f = o.forms[i], alts = ALTOB[p[1] + ':' + i] || [];
    const pool = p[1] === 's' ? o.forms : WEAK;
    return { id, kind: 'form', prompt: o.name + ': "' + o.labels[i] + '"', answers: [f].concat(alts), opts: () => [f].concat(sample(uniq(pool).filter(x => x !== f && !alts.includes(x)), 3)),
      explain: OBWHY[p[1]] + ' So "' + o.labels[i] + '" is ' + f + '.', say: f };
  }
  if (k === 'cb') {
    const r = p[1], c = p[2]; if (!CBR[r] || !CBC[c]) return null;
    const f = cbForm(r, c);
    const opts = () => {
      const wr = [CBORIG[r] + ' ' + c, c + ' ' + CBORIG[r]];
      const r2 = sample(Object.keys(CBR).filter(x => x !== r), 1)[0]; wr.push(cbForm(r2, c));
      const c2 = sample(Object.keys(CBC).filter(x => x !== c), 1)[0]; wr.push(cbForm(r, c2));
      return [f].concat(sample(uniq(wr).filter(x => x !== f), 3));
    };
    return { id, kind: 'combined', prompt: CBR[r][0] + ' + ' + CBC[c], answers: [f], opts,
      explain: r === 'gl' ? 'Gli or le (to him, to her) joins the next pronoun into one word: ' + f + '.' : 'The indirect pronoun comes first, and ' + CBORIG[r] + ' becomes ' + CBR[r][1] + ' before ' + c + ': ' + f + '.', say: f };
  }
  return null;
}

let focus = 'mix', tbl = 'obj';
function poolMake(l, f) {
  const sns = lvl(SN, l).map(s => 'sn:' + s.id), ob = [], cb = [];
  Object.keys(OB).forEach(t => OB[t].forms.forEach((_, i) => ob.push('ob:' + t + ':' + i)));
  Object.keys(CBR).forEach(r => Object.keys(CBC).forEach(c => cb.push('cb:' + r + ':' + c)));
  if (f === 'sn') return sample(sns, 10);
  if (f === 'fm') return shuffle(sample(ob, 5).concat(sample(cb, 5)));
  return shuffle(sample(sns, 6).concat(sample(ob, 2), sample(cb, 2)));
}
function poolIdentify(l) {
  const list = lvl(SN, l), sp = list.filter(s => s.rep && s.kind !== 'c').map(s => 'sp:' + s.id), pa = list.filter(s => s.kind === 'c').map(s => 'pa:' + s.id);
  const ob = []; Object.keys(OB).forEach(t => OB[t].forms.forEach((_, i) => ob.push('ob:' + t + ':' + i)));
  return shuffle(sample(sp, 4).concat(sample(pa, 3), sample(ob, 3)));
}
function objRows() {
  return Object.keys(OB).map(t => ({ label: OB[t].row, cells: OB[t].forms.map((f, i) => ({ id: 'ob:' + t + ':' + i, label: OB[t].labels[i], value: f, answers: [f].concat(ALTOB[t + ':' + i] || []) })) }));
}
function cbRows() {
  return Object.keys(CBR).map(r => ({ label: CBR[r][0], cells: Object.keys(CBC).map(c => ({ id: 'cb:' + r + ':' + c, label: CBC[c], value: cbForm(r, c), answers: [cbForm(r, c)] })) }));
}

const sh = QE.shell({
  controls: document.getElementById('controls'), stage: document.getElementById('stage'), make: makeItem,
  modes: [
    { id: 'identify', label: 'Identify', style: false, render(stage, ctx) {
        QE.quiz(stage, { ids: poolIdentify(ctx.level), make: makeItem, mode: 'choice', onNew: () => sh.redraw() }); } },
    { id: 'make', label: 'Make the form', style: true, render(stage, ctx) {
        const q = h('div');
        const start = () => QE.quiz(q, { ids: poolMake(ctx.level, focus), make: makeItem, mode: ctx.style, onNew: start });
        stage.append(h('div', { style: 'margin-bottom:1rem' }, QE.seg('Focus', 'focus', [['mix', 'Mixed'], ['sn', 'Replace the noun'], ['fm', 'Single forms']], focus, v => { focus = v; start(); })), q);
        start(); } },
    { id: 'tables', label: 'Tables', style: false, render(stage, ctx) {
        const g = h('div');
        const draw = () => { g.replaceChildren(); QE.grid(g, { rows: tbl === 'obj' ? objRows() : cbRows(), itemFor: makeItem }); };
        stage.append(h('div', { style: 'margin-bottom:.5rem' }, QE.seg('Table', 'tbl', [['obj', 'Object pronouns'], ['cmb', 'Combined pronouns']], tbl, v => { tbl = v; draw(); })), g);
        draw(); } }
  ]
});
QE.connect(sh);
QE.models(document.getElementById('models'), [
 [
  "{La} aspetto davanti alla stazione.",
  "I am waiting for her in front of the station.",
  "Aspettare takes a direct object in Italian, so the pronoun is la."
 ],
 [
  "{Le} scrivo ogni settimana.",
  "I write to her every week.",
  "Scrivere takes a before the person, so the pronoun is indirect: le."
 ],
 [
  "Voglio {comprarlo}.",
  "I want to buy it.",
  "The pronoun joins the end of the infinitive, which loses its -e. You may also say lo voglio comprare."
 ],
 [
  "Vai in Italia? Sì, {ci} vado a giugno.",
  "Are you going to Italy? Yes, I am going there in June.",
  "Ci means \"there\"."
 ],
 [
  "Hai visto Maria? {L'}ho {vista} in centro.",
  "Have you seen Maria? I saw her in town.",
  "The participle agrees with the preceding pronoun: la becomes l', so vista."
 ],
 [
  "{Me lo} dai?",
  "Will you give it to me?",
  "The indirect pronoun comes first, and mi becomes me before lo."
 ],
 [
  "{Glielo} dico domani.",
  "I will tell it to him or to her tomorrow.",
  "Gli or le plus lo joins into one word, glielo, which does not show whether it is \"him\" or \"her\"."
 ],
 [
  "Hai fratelli? Sì, {ne} ho due.",
  "Do you have brothers? Yes, I have two.",
  "Ne means \"of them\" and is needed with numbers and quantities."
 ]
]);
QE.reading(document.getElementById('reading'), {
 "title": "Read it: looking for Paolo",
 "intro": "A conversation full of short pronouns.",
 "lines": [
  [
   "Anna",
   "Hai visto Paolo? {Lo} cerco da un'ora.",
   "Have you seen Paolo? I have been looking for him for an hour."
  ],
  [
   "Luca",
   "Sì, {l'}ho visto in giardino. {Gli} ho dato il tuo [libro|book].",
   "Yes, I saw him in the garden. I gave him your book."
  ],
  [
   "Anna",
   "Perfetto! E la chiave? {L'}hai {trovata}?",
   "Perfect! And the key? Did you find it?"
  ],
  [
   "Luca",
   "Sì, {te la} do subito.",
   "Yes, I will give it to you at once."
  ],
  [
   "Anna",
   "Grazie! Telefono a Paolo e {gli} dico che [arriviamo|we are arriving].",
   "Thank you! I will telephone Paolo and tell him that we are arriving."
  ],
  [
   "Luca",
   "{Digli} anche di portare il [pane|bread].",
   "Tell him also to bring the bread."
  ],
  [
   "Anna",
   "Va bene, {glielo} dico.",
   "All right, I will tell him."
  ]
 ],
 "questions": [
  [
   "Who is Anna looking for?",
   "Paolo",
   [
    "Luca",
    "The key",
    "Her mother"
   ],
   "Hai visto Paolo? Lo cerco da un'ora."
  ],
  [
   "Where did Luca see Paolo?",
   "In the garden",
   [
    "At the station",
    "At school",
    "In the kitchen"
   ],
   "L'ho visto in giardino."
  ],
  [
   "What did Luca give Paolo?",
   "Anna's book",
   [
    "A key",
    "Some bread",
    "A letter"
   ],
   "Gli ho dato il tuo libro. Gli means \"to him\"."
  ],
  [
   "What does Luca give Anna at once?",
   "The key",
   [
    "The book",
    "A telephone",
    "Nothing"
   ],
   "Te la do subito: te (to you) + la (the key)."
  ],
  [
   "What should Paolo bring?",
   "Bread",
   [
    "The key",
    "A book",
    "Wine"
   ],
   "Digli anche di portare il pane."
  ]
 ]
});
QE.writing(document.getElementById('writing'), [
 [
  "I see her every day.",
  [
   "La vedo ogni giorno",
   "La vedo tutti i giorni"
  ],
  "The direct object pronoun la comes before the verb."
 ],
 [
  "I give him the book.",
  [
   "Gli do il libro"
  ],
  "Gli is the indirect object pronoun: \"to him\"."
 ],
 [
  "Marco gives it to me. (the book)",
  [
   "Marco me lo dà"
  ],
  "Mi + lo becomes me lo."
 ],
 [
  "I want to see him tomorrow.",
  [
   "Voglio vederlo domani",
   "Lo voglio vedere domani"
  ],
  "With an infinitive the pronoun joins the end, or goes before the modal verb."
 ],
 [
  "Did you (tu) find the keys? Yes, I found them.",
  [
   "Hai trovato le chiavi? Sì, le ho trovate"
  ],
  "The participle agrees with the preceding le: trovate."
 ],
 [
  "Tell him the truth! (tu)",
  [
   "Digli la verità"
  ],
  "Di' + gli joins into digli."
 ]
]);
QE.ready();
return { OB };   // for js/why.js
  }
};
