/* Reflexive and impersonal si. Notes are in sections (one per heading); the function holds the exercise data and is run by js/engine.js. */
TOPICS['si'] = {
  title: 'Reflexive and impersonal si',
  desc: `Reflexive verbs, compound tenses of reflexives, impersonal si and passive si.`,
  latin: `<strong>Latin comparison.</strong> Italian <i lang="it">si</i> is the Latin reflexive pronoun <i>se</i>. Impersonal <i lang="it">si va</i> does the work of the Latin impersonal passive, as in <i>itur</i> (one goes) and <i>pugnatur</i> (there is fighting). Passive <i lang="it">si vendono libri</i> corresponds to Latin <i>libri venduntur</i>: Italian lost the old one-word passive, so the reflexive form took over that role.`,
  sections: [
    { h: `Reflexive verbs`, html: `
<ul>
<li>The reflexive pronouns are <i lang="it">mi, ti, si, ci, vi, si</i>, and they come before the verb: <i lang="it">mi alzo, ti lavi, Marco si sveglia, ci divertiamo, vi vestite, le ragazze si preparano</i>.</li>
<li>In compound tenses, reflexive verbs take <strong>essere</strong>, and the participle agrees with the subject: <i lang="it">Maria si è alzata; noi ci siamo svegliati; le ragazze si sono vestite</i>. With a part of the body, the agreement is still with the subject: <i lang="it">mi sono lavata le mani</i>.</li>
<li>The plural forms can also be <strong>reciprocal</strong> (each other): <i lang="it">ci siamo visti ieri; Luca e Anna si salutano</i>.</li>
</ul>` },
    { h: `Impersonal si (one, people, you)`, html: `
<ul>
<li><i lang="it">Si</i> + third person singular, with no object: <i lang="it">in Italia si mangia tardi; qui non si fuma; si può entrare?</i></li>
<li>In compound tenses it takes <i lang="it">essere</i>: <i lang="it">ieri sera si è mangiato bene</i>. With a verb like <i lang="it">essere</i>, the adjective is plural: <i lang="it">quando si è giovani</i>.</li>
<li>With a reflexive verb, the impersonal <i lang="it">si</i> becomes <i lang="it">ci si</i>: <i lang="it">ci si alza presto in campagna</i>.</li>
</ul>` },
    { h: `Passive si`, html: `
<p>When <i lang="it">si</i> is used with a noun that is the object, the verb agrees with that noun, singular or plural: <i lang="it">si vende una casa; si vendono vestiti eleganti; come si scrive questa parola? come si scrivono queste parole?</i> Compare the impersonal <i lang="it">si</i>: <i lang="it">qui si parla italiano</i> (the object is singular) and <i lang="it">in Svizzera si parlano quattro lingue</i> (plural).</p>` },
  ],
  run: function (QE, document) {
// group || level || sentence || cue || English || right (alternatives with /) || wrong forms (with |) || explanation
const RAW = `
rf || c || Io ___ alzo alle sette. || (alzarsi) || I get up at seven. || mi || ti|si|ci|vi || The reflexive pronoun matches the subject: io takes mi.
rf || c || Tu ___ lavi le mani. || (lavarsi) || You wash your hands. || ti || mi|si|ci|vi || The reflexive pronoun matches the subject: tu takes ti.
rf || c || Marco ___ sveglia presto. || (svegliarsi) || Marco wakes up early. || si || mi|ti|ci|vi || The reflexive pronoun matches the subject: lui and lei take si.
rf || c || Noi ___ divertiamo molto. || (divertirsi) || We enjoy ourselves a lot. || ci || mi|ti|si|vi || The reflexive pronoun matches the subject: noi takes ci.
rf || c || Voi ___ vestite in fretta. || (vestirsi) || You get dressed in a hurry. || vi || mi|ti|si|ci || The reflexive pronoun matches the subject: voi takes vi.
rf || c || Le ragazze ___ preparano per la festa. || (prepararsi) || The girls are getting ready for the party. || si || mi|ti|ci|vi || The reflexive pronoun matches the subject: loro takes si.
rf || c || Come ___ chiami? || (tu, chiamarsi) || What is your name? (literally: how do you call yourself?) || ti || mi|si|ci|vi || The reflexive pronoun matches the subject: tu takes ti.
rf || c || Lei ___ sente male. || (sentirsi) || She feels ill. || si || mi|ti|ci|vi || The reflexive pronoun matches the subject: lei takes si.
rc || c || Maria ___ alzata alle sei. || (alzarsi, passato prossimo) || Maria got up at six. || si è || ha|si ha|è|si sono || Reflexive verbs take essere in compound tenses, and the participle agrees with the subject: alzata, feminine singular.
rc || c || Ieri io ___ divertito molto. || (divertirsi, passato prossimo) || Yesterday I enjoyed myself a lot. || mi sono || mi ho|ho|sono|mi è || Reflexive verbs take essere: mi sono divertito.
rc || c || Noi ci ___ svegliati tardi. || (svegliarsi, passato prossimo) || We woke up late. || siamo || abbiamo|siete|sono || Reflexive verbs take essere, so the auxiliary agrees with noi: siamo. The participle svegliati agrees with the subject.
rc || c || Le ragazze si ___ vestite bene. || (vestirsi, passato prossimo) || The girls dressed well. || sono || hanno|siamo|è || Reflexive verbs take essere, so the auxiliary agrees with le ragazze (loro): sono.
rc || c || Luca e Anna ___ sono sposati a giugno. || (sposarsi, passato prossimo) || Luca and Anna got married in June. || si || ci|li|gli|vi || The reflexive pronoun for loro is si: si sono sposati.
rc || c || Ti ___ alzato presto stamattina? || (tu, alzarsi, passato prossimo) || Did you get up early this morning? || sei || hai|è|sono || Reflexive verbs take essere, so the auxiliary agrees with tu: sei.
rc || c || Mi ___ lavata le mani. || (io, lavarsi, passato prossimo, said by a woman) || I washed my hands. || sono || ho|è|sei || Reflexive verbs take essere, even when the verb has a direct object like le mani: mi sono lavata. The participle agrees with the subject.
rc || c || Ci ___ visti ieri. || (noi, vedersi, passato prossimo) || We saw each other yesterday. || siamo || abbiamo|siete|sono || Reciprocal verbs take essere like reflexive ones: ci siamo visti.
im || c || In Italia si ___ molto bene. || (mangiare) || In Italy one eats very well. || mangia || mangiano|mangiamo|mangiate || The impersonal si takes the third person singular: si mangia.
im || c || In questo negozio si ___ vestiti eleganti. || (vendere) || Smart clothes are sold in this shop. || vendono || vende|vendiamo|vendete || The verb agrees with the noun that is the object: vestiti is plural, so vendono.
im || c || Qui si ___ italiano. || (parlare) || Italian is spoken here. || parla || parlano|parliamo|parlate || The object (italiano) is singular, so the verb is singular: si parla.
im || c || In Svizzera si ___ quattro lingue. || (parlare) || Four languages are spoken in Switzerland. || parlano || parla|parliamo|parlate || The object (quattro lingue) is plural, so the verb is plural: si parlano.
im || c || Come si ___ questa parola? || (scrivere) || How do you spell this word? || scrive || scrivono|scriviamo|scrivete || The noun (questa parola) is singular, so the verb is singular: si scrive.
im || c || Come si ___ queste parole? || (scrivere) || How do you write these words? || scrivono || scrive|scriviamo|scrivete || The noun (queste parole) is plural, so the verb is plural: si scrivono.
im || c || Da qui si ___ il mare. || (vedere) || From here you can see the sea. || vede || vedono|vediamo|vedete || The noun (il mare) is singular, so the verb is singular: si vede.
im || c || Da qui si ___ le montagne. || (vedere) || From here you can see the mountains. || vedono || vede|vediamo|vedete || The noun (le montagne) is plural, so the verb is plural: si vedono.
im || c || In Italia si ___ la pasta ogni giorno. || (mangiare) || In Italy people eat pasta every day. || mangia || mangiano|mangiamo|mangiate || The noun (la pasta) is singular, so the verb is singular: si mangia.
im || c || Nei negozi si ___ molte cose. || (trovare) || You find many things in the shops. || trovano || trova|troviamo|trovate || The noun (molte cose) is plural, so the verb is plural: si trovano.
im || c || Che cosa si ___ di solito a Natale? || (fare) || What does one usually do at Christmas? || fa || fanno|facciamo|fate || Che cosa is singular and the verb agrees with it: si fa.
im || c || Qui non si ___ fumare. || (potere) || You cannot smoke here. || può || possono|possiamo|potete || With no plural noun, the impersonal si takes the third person singular: si può.
ic || c || Ieri sera si ___ mangiato molto bene. || (mangiare, passato prossimo) || Last night we ate very well. || è || ha|sono|hanno || In compound tenses the impersonal si always takes essere: si è mangiato.
ic || e || Quando si ___ giovani, si ha più energia. || (essere) || When one is young, one has more energy. || è || sono|siamo|sia|era || The impersonal si takes the third person singular, so essere is è, and the adjective that follows is plural: giovani.
ic || e || Ci ___ alza presto in campagna. || (alzarsi) || In the country one gets up early. || si || ci|ti|vi|mi || When the impersonal si is used with a reflexive verb, it becomes ci si: ci si alza.
ic || e || In estate ci si ___ tardi. || (alzare) || In summer one gets up late. || alza || alzano|alziamo|alzate|alzi || Ci si is the impersonal form of a reflexive verb, and the verb stays in the third person singular: ci si alza.
`.trim().split('\n').map(l => l.split(' || ').map(x => x.trim()));
const KINDS = ['Reflexive or reciprocal', 'Impersonal (one, people)', 'Passive (the verb agrees with the noun)'];
const WHY = [
  'The verb is reflexive or reciprocal: the subject does the action to itself, or the subjects do it to each other. The pronoun si matches the subject.',
  'This is the impersonal si, meaning "one" or "people". The verb is in the third person singular and there is no plural noun for it to agree with.',
  'This is the passive si. The noun is the object of the action, and the verb agrees with it in number.'
];
const CLS = [
  ['Maria si pettina.', 0], ['I bambini si divertono.', 0], ['Luca e Anna si vedono ogni giorno.', 0],
  ['In Italia si mangia tardi.', 1], ['Qui non si fuma.', 1], ['A casa mia si va a letto presto.', 1],
  ['Si vendono biciclette.', 2], ['In questa libreria si trovano libri antichi.', 2], ['Si affittano appartamenti.', 2], ['Si parlano molte lingue in Svizzera.', 2]
];
const extra = CLS.map((c, i) => ({ id: 'k' + i, type: 'id', lvl: 'c', prompt: 'What kind of si is this?  ' + c[0], answers: [KINDS[c[1]]], choices: KINDS.slice(), explain: WHY[c[1]], say: c[0] }));
QE.sbank({ understand: [
 [
  "Which auxiliary do reflexive verbs take in compound tenses?",
  "essere: Maria si è alzata",
  [
   "avere: Maria si ha alzato",
   "Either, depending on the verb",
   "Neither: they have no compound tenses"
  ],
  "Reflexive verbs always take essere in compound tenses: ci siamo svegliati, le ragazze si sono vestite."
 ],
 [
  "In \"Maria si è alzata\", what does the participle agree with?",
  "The subject, Maria",
  [
   "Nothing: it never changes",
   "The auxiliary",
   "A part of the body"
  ],
  "The participle agrees with the subject, even when there is a part of the body: mi sono lavata le mani."
 ],
 [
  "Which sentence uses impersonal si to say \"One eats late in Italy\"?",
  "In Italia si mangia tardi",
  [
   "In Italia si mangiano tardi",
   "In Italia mangia si tardi",
   "In Italia si mangiamo tardi"
  ],
  "Impersonal si is followed by the third person singular, with no object: qui non si fuma; si può entrare?"
 ],
 [
  "What does impersonal si become with a reflexive verb?",
  "ci si: ci si alza presto in campagna",
  [
   "si si: si si alza presto",
   "se si: se si alza presto",
   "si alzasi: si alzasi presto"
  ],
  "A reflexive verb already uses si, so the impersonal si becomes ci: ci si alza presto in campagna."
 ],
 [
  "Which is correct for \"Four languages are spoken in Switzerland\"?",
  "In Svizzera si parlano quattro lingue",
  [
   "In Svizzera si parla quattro lingue",
   "In Svizzera si parlate quattro lingue",
   "In Svizzera parlano si quattro lingue"
  ],
  "With passive si, the verb agrees with the noun that is the object, singular or plural: si vende una casa, si vendono vestiti eleganti, si parlano quattro lingue."
 ],
 [
  "Which form of the adjective follows impersonal si with essere, as in \"when one is young\"?",
  "Plural: quando si è giovani",
  [
   "Singular: quando si è giovane",
   "Past participle: quando si è stato giovane",
   "Gerund: quando si è giovando"
  ],
  "With a verb like essere, the adjective after impersonal si is plural: quando si è giovani."
 ]
], lines: RAW, extra, groups: [['rf', 'Reflexive pronouns'], ['rc', 'Compound tenses'], ['im', 'Impersonal and passive'], ['ic', 'Compound and ci si']] });
QE.models(document.getElementById('models'), [
 [
  "Marco {si} sveglia alle sette.",
  "Marco wakes up at seven.",
  "The reflexive pronoun comes before the verb."
 ],
 [
  "Maria {si è alzata} presto.",
  "Maria got up early.",
  "Reflexive verbs take essere, and the participle agrees with the subject."
 ],
 [
  "Noi {ci siamo divertiti} molto.",
  "We enjoyed ourselves a lot.",
  "The participle agrees with noi: divertiti for a masculine or mixed group."
 ],
 [
  "Luca e Anna {si salutano} ogni mattina.",
  "Luca and Anna greet each other every morning.",
  "The plural forms can mean \"each other\"."
 ],
 [
  "In Italia {si mangia} tardi.",
  "In Italy people eat late.",
  "Impersonal si + third person singular."
 ],
 [
  "Qui {si vendono} vestiti eleganti.",
  "Elegant clothes are sold here.",
  "Passive si: the verb agrees with the noun, here vestiti."
 ],
 [
  "{Ci si} alza presto in campagna.",
  "One gets up early in the country.",
  "With a reflexive verb, impersonal si becomes ci si."
 ],
 [
  "Quando {si è} stanchi, si dorme bene.",
  "When one is tired, one sleeps well.",
  "After impersonal si + essere, the adjective is plural."
 ]
]);
QE.reading(document.getElementById('reading'), {
 "title": "Read it: daily life",
 "intro": "Reflexive, reciprocal and impersonal si in short sentences.",
 "lines": [
  [
   "",
   "In Italia {si mangia} tardi: la [cena|dinner] è alle otto.",
   "In Italy people eat late: dinner is at eight."
  ],
  [
   "",
   "Io {mi sveglio} alle sette e {mi lavo} subito.",
   "I wake up at seven and wash at once."
  ],
  [
   "",
   "Mia sorella {si è alzata} tardi e {si è vestita} [in fretta|in a hurry].",
   "My sister got up late and got dressed in a hurry."
  ],
  [
   "",
   "Luca e Marta {si vedono} ogni sabato e {si telefonano} spesso.",
   "Luca and Marta see each other every Saturday and often telephone each other."
  ],
  [
   "",
   "In questa città {si parla} molto di calcio.",
   "In this city people talk a lot about football."
  ],
  [
   "",
   "Nel nostro [negozio|shop] {si vendono} [scarpe|shoes] e borse.",
   "In our shop shoes and bags are sold."
  ],
  [
   "",
   "[In vacanza|On holiday] {ci si} diverte e {ci si} [riposa|rests].",
   "On holiday one enjoys oneself and rests."
  ]
 ],
 "questions": [
  [
   "At what time is dinner in Italy, according to the text?",
   "At eight",
   [
    "At six",
    "At ten",
    "At noon"
   ],
   "La cena è alle otto."
  ],
  [
   "When does the speaker wake up?",
   "At seven",
   [
    "At six",
    "At eight",
    "At nine"
   ],
   "Mi sveglio alle sette."
  ],
  [
   "What did the speaker's sister do?",
   "Got up late and got dressed in a hurry",
   [
    "Got up early and went out",
    "Stayed in bed all day",
    "Dressed slowly"
   ],
   "Si è alzata tardi e si è vestita in fretta."
  ],
  [
   "What do Luca and Marta do every Saturday?",
   "They see each other",
   [
    "They telephone the teacher",
    "They go shopping",
    "They study"
   ],
   "Si vedono ogni sabato. Here si means \"each other\"."
  ],
  [
   "What is sold in the shop?",
   "Shoes and bags",
   [
    "Books and pens",
    "Food and drink",
    "Clothes only"
   ],
   "Si vendono scarpe e borse: the verb agrees with the plural nouns."
  ]
 ]
});
QE.writing(document.getElementById('writing'), [
 [
  "I wake up at seven.",
  [
   "Mi sveglio alle sette"
  ],
  "The reflexive pronoun comes before the verb."
 ],
 [
  "We enjoyed ourselves a lot.",
  [
   "Ci siamo divertiti molto",
   "Ci siamo divertite molto"
  ],
  "Reflexive verbs take essere in the passato prossimo."
 ],
 [
  "In Italy people eat late.",
  [
   "In Italia si mangia tardi"
  ],
  "Impersonal si + third person singular."
 ],
 [
  "Italian is spoken here.",
  [
   "Qui si parla italiano"
  ],
  "Si parla means \"one speaks\" or \"is spoken\"."
 ],
 [
  "Elegant clothes are sold in this shop.",
  [
   "In questo negozio si vendono vestiti eleganti",
   "Si vendono vestiti eleganti in questo negozio"
  ],
  "Passive si: the verb agrees with the plural noun, vendono."
 ],
 [
  "Luca and Anna see each other every day.",
  [
   "Luca e Anna si vedono ogni giorno",
   "Luca e Anna si vedono tutti i giorni"
  ],
  "Reciprocal si: \"each other\"."
 ]
]);
QE.ready();
  }
};
