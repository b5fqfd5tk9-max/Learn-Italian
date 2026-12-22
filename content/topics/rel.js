/* Relative clauses. Notes are in sections (one per heading); the function holds the exercise data and is run by js/engine.js. */
TOPICS['rel'] = {
  title: 'Relative clauses',
  desc: `Che, cui, il cui, quello che, chi and il quale.`,
  latin: `<strong>Latin comparison.</strong> The Latin relative <i>qui, quae, quod</i> agrees with its antecedent in gender and number, and takes its case from its job in its own clause. Italian <i lang="it">il quale, la quale, i quali, le quali</i> agrees with the antecedent in the same way, but the everyday <i lang="it">che</i> does not change at all, and covers the roles of Latin nominative and accusative. <i lang="it">Cui</i> is the Latin dative form (<i>cui</i>), now used after every preposition, and <i lang="it">il cui</i> does the work of the Latin genitive <i>cuius</i>, with the difference that the article agrees with the thing possessed.`,
  sections: [
    { h: `Che and cui`, html: `
<ul>
<li><strong>Che</strong> (who, whom, which, that) never changes. It is the subject or the direct object of its own clause, and it never follows a preposition: <i lang="it">il libro che ho letto</i>, <i lang="it">la ragazza che abita qui</i>. Unlike English, it can never be left out.</li>
<li><strong>Cui</strong> is used after a preposition: <i lang="it">l'uomo con cui parlavo, la casa di cui parlo, la città in cui sono nato, il motivo per cui sono qui, gli amici a cui ho scritto, l'amico da cui vado</i>. It never changes either.</li>
<li>For places, <i lang="it">dove</i> is often used instead of <i lang="it">in cui</i>: <i lang="it">la città dove sono nato</i>.</li>
</ul>` },
    { h: `Il cui (whose)`, html: `
<p>The article before <i lang="it">cui</i> agrees with the thing that is possessed, not with the owner: <i lang="it">un amico il cui padre è medico</i> (padre is masculine singular); <i lang="it">una donna la cui figlia studia a Roma</i>; <i lang="it">un artista i cui quadri sono famosi</i>; <i lang="it">una scuola le cui aule sono grandi</i>. There is no article between <i lang="it">cui</i> and the noun.</p>` },
    { h: `Quello che, ciò che and chi`, html: `
<ul>
<li><i lang="it">Quello che</i>, <i lang="it">ciò che</i> and <i lang="it">quel che</i> mean "what" or "that which": <i lang="it">non capisco quello che dici; tutto ciò che ho detto è vero</i>.</li>
<li><i lang="it">Chi</i> means "he who, whoever, the person who", and takes a singular verb: <i lang="it">chi studia molto impara molto</i>.</li>
</ul>` },
    { h: `Il quale`, html: `
<p><i lang="it">Il quale, la quale, i quali, le quali</i> agree with the noun they refer to. They are more formal and are found in writing. After a preposition they can replace <i lang="it">cui</i>: <i lang="it">la ragazza con la quale parlavo</i> (also <i lang="it">con cui</i>). They are useful when it would otherwise be unclear which noun is meant.</p>` },
  ],
  run: function (QE, document) {
// group || level || sentence || cue || English || right (alternatives with /) || wrong forms (with |) || explanation
const RAW = `
ch || c || Il libro ___ ho letto è molto interessante. ||  || The book that I read is very interesting. || che || cui|chi|quale || Che is the direct object of ho letto. There is no preposition, so cui is not used.
ch || c || La ragazza ___ abita qui è mia cugina. ||  || The girl who lives here is my cousin. || che || cui|chi|dove || Che is the subject of abita. There is no preposition, so cui is not used.
ch || c || L'uomo con ___ parlavo è il mio professore. ||  || The man I was talking to is my teacher. || cui || che|chi|quale || After a preposition (con), Italian uses cui, not che.
ch || c || La città in ___ sono nato è molto piccola. ||  || The town where I was born is very small. || cui || che|chi|quale || After a preposition (in), Italian uses cui, not che.
ch || c || Gli amici a ___ ho scritto abitano in Italia. ||  || The friends I wrote to live in Italy. || cui || che|chi|quale || After a preposition (a), Italian uses cui, not che.
ch || c || La casa di ___ parlo è molto vecchia. ||  || The house I am talking about is very old. || cui || che|chi|quale || After a preposition (di), Italian uses cui, not che.
ch || c || Il motivo per ___ sono qui è semplice. ||  || The reason I am here is simple. || cui || che|chi|quale || After a preposition (per), Italian uses cui, not che.
ch || c || La ragazza ___ ho incontrato ieri si chiama Anna. ||  || The girl I met yesterday is called Anna. || che || cui|chi|quale || Che is the direct object of ho incontrato. English can leave it out; Italian cannot.
ch || c || Il film ___ abbiamo visto ieri era noioso. ||  || The film we saw yesterday was boring. || che || cui|chi|quale || Che is the direct object of abbiamo visto. Italian cannot leave it out.
ch || c || La penna con ___ scrivo è rotta. ||  || The pen I write with is broken. || cui || che|chi|quale || After a preposition (con), Italian uses cui. English can leave the preposition at the end of the clause; Italian puts it first.
ch || c || Il ragazzo ___ vive accanto a noi suona la chitarra. ||  || The boy who lives next to us plays the guitar. || che || cui|chi|quale || Che is the subject of vive.
ch || c || L'amico da ___ vado oggi è molto simpatico. ||  || The friend I am going to see today is very nice. || cui || che|chi|quale || After a preposition (da), Italian uses cui.
ch || c || Il giorno in ___ sono arrivato pioveva. ||  || The day I arrived it was raining. || cui || che|chi|quale || After a preposition (in), Italian uses cui.
ch || c || Le amiche ___ ho invitato sono arrivate. ||  || The friends I invited have arrived. || che || cui|chi|quale || Che is the direct object of ho invitato.
ch || c || Il professore ___ insegna latino è molto bravo. ||  || The teacher who teaches Latin is very good. || che || cui|chi|quale || Che is the subject of insegna.
ch || c || I libri ___ ho comprato sono cari. ||  || The books I bought are expensive. || che || cui|chi|quale || Che is the direct object of ho comprato.
ch || c || La scuola in ___ studio è vicina a casa mia. ||  || The school where I study is near my house. || cui || che|chi|quale || After a preposition (in), Italian uses cui.
ch || c || La ragazza per ___ ho comprato il regalo è mia sorella. ||  || The girl I bought the present for is my sister. || cui || che|chi|quale || After a preposition (per), Italian uses cui.
ch || c || I ragazzi di ___ ti ho parlato arrivano domani. ||  || The boys I spoke to you about are arriving tomorrow. || cui || che|chi|quale || After a preposition (di), Italian uses cui.
ch || c || Il treno ___ parte alle otto è sempre in ritardo. ||  || The train that leaves at eight is always late. || che || cui|chi|quale || Che is the subject of parte.
ch || c || La città ___ sono nato è piccola. ||  || The town where I was born is small. || dove/in cui || che|cui|chi || Dove (or in cui) is used for a place. Cui on its own, without in, is not possible.
cu || c || Ho un amico ___ padre è medico. ||  || I have a friend whose father is a doctor. || il cui || la cui|i cui|le cui|di cui || Il cui agrees with the thing possessed, padre, which is masculine singular.
cu || c || La donna ___ figlia studia a Roma è mia vicina. ||  || The woman whose daughter studies in Rome is my neighbour. || la cui || il cui|i cui|le cui|di cui || La cui agrees with figlia, which is feminine singular. The owner (la donna) does not matter.
cu || c || Ecco l'artista ___ quadri sono famosi. ||  || Here is the artist whose paintings are famous. || i cui || il cui|la cui|le cui|di cui || I cui agrees with quadri, which is masculine plural.
cu || c || Conosco una scuola ___ aule sono molto grandi. ||  || I know a school whose classrooms are very large. || le cui || il cui|la cui|i cui|di cui || Le cui agrees with aule, which is feminine plural.
cu || c || Ho incontrato un uomo ___ moglie lavora con te. ||  || I met a man whose wife works with you. || la cui || il cui|i cui|le cui|di cui || La cui agrees with moglie, which is feminine singular, not with uomo.
cu || e || È un attore ___ film hanno vinto molti premi. ||  || He is an actor whose films have won many prizes. || i cui || il cui|la cui|le cui|di cui || I cui agrees with film, a masculine noun that does not change in the plural. The verb hanno vinto shows that it is plural here.
qc || c || Non è vero ___ che dici. ||  || What you say is not true. || quello/ciò/quel || chi|cui|dove|quale || Quello che, ciò che and quel che all mean "what" or "that which".
qc || c || Non capisco ___ che dici. ||  || I do not understand what you are saying. || quello/ciò/quel || chi|cui|dove || Quello che, ciò che and quel che all mean "what" or "that which".
qc || c || Tutto ___ che ho detto è vero. ||  || Everything I said is true. || ciò/quello || chi|cui|quale || After tutto, ciò che or quello che means "everything that".
qc || c || Ammiro ___ studia ogni giorno. ||  || I admire anyone who studies every day. || chi || che|cui|quale || Chi means "he who" or "whoever", and takes a singular verb.
qc || c || Si dice che ___ dorme non piglia pesci. ||  || They say that he who sleeps catches no fish. || chi || che|cui|quale || Chi means "he who" or "whoever", and takes a singular verb.
qc || e || Deve studiare ogni giorno ___ vuole imparare l'italiano. ||  || Anyone who wants to learn Italian must study every day. || chi || che|cui|quale || Chi means "whoever", and takes a singular verb (vuole, deve).
iq || e || La ragazza con ___ parlavo è francese. ||  || The girl I was talking to is French. || cui/la quale || che|il quale|le quali|chi || After a preposition, cui or the formal form of il quale is used. It must agree with ragazza: la quale.
iq || e || I ragazzi con ___ studio sono simpatici. ||  || The boys and girls I study with are nice. || cui/i quali || che|il quale|le quali|chi || After a preposition, cui or the formal il quale is used. It must agree with ragazzi: i quali.
cu || c || Ho un collega ___ moglie è italiana. ||  || I have a colleague whose wife is Italian. || la cui || il cui|cui|che || The article agrees with the thing possessed, not with the owner: moglie is feminine singular, so la cui.
cu || c || Conosco una scrittrice ___ romanzi sono molto famosi. ||  || I know a writer whose novels are very famous. || i cui || la cui|le cui|che || The article agrees with romanzi, masculine plural, so i cui, although the writer is a woman.
cu || c || È una città ___ strade sono sempre piene di turisti. ||  || It is a city whose streets are always full of tourists. || le cui || la cui|i cui|in cui || The article agrees with strade, feminine plural, so le cui.
`.trim().split('\n').map(l => l.split(' || ').map(x => x.trim()));
QE.sbank({ understand: [
 [
  "Which word follows a preposition in a relative clause, as in \"the man I was talking to\"?",
  "cui: l'uomo con cui parlavo",
  [
   "che: l'uomo con che parlavo",
   "chi: l'uomo con chi parlavo",
   "quello: l'uomo con quello parlavo"
  ],
  "Che never follows a preposition. After one, Italian uses cui: la casa di cui parlo, la città in cui sono nato."
 ],
 [
  "Can che ever be left out, as \"the book I read\" can in English?",
  "No: il libro che ho letto",
  [
   "Yes, always",
   "Yes, but only when it is the subject",
   "Yes, but only in writing"
  ],
  "Unlike English, che can never be left out."
 ],
 [
  "In \"un artista i cui quadri sono famosi\", why is the article i?",
  "It agrees with quadri, the thing possessed",
  [
   "It agrees with artista, the owner",
   "It agrees with the verb sono",
   "Il cui is always followed by i"
  ],
  "The article before cui agrees with the thing possessed, not with the owner: un artista i cui quadri sono famosi; una scuola le cui aule sono grandi."
 ],
 [
  "What does chi mean in \"chi studia molto impara molto\"?",
  "He who, whoever, the person who",
  [
   "Who, asking a question only",
   "Whom, after a preposition",
   "That, with a plural verb"
  ],
  "Chi means \"he who\" or \"whoever\", and it takes a singular verb."
 ],
 [
  "Which is correct for \"what you say\"?",
  "quello che dici",
  [
   "quello chi dici",
   "quello cui dici",
   "quale che dici"
  ],
  "Quello che, ciò che and quel che mean \"what\" or \"that which\": non capisco quello che dici."
 ],
 [
  "When can il quale replace cui?",
  "After a preposition, agreeing with the noun: la ragazza con la quale parlavo",
  [
   "Only as a subject, and it never changes",
   "Only before a verb, agreeing with the verb",
   "Never: il quale is only a question word"
  ],
  "Il quale, la quale, i quali and le quali are more formal and are found in writing. They are useful when it would otherwise be unclear which noun is meant."
 ]
], lines: RAW, groups: [['ch', 'Che or cui'], ['cu', 'Il cui'], ['qc', 'Quello che, chi'], ['iq', 'Il quale']] });
QE.models(document.getElementById('models'), [
 [
  "Il libro {che} ho letto è bellissimo.",
  "The book that I read is very beautiful.",
  "Che is the direct object here, and it can never be left out, unlike English."
 ],
 [
  "La ragazza {che} abita qui è francese.",
  "The girl who lives here is French.",
  "Che is the subject of its own clause."
 ],
 [
  "L'uomo con {cui} parlavo è mio zio.",
  "The man I was talking to is my uncle.",
  "After a preposition, cui is used and che is not."
 ],
 [
  "La città in {cui} sono nato è piccola.",
  "The town where I was born is small.",
  "In cui, or dove, is used for places."
 ],
 [
  "Ho un amico {il cui} padre è medico.",
  "I have a friend whose father is a doctor.",
  "The article before cui agrees with the thing possessed: padre, so il."
 ],
 [
  "È un artista {i cui} quadri sono famosi.",
  "He is an artist whose paintings are famous.",
  "The article agrees with quadri (masculine plural), not with the owner."
 ],
 [
  "Non capisco {quello che} dici.",
  "I do not understand what you are saying.",
  "Quello che, ciò che and quel che all mean \"what\"."
 ],
 [
  "{Chi} studia molto impara molto.",
  "Whoever studies a lot learns a lot.",
  "Chi means \"he who\" or \"whoever\", and takes a singular verb."
 ]
]);
QE.reading(document.getElementById('reading'), {
 "title": "Read it: things I like",
 "intro": "Short sentences with relative pronouns.",
 "lines": [
  [
   "",
   "Questo è il libro {che} ho comprato ieri.",
   "This is the book that I bought yesterday."
  ],
  [
   "",
   "Il ragazzo {che} legge là è mio cugino.",
   "The boy who is reading over there is my cousin."
  ],
  [
   "",
   "La città in {cui} abito è piccola ma bella.",
   "The town where I live is small but beautiful."
  ],
  [
   "",
   "Ho un'amica {la cui} madre è [famosa|famous].",
   "I have a friend whose mother is famous."
  ],
  [
   "",
   "Il professore con {cui} parlo è molto gentile.",
   "The teacher with whom I am speaking is very kind."
  ],
  [
   "",
   "{Quello che} mi piace è [camminare|walking].",
   "What I like is walking."
  ],
  [
   "",
   "{Chi} [cerca|seeks] trova.",
   "Whoever seeks finds."
  ]
 ],
 "questions": [
  [
   "What did the speaker buy yesterday?",
   "A book",
   [
    "A bag",
    "A pair of shoes",
    "A car"
   ],
   "Questo è il libro che ho comprato ieri."
  ],
  [
   "Who is the boy who is reading?",
   "The speaker's cousin",
   [
    "The speaker's brother",
    "A teacher",
    "A neighbour"
   ],
   "Il ragazzo che legge là è mio cugino."
  ],
  [
   "How is the town described?",
   "Small but beautiful",
   [
    "Big and noisy",
    "Old and ugly",
    "Cold and empty"
   ],
   "La città in cui abito è piccola ma bella."
  ],
  [
   "Whose mother is famous?",
   "The speaker's friend",
   [
    "The speaker's",
    "The teacher's",
    "The cousin's"
   ],
   "La cui madre means \"whose mother\"."
  ],
  [
   "What does the speaker like?",
   "Walking",
   [
    "Reading",
    "Swimming",
    "Cooking"
   ],
   "Quello che mi piace è camminare."
  ]
 ]
});
QE.writing(document.getElementById('writing'), [
 [
  "The book that I am reading is long.",
  [
   "Il libro che leggo è lungo",
   "Il libro che sto leggendo è lungo"
  ],
  "Che is never left out."
 ],
 [
  "The girl who lives here is my cousin.",
  [
   "La ragazza che abita qui è mia cugina",
   "La ragazza che vive qui è mia cugina"
  ],
  "Che is the subject."
 ],
 [
  "The man with whom I speak is my uncle.",
  [
   "L'uomo con cui parlo è mio zio",
   "L'uomo con il quale parlo è mio zio"
  ],
  "After a preposition: cui, or il quale."
 ],
 [
  "I have a friend whose brother is a doctor.",
  [
   "Ho un amico il cui fratello è medico",
   "Ho un amico il cui fratello è un medico"
  ],
  "Il cui agrees with the thing possessed: fratello."
 ],
 [
  "The town where I was born is small.",
  [
   "La città in cui sono nato è piccola",
   "La città dove sono nato è piccola",
   "La città in cui sono nata è piccola",
   "La città dove sono nata è piccola"
  ],
  "For places: in cui or dove."
 ],
 [
  "I do not understand what you (tu) say.",
  [
   "Non capisco quello che dici",
   "Non capisco ciò che dici",
   "Non capisco quel che dici"
  ],
  "Quello che, ciò che and quel che mean \"what\"."
 ]
]);
QE.ready();
  }
};
