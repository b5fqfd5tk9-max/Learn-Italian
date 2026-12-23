/* Nouns, adjectives and plurals. Notes are in sections (one per heading); the function holds the exercise data and is run by js/engine.js. */
TOPICS['nouns'] = {
  title: 'Nouns, adjectives and plurals',
  desc: `Gender, regular and irregular plurals, and how adjectives agree with the noun.`,
  latin: `<strong>Latin comparison.</strong> Most Italian nouns come from the Latin accusative singular with the final <i>-m</i> dropped (<i>lupum</i>, <i lang="it">lupo</i>; <i>rosam</i>, <i lang="it">rosa</i>; <i>montem</i>, <i lang="it">monte</i>), while the plurals come from the nominative: <i>lupi</i> gives <i lang="it">lupi</i> and <i>rosae</i> gives <i lang="it">rose</i>. The feminine plurals <i lang="it">le uova</i> and <i lang="it">le braccia</i> descend from the Latin neuter plurals <i>ova</i> and <i>bracchia</i>. Endings such as <i lang="it">-tà</i> (<i>civitas</i>, <i lang="it">città</i>) and <i lang="it">-zione</i> (<i>lectio</i>, <i lang="it">lezione</i>) keep their Latin gender, and <i lang="it">la mano</i> is feminine like <i>manus</i>. The Greek neuter nouns in <i>-ma</i> (<i>problema</i>) became masculine in Italian.`,
  sections: [
    { h: `Gender`, html: `
<ul>
<li>Nouns in <i lang="it">-o</i> are usually masculine and nouns in <i lang="it">-a</i> usually feminine (<i lang="it">libro, casa</i>). Nouns in <i lang="it">-e</i> can be either, so each one is learnt with its article (<i lang="it">il mare, la notte</i>).</li>
<li>Nouns in <i lang="it">-tà</i> and <i lang="it">-tù</i> (<i lang="it">città, università</i>) and in <i lang="it">-zione</i> and <i lang="it">-sione</i> (<i lang="it">lezione, stazione</i>) are feminine. Nouns in <i lang="it">-ore</i> (<i lang="it">fiore</i>) are masculine.</li>
<li>Many nouns of Greek origin in <i lang="it">-ma</i> are masculine (<i lang="it">il problema, il programma, il sistema, il tema, il clima</i>), as are <i lang="it">il cinema, il pianeta, il poeta</i>.</li>
<li>Exceptions to learn: <i lang="it">la mano</i> (feminine, in <i lang="it">-o</i>) and the shortened words <i lang="it">la foto, la moto, l'auto, la radio</i>, which keep the gender of the longer word (<i lang="it">fotografia, motocicletta, automobile</i>).</li>
</ul>` },
    { h: `Regular plurals`, html: `
<ul>
<li><i lang="it">-o</i> becomes <i lang="it">-i</i> (<i lang="it">libro, libri</i>); <i lang="it">-a</i> becomes <i lang="it">-e</i> (<i lang="it">casa, case</i>); <i lang="it">-e</i> becomes <i lang="it">-i</i> (<i lang="it">studente, studenti</i>).</li>
<li>Masculine nouns in <i lang="it">-a</i> take <i lang="it">-i</i> (<i lang="it">problema, problemi; poeta, poeti</i>).</li>
</ul>` },
    { h: `Spelling changes`, html: `
<ul>
<li><strong>Hard c and g.</strong> Words in <i lang="it">-ca</i> and <i lang="it">-ga</i> become <i lang="it">-che</i> and <i lang="it">-ghe</i> (<i lang="it">amica, amiche; banca, banche</i>). Most words in <i lang="it">-co</i> and <i lang="it">-go</i> become <i lang="it">-chi</i> and <i lang="it">-ghi</i> (<i lang="it">parco, parchi; lago, laghi; albergo, alberghi</i>). The <i lang="it">h</i> keeps the sound hard.</li>
<li><strong>-co with the stress on the third-last syllable</strong> usually becomes <i lang="it">-ci</i> (<i lang="it">medico, medici; meccanico, meccanici</i>). <i lang="it">Amico</i> and <i lang="it">nemico</i> are stressed on the second-last syllable but still take <i lang="it">-ci</i>: <i lang="it">amici, nemici</i>.</li>
<li><strong>-cia and -gia after a consonant</strong> lose the <i lang="it">i</i> (<i lang="it">arancia, arance; spiaggia, spiagge; pioggia, piogge</i>). <i lang="it">Arancie</i> is also seen, but <i lang="it">arance</i> is the usual form.</li>
<li><strong>-ia otherwise</strong> becomes <i lang="it">-ie</i> (<i lang="it">storia, storie; famiglia, famiglie; farmacia, farmacie; camicia, camicie</i>).</li>
<li><strong>-io</strong> with an unstressed <i lang="it">i</i> loses it (<i lang="it">negozio, negozi; studio, studi; occhio, occhi</i>). In <i lang="it">zio</i> the <i lang="it">i</i> is stressed, so both are kept: <i lang="it">zii</i>.</li>
</ul>` },
    { h: `Invariable nouns`, html: `
<p>These have the same form in the singular and the plural: nouns ending in a stressed vowel (<i lang="it">città, università, caffè, lunedì</i>), nouns ending in a consonant (<i lang="it">sport, film, bar, computer</i>), shortened words (<i lang="it">foto, auto, moto, radio, cinema</i>) and <i lang="it">euro</i>. The article shows the number: <i lang="it">il film, i film; la città, le città</i>.</p>` },
    { h: `Irregular plurals`, html: `
<ul>
<li><i lang="it">uomo, uomini</i></li>
<li><i lang="it">mano, mani</i> (still feminine)</li>
<li>Masculine in the singular and feminine in the plural, with the ending <i lang="it">-a</i>: <i lang="it">l'uovo, le uova; il dito, le dita; il braccio, le braccia; il paio, le paia</i></li>
</ul>` },
    { h: `Adjectives`, html: `
<ul>
<li><strong>Four endings</strong> (<i lang="it">alto</i>): <i lang="it">alto, alta, alti, alte</i>. The same spelling changes apply as for nouns: <i lang="it">ricco, ricchi, ricche; lungo, lunghi, lunghe; simpatico, simpatici, simpatiche; tedesco, tedeschi, tedesche; grigio, grigi, grigie</i>.</li>
<li><strong>Two endings</strong> (<i lang="it">grande</i>): <i lang="it">grande</i> for both genders in the singular, <i lang="it">grandi</i> for both in the plural.</li>
<li><strong>Invariable</strong>: <i lang="it">blu</i> and <i lang="it">rosa</i> never change (<i lang="it">due gonne rosa, i pantaloni blu</i>).</li>
<li>An adjective agrees in gender and number with its noun. For a mixed group the masculine plural is used.</li>
<li>Colours and nationalities follow the noun (<i lang="it">una gonna rossa, un ragazzo inglese</i>), and nationalities are written with a small letter. Many common adjectives of beauty, age, goodness and size (<i lang="it">bello, brutto, giovane, vecchio, nuovo, buono, cattivo, grande, piccolo</i>) often go before the noun, but they may also follow it, and the position can change the sense: <i lang="it">un vecchio amico</i> is a friend of long standing, <i lang="it">un amico vecchio</i> is an elderly friend.</li>
<li><i lang="it">Buono</i> shortens like <i lang="it">un</i>: <i lang="it">un buon libro, un buon amico, una buona idea</i>, but <i lang="it">un buono studente</i>. This is not practised on this page.</li>
</ul>` },
    { h: `Pronunciation`, html: `
<ul>
<li><i lang="it">Ch</i> and <i lang="it">gh</i> are hard (<i lang="it">amiche, laghi</i>), while <i lang="it">ci</i> and <i lang="it">ce</i>, <i lang="it">gi</i> and <i lang="it">ge</i> are soft (<i lang="it">amici, arance, spiagge</i>).</li>
<li>Double consonants are held longer: <i lang="it">spiagge</i>, <i lang="it">piogge</i>.</li>
</ul>` },
  ],
  run: function (QE, document) {
const { h, sample, shuffle } = QE;
const uniq = a => a.filter((x, i) => a.indexOf(x) === i);

const PAT = {
  reg: 'Regular: -o to -i, -a to -e, -e to -i',
  h: 'Hard c and g: -ca, -ga to -che, -ghe; -co, -go to -chi, -ghi',
  ci: '-co to -ci (stress on the third-last syllable, amico, nemico)',
  cia: '-cia, -gia after a consonant: -ce, -ge',
  ia: '-ia to -ie',
  io: '-io to -i, and zio to zii',
  ma: 'Masculine nouns in -a to -i',
  inv: 'Invariable nouns',
  irr: 'Irregular plurals'
};
const PORDER = ['reg', 'h', 'ci', 'cia', 'ia', 'io', 'ma', 'inv', 'irr'];
// [singular, plural, gender of singular, gender of plural, English, pattern, level, accepted alternative plurals]
const N = [
  ['libro', 'libri', 'm', 'm', 'book', 'reg', 'c'], ['casa', 'case', 'f', 'f', 'house', 'reg', 'c'], ['studente', 'studenti', 'm', 'm', 'student (male)', 'reg', 'c'],
  ['studentessa', 'studentesse', 'f', 'f', 'student (female)', 'reg', 'c'], ['ragazzo', 'ragazzi', 'm', 'm', 'boy', 'reg', 'c'], ['ragazza', 'ragazze', 'f', 'f', 'girl', 'reg', 'c'],
  ['mare', 'mari', 'm', 'm', 'sea', 'reg', 'c'], ['chiesa', 'chiese', 'f', 'f', 'church', 'reg', 'c'], ['nome', 'nomi', 'm', 'm', 'name', 'reg', 'c'],
  ['lezione', 'lezioni', 'f', 'f', 'lesson', 'reg', 'c'], ['giornale', 'giornali', 'm', 'm', 'newspaper', 'reg', 'c'], ['lingua', 'lingue', 'f', 'f', 'language', 'reg', 'c'],
  ['pizza', 'pizze', 'f', 'f', 'pizza', 'reg', 'e'], ['moglie', 'mogli', 'f', 'f', 'wife', 'reg', 'e'], ['stazione', 'stazioni', 'f', 'f', 'station', 'reg', 'e'],
  ['amica', 'amiche', 'f', 'f', 'friend (female)', 'h', 'c'], ['banca', 'banche', 'f', 'f', 'bank', 'h', 'c'], ['parco', 'parchi', 'm', 'm', 'park', 'h', 'c'],
  ['lago', 'laghi', 'm', 'm', 'lake', 'h', 'c'], ['albergo', 'alberghi', 'm', 'm', 'hotel', 'h', 'c'], ['fabbrica', 'fabbriche', 'f', 'f', 'factory', 'h', 'e'],
  ['luogo', 'luoghi', 'm', 'm', 'place', 'h', 'e'], ['gioco', 'giochi', 'm', 'm', 'game', 'h', 'e'],
  ['amico', 'amici', 'm', 'm', 'friend (male)', 'ci', 'c'], ['medico', 'medici', 'm', 'm', 'doctor', 'ci', 'c'], ['meccanico', 'meccanici', 'm', 'm', 'mechanic', 'ci', 'c'],
  ['tecnico', 'tecnici', 'm', 'm', 'technician', 'ci', 'e'], ['nemico', 'nemici', 'm', 'm', 'enemy', 'ci', 'e'],
  ['arancia', 'arance', 'f', 'f', 'orange (fruit)', 'cia', 'c', ['arancie']], ['spiaggia', 'spiagge', 'f', 'f', 'beach', 'cia', 'c'], ['pioggia', 'piogge', 'f', 'f', 'rain', 'cia', 'c'],
  ['provincia', 'province', 'f', 'f', 'province', 'cia', 'e'], ['faccia', 'facce', 'f', 'f', 'face', 'cia', 'e'],
  ['storia', 'storie', 'f', 'f', 'story, history', 'ia', 'c'], ['famiglia', 'famiglie', 'f', 'f', 'family', 'ia', 'c'], ['farmacia', 'farmacie', 'f', 'f', 'chemist', 'ia', 'c'],
  ['camicia', 'camicie', 'f', 'f', 'shirt', 'ia', 'c'], ['libreria', 'librerie', 'f', 'f', 'bookshop', 'ia', 'e'], ['valigia', 'valigie', 'f', 'f', 'suitcase', 'ia', 'e', ['valige']],
  ['negozio', 'negozi', 'm', 'm', 'shop', 'io', 'c'], ['studio', 'studi', 'm', 'm', 'study', 'io', 'c'], ['orologio', 'orologi', 'm', 'm', 'watch, clock', 'io', 'c'],
  ['occhio', 'occhi', 'm', 'm', 'eye', 'io', 'c'], ['zio', 'zii', 'm', 'm', 'uncle', 'io', 'c'], ['figlio', 'figli', 'm', 'm', 'son', 'io', 'e'],
  ['viaggio', 'viaggi', 'm', 'm', 'journey', 'io', 'e'], ['ufficio', 'uffici', 'm', 'm', 'office', 'io', 'e'],
  ['problema', 'problemi', 'm', 'm', 'problem', 'ma', 'c'], ['programma', 'programmi', 'm', 'm', 'programme', 'ma', 'c'], ['sistema', 'sistemi', 'm', 'm', 'system', 'ma', 'e'],
  ['tema', 'temi', 'm', 'm', 'theme, topic', 'ma', 'e'], ['poeta', 'poeti', 'm', 'm', 'poet', 'ma', 'e'], ['clima', 'climi', 'm', 'm', 'climate', 'ma', 'e'],
  ['città', 'città', 'f', 'f', 'town, city', 'inv', 'c'], ['università', 'università', 'f', 'f', 'university', 'inv', 'c'], ['caffè', 'caffè', 'm', 'm', 'coffee', 'inv', 'c'],
  ['sport', 'sport', 'm', 'm', 'sport', 'inv', 'c'], ['film', 'film', 'm', 'm', 'film', 'inv', 'c'], ['cinema', 'cinema', 'm', 'm', 'cinema', 'inv', 'c'],
  ['foto', 'foto', 'f', 'f', 'photo', 'inv', 'c'], ['auto', 'auto', 'f', 'f', 'car', 'inv', 'c'], ['bar', 'bar', 'm', 'm', 'bar, cafe', 'inv', 'e'],
  ['computer', 'computer', 'm', 'm', 'computer', 'inv', 'e'], ['euro', 'euro', 'm', 'm', 'euro', 'inv', 'e'], ['lunedì', 'lunedì', 'm', 'm', 'Monday', 'inv', 'e'],
  ['uomo', 'uomini', 'm', 'm', 'man', 'irr', 'c'], ['mano', 'mani', 'f', 'f', 'hand', 'irr', 'c'], ['uovo', 'uova', 'm', 'f', 'egg', 'irr', 'c'],
  ['dito', 'dita', 'm', 'f', 'finger', 'irr', 'c'], ['braccio', 'braccia', 'm', 'f', 'arm', 'irr', 'e'], ['paio', 'paia', 'm', 'f', 'pair', 'irr', 'e']
].map(a => ({ sg: a[0], pl: a[1], g: a[2], pg: a[3], en: a[4], pat: a[5], lvl: a[6], alt: a[7] || [] }));
const noun = s => N.find(n => n.sg === s);
const ns = lvl => N.filter(n => lvl === 'extended' || n.lvl === 'c');

// [m sg, f sg, m pl, f pl, English, type, level]
const A = [
  ['alto', 'alta', 'alti', 'alte', 'tall', '4', 'c'], ['basso', 'bassa', 'bassi', 'basse', 'short, low', '4', 'c'], ['nuovo', 'nuova', 'nuovi', 'nuove', 'new', '4', 'c'],
  ['vecchio', 'vecchia', 'vecchi', 'vecchie', 'old', '4', 'c'], ['piccolo', 'piccola', 'piccoli', 'piccole', 'small', '4', 'c'], ['bello', 'bella', 'belli', 'belle', 'beautiful', '4', 'c'],
  ['buono', 'buona', 'buoni', 'buone', 'good', '4', 'c'], ['cattivo', 'cattiva', 'cattivi', 'cattive', 'bad', '4', 'c'], ['simpatico', 'simpatica', 'simpatici', 'simpatiche', 'nice, friendly', '4', 'c'],
  ['ricco', 'ricca', 'ricchi', 'ricche', 'rich', '4', 'c'], ['stanco', 'stanca', 'stanchi', 'stanche', 'tired', '4', 'c'], ['lungo', 'lunga', 'lunghi', 'lunghe', 'long', '4', 'c'],
  ['bianco', 'bianca', 'bianchi', 'bianche', 'white', '4', 'c'], ['rosso', 'rossa', 'rossi', 'rosse', 'red', '4', 'c'], ['nero', 'nera', 'neri', 'nere', 'black', '4', 'c'],
  ['italiano', 'italiana', 'italiani', 'italiane', 'Italian', '4', 'c'], ['caro', 'cara', 'cari', 'care', 'dear, expensive', '4', 'c'],
  ['grande', 'grande', 'grandi', 'grandi', 'big, great', '2', 'c'], ['verde', 'verde', 'verdi', 'verdi', 'green', '2', 'c'], ['felice', 'felice', 'felici', 'felici', 'happy', '2', 'c'],
  ['facile', 'facile', 'facili', 'facili', 'easy', '2', 'c'], ['difficile', 'difficile', 'difficili', 'difficili', 'difficult', '2', 'c'], ['giovane', 'giovane', 'giovani', 'giovani', 'young', '2', 'c'],
  ['interessante', 'interessante', 'interessanti', 'interessanti', 'interesting', '2', 'c'], ['importante', 'importante', 'importanti', 'importanti', 'important', '2', 'c'],
  ['inglese', 'inglese', 'inglesi', 'inglesi', 'English', '2', 'c'], ['francese', 'francese', 'francesi', 'francesi', 'French', '2', 'c'],
  ['blu', 'blu', 'blu', 'blu', 'blue', 'i', 'c'], ['rosa', 'rosa', 'rosa', 'rosa', 'pink', 'i', 'c'],
  ['antipatico', 'antipatica', 'antipatici', 'antipatiche', 'unpleasant', '4', 'e'], ['economico', 'economica', 'economici', 'economiche', 'cheap', '4', 'e'],
  ['pratico', 'pratica', 'pratici', 'pratiche', 'practical', '4', 'e'], ['tedesco', 'tedesca', 'tedeschi', 'tedesche', 'German', '4', 'e'], ['largo', 'larga', 'larghi', 'larghe', 'wide', '4', 'e'],
  ['magro', 'magra', 'magri', 'magre', 'thin', '4', 'e'], ['grigio', 'grigia', 'grigi', 'grigie', 'grey', '4', 'e'], ['spagnolo', 'spagnola', 'spagnoli', 'spagnole', 'Spanish', '4', 'e'],
  ['giallo', 'gialla', 'gialli', 'gialle', 'yellow', '4', 'e'], ['triste', 'triste', 'tristi', 'tristi', 'sad', '2', 'e'], ['veloce', 'veloce', 'veloci', 'veloci', 'fast', '2', 'e'],
  ['dolce', 'dolce', 'dolci', 'dolci', 'sweet', '2', 'e']
].map(a => ({ m: a[0], f: a[1], mp: a[2], fp: a[3], en: a[4], type: a[5], lvl: a[6], forms: [a[0], a[1], a[2], a[3]] }));
const adj = m => A.find(a => a.m === m);
const as = lvl => A.filter(a => lvl === 'extended' || a.lvl === 'c');
const FLAB = ['masculine singular', 'feminine singular', 'masculine plural', 'feminine plural'];

// nouns used with adjectives: [singular, plural, gender]
const AGN = [['libro', 'libri', 'm'], ['casa', 'case', 'f'], ['ragazzo', 'ragazzi', 'm'], ['ragazza', 'ragazze', 'f'], ['amico', 'amici', 'm'], ['amica', 'amiche', 'f'],
  ['studente', 'studenti', 'm'], ['studentessa', 'studentesse', 'f'], ['giornale', 'giornali', 'm'], ['chiesa', 'chiese', 'f'], ['problema', 'problemi', 'm'], ['lezione', 'lezioni', 'f']];
const agn = s => AGN.find(x => x[0] === s);

// gender traps: [word, gender, reason]
const GT = [
  ['problema', 'm', 'Many nouns in -ma, from Greek, are masculine: il problema, i problemi.'], ['programma', 'm', 'Many nouns in -ma, from Greek, are masculine: il programma.'],
  ['sistema', 'm', 'Many nouns in -ma, from Greek, are masculine: il sistema.'], ['tema', 'm', 'Many nouns in -ma, from Greek, are masculine: il tema.'],
  ['clima', 'm', 'Many nouns in -ma, from Greek, are masculine: il clima.'], ['cinema', 'm', 'Cinema is masculine: il cinema. It is a shortened word and is invariable in the plural.'],
  ['pianeta', 'm', 'Pianeta is masculine: il pianeta.'], ['poeta', 'm', 'Poeta is masculine: il poeta, the poet (a woman is la poetessa).'],
  ['mano', 'f', 'Mano is feminine although it ends in -o: la mano, le mani.'], ['foto', 'f', 'Foto is short for fotografia, so it is feminine: la foto.'],
  ['moto', 'f', 'Moto is short for motocicletta, so it is feminine: la moto.'], ['auto', 'f', 'Auto is short for automobile, so it is feminine: l\'auto.'],
  ['radio', 'f', 'Radio is feminine: la radio.'], ['città', 'f', 'Nouns in -tà are feminine: la città.'], ['università', 'f', 'Nouns in -tà are feminine: l\'università.'],
  ['lezione', 'f', 'Nouns in -zione and -sione are feminine: la lezione.'], ['stazione', 'f', 'Nouns in -zione and -sione are feminine: la stazione.'],
  ['fiore', 'm', 'Nouns in -ore are masculine: il fiore.'], ['dottore', 'm', 'Nouns in -ore are masculine: il dottore.'],
  ['mare', 'm', 'Nouns in -e can be either gender, so mare has to be learnt: il mare.'], ['nome', 'm', 'Nouns in -e can be either gender, so nome has to be learnt: il nome.'],
  ['dente', 'm', 'Nouns in -e can be either gender, so dente has to be learnt: il dente.'], ['ponte', 'm', 'Nouns in -e can be either gender, so ponte has to be learnt: il ponte.'],
  ['notte', 'f', 'Nouns in -e can be either gender, so notte has to be learnt: la notte.'], ['chiave', 'f', 'Nouns in -e can be either gender, so chiave has to be learnt: la chiave.'],
  ['classe', 'f', 'Nouns in -e can be either gender, so classe has to be learnt: la classe.'], ['nave', 'f', 'Nouns in -e can be either gender, so nave has to be learnt: la nave.'],
  ['arte', 'f', 'Nouns in -e can be either gender, so arte has to be learnt: l\'arte (feminine).'], ['estate', 'f', 'Estate is feminine: l\'estate.']
];
const gt = w => GT.find(x => x[0] === w);

const ACCW = 'Words that end in a stressed vowel carry a written accent: città, università, caffè, lunedì.';
function why(n) {
  const sg = n.sg, pl = n.pl;
  switch (n.pat) {
    case 'reg': return sg + ' is regular: ' + (/o$/.test(sg) ? '-o becomes -i' : /a$/.test(sg) ? '-a becomes -e' : '-e becomes -i') + ', giving ' + pl + '.';
    case 'h': return 'The h is kept to keep the hard c or g sound: ' + sg + ', ' + pl + '.';
    case 'ci': return ['amico', 'nemico'].includes(sg) ? sg + ' is stressed on the second-last syllable but still takes -ci, so it has to be learnt: ' + pl + '.' : sg + ' is stressed on the third-last syllable, so -co becomes -ci: ' + pl + '.';
    case 'cia': return 'After a consonant, -cia and -gia lose the i in the plural: ' + sg + ', ' + pl + '.' + (n.alt.length ? ' The form ' + n.alt[0] + ' is also seen, but ' + pl + ' is the usual one.' : '');
    case 'ia': return 'The i is kept: -ia becomes -ie, giving ' + pl + '.' + (n.alt.length ? ' The form ' + n.alt[0] + ' is also used.' : '');
    case 'io': return sg === 'zio' ? 'In zio the i is stressed, so both i are kept: zii.' : sg + ' has an unstressed i, which is lost in the plural: ' + pl + '.';
    case 'ma': return 'Masculine nouns in -a form the plural in -i: ' + sg + ', ' + pl + '.';
    case 'inv': return sg + ' does not change in the plural' + (/(à|è|ì)$/.test(sg) ? ' (it ends in a stressed vowel)' : /o$|a$/.test(sg) ? ' (it is a shortened or borrowed word)' : ' (it ends in a consonant)') + ': ' + pl + '.';
    default: return ({ uomo: 'Uomo has the irregular plural uomini.', mano: 'Mano is feminine and its plural is mani.', uovo: 'Uovo has a feminine plural in -a: le uova (from Latin ova).', dito: 'Dito has a feminine plural in -a: le dita.', braccio: 'Braccio has a feminine plural in -a: le braccia.', paio: 'Paio has a feminine plural in -a: le paia.' })[sg];
  }
}
function naivePl(n) {
  const s = n.sg;
  switch (n.pat) {
    case 'h': return /[ca]$/.test(s) && /a$/.test(s) ? s.slice(0, -1) + 'e' : s.slice(0, -1) + 'i';
    case 'ci': return s.slice(0, -2) + 'chi';
    case 'io': return s === 'zio' ? 'zi' : s.slice(0, -1) + 'ii';
    case 'ma': return s.slice(0, -1) + 'e';
    case 'inv': case 'irr': return /[aeiouàèì]$/.test(s) ? s.slice(0, -1) + (/o$/.test(s) ? 'i' : /a$|à$/.test(s) ? 'e' : 'i') : s + 'i';
    default: return null;
  }
}
const GLAB = { ms: 'masculine singular', fs: 'feminine singular', mp: 'masculine plural', fp: 'feminine plural' };

function adjExplain(a, k, nounText) {
  const f = a.forms[k];
  let s = nounText ? nounText + ' is ' + FLAB[k] + '. ' : '';
  if (a.type === 'i') return s + a.m + ' is invariable, so it never changes: ' + f + '.';
  if (a.type === '2') return s + a.m + ' has two endings (-e in the singular, -i in the plural), so the form is ' + f + '.';
  s += a.m + ' has four endings, so the form is ' + f + '.';
  if (/[cg]o$/.test(a.m) && k >= 2 && /h/.test(f)) s += ' The h keeps the hard c or g sound.';
  if (/io$/.test(a.m) && k === 2) s += ' The unstressed i is lost before the plural -i.';
  return s;
}

const UND = QE.understand(document.getElementById('understand'), [
 [
  "Which of these nouns is feminine?",
  "la stazione",
  [
   "il problema",
   "il fiore",
   "il poeta"
  ],
  "Nouns in -zione and -sione are feminine (la stazione, la lezione). Il problema and il poeta are masculine nouns in -ma and -a, and nouns in -ore, such as il fiore, are masculine."
 ],
 [
  "How do nouns ending in -ca and -ga form their plural?",
  "-che and -ghe: amica, amiche; banca, banche",
  [
   "-ci and -gi: amici, banci",
   "-e only: amice, banche",
   "They do not change"
  ],
  "The h keeps the c and g hard before e: amica, amiche; banca, banche; riga, righe."
 ],
 [
  "What happens to -cia and -gia after a consonant in the plural?",
  "The i is lost: arancia, arance; spiaggia, spiagge",
  [
   "An h is added: aranchie, spiagghie",
   "Nothing changes: arancia, arancia",
   "The ending becomes -ci and -gi: aranci, spiaggi"
  ],
  "After a consonant the i is lost: arancia, arance and spiaggia, spiagge. Other -ia nouns become -ie: storia, storie."
 ],
 [
  "Which of these nouns is invariable, with the same singular and plural?",
  "città (le città)",
  [
   "libro (i libri)",
   "casa (le case)",
   "studente (gli studenti)"
  ],
  "Nouns ending in a stressed vowel do not change: la città, le città; il caffè, i caffè. The article shows the number."
 ],
 [
  "What is the plural of l'uovo (egg)?",
  "le uova",
  [
   "gli uovi",
   "le uove",
   "gli uova"
  ],
  "Uovo is masculine in the singular and feminine in the plural, with the ending -a: le uova. The same is true of il dito, le dita and il braccio, le braccia."
 ],
 [
  "What is the difference between \"un vecchio amico\" and \"un amico vecchio\"?",
  "A friend of long standing, and an elderly friend",
  [
   "An elderly friend, and a friend of long standing",
   "No difference at all",
   "A former friend, and a current friend"
  ],
  "Adjectives of age, beauty, goodness and size usually go before the noun, but they may also follow it, and the position can change the sense."
 ]
]);
function makeItem(id) {
  if (id.startsWith('u:')) return UND.make(id);
  const p = id.split(':'), k = p[0];
  if (k === 'pl') {
    const n = noun(p[1]); if (!n) return null;
    const ans = [n.pl].concat(n.alt);
    const opts = () => {
      const stem = /[aeiouàèì]$/.test(n.sg) ? n.sg.slice(0, -1) : n.sg;
      const nv = naivePl(n);
      const pool = uniq([stem + 'i', stem + 'e', stem + 'a', stem + 'o', n.sg].filter(x => x !== n.pl));
      let w = (nv && nv !== n.pl && !ans.includes(nv) ? [nv] : []);
      const rest = pool.filter(x => !ans.includes(x) && !w.includes(x));
      w = w.concat(sample(rest, 3 - w.length));
      return [n.pl].concat(w);
    };
    return { id, kind: 'plural', prompt: 'Plural of ' + n.sg, gloss: n.en, answers: ans, accentNote: /(à|è|ì)$/.test(n.pl) ? ACCW : undefined, opts, explain: why(n), say: n.pl };
  }
  if (k === 'ag') {
    const a = adj(p[1]), nn = agn(p[2]), num = p[3]; if (!a || !nn) return null;
    const kk = (num === 'p' ? 2 : 0) + (nn[2] === 'f' ? 1 : 0), f = a.forms[kk];
    const shown = num === 'p' ? nn[1] : nn[0];
    const opts = () => {
      const real = uniq(a.forms).filter(x => x !== f), st = a.m.slice(0, -1), naive = [];
      if (a.type === '4') { naive.push(st + 'i', st + 'e', st + 'a'); if (/co$/.test(a.m)) naive.push(a.m.slice(0, -2) + 'chi'); }
      if (a.type === '2') naive.push(st + 'a', st + 'o');
      const rest = uniq(naive).filter(x => !a.forms.includes(x));
      const nv = sample(rest, Math.min(1, rest.length));
      return [f].concat(nv, sample(real.concat(rest).filter(x => !nv.includes(x)), 3 - nv.length));
    };
    return { id, kind: 'agreement', prompt: shown + ' + ' + a.m, gloss: a.en + ' (make the adjective agree)', answers: [f], opts, explain: adjExplain(a, kk, shown), say: shown + ' ' + f };
  }
  if (k === 'gn') {
    const t = gt(p[1]); if (!t) return null;
    return { id, kind: 'gender', prompt: 'Is "' + t[0] + '" masculine or feminine?', answers: [t[1] === 'm' ? 'Masculine' : 'Feminine'], choices: ['Masculine', 'Feminine'], explain: t[2], say: t[0] };
  }
  if (k === 'idn') {
    const n = noun(p[1]), w = p[2]; if (!n || n.pat === 'inv') return null;
    const form = w === 's' ? n.sg : n.pl, gg = w === 's' ? n.g : n.pg;
    const lab = (gg === 'm' ? 'masculine' : 'feminine') + (w === 's' ? ' singular' : ' plural');
    return { id, kind: 'number', prompt: 'Gender and number of "' + form + '"', gloss: n.en, answers: [lab], choices: ['masculine singular', 'feminine singular', 'masculine plural', 'feminine plural'],
      explain: form + ' is ' + lab + (w === 'p' ? ' (the plural of ' + n.sg + '). ' + why(n) : '. ' + (gt(n.sg) ? gt(n.sg)[2] : n.sg + ' is ' + (n.g === 'm' ? 'masculine' : 'feminine') + '.')), say: form };
  }
  if (k === 'ta') {
    const a = adj(p[1]), kk = +p[2]; if (!a) return null;
    return { id, kind: 'table', prompt: a.m + ': ' + FLAB[kk], gloss: a.en, answers: [a.forms[kk]], explain: adjExplain(a, kk, '') };
  }
  if (k === 'tn') {
    const n = noun(p[1]); if (!n) return null;
    return { id, kind: 'table', prompt: 'Plural of ' + n.sg, gloss: n.en, answers: [n.pl].concat(n.alt), accentNote: /(à|è|ì)$/.test(n.pl) ? ACCW : undefined, explain: why(n) };
  }
  if (k === 'tr') {
    const T = { no: ['Plural ending of nouns in -o', ['-i', 'i'], '-o becomes -i.'], na: ['Plural ending of nouns in -a', ['-e', 'e'], '-a becomes -e (but masculine nouns in -a take -i).'], ne: ['Plural ending of nouns in -e', ['-i', 'i'], '-e becomes -i.'],
      a40: ['Four-ending adjective: masculine singular ending', ['-o', 'o'], 'The masculine singular ends in -o.'], a41: ['Four-ending adjective: feminine singular ending', ['-a', 'a'], 'The feminine singular ends in -a.'],
      a42: ['Four-ending adjective: masculine plural ending', ['-i', 'i'], 'The masculine plural ends in -i.'], a43: ['Four-ending adjective: feminine plural ending', ['-e', 'e'], 'The feminine plural ends in -e.'],
      a20: ['Two-ending adjective: singular ending', ['-e', 'e'], 'The singular, masculine and feminine, ends in -e.'], a21: ['Two-ending adjective: plural ending', ['-i', 'i'], 'The plural, masculine and feminine, ends in -i.'] }[p[1]];
    if (!T) return null;
    return { id, kind: 'table', prompt: T[0], answers: T[1], explain: T[2] };
  }
  return null;
}

let focus = 'mix', tbl = 'pat', curAdj = 'alto';
function poolMake(lvl, f) {
  const pl = ns(lvl).map(n => 'pl:' + n.sg), ag = [];
  as(lvl).filter(a => a.type !== 'i').forEach(a => AGN.forEach(nn => ['s', 'p'].forEach(w => ag.push('ag:' + a.m + ':' + nn[0] + ':' + w))));
  if (f === 'pl') return sample(pl, 10);
  if (f === 'ag') return sample(ag, 10);
  return shuffle(sample(pl, 5).concat(sample(ag, 5)));
}
function poolIdentify(lvl) {
  const list = ns(lvl), g = GT.map(t => 'gn:' + t[0]);
  const idn = []; list.filter(n => n.pat !== 'inv').forEach(n => { idn.push('idn:' + n.sg + ':s'); idn.push('idn:' + n.sg + ':p'); });
  return shuffle(sample(g, 4).concat(sample(idn, 6)));
}
function patRows(lvl) {
  const rows = [];
  PORDER.forEach(pt => { const cells = ns(lvl).filter(n => n.pat === pt).map(n => ({ id: 'tn:' + n.sg, label: n.sg, value: n.pl, answers: [n.pl].concat(n.alt) })); if (cells.length) rows.push({ label: PAT[pt], cells }); });
  return rows;
}
function adjRows(m) { const a = adj(m); return [{ label: a.m + ' (' + a.en + ')' + (a.type === 'i' ? ': invariable' : a.type === '2' ? ': two endings' : ': four endings'), cells: a.forms.map((f, i) => ({ id: 'ta:' + a.m + ':' + i, label: FLAB[i], value: f, answers: [f] })) }]; }
function endRows() {
  const c = (id, label, value) => ({ id: 'tr:' + id, label, value: '-' + value, answers: ['-' + value, value] });
  return [
    { label: 'Regular noun plurals', cells: [c('no', 'nouns in -o', 'i'), c('na', 'nouns in -a', 'e'), c('ne', 'nouns in -e', 'i')] },
    { label: 'Four-ending adjectives', cells: [c('a40', 'masculine singular', 'o'), c('a41', 'feminine singular', 'a'), c('a42', 'masculine plural', 'i'), c('a43', 'feminine plural', 'e')] },
    { label: 'Two-ending adjectives', cells: [c('a20', 'singular', 'e'), c('a21', 'plural', 'i')] }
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
        stage.append(h('div', { style: 'margin-bottom:1rem' }, QE.seg('Focus', 'focus', [['mix', 'Mixed'], ['pl', 'Plural of nouns'], ['ag', 'Adjective agreement']], focus, v => { focus = v; start(); })), q);
        start(); } },
    { id: 'tables', label: 'Tables', style: false, render(stage, ctx) {
        const g = h('div'); const list = as(ctx.level);
        if (!list.find(a => a.m === curAdj)) curAdj = list[0].m;
        const draw = () => { g.replaceChildren(); QE.grid(g, { rows: tbl === 'pat' ? patRows(ctx.level) : tbl === 'adj' ? adjRows(curAdj) : endRows(), itemFor: makeItem }); };
        const sel = h('select', { class: 'inp', id: 'asel', style: 'max-width:16rem', onchange: e => { curAdj = e.target.value; draw(); } }, list.map(a => h('option', { value: a.m, text: a.m + (a.type === 'i' ? ' (invariable)' : '') })));
        sel.value = curAdj;
        const pick = h('div', { class: 'ansrow', style: 'margin-bottom:.5rem' }, h('div', { class: 'field' }, h('label', { for: 'asel', class: 'muted' }, 'Adjective'), sel));
        const toggle = () => { pick.style.display = tbl === 'adj' ? '' : 'none'; };
        stage.append(h('div', { style: 'margin-bottom:.5rem' }, QE.seg('Table', 'tbl', [['pat', 'Plural patterns'], ['adj', 'One adjective'], ['end', 'Endings']], tbl, v => { tbl = v; toggle(); draw(); })), pick, g);
        toggle(); draw(); } }
  ]
});
QE.connect(sh);
QE.models(document.getElementById('models'), [
 [
  "La {stazione} è vicino al centro.",
  "The station is near the centre.",
  "Nouns in -zione are feminine, so la stazione."
 ],
 [
  "Ho due {amiche} spagnole.",
  "I have two Spanish friends. (female)",
  "Nouns in -ca become -che in the plural. The nationality follows the noun and agrees with it."
 ],
 [
  "In Italia ci sono molti {laghi} e molte {spiagge}.",
  "In Italy there are many lakes and many beaches.",
  "Most nouns in -go become -ghi. After a consonant, -gia loses the i: spiaggia, spiagge."
 ],
 [
  "Il {problema} è molto difficile.",
  "The problem is very difficult.",
  "Many nouns in -ma are masculine, so il problema (plural: i problemi)."
 ],
 [
  "Ho visto tre {film} questa settimana.",
  "I have seen three films this week.",
  "Film is invariable: il film, i film. The article or the number shows the plural."
 ],
 [
  "Le {città} italiane sono bellissime.",
  "Italian cities are very beautiful.",
  "Nouns ending in -tà do not change in the plural: la città, le città."
 ],
 [
  "Compro sei {uova} e due {paia} di scarpe.",
  "I am buying six eggs and two pairs of shoes.",
  "Uovo and paio are masculine in the singular but take the feminine plural in -a."
 ],
 [
  "Marco è un {vecchio} amico, ma suo padre è un uomo {vecchio}.",
  "Marco is a long-standing friend, but his father is an elderly man.",
  "Before the noun, vecchio often means \"of long standing\". After the noun it means \"elderly\"."
 ]
]);
QE.reading(document.getElementById('reading'), {
 "title": "Read it: family and market",
 "intro": "A few sentences with masculine and feminine nouns, and plurals of every kind.",
 "lines": [
  [
   "",
   "Al mercato ci sono molti {turisti} e molte {turiste}.",
   "At the market there are many male tourists and many female tourists."
  ],
  [
   "",
   "Il {problema} è che ho [solo|only] due {mani}.",
   "The problem is that I have only two hands."
  ],
  [
   "",
   "Nella mia classe ci sono dieci {ragazzi} e otto {ragazze}.",
   "In my class there are ten boys and eight girls."
  ],
  [
   "",
   "Questa {città} è bellissima, ma le altre {città} sono [noiose|boring].",
   "This city is very beautiful, but the other cities are boring."
  ],
  [
   "",
   "Due {uomini} [guardano|watch] due {film} sul [cellulare|mobile phone].",
   "Two men watch two films on the mobile phone."
  ],
  [
   "",
   "Ho due {fratelli} e tre {sorelle}.",
   "I have two brothers and three sisters."
  ],
  [
   "",
   "Per [colazione|breakfast] io mangio un {uovo}; mia sorella mangia due {uova}.",
   "For breakfast I eat one egg; my sister eats two eggs."
  ]
 ],
 "questions": [
  [
   "What is the problem at the market?",
   "The speaker has only two hands",
   [
    "The market is closed",
    "There are no tourists",
    "The speaker has lost a bag"
   ],
   "Il problema è che ho solo due mani."
  ],
  [
   "How many boys are in the class?",
   "Ten",
   [
    "Eight",
    "Two",
    "Three"
   ],
   "Ci sono dieci ragazzi e otto ragazze."
  ],
  [
   "What do the two men do?",
   "They watch two films on a mobile phone",
   [
    "They read two books",
    "They cook two meals",
    "They buy two phones"
   ],
   "Due uomini guardano due film sul cellulare."
  ],
  [
   "How many sisters does the speaker have?",
   "Three",
   [
    "Two",
    "Eight",
    "None"
   ],
   "Ho due fratelli e tre sorelle."
  ],
  [
   "How many eggs does the speaker's sister eat?",
   "Two",
   [
    "One",
    "Three",
    "None"
   ],
   "Mia sorella mangia due uova. Uovo (masculine singular) has the plural uova (feminine)."
  ]
 ]
});
QE.writing(document.getElementById('writing'), [
 [
  "I have two brothers and three sisters.",
  [
   "Ho due fratelli e tre sorelle"
  ],
  "Plurals: fratello, fratelli; sorella, sorelle."
 ],
 [
  "The problem is that there are many tourists.",
  [
   "Il problema è che ci sono molti turisti"
  ],
  "Problema is masculine, so il problema."
 ],
 [
  "Two men are watching two films.",
  [
   "Due uomini guardano due film",
   "Due uomini stanno guardando due film"
  ],
  "Uomo has the irregular plural uomini, and film does not change."
 ],
 [
  "The hotels in this city are expensive.",
  [
   "Gli hotel di questa città sono cari",
   "Gli hotel di questa città sono costosi",
   "Gli alberghi di questa città sono cari",
   "Gli alberghi di questa città sono costosi"
  ],
  "Hotel is invariable, and so is città."
 ],
 [
  "My friends (women) are tall.",
  [
   "Le mie amiche sono alte"
  ],
  "Amica, amiche: the h keeps the hard c."
 ],
 [
  "I eat two eggs for breakfast.",
  [
   "Mangio due uova a colazione",
   "Io mangio due uova a colazione",
   "A colazione mangio due uova"
  ],
  "L'uovo has the plural le uova."
 ]
]);
QE.ready();
return { N, A };   // for js/why.js
  }
};
