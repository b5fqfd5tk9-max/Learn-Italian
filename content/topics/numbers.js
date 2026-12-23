/* Numbers, dates and time. Notes are in sections (one per heading); the function holds the exercise data and is run by js/engine.js. */
TOPICS['numbers'] = {
  title: 'Numbers, dates and time',
  desc: `Cardinal and ordinal numbers, days, months and dates, and telling the time.`,
  latin: `<strong>Latin comparison.</strong> Many numbers are recognisable Latin: <i>unus, duo, tres, quattuor, quinque, sex, septem, octo, novem, decem</i>. The tens are from <i>viginti, triginta, quadraginta, quinquaginta</i>. <i>Centum</i> gives <i lang="it">cento</i> and <i>mille</i> gives <i lang="it">mille</i>. The ordinals <i lang="it">primo, secondo, terzo, quarto, quinto, sesto, settimo, ottavo, nono, decimo</i> come from <i>primus, secundus, tertius, quartus, quintus, sextus, septimus, octavus, nonus, decimus</i>. The days of the week are named after the planets, as in Latin: <i lang="it">lunedì</i> (<i>dies Lunae</i>), <i lang="it">martedì</i> (<i>dies Martis</i>), <i lang="it">mercoledì</i> (<i>dies Mercurii</i>), <i lang="it">giovedì</i> (<i>dies Iovis</i>), <i lang="it">venerdì</i> (<i>dies Veneris</i>).`,
  sections: [
    { h: `Cardinal numbers`, html: `
<ul>
<li>0 to 10: <i lang="it">zero, uno, due, tre, quattro, cinque, sei, sette, otto, nove, dieci</i>. 11 to 19: <i lang="it">undici, dodici, tredici, quattordici, quindici, sedici, diciassette, diciotto, diciannove</i>.</li>
<li>Tens: <i lang="it">venti, trenta, quaranta, cinquanta, sessanta, settanta, ottanta, novanta</i>. They are joined to the unit in one word: <i lang="it">ventidue, quarantacinque</i>.</li>
<li>The tens lose their final vowel before <i lang="it">uno</i> and <i lang="it">otto</i>: <i lang="it">ventuno, trentuno, ventotto, quarantotto</i>. Compounds ending in <i lang="it">-tre</i> take an accent: <i lang="it">ventitré, trentatré</i>.</li>
<li><i lang="it">Cento</i> (100) does not take <i lang="it">un</i>: <i lang="it">cento, duecento, trecento</i>. <i lang="it">Mille</i> (1000) becomes <i lang="it">-mila</i> in the plural: <i lang="it">duemila, tremila</i>. A million is <i lang="it">un milione</i> (plural <i lang="it">milioni</i>) and takes <i lang="it">di</i> before a noun: <i lang="it">un milione di euro</i>.</li>
<li>Years are said as one number: <i lang="it">millenovecentonovantanove</i> (1999), <i lang="it">duemilaventisei</i> (2026), and used with <i lang="it">nel</i>: <i lang="it">sono nato nel duemilaquindici</i>.</li>
</ul>` },
    { h: `Ordinal numbers`, html: `
<ul>
<li>1st to 10th: <i lang="it">primo, secondo, terzo, quarto, quinto, sesto, settimo, ottavo, nono, decimo</i>. They are adjectives and agree: <i lang="it">la prima volta, i primi giorni, le prime pagine</i>.</li>
<li>From 11th, drop the final vowel of the cardinal and add <i lang="it">-esimo</i>: <i lang="it">undicesimo, dodicesimo, ventesimo, centesimo</i>. Compounds of <i lang="it">tre</i> and <i lang="it">sei</i> keep the vowel: <i lang="it">ventitreesimo, ventiseiesimo</i>.</li>
</ul>` },
    { h: `Days, months and dates`, html: `
<ul>
<li>Days and months have no capital letter: <i lang="it">lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica</i>; <i lang="it">gennaio, febbraio, marzo, aprile, maggio, giugno, luglio, agosto, settembre, ottobre, novembre, dicembre</i>. Five of the days end in <i lang="it">-dì</i>, with an accent on the final vowel. <i lang="it">Domenica</i> is feminine; the others are masculine.</li>
<li>Dates use the cardinal number with the article, except for the first, which is <i lang="it">primo</i>: <i lang="it">il primo maggio, il due giugno, il venticinque dicembre</i>.</li>
<li>With a day of the week and the article, <i lang="it">il lunedì</i> means "on Mondays", while <i lang="it">lunedì</i> alone means "on Monday". Months take <i lang="it">in</i> (or <i lang="it">ad</i> before a vowel): <i lang="it">in giugno, ad agosto</i>.</li>
</ul>` },
    { h: `Telling the time`, html: `
<ul>
<li><i lang="it">Che ore sono? Che ora è?</i> From two o'clock the answer is plural: <i lang="it">sono le tre</i>. For one o'clock, noon and midnight it is singular: <i lang="it">è l'una, è mezzogiorno, è mezzanotte</i>.</li>
<li>Minutes past use <i lang="it">e</i>: <i lang="it">le tre e dieci, le tre e un quarto, le tre e mezza</i>. Minutes to use <i lang="it">meno</i> with the next hour: <i lang="it">le quattro meno dieci</i> (3.50), <i lang="it">le quattro meno un quarto</i> (3.45).</li>
<li>For "at" a time, use <i lang="it">alle</i> (and <i lang="it">all'</i> for one o'clock, <i lang="it">a</i> for noon and midnight): <i lang="it">alle otto, all'una, a mezzogiorno</i>.</li>
<li>Timetables and official announcements use the 24-hour clock with the numbers in full: <i lang="it">le quindici e trenta</i> (15.30), <i lang="it">le diciotto e quarantacinque</i> (18.45).</li>
</ul>` },
  ],
  run: function (QE, document) {
const uniq = a => a.filter((x, i) => a.indexOf(x) === i);
const U = ['zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci', 'undici', 'dodici', 'tredici', 'quattordici', 'quindici', 'sedici', 'diciassette', 'diciotto', 'diciannove'];
const T = ['', '', 'venti', 'trenta', 'quaranta', 'cinquanta', 'sessanta', 'settanta', 'ottanta', 'novanta'];
function w100(n) {
  if (n < 20) return U[n];
  const t = Math.floor(n / 10), u = n % 10; let w = T[t];
  if (u === 0) return w;
  if (u === 1 || u === 8) w = w.slice(0, -1);
  return w + (u === 3 ? 'tré' : U[u]);
}
function w1000(n) { const h = Math.floor(n / 100), r = n % 100; let s = h === 0 ? '' : h === 1 ? 'cento' : U[h] + 'cento'; return r === 0 ? s : s + w100(r); }
function words(n) {
  if (n < 100) return w100(n);
  if (n < 1000) return w1000(n);
  const th = Math.floor(n / 1000), r = n % 1000, s = th === 1 ? 'mille' : w1000(th) + 'mila';
  return r === 0 ? s : s + w1000(r);
}
function naive(n) { if (n < 20 || n % 10 === 0 || n >= 100) return null; const t = Math.floor(n / 10), u = n % 10; return T[t] + U[u]; }
const NUMS = [].concat(Array.from({ length: 21 }, (_, i) => i), [21, 23, 28, 30, 31, 33, 38, 40, 41, 48, 50, 60, 70, 80, 90, 99, 100, 105, 200, 300, 1000, 2000, 1066, 1492, 1999, 2026]);
const fmt = n => n >= 1000 ? String(n) : String(n);
const items = [];
NUMS.forEach(n => {
  const a = words(n), lv = n >= 100 ? 'e' : 'c';
  const cand = uniq([n - 1, n + 1, n - 2, n + 2, n + 10, n - 10, n * 10]).filter(x => x >= 0 && x !== n);
  let wr = cand.map(words); const nv = naive(n); if (nv && nv !== a) wr.unshift(nv);
  wr = uniq(wr).filter(x => x !== a);
  const why = 'The number ' + n + ' is ' + a + '.' + (naive(n) && naive(n) !== a ? ' The final vowel of the tens is dropped before ' + (n % 10 === 1 ? 'uno' : 'otto') + ': ' + a + '.' : '') + (/tré/.test(a) ? ' A compound ending in -tre takes an accent: ' + a + '.' : '');
  const it = { id: 'nm:' + n, lvl: lv, type: 'mk', grp: 'nm', prompt: String(n), gloss: 'Write the number in Italian', answers: [a], wrong: wr, explain: why, say: a };
  if (/é/.test(a)) it.accentNote = 'A compound ending in -tre takes an accent.';
  items.push(it);
  const dig = uniq([String(n), String(n).split('').reverse().join(''), String(n + 1), String(n - 1), String(n + 10), String(n - 10)]).filter(x => Number(x) >= 0 && !/^0\d/.test(x));
  items.push({ id: 'nd:' + n, lvl: lv, type: 'id', prompt: 'Which number is “' + a + '”?', answers: [String(n)], choices: [String(n)].concat(dig.filter(x => x !== String(n)).slice(0, 3)), explain: why, say: a });
});
// ordinals
const ORD = ['primo', 'secondo', 'terzo', 'quarto', 'quinto', 'sesto', 'settimo', 'ottavo', 'nono', 'decimo'];
const ORDX = [[11, 'undicesimo'], [12, 'dodicesimo'], [13, 'tredicesimo'], [20, 'ventesimo'], [100, 'centesimo']];
const ordn = n => n + 'º';
ORD.forEach((o, i) => {
  const n = i + 1, wr = uniq([ORD[(i + 1) % 10], ORD[(i + 9) % 10], ORD[(i + 2) % 10], words(n), o.slice(0, -1) + 'a']).filter(x => x !== o);
  items.push({ id: 'or:' + n, lvl: 'c', type: 'mk', grp: 'or', prompt: ordn(n) + ' (masculine)', gloss: 'Write the ordinal number', answers: [o], wrong: wr, explain: 'The ordinal for ' + n + ' is ' + o + '. The ordinals to 10th are irregular; from 11th they end in -esimo.', say: o });
});
ORDX.forEach(r => {
  const o = r[1], n = r[0], wr = uniq([words(n), o.replace(/esimo$/, 'o'), o.replace(/esimo$/, 'imo'), ORDX[(ORDX.findIndex(x => x[0] === n) + 1) % ORDX.length][1]]).filter(x => x !== o);
  items.push({ id: 'or:' + n, lvl: 'e', type: 'mk', grp: 'or', prompt: ordn(n) + ' (masculine)', gloss: 'Write the ordinal number', answers: [o], wrong: wr, explain: 'From 11th, the ordinal drops the final vowel of the cardinal and adds -esimo: ' + words(n) + ' gives ' + o + '.', say: o });
});
// time
const H12 = h => h === 1 ? 'una' : words(h);
function sayTime(h, m) {
  // returns [primary answer, alternatives] for a 12-hour style time h:m (h 1-12)
  let hh = h, tail = '';
  if (m === 0) tail = '';
  else if (m === 15) tail = ' e un quarto';
  else if (m === 30) tail = ' e mezza';
  else if (m < 30) tail = ' e ' + words(m);
  else { hh = h === 12 ? 1 : h + 1; tail = m === 45 ? ' meno un quarto' : ' meno ' + words(60 - m); }
  const hw = hh === 1 ? 'l’una' : 'le ' + H12(hh);
  let main = hw + tail;
  if (hh === 12 && m === 0) main = 'mezzogiorno';
  const pre = hh === 1 ? 'è ' : 'sono ';
  const base = hh === 12 && m === 0 ? ['è mezzogiorno', 'mezzogiorno'] : [pre + main, main];
  // the plain way of reading the clock is right too: le nove e quarantacinque, le tre e trenta
  const plain = (m >= 30 || m === 15) ? (h === 1 ? 'l’una' : 'le ' + H12(h)) + ' e ' + words(m) : '';
  if (plain) base.push((h === 1 ? 'è ' : 'sono ') + plain, plain);
  if (h === 12 && m === 30) base.push('è mezzogiorno e mezzo', 'mezzogiorno e mezzo', 'è mezzogiorno e mezza', 'mezzogiorno e mezza');
  const alts = m === 30 ? base.concat(base.map(b => b.replace(/ e mezza$/, ' e mezzo'))) : base;
  return alts;
}
const TIMES = [[3, 0], [1, 0], [12, 0], [4, 15], [1, 15], [7, 30], [2, 10], [6, 20], [9, 45], [11, 50], [8, 55], [5, 40], [10, 25], [12, 45], [12, 30]];
TIMES.forEach(t => {
  const a = sayTime(t[0], t[1]), others = TIMES.filter(x => x !== t).map(x => sayTime(x[0], x[1])[0]);
  // plausible wrong ones: same minutes with hour changed, or e/meno confused
  const w = [];
  const wh = t[0] === 12 ? 1 : t[0] + 1;
  if (t[1] !== 0 && t[1] !== 30) w.push(sayTime(wh, t[1])[0], sayTime(t[0], 60 - t[1])[0]);
  if (t[1] === 30) w.push(sayTime(wh, 30)[0], sayTime(t[0], 15)[0]);
  if (t[1] === 0) w.push(sayTime(wh, 0)[0], sayTime(t[0], 30)[0]);
  const wr = uniq(w.concat(others)).filter(x => !a.includes(x));
  const clock = t[0] + '.' + (t[1] < 10 ? '0' + t[1] : t[1]);
  const why = 'The time ' + clock + ' is said "' + a[0] + '". ' + (t[1] === 0 ? '' : t[1] > 30 ? 'Past the half hour, Italian says "meno" with the next hour. ' : 'Up to the half hour, Italian says "e" with the minutes. ') + (a[0].includes('è ') ? 'One o’clock, noon and midnight take the singular è.' : 'From two o’clock the verb is plural: sono le ...');
  items.push({ id: 'tm:' + t.join('.'), lvl: t[1] % 5 !== 0 || t[0] === 12 ? 'e' : 'c', type: 'mk', grp: 'tm', prompt: 'What time is it?  ' + clock + (t[0] === 12 && t[1] === 0 ? ' (midday)' : ''), gloss: 'Say the time in full', answers: a, wrong: wr, explain: why, say: a[0] });
});
const T24 = [[13, 0], [15, 30], [18, 45], [20, 10], [22, 0], [14, 15], [17, 25]];
T24.forEach(t => {
  const m = t[1], core = m === 0 ? 'le ' + words(t[0]) : 'le ' + words(t[0]) + ' e ' + words(m);
  const a = ['sono ' + core, core];
  const wr = uniq([ 'le ' + words(t[0] - 12) + (m === 0 ? '' : ' e ' + words(m)), 'le ' + words(t[0] + 1) + (m === 0 ? '' : ' e ' + words(m)), 'le ' + words(t[0]) + ' meno ' + words(m || 5) ]).map(x => x).filter(x => x !== core && x !== 'sono ' + core);
  const clock = t[0] + '.' + (m < 10 ? '0' + m : m);
  items.push({ id: 't24:' + t.join('.'), lvl: 'e', type: 'mk', grp: 't24', prompt: 'Say this time as an announcement:  ' + clock, gloss: '24-hour clock', answers: a, wrong: wr, explain: 'On the 24-hour clock the hour and the minutes are said in full: ' + core + '.', say: a[0] });
});
// tables
const DAYS = [['Monday', 'lunedì'], ['Tuesday', 'martedì'], ['Wednesday', 'mercoledì'], ['Thursday', 'giovedì'], ['Friday', 'venerdì'], ['Saturday', 'sabato'], ['Sunday', 'domenica']];
const MONTHS = [['January', 'gennaio'], ['February', 'febbraio'], ['March', 'marzo'], ['April', 'aprile'], ['May', 'maggio'], ['June', 'giugno'], ['July', 'luglio'], ['August', 'agosto'], ['September', 'settembre'], ['October', 'ottobre'], ['November', 'novembre'], ['December', 'dicembre']];
const rowOf = (pre, en, it, lbl) => ({ label: en, cells: [{ id: pre + ':' + it, label: lbl, value: it, answers: [it], prompt: en + ' in Italian', explain: en + ' is ' + it + (/dì$/.test(it) ? '. Days ending in -dì take an accent and are masculine.' : '.'), accentNote: /ì$/.test(it) ? 'Remember the written accent on the final vowel.' : undefined }] });
const tables = [
  { id: 'dy', label: 'Days', rows: DAYS.map(d => rowOf('td', d[0], d[1], 'Italian')) },
  { id: 'mo', label: 'Months', rows: MONTHS.map(d => rowOf('tmo', d[0], d[1], 'Italian')) },
  { id: 'nu', label: 'Numbers', rows: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 30, 40, 50, 60, 70, 80, 90, 100, 1000].map(n => ({ label: String(n), cells: [{ id: 'tn:' + n, label: 'Italian', value: words(n), answers: [words(n)], prompt: n + ' in Italian', explain: 'The number ' + n + ' is ' + words(n) + '.' }] })) },
  { id: 'od', label: 'Ordinals', rows: ORD.map((o, i) => ({ label: ordn(i + 1), cells: [{ id: 'to:' + (i + 1), label: 'Masculine', value: o, answers: [o], prompt: 'Ordinal ' + ordn(i + 1) + ' (masculine)', explain: 'The ordinal for ' + (i + 1) + ' is ' + o + '.' }, { id: 'tof:' + (i + 1), label: 'Feminine', value: o.slice(0, -1) + 'a', answers: [o.slice(0, -1) + 'a'], prompt: 'Ordinal ' + ordn(i + 1) + ' (feminine)', explain: 'The feminine of ' + o + ' is ' + o.slice(0, -1) + 'a.' }] })) }
];
// group || level || sentence || cue || English || right || wrong || explanation
const RAW = `
dt || c || Oggi è il ___ maggio. ||  || Today is the first of May. || primo || uno|prima|secondo || The first day of a month is the one date that uses the ordinal: il primo maggio.
dt || c || Oggi è il ___ giugno. ||  || Today is the second of June. || due || secondo|seconda|duo || Dates other than the first use the cardinal number: il due giugno.
dt || c || Il Natale è il venticinque ___. ||  || Christmas is on the twenty-fifth of December. || dicembre || gennaio|novembre|ottobre || Christmas Day is the twenty-fifth of December. Months have no capital letter.
dt || c || La festa è il ___ dicembre. ||  || The party is on the twenty-fifth of December. || venticinque || venticinquesimo|venti cinque|ventesimo || Dates use the cardinal number: il venticinque dicembre.
dt || c || Il giorno dopo il lunedì è il ___. ||  || The day after Monday is Tuesday. || martedì || mercoledì|giovedì|domenica || The day after lunedì is martedì.
dt || c || Il giorno prima di sabato è ___. ||  || The day before Saturday is Friday. || venerdì || giovedì|domenica|lunedì || The day before sabato is venerdì.
dt || c || Dopo giugno viene ___. ||  || After June comes July. || luglio || agosto|maggio|settembre || The month after giugno is luglio.
dt || c || Il mese prima di marzo è ___. ||  || The month before March is February. || febbraio || gennaio|aprile|maggio || The month before marzo is febbraio.
dt || c || In Italia il primo giorno dell'anno è il primo ___. ||  || In Italy, the first day of the year is the first of January. || gennaio || febbraio|dicembre|giugno || The first month is gennaio.
dt || c || Sono nato ___ 1999. ||  || I was born in 1999. || nel || in|a|il || Years take nel: nel 1999 (nel millenovecentonovantanove).
dt || c || Il mio compleanno è ___ 12 aprile. ||  || My birthday is on 12 April. || il || al|del|nel || A date takes the article il: il dodici aprile.
dt || c || Vado in Italia ___ agosto. ||  || I am going to Italy in August. || in/ad || a|nel|di || Months take in (or ad before a vowel): in agosto, ad agosto.
dt || e || Nel ___ (1492) Colombo scoprì l'America. ||  || In 1492 Columbus discovered America. || millequattrocentonovantadue || millequattrocentonovantatré|millequattrocentottantadue|milleduecentonovantadue || Years are written as one number: millequattrocentonovantadue.
dt || e || Sono nato nel ___ (1999). ||  || I was born in 1999. || millenovecentonovantanove || millenovecentonovantotto|milleottocentonovantanove|millenovecentonovanta || Years are written as one number: millenovecentonovantanove.
or || c || Questa è la ___ volta che vengo in Italia. || (3rd) || This is the third time I have come to Italy. || terza || terzo|tre|terze || An ordinal agrees with its noun: volta is feminine singular, so terza.
or || c || Questa è la ___ volta che parlo italiano. || (1st) || This is the first time I have spoken Italian. || prima || primo|uno|prime || An ordinal agrees with its noun: volta is feminine singular, so prima.
or || c || Il ___ giorno di scuola è sempre difficile. || (1st) || The first day of school is always hard. || primo || prima|uno|primi || An ordinal agrees with its noun: giorno is masculine singular, so primo.
or || c || Abito al ___ piano. || (5th) || I live on the fifth floor. || quinto || quinta|cinque|quarto || Piano is masculine, so the ordinal is quinto.
or || c || Siamo nel ventunesimo ___. ||  || We are in the twenty-first century. || secolo || anno|decennio|millennio || Secolo means "century", and the ordinal agrees: ventunesimo (masculine).
or || e || Le ___ pagine del libro sono noiose. || (1st, plural) || The first pages of the book are boring. || prime || primi|prima|primo || An ordinal agrees with its noun: pagine is feminine plural, so prime.
tm || c || Che ore sono? Sono le tre e ___. ||  || What time is it? It is half past three. || mezza/mezzo || mezzo giorno|metà|quarto || Half past is e mezza: le tre e mezza.
tm || c || Sono le due e un ___. ||  || It is a quarter past two. || quarto || quarta|terzo|mezzo || A quarter past is e un quarto: le due e un quarto.
tm || c || Sono le quattro ___ un quarto. ||  || It is a quarter to four. || meno || e|per|fra || Minutes to the next hour are expressed with meno: le quattro meno un quarto.
tm || c || Sono le sei ___ dieci. ||  || It is ten past six. || e || meno|per|fra || Minutes past the hour use e: le sei e dieci.
tm || c || Sono le otto meno ___. ||  || It is five to eight. || cinque || cinquanta|quinto|quindici || Five minutes to eight is le otto meno cinque.
tm || c || Sono le dodici del giorno: è ___. ||  || It is twelve o'clock in the day: it is midday. || mezzogiorno || mezzanotte|mezzo|mezza || Midday is mezzogiorno and midnight is mezzanotte.
tm || c || Di solito vado a letto a ___. ||  || I usually go to bed at midnight. || mezzanotte || mezzogiorno|mezza|mezzo || Midnight is mezzanotte. With midnight and noon, "at" is a, not alle.
tm || c || È l'una e ___. ||  || It is half past one. || mezza/mezzo || mezzo giorno|metà|quarto || For one o'clock the verb is singular (è l'una). Half past is e mezza.
tm || c || Il film comincia ___ otto. ||  || The film starts at eight. || alle || a|all'|ore || "At" with a time is alle (le ore): alle otto.
tm || c || Il treno parte alle ___ e trenta. ||  || The train leaves at 14.30. || quattordici || due|undici|quindici || On a timetable the 24-hour clock is used, and the hour is said in full: le quattordici e trenta.
`.trim().split('\n').map(l => l.split(' || ').map(x => x.trim()));
QE.sbank({ understand: [
 [
  "How is the number 23 written in words?",
  "ventitré",
  [
   "ventitre",
   "ventetré",
   "venti tré"
  ],
  "Compounds ending in -tre take an accent on the final vowel: ventitré, trentatré. Tens are joined to the unit in one word."
 ],
 [
  "How is the number 28 written in words?",
  "ventotto",
  [
   "ventiotto",
   "venti otto",
   "ventocto"
  ],
  "The tens lose their final vowel before uno and otto: ventuno, trentuno, ventotto, quarantotto."
 ],
 [
  "How is 2000 written in words?",
  "duemila",
  [
   "duemille",
   "due mille",
   "dumila"
  ],
  "Mille becomes -mila in the plural, and the number is written as one word: duemila, tremila."
 ],
 [
  "Which is correct for \"1 May\"?",
  "il primo maggio",
  [
   "il uno maggio",
   "l'uno maggio",
   "il primo Maggio"
  ],
  "Dates use the cardinal number with the article, except for the first, which is primo: il primo maggio, il due giugno. Days and months have no capital letter."
 ],
 [
  "What is the difference between \"il lunedì\" and \"lunedì\"?",
  "On Mondays (habitually), and on Monday (a particular one)",
  [
   "On Monday (a particular one), and on Mondays (habitually)",
   "There is no difference",
   "Last Monday, and next Monday"
  ],
  "With the article, the day means a habit: il lunedì vado in palestra. Without it, the day is a particular one: lunedì vado in palestra."
 ],
 [
  "How do you say \"It is one o'clock\"?",
  "È l'una",
  [
   "Sono le una",
   "Sono l'una",
   "È le una"
  ],
  "For one o'clock, noon and midnight the verb is singular: è l'una, è mezzogiorno, è mezzanotte. From two o'clock it is plural: sono le tre."
 ]
], lines: RAW, extra: items, tables, groups: [['nm', 'Numbers'], ['or', 'Ordinals'], ['dt', 'Days and dates'], ['tm', 'Time'], ['t24', '24-hour clock']] });
QE.models(document.getElementById('models'), [
 [
  "Mia sorella ha {ventitré} anni.",
  "My sister is twenty-three.",
  "A compound ending in -tre takes an accent: ventitré."
 ],
 [
  "Nella classe ci sono {ventotto} alunni.",
  "There are twenty-eight pupils in the class.",
  "The tens lose their final vowel before otto: ventotto."
 ],
 [
  "La città ha più di {duemila} anni.",
  "The city is more than two thousand years old.",
  "Mille becomes -mila in the plural, and the number is one word: duemila."
 ],
 [
  "L'Italia è diventata una repubblica {nel} {millenovecentoquarantasei}.",
  "Italy became a republic in 1946.",
  "Years are said as one long number, with nel."
 ],
 [
  "Il {primo} maggio è la festa del lavoro.",
  "The first of May is Labour Day.",
  "Dates use the cardinal number, except for the first, which is primo. Months have no capital letter."
 ],
 [
  "Il {venticinque} dicembre è Natale.",
  "The twenty-fifth of December is Christmas.",
  "The date is the cardinal number with the article: il venticinque dicembre."
 ],
 [
  "{Il lunedì} vado in palestra, ma {lunedì} vado dal dentista.",
  "On Mondays I go to the gym, but on Monday I am going to the dentist.",
  "With the article the day means a habit. Without it, it means one particular day."
 ],
 [
  "Sono {le tre e mezza}: la lezione comincia {alle quattro}.",
  "It is half past three: the lesson begins at four.",
  "From two o'clock the verb is plural: sono le tre. Minutes past use e, and \"at\" is alle."
 ]
]);
QE.reading(document.getElementById('reading'), {
 "title": "Read it: dates, times and numbers",
 "intro": "A short text with dates, times and numbers.",
 "lines": [
  [
   "",
   "Il mio compleanno è {il ventitré} marzo.",
   "My birthday is on the twenty-third of March."
  ],
  [
   "",
   "Quest'anno [compio|I turn] {ventotto} anni.",
   "This year I turn twenty-eight."
  ],
  [
   "",
   "La festa comincia {alle otto} di sera.",
   "The party begins at eight in the evening."
  ],
  [
   "",
   "{Sono le sette e mezza}: [devo uscire|I must leave]!",
   "It is half past seven: I must leave!"
  ],
  [
   "",
   "Il mio ufficio è al {terzo} [piano|floor].",
   "My office is on the third floor."
  ],
  [
   "",
   "{Il lunedì} lavoro, ma {sabato} vado al mare.",
   "On Mondays I work, but on Saturday I am going to the seaside."
  ],
  [
   "",
   "{Il primo} gennaio non lavoro: è [Capodanno|New Year's Day].",
   "On the first of January I do not work: it is New Year's Day."
  ]
 ],
 "questions": [
  [
   "When is the speaker's birthday?",
   "On the twenty-third of March",
   [
    "On the third of March",
    "On the twenty-eighth of March",
    "On the first of May"
   ],
   "Il ventitré marzo. Ventitré is written as one word, with an accent on the final e."
  ],
  [
   "How old is the speaker turning?",
   "Twenty-eight",
   [
    "Twenty-three",
    "Thirty-eight",
    "Eighteen"
   ],
   "Compio ventotto anni."
  ],
  [
   "What time does the party begin?",
   "At eight in the evening",
   [
    "At seven",
    "At nine",
    "At midday"
   ],
   "La festa comincia alle otto di sera."
  ],
  [
   "What time is it in the fourth sentence?",
   "Half past seven",
   [
    "A quarter past seven",
    "Seven o'clock",
    "Half past eight"
   ],
   "Sono le sette e mezza. From two o'clock on, the verb is plural: sono le."
  ],
  [
   "On which floor is the speaker's office?",
   "The third floor",
   [
    "The first floor",
    "The ground floor",
    "The fifth floor"
   ],
   "Terzo piano: terzo is an ordinal number."
  ]
 ]
});
QE.writing(document.getElementById('writing'), [
 [
  "I am twenty-three years old.",
  [
   "Ho ventitré anni",
   "Io ho ventitré anni"
  ],
  "Ventitré is one word with an accent."
 ],
 [
  "The lesson begins at half past eight.",
  [
   "La lezione comincia alle otto e mezza",
   "La lezione inizia alle otto e mezza",
   "La lezione comincia alle otto e trenta",
   "La lezione inizia alle otto e trenta"
  ],
  "Alle + hour, then e mezza for half past."
 ],
 [
  "My birthday is on the first of May.",
  [
   "Il mio compleanno è il primo maggio"
  ],
  "The first of the month is il primo."
 ],
 [
  "It is one o'clock.",
  [
   "È l'una"
  ],
  "Only one o'clock is singular: è l'una."
 ],
 [
  "I go to the gym on Mondays.",
  [
   "Vado in palestra il lunedì",
   "Il lunedì vado in palestra",
   "Io vado in palestra il lunedì"
  ],
  "Il lunedì means \"on Mondays\"."
 ],
 [
  "There are twenty-eight pupils in the class.",
  [
   "Nella classe ci sono ventotto alunni",
   "In classe ci sono ventotto alunni",
   "Nella classe ci sono ventotto studenti",
   "In classe ci sono ventotto studenti"
  ],
  "Venti loses its final vowel before otto: ventotto."
 ]
]);
QE.ready();
return { words };   // for js/why.js
  }
};
