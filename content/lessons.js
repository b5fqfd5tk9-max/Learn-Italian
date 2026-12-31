/* The lesson of each grammar step, in small pages: one idea on a page, then a question or two on it before the next (js/app.js, `teach`). The whole rule, for
   looking up, stays in the topic files. After an answer, "Step by step" opens the same pages.
   # step   == title of a page   a paragraph on each line, *word* is Italian   | a | b | a row of a table, the first row its heading
   ? question | right | wrong | wrong (| wrong) | why.   Every step needs one (the content test checks). */
const LESSONS = readLessons(`
# present.a
== Take off the ending of the infinitive
The dictionary form of a verb is the infinitive: *parlare*, to speak; *vendere*, to sell; *dormire*, to sleep.
Take off *-are*, *-ere* or *-ire*, and you have the stem: *parl-*, *vend-*, *dorm-*. Each person then has an ending of its own.
| Person | *parlare* | *vendere* | *dormire* |
| *io*, I | *parlo* | *vendo* | *dormo* |
| *tu*, you | *parli* | *vendi* | *dormi* |
| *lui, lei*, he, she | *parla* | *vende* | *dorme* |
? "I speak" | parlo | parli | parla | The ending for *io* is *-o* in all three groups.
? "She sleeps": *dormire* | dorme | dorma | dormi | *-ere* and *-ire* verbs have *-e* for *lei*. Only *-are* verbs have *-a*.
== We, you, they
| Person | *parlare* | *vendere* | *dormire* |
| *noi*, we | *parliamo* | *vendiamo* | *dormiamo* |
| *voi*, you (several) | *parlate* | *vendete* | *dormite* |
| *loro*, they | *parlano* | *vendono* | *dormono* |
*-iamo* is the same for all. For *voi* the vowel of the infinitive comes back: *-ate, -ete, -ite*.
? "They sleep": *dormire* | dormono | dormano | dormiamo | *-ere* and *-ire* verbs have *-ono* for *loro*. Only *-are* verbs have *-ano*.
== Verbs like finire: -isc-
Some *-ire* verbs put *-isc-* before the ending, but not for *noi* and *voi*.
*finisco, finisci, finisce, finiamo, finite, finiscono*. So do *capire*, to understand, and *preferire*, to prefer.
? "I understand": *capire* | capisco | capo | capio | *Capire* goes like *finire*: *cap-*, *-isc-* and *-o*.
? "We understand" | capiamo | capisciamo | capiscono | There is no *-isc-* for *noi*.
== Leaving out the pronoun, and the polite you
The ending already shows the person, so *io*, *tu* and the others are normally left out: *Parlo italiano*, I speak Italian.
To a stranger, use *Lei* with the form for "she": *Lei parla inglese?*, Do you speak English?
? You ask a stranger if they speak Italian. Which verb form? | parla | parli | parlate | Polite *Lei* takes the form for "she".
== Spelling that keeps the sound
Before *i* a *c* or *g* would become soft. So *-care* and *-gare* verbs add *h*: *cerco, cerchi*; *pago, paghi*.
*-iare* verbs do not write two i's: *mangi*, you eat, and not "mangii".
? "You look for": *cercare* | cerchi | cerci | cercii | The *h* keeps the hard sound of *cerco*.
# present.b
== Two verbs to know by heart: essere and avere
| Person | *essere*, to be | *avere*, to have |
| *io* | *sono* | *ho* |
| *tu* | *sei* | *hai* |
| *lui, lei* | *è* | *ha* |
| *noi* | *siamo* | *abbiamo* |
| *voi* | *siete* | *avete* |
| *loro* | *sono* | *hanno* |
The *h* of *ho, hai, ha, hanno* is silent. It only marks the verb.
? "They have" | hanno | anno | ha | *Anno*, without *h*, means "year".
? "She is" | è | e | ha | With the accent it is "is". Without it, *e* means "and".
== Going, doing, staying, giving
| Person | *andare*, to go | *fare*, to do | *stare*, to stay |
| *io* | *vado* | *faccio* | *sto* |
| *tu* | *vai* | *fai* | *stai* |
| *lui, lei* | *va* | *fa* | *sta* |
| *noi* | *andiamo* | *facciamo* | *stiamo* |
| *voi* | *andate* | *fate* | *state* |
| *loro* | *vanno* | *fanno* | *stanno* |
*Dare*, to give, goes like *stare*: *do, dai, dà, diamo, date, danno*.
? "We go" | andiamo | vadiamo | vanno | Only *noi* and *voi* keep the stem *and-*.
== Can, want, must, know
| Person | *potere*, can | *volere*, want | *dovere*, must |
| *io* | *posso* | *voglio* | *devo* |
| *tu* | *puoi* | *vuoi* | *devi* |
| *lui, lei* | *può* | *vuole* | *deve* |
| *noi* | *possiamo* | *vogliamo* | *dobbiamo* |
| *voi* | *potete* | *volete* | *dovete* |
| *loro* | *possono* | *vogliono* | *devono* |
The next verb is an infinitive: *Posso entrare?*, May I come in?
? "I want to eat" | Voglio mangiare | Voglio mangio | Voglio mangia | After *voglio* the second verb stays in the infinitive.
== -go and -gono
Several verbs have a *g* for *io* and *loro*: *vengo, vengono* (*venire*, to come); *rimango, rimangono* (*rimanere*, to stay); *salgo, salgono* (*salire*, to go up).
? "I come": *venire* | vengo | veno | vieno | The *g* comes in the forms for *io* and *loro*.
# articles.a
== Masculine words: il or lo
Italian has more than one word for "the". Two things decide: the gender of the noun, and the sound that follows.
Most masculine nouns take *il*: *il libro*, the book.
*Lo* is used before *s* and another consonant, *z*, *gn*, *ps*, *pn*, *x* and *y*: *lo studente*, *lo zaino*, *lo psicologo*.
? "the rucksack": *zaino* | lo zaino | il zaino | la zaino | *Zaino* is masculine and begins with *z*.
? "the train": *treno* | il treno | lo treno | l'treno | *Tr-* is an ordinary beginning. Only *s* and a consonant, *z* and a few others need *lo*.
== Feminine words, and any word that begins with a vowel
Feminine nouns take *la*: *la casa*, the house.
Before a vowel both *lo* and *la* become *l'*: *l'amico* (masculine), *l'amica* (feminine).
? "the water": *acqua* is feminine. | l'acqua | la acqua | lo acqua | Before a vowel *la* loses its *a*: *l'acqua*.
== More than one: i, gli, le
| One | Several |
| *il libro* | *i libri* |
| *lo zaino, l'amico* | *gli zaini, gli amici* |
| *la casa, l'amica* | *le case, le amiche* |
Feminine is simple: always *le*. For the masculine, *il* becomes *i*, and *lo* and *l'* become *gli*.
? "the friends": *amici* | gli amici | i amici | li amici | The singular is *l'amico*, so the plural is *gli*.
? "the girls": *ragazze* | le ragazze | i ragazze | gli ragazze | Every feminine plural takes *le*.
== A and an: un, uno, una
| | Usual | In the places of *lo* | Before a vowel |
| masculine | *un libro* | *uno zaino* | *un amico* |
| feminine | *una casa* | | *un'amica* |
The apostrophe is only for feminine words.
? "a student" (a man): *studente* | uno studente | un studente | una studente | It would take *lo*, so it takes *uno*.
? "an orange": *arancia* is feminine. | un'arancia | un arancia | uno arancia | Feminine before a vowel: *una* loses its *a*, and the apostrophe shows it.
# articles.b
== Two words become one
When *a, da, di, in* or *su* stands before "the", Italian joins the two into one word.
*a*, to + *il* = *al*: *Vado al mercato*, I go to the market.
*su*, on + *il* = *sul*: *Il libro è sul tavolo*, The book is on the table.
? *a* + *il* | al | ail | allo | The *i* of *il* is lost: *al*.
== With l the l is doubled
With *lo, la, l', le* the *l* is written twice.
| | *lo* | *la* | *l'* | *le* |
| *a* | *allo* | *alla* | *all'* | *alle* |
| *da* | *dallo* | *dalla* | *dall'* | *dalle* |
| *su* | *sullo* | *sulla* | *sull'* | *sulle* |
With *i* and *gli* nothing is doubled: *ai, agli, dai, dagli, sui, sugli*.
? *da* + *la* | dalla | dala | della | *Da* keeps its *a*, and the *l* is doubled. *Della* comes from *di*.
? *su* + *gli* | sugli | sulli | sulgli | *Gli* is simply added.
== Di becomes de-, in becomes ne-
*di*, of: *del, dello, della, dell', dei, degli, delle*.
*in*, in: *nel, nello, nella, nell', nei, negli, nelle*.
? *in* + *il* | nel | inil | nil | *In* changes to *ne-* before it joins.
? *di* + *lo* | dello | dillo | dallo | *Di* changes to *de-*. *Dallo* comes from *da*.
== Three steps for any phrase
"in the rucksack". First the noun: *zaino*, masculine. Then its article: it begins with *z*, so *lo*. Then join: *in* + *lo* = *nello zaino*.
? "in the rucksack" | nello zaino | nel zaino | nella zaino | *Zaino* takes *lo*, so the joined form ends in *-llo*.
# articles.c
== Going to a place, and being there
The same word is used for "to" and "in". It depends on the place, not on the movement.
A town takes *a*: *Vado a Roma*, I go to Rome; *Abito a Roma*, I live in Rome.
A country takes *in*, usually with no article: *Vado in Italia*; *Abito in Italia*.
? "I live in London" | Abito a Londra | Abito in Londra | Abito da Londra | London is a town, so *a*.
? "I am going to France" | Vado in Francia | Vado a Francia | Vado alla Francia | France is a country, so *in*.
== From, and at someone's
*Da* is "from" with movement: *Il treno arriva da Milano*, The train is coming from Milan.
*Da* is also "to or at" a person's place: *Vado dal dottore*, I am going to the doctor's.
*Essere di* tells where someone comes from: *Sono di Londra*, I am from London.
? "I am going to the doctor's": *dottore* | Vado dal dottore | Vado al dottore | Vado del dottore | A person's place takes *da*: *da* + *il* = *dal*.
== Set phrases
Some everyday phrases have to be learnt whole: *a casa*, at home; *a scuola*, at school; *in ufficio*, in the office; *al mare*, at the seaside; *in treno*, by train.
? "by train" | in treno | con treno | da treno | Means of transport take *in*, with no article.
# nouns.a
== The gender of a noun
Nouns in *-o* are nearly all masculine: *il libro*. Nouns in *-a* are nearly all feminine: *la casa*.
Nouns in *-e* can be either, so learn them with the article: *il ristorante* (masculine), *la notte* (feminine).
? What gender is *la stazione*? | Feminine | Masculine | You cannot tell | *La* shows it. All nouns in *-zione* are feminine.
== The plural: change the last vowel
| Ends in | Plural | Example |
| *-o* | *-i* | *libro, libri* |
| *-a* | *-e* | *casa, case* |
| *-e* | *-i* | *notte, notti* |
? The plural of *casa* | case | casi | casa | A feminine noun in *-a* has its plural in *-e*.
? The plural of *la notte* | le notti | le notte | i notti | *-e* becomes *-i*, and the noun stays feminine: *le*.
== An h to keep the sound
Nouns in *-ca* and *-ga* add *h* to keep the hard sound: *amica, amiche*.
Nouns in *-go* usually add it too: *lago, laghi*. With *-co* you have to learn it: *parco, parchi*, but *amico, amici*.
? The plural of *amica* (a woman) | amiche | amice | amici | *H* keeps the hard *c*. *Amici* are men, or a mixed group.
== Nouns that never change
A noun with an accent on its last vowel stays the same: *la città, le città*. So does a noun that ends in a consonant: *il film, i film*, and a short form: *la foto, le foto*.
Only the article shows how many there are.
? The plural of *la città* | le città | le citte | le cittè | With an accent on the last vowel nothing changes but the article.
== A few surprises
Some nouns in *-ma* come from Greek and are masculine: *il problema, i problemi*.
Three common irregular plurals: *l'uomo, gli uomini* (men); *la mano, le mani* (hands); *l'uovo, le uova* (eggs).
? "the problem" | il problema | la problema | lo problema | It ends in *-a* but is masculine.
# nouns.b
== Adjectives in -o have four forms
The adjective copies the gender and the number of its noun.
| | One | Several |
| masculine | *alto* | *alti* |
| feminine | *alta* | *alte* |
*un ragazzo alto*, a tall boy; *due ragazze alte*, two tall girls.
? "two tall girls": *due ragazze ...* | alte | alti | alta | *Ragazze* is feminine and plural, so *-e*.
== Adjectives in -e have two
*Grande* is the same for masculine and feminine. Only the plural differs: *una casa grande, due case grandi*.
So the two endings need not look alike: *una ragazza felice*.
? "two big houses": *due case ...* | grandi | grande | grande case | An adjective in *-e* has its plural in *-i*, also for a feminine noun.
? "an interesting film": *un film ...* | interessante | interessanto | interessanta | *Interessante* belongs to the group in *-e*.
== Where the adjective stands
Most adjectives follow the noun: *una macchina rossa*, a red car.
A few short, common ones usually come first: *bello, buono, grande, piccolo, nuovo, vecchio*: *una piccola casa*.
? "a red car" | una macchina rossa | una rossa macchina | una macchina rosso | A colour follows its noun, and agrees with it.
== Mixed groups
For a group with a man in it, or masculine and feminine things together, use the masculine plural: *Luca e Anna sono stanchi*.
? "Marco and Lucia are happy": *Marco e Lucia sono ...* (*contento*) | contenti | contente | contento | One of them is a man, so the masculine plural.
# possdem.a
== My agrees with the thing, not with the owner
| | masculine | feminine | masculine plural | feminine plural |
| my | *mio* | *mia* | *miei* | *mie* |
| your (one friend) | *tuo* | *tua* | *tuoi* | *tue* |
| his, her | *suo* | *sua* | *suoi* | *sue* |
| our | *nostro* | *nostra* | *nostri* | *nostre* |
A man says *la mia macchina*, my car, because *macchina* is feminine. That he is a man does not matter.
? A man speaks about his house, *casa*. | la mia casa | il mio casa | la mio casa | *Casa* is feminine, so *mia*, whoever the owner is.
== His or her: the same word
*La sua macchina* is "his car" and "her car". *Sua* is feminine because of the car, and it does not say who owns it.
? "his bag": *borsa* is feminine. | la sua borsa | il suo borsa | la suo borsa | The bag decides the form, not the man.
== The article comes too
English says "my book". Italian says "the my book": *il mio libro*.
? "our garden": *giardino* | il nostro giardino | nostro giardino | la nostra giardino | The article is needed before the possessive.
== But not with one close relative
With one member of the family the article is left out: *mio fratello*, my brother; *sua madre*, his or her mother.
It comes back in the plural: *i miei fratelli*, and always with *loro*, their: *il loro padre*.
? "my sister" | mia sorella | la mia sorella | mie sorella | One close relative: no article.
? "my sisters" | le mie sorelle | mie sorelle | mia sorelle | More than one, so the article comes back.
# possdem.b
== This: questo
*Questo* is "this". Before a noun it agrees like an adjective in *-o*.
| | One | Several |
| masculine | *questo libro* | *questi libri* |
| feminine | *questa casa* | *queste case* |
Before a vowel *questo* and *questa* can lose their last letter: *quest'anno*, this year.
? "these keys": *chiavi* is feminine. | queste chiavi | questi chiavi | questa chiavi | Feminine and plural: *queste*.
== This one, these ones
The same four forms stand alone, with no noun. *Quale libro? Questo.* Which book? This one.
The form still agrees with the thing you mean: talking about keys, *queste* is "these ones".
? Talking about shoes, *le scarpe*: "I prefer these ones." | Preferisco queste | Preferisco questi | Preferisco questo | *Scarpe* is feminine plural, so *queste*, even when the word is not said.
# possdem.c
== That goes like "the"
*Quello*, that, changes before a noun in the same way as the word for "the". Find the article first.
| Article | that | Example |
| *il* | *quel* | *quel libro* |
| *lo* | *quello* | *quello zaino* |
| *l'* | *quell'* | *quell'amico* |
| *la* | *quella* | *quella casa* |
? "that train": *il treno* | quel treno | quello treno | quell'treno | *Il* goes with *quel*.
== Those
| Article | those | Example |
| *i* | *quei* | *quei libri* |
| *gli* | *quegli* | *quegli amici* |
| *le* | *quelle* | *quelle case* |
? "those students": *gli studenti* | quegli studenti | quei studenti | quelli studenti | *Gli* goes with *quegli*.
== Beautiful: bello before a noun
*Bello* before a noun has the same endings: *il bel libro, il bello zaino, il bell'amico, la bella casa*; *i bei libri, i begli amici, le belle case*.
After the noun or after *essere* it is an ordinary adjective: *Il libro è bello*, *I libri sono belli*.
? *un amico*: "a handsome friend" | un bell'amico | un bello amico | un bel amico | *Amico* takes *l'*, so *bell'*.
? *gli amici*: "the handsome friends" | i begli amici | i bei amici | i belli amici | *Amici* takes *gli*, so *begli*. The article in front is now *i*, because the next word begins with *b*.
# numbers.a
== One to twenty
*uno, due, tre, quattro, cinque, sei, sette, otto, nove, dieci*.
*undici, dodici, tredici, quattordici, quindici, sedici, diciassette, diciotto, diciannove, venti*.
From eleven to sixteen the unit comes first: *quattor-dici*. From seventeen on, ten comes first: *dici-otto*.
? 14 | quattordici | quaranta | diciaquattro | Up to sixteen the unit comes first. *Quaranta* is 40.
? 17 | diciassette | settantadue | settedici | From seventeen on, ten comes first.
== Tens, and joining them
*venti, trenta, quaranta, cinquanta, sessanta, settanta, ottanta, novanta*.
Join the unit to the ten in one word: *ventidue*, 22. Before *uno* and *otto* the ten loses its last vowel: *ventuno*, 21; *ventotto*, 28.
Joined *tre* takes an accent: *ventitré*.
? 38 | trentotto | trentaotto | trenteotto | *Trenta* loses its *a* before *otto*.
? 21 | ventuno | ventiuno | venti e uno | *Venti* loses its *i* before *uno*.
== Hundreds and thousands
*Cento* never changes: *duecento*, 200. *Mille*, a thousand, becomes *-mila* in the plural: *duemila*, 2000.
A year is read as one number: *millenovecentonovantanove*, 1999.
? 3000 | tremila | tremille | tre mille | From two thousand on, *mille* becomes *-mila*.
# numbers.b
== First, second, third
*primo, secondo, terzo, quarto, quinto, sesto, settimo, ottavo, nono, decimo*.
From eleven on, take off the last vowel and add *-esimo*: *undici, undicesimo*.
They agree like adjectives: *la prima volta*, the first time.
? "the second street": *la strada* | la seconda strada | la secondo strada | la due strada | It agrees with *strada*, which is feminine.
== Days
*lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica*, with a small letter.
With no article it is one day: *Lunedì vado a Roma*, On Monday I am going to Rome. With the article it is every week: *Il lunedì lavoro*, On Mondays I work.
? "On Saturdays I play football": *... gioco a calcio* | Il sabato | Sabato | In sabato | The article shows that it happens every week.
== The date
Use *il* and an ordinary number: *il due giugno*, the second of June. Only the first of the month is different: *il primo maggio*.
? "the first of April" | il primo aprile | l'uno aprile | il uno aprile | For the first day use *primo*.
? "the eighth of March" | l'otto marzo | l'ottavo marzo | il otto marzo | An ordinary number, and *il* becomes *l'* before the vowel of *otto*.
# numbers.c
== What time is it?
*Che ore sono?* The hours are feminine plural, because *ore*, hours, is understood: *Sono le tre*, It is three o'clock.
One o'clock is only one hour, so it is singular: *È l'una*. So are midday and midnight: *È mezzogiorno, è mezzanotte*.
? "It is five o'clock" | Sono le cinque | È cinque | È le cinque | Five hours are plural: *sono le*.
? "It is one o'clock" | È l'una | Sono l'una | Sono le una | One hour is singular: *è l'una*.
== Past and to
"Past" is *e*: *Sono le tre e dieci*, ten past three. "To" is *meno*: *Sono le tre meno dieci*, ten to three.
A quarter is *un quarto*, and half past is *e mezza* or *e mezzo*.
? "It is quarter to four" | Sono le quattro meno un quarto | Sono le quattro e un quarto | Sono le tre meno un quarto | Start from the coming hour, four, and take a quarter away: *meno*.
== At what time?
"At" joins with the article: *a* + *le* = *alle*: *alle tre*, at three. For one o'clock, *all'una*.
? "at eight" | alle otto | a otto | sono le otto | *a* + *le* = *alle*.
# pronouns.a
== Me, him, her: the direct object
"I see Marco." Marco is the person I see: he is the direct object. Instead of his name you can say "him": "I see him."
In Italian: *Vedo Marco. Lo vedo.* The small word goes before the verb.
| | One | Several |
| me, us | *mi* | *ci* |
| you | *ti* | *vi* |
| him, them (men, or mixed) | *lo* | *li* |
| her, them (women) | *la* | *le* |
For things too: *lo* and *la* are also "it".
? *Vedo Marco.* "I see him." | Lo vedo | La vedo | Gli vedo | Marco is one man and the direct object: *lo*.
? *Compro le scarpe.* "I buy them." | Le compro | Li compro | La compro | *Le scarpe* is feminine plural, so *le*.
== To me, to him, to her: the indirect object
"I write to Maria." In Italian: *Scrivo a Maria*. The person comes after *a*, which means "to". Such a person is the indirect object.
To say "to her" instead of *a Maria*, use *le*: *Le scrivo*, I write to her.
| to me | *mi* | to us | *ci* |
| to you | *ti* | to you (several) | *vi* |
| to him | *gli* | to them | *gli* |
| to her | *le* | | |
Four are the same as before: *mi, ti, ci, vi*. Only "to him", "to her" and "to them" are different.
? *Parlo a Marco.* "I speak to him." | Gli parlo | Lo parlo | Le parlo | *a Marco* is "to Marco", so "to him": *gli*.
? *Scrivo a Lucia.* "I write to her." | Le scrivo | La scrivo | Gli scrivo | *a Lucia* is "to Lucia", so "to her": *le*.
== Direct or indirect? Look at the Italian verb
Ask how Italian joins the verb to the person. If there is no *a*, the person is a direct object: *Vedo Maria. La vedo.*
If there is *a*, the person is an indirect object: *Telefono a Maria. Le telefono.*
English can mislead you. "I phone Maria" has no "to", but Italian says *telefonare a*. "I listen to Maria" has "to", but Italian says *ascoltare Maria*, with no *a*.
? *Telefono a Maria.* "I phone her." | Le telefono | La telefono | Lo telefono | *Telefonare* has *a* before the person, so the pronoun is indirect: *le*.
? *Ascolto Maria.* "I listen to her." | La ascolto | Le ascolto | Gli ascolto | *Ascoltare* has no *a*, so Maria is a direct object: *la*. It is usually shortened: *l'ascolto*.
== Myself, yourself: the reflexive
When you do something to yourself, use *mi, ti, si, ci, vi, si*: *Mi lavo*, I wash myself; *Si lava*, he or she washes himself or herself.
Only *si* is new. It serves for "himself", "herself" and "themselves".
? *Maria ... lava.* "Maria washes herself." | si | la | le | *La lava* would mean that she washes someone else.
== With me, for you: after a preposition
After a word such as *con*, with, or *per*, for, the small words cannot be used. The strong forms are *me, te, lui, lei, noi, voi, loro*.
*con me*, with me; *per te*, for you; *senza di lui*, without him.
? "with me" | con me | con mi | con io | After a preposition the form is *me*.
# pronouns.b
== The pronoun goes before the verb
English puts "it" after the verb. Italian puts it before: *Compro il libro. Lo compro.*
With *non*, not, the order is *non*, pronoun, verb: *Non lo compro*, I do not buy it.
? *Conosco Anna.* "I do not know her." | Non la conosco | Non conosco la | La non conosco | *Non* first, then the pronoun, then the verb.
== On the end of an infinitive
With a second verb in the infinitive there are two places. Both are right: *Lo voglio vedere* and *Voglio vederlo*, I want to see him.
On the end, the infinitive loses its last *-e*: *vedere* + *lo* = *vederlo*.
? "I want to buy it" (*il libro*) | Voglio comprarlo | Voglio comprare lo | Voglio lo comprare | It goes before *voglio*, or on the end of *comprare* without its *-e*. It never stands between them.
== In the past, the participle agrees
*Ho visto Maria*, I have seen Maria. *L'ho vista*, I have seen her. *La* is written *l'* before *ho*, and the participle takes the ending of "her": *vista*.
This happens after *lo, la, li, le*: *Li ho visti*, I have seen them.
? *Ho mangiato le mele.* "I have eaten them." | Le ho mangiate | Le ho mangiato | Li ho mangiati | *Le* is feminine plural, so the participle ends in *-e*.
== Ne: of it, of them
With a number or a quantity, "of them" must be said: *Quante mele vuoi? Ne voglio tre.* How many apples do you want? I want three (of them).
? *Ho due fratelli.* "I have two." | Ne ho due | Li ho due | Ho due | English can say "I have two". Italian needs *ne*, "of them".
== Ci: there
*Ci* also means "there", a place already mentioned: *Vai a Roma? Sì, ci vado domani.* Are you going to Rome? Yes, I am going there tomorrow.
? *Abiti a Londra?* "Yes, I live there." | Sì, ci abito | Sì, la abito | Sì, ne abito | A place: *ci*.
# pronouns.c
== First the person, then the thing
"He gives it to me" has two pronouns: "to me" and "it". Italian puts the person first and the thing second, both before the verb.
And *mi* changes to *me*: *Mi dà il libro*, He gives me the book. *Me lo dà*, He gives it to me.
| *mi* + *lo* | *me lo* |
| *ti* + *lo* | *te lo* |
| *ci* + *lo* | *ce lo* |
| *vi* + *lo* | *ve lo* |
It is the same before *la, li, le* and *ne*.
? "He gives it (*il libro*) to you." | Te lo dà | Ti lo dà | Lo ti dà | The person first, and *ti* becomes *te*.
== To him and to her: one word
*Gli* and *le* both become *glie-*, and the second pronoun is joined on: *glielo, gliela, glieli, gliele, gliene*.
*Do il libro a Marco. Glielo do.* I give it to him. *Do il libro a Maria. Glielo do.* I give it to her. The first half is the same for both.
The ending agrees with the thing: *Do la penna a Marco. Gliela do.*
? *Do le chiavi a Maria.* "I give them to her." | Gliele do | Le le do | Gliela do | *Glie-* is "to her", and *le* is the keys, feminine plural.
? *Do il libro a Marco.* "I give it to him." | Glielo do | Gli lo do | Gliela do | *Gli* and *lo* are joined, with an *e* between them.
# pp.a
== Two words make the past
"I spoke" and "I have spoken" are the same in Italian: *ho parlato*. It has two parts: the present of *avere*, and a past participle.
Only the first part changes with the person: *ho parlato, hai parlato, ha parlato*.
? "She has spoken" | ha parlato | ho parlato | hanno parlato | *Ha* is the form of *avere* for "she".
== Making the participle
| Infinitive | Participle |
| *parlare* | *parlato* |
| *vendere* | *venduto* |
| *dormire* | *dormito* |
? The participle of *mangiare* | mangiato | mangiuto | mangito | *-are* becomes *-ato*.
? The participle of *finire* | finito | finuto | finato | *-ire* becomes *-ito*.
== Irregular participles: learn them in families
Many *-ere* verbs are irregular. They come in groups with the same ending.
*-tto*: *fatto* (*fare*), *detto* (*dire*), *letto* (*leggere*), *scritto* (*scrivere*), *rotto* (*rompere*).
*-so*: *preso* (*prendere*), *chiuso* (*chiudere*), *deciso* (*decidere*), *perso* (*perdere*).
*-sto*: *visto* (*vedere*), *chiesto* (*chiedere*), *risposto* (*rispondere*), *rimasto* (*rimanere*).
*-to*: *aperto* (*aprire*), *offerto* (*offrire*), *vinto* (*vincere*).
? "I have written": *scrivere* | ho scritto | ho scrivuto | ho scrito | It belongs to the family in *-tto*.
? "I have taken": *prendere* | ho preso | ho prenduto | ho presto | It belongs to the family in *-so*.
? "I have seen": *vedere* | ho visto | ho vedito | ho visuto | *Visto* is the usual form.
# pp.b
== When it is avere
Most verbs use *avere*. In particular every verb with a direct object does: *Ho letto un libro*, I have read a book. What have I read? A book.
The participle then does not change with the person: *Maria ha letto un libro*.
? "Maria has bought a car" | Maria ha comprato una macchina | Maria è comprata una macchina | Maria ha comprata una macchina | There is a direct object, a car, so *avere*, and the participle stays in *-o*.
== Some verbs without an object use it too
*Ho dormito*, I slept. *Ho camminato*, I walked. *Ho lavorato*, I worked. These describe an activity, with no arrival or change.
? "We worked" | Abbiamo lavorato | Siamo lavorati | Abbiamo lavorati | *Lavorare* is an activity, and takes *avere*.
# pp.c
== When it is essere
Verbs of going somewhere, staying and changing use *essere* instead: *andare, venire, arrivare, partire, uscire, entrare, tornare, restare, nascere, morire, diventare*, and *essere* itself.
*Sono andato*, I went. *È arrivato*, He arrived.
? "He left": *partire* | È partito | Ha partito | È partuto | Leaving is a movement from one place to another, so *essere*.
== Now the participle agrees
With *essere* the participle behaves like an adjective. It agrees with the subject.
| a man | *è andato* | men, or mixed | *sono andati* |
| a woman | *è andata* | women | *sono andate* |
? "Maria went" | Maria è andata | Maria è andato | Maria ha andato | Maria is a woman, so *-a*.
? "The girls arrived" | Le ragazze sono arrivate | Le ragazze sono arrivati | Le ragazze hanno arrivato | Feminine plural: *-e*.
== The two together
Ask first: is there a direct object? *Ho visitato Roma*: yes, so *avere* and no agreement.
*Sono andata a Roma*: no object, a movement, so *essere* and agreement with the person who went.
? A woman says "I went out." | Sono uscita | Ho uscito | Sono uscito | *Uscire* takes *essere*, and the speaker is a woman.
# pp.d
== Reflexive verbs always use essere
*Mi lavo*, I wash. In the past: *Mi sono lavato* (a man), *Mi sono lavata* (a woman).
The order is: pronoun, then *essere*, then the participle, which agrees with the subject.
? "Anna got up": *alzarsi* | Anna si è alzata | Anna si ha alzato | Anna è si alzata | *Si*, then *è*, then the participle in *-a*.
? "We enjoyed ourselves" (men): *divertirsi* | Ci siamo divertiti | Ci abbiamo divertito | Siamo ci divertiti | *Ci*, *siamo*, and a plural participle.
== Where small words go
*Già*, already, *mai*, never, *ancora*, yet, and *sempre*, always, stand between the two parts: *Ho già mangiato*, I have already eaten.
? "I have already eaten" | Ho già mangiato | Già mangiato ho | Sono già mangiato | *Già* goes between *ho* and the participle.
# impf.a
== What the imperfect says
The imperfect is for how things were and what used to happen: *Abitavo a Roma*, I used to live in Rome, I was living in Rome.
Look for "used to" or "was doing" in English.
? Which one needs the imperfect? | When I was little I used to play outside | Yesterday I bought a bike | Last night Anna phoned | "Used to" is a habit in the past.
== Making it: change -re to -vo
Take off the *-re* of the infinitive and add *-vo, -vi, -va, -vamo, -vate, -vano*. The vowel of the infinitive stays.
| Person | *parlare* | *vendere* | *dormire* |
| *io* | *parlavo* | *vendevo* | *dormivo* |
| *tu* | *parlavi* | *vendevi* | *dormivi* |
| *lui, lei* | *parlava* | *vendeva* | *dormiva* |
| *noi* | *parlavamo* | *vendevamo* | *dormivamo* |
| *voi* | *parlavate* | *vendevate* | *dormivate* |
| *loro* | *parlavano* | *vendevano* | *dormivano* |
? "I used to sleep" | dormivo | dormevo | dormavo | *Dormire* keeps its *i*.
? "They were speaking" | parlavano | parlavono | parlavamo | The form for *loro* always ends in *-vano*.
== The few irregular ones
*Essere*: *ero, eri, era, eravamo, eravate, erano*.
*Fare, dire* and *bere* have a longer stem: *facevo, dicevo, bevevo*.
? "It was cold": *... freddo* (*fare*) | Faceva | Fava | Era fatto | *Fare* has the stem *face-*.
# impf.b
== The future: one ending for all
Italian makes the future with an ending, not with a word for "will": *parlerò*, I will speak.
Take off the last *-e* of the infinitive and add *-ò, -ai, -à, -emo, -ete, -anno*: *vender-ò, dormir-ò*.
In *-are* verbs the *a* becomes *e*: *parlare, parlerò*.
? "I will speak" | parlerò | parlarò | parlero | The *a* of *-are* becomes *e*, and *-ò* has an accent.
? "They will sleep" | dormiranno | dormirano | dormiremo | The ending for *loro* is *-anno*, with two n's.
== Shorter stems
Some common verbs lose a vowel: *avere, avrò; andare, andrò; potere, potrò; dovere, dovrò; vedere, vedrò; sapere, saprò*.
Others double the *r*: *venire, verrò; volere, vorrò; rimanere, rimarrò*.
*Essere* is *sarò*; *fare, dare, stare* keep their *a*: *farò, darò, starò*.
? "I will go" | andrò | anderò | andarò | *Andare* loses the vowel: *andr-*.
? "She will come" | verrà | venirà | vengherà | *Venire* has the stem *verr-*.
# impf.c
== Would: the conditional
*Parlerei* means "I would speak". It has the same stem as the future, with other endings: *-ei, -esti, -ebbe, -emmo, -este, -ebbero*.
| future | *parlerò* | *andrò* | *sarò* |
| conditional | *parlerei* | *andrei* | *sarei* |
? "I would go" | andrei | andrò | anderei | The stem of the future, *andr-*, and the ending *-ei*.
== We will, we would: count the m's
*Parleremo* with one *m* is "we will speak". *Parleremmo* with two is "we would speak". The double *m* is held longer.
? "We would speak" | parleremmo | parleremo | parleressimo | "Would" has two m's.
== Asking politely
*Vorrei un caffè*, I would like a coffee, is politer than *voglio*, I want. *Potresti aiutarmi?*, Could you help me?
? In a bar, "I would like a tea" | Vorrei un tè | Vorrò un tè | Voglia un tè | *Vorrei* is the conditional of *volere*.
# tenses.a
== One event, or how things were
*Ieri ho visto Marco*, Yesterday I saw Marco: one event, finished. That is the passato prossimo.
*Marco era stanco*, Marco was tired: how things were. That is the imperfetto.
? "It was sunny and the children were playing": *C'... il sole e i bambini giocavano* | era | è stato | ha | The weather is the background, so the imperfect.
? "Yesterday I bought a book" | Ieri ho comprato un libro | Ieri compravo un libro | Ieri compro un libro | One finished event.
== Habit or once
*Da piccolo andavo al mare ogni estate*, As a child I went to the seaside every summer: a habit, imperfect.
*L'anno scorso sono andato al mare*, Last year I went to the seaside: once.
Words such as *sempre*, *di solito* and *ogni giorno* point to a habit.
? "Every day he used to eat pasta" | Ogni giorno mangiava la pasta | Ogni giorno mangerà la pasta | Ogni giorno mangi la pasta | *Ogni giorno* with "used to" is a habit.
== One thing in the middle of another
*Dormivo quando è arrivata Anna*, I was sleeping when Anna arrived. The longer action is in the imperfect, and what broke in is in the passato prossimo.
? "I was reading when he phoned" | Leggevo quando ha telefonato | Ho letto quando telefonava | Ho letto quando telefona | Reading was going on; the call broke in.
== Two verbs whose meaning changes
*Conoscevo Anna*, I knew Anna; *Ho conosciuto Anna*, I met Anna.
*Sapevo*, I knew; *Ho saputo*, I found out.
? "I met Marco at a party" | Ho conosciuto Marco a una festa | Conoscevo Marco a una festa | Sapevo Marco a una festa | Meeting someone is one event.
# tenses.b
== Still going on: the present with da
English says "I have been studying for two years". You are still studying, so Italian uses the present: *Studio da due anni*.
*Da* gives the start or the length: *da due anni*, for two years; *da lunedì*, since Monday.
? "I have lived here for three years" (I still do) | Abito qui da tre anni | Ho abitato qui da tre anni | Abito qui per tre anni | It is still true, so the present and *da*.
== Finished: per
*Ho studiato per due anni*, I studied for two years, and then stopped. The past, and *per*.
? "I worked there for a year" (no longer) | Ho lavorato lì per un anno | Lavoro lì da un anno | Ho lavorato lì da un anno | It is over, so the past and *per*.
== Ago: fa
*Fa* comes after the time: *due anni fa*, two years ago.
? "a week ago" | una settimana fa | fa una settimana | da una settimana | *Fa* follows the time, as "ago" does.
# tenses.c
== What will happen
The future is for plans and predictions: *Domani pioverà*, It will rain tomorrow.
When the time is close and certain, Italian often uses the present: *Domani parto*, I am leaving tomorrow.
? Which can also mean "I will leave tomorrow"? | Domani parto | Domani partivo | Domani sono partito | The present is common for a fixed plan.
== After if and when
English says "when I arrive", in the present. Italian uses the future in both halves: *Quando arriverò, ti chiamerò*, When I arrive, I will call you.
? "When I arrive I will call you": *Quando ... ti chiamerò* | arriverò | sono arrivato | arrivavo | The arrival is in the future too.
== Guessing
The future also makes a guess about now: *Sarà stanco*, He must be tired. *Saranno le tre*, It is probably three o'clock.
? What does *Avrà trent'anni* mean? | He is probably thirty | He had thirty years | He wants to be thirty | The future of *avere* is used here for a guess.
# tenses.d
== I am doing it right now
*Sto leggendo*, I am reading at this moment. Take the present of *stare* and add the gerund.
*-are* gives *-ando*: *parlando*. *-ere* and *-ire* give *-endo*: *leggendo, dormendo*.
? "She is sleeping" | Sta dormendo | È dormendo | Sta dormire | *Stare*, not *essere*, and the gerund in *-endo*.
? "I am speaking" | Sto parlando | Sto parlendo | Sono parlando | *-are* verbs have *-ando*.
== Not for the future
English says "I am leaving tomorrow". In Italian that is the ordinary present: *Domani parto*. *Sto partendo* means that you are on your way out.
About to: *stare per* and an infinitive: *Sto per uscire*, I am about to go out.
? "I am about to eat" | Sto per mangiare | Sto mangiando | Sono per mangiando | *Stare per* is followed by the infinitive.
# neg.a
== Not: non
*Non* stands before the verb: *Non parlo francese*, I do not speak French. Only a pronoun can come between them: *Non lo so*, I do not know it.
? "I do not eat meat" | Non mangio carne | Mangio non carne | No mangio carne | *Non* goes before the verb. *No* is the answer "no".
== Two negatives are right
In Italian "I do not see nobody" is correct: *Non vedo nessuno*, I see no one.
| *non ... mai* | never |
| *non ... niente* | nothing |
| *non ... nessuno* | no one |
| *non ... più* | no longer |
? "I understand nothing" | Non capisco niente | Capisco niente | Non capisco qualcosa | *Niente* comes after the verb, so *non* is needed before it.
== When the negative word comes first
If *nessuno* or *niente* comes before the verb, *non* is dropped: *Nessuno parla*, No one speaks.
? "No one has phoned" | Nessuno ha telefonato | Nessuno non ha telefonato | Non nessuno ha telefonato | *Nessuno* is first, so there is no *non*.
== In the past
*Mai, più* and *ancora* stand between the two parts: *Non ho mai visto Roma*, I have never seen Rome.
*Niente* and *nessuno* come after them: *Non ho visto nessuno*, I saw no one.
? "I have never eaten fish" | Non ho mai mangiato il pesce | Non mai ho mangiato il pesce | Ho mai mangiato il pesce | *Non* first, and *mai* between *ho* and the participle.
# neg.b
== Before a verb that has a person
If the verb shows a person (*vedo, ho visto*), the pronoun comes before it: *Lo vedo. L'ho visto.*
? "I saw him" | L'ho visto | Ho lo visto | Ho visto lo | *Ho* shows the person, so the pronoun stands before it.
== On the end of the others
If the verb shows no person, the pronoun is joined to the end.
Infinitive: *vederlo*, to see him. Gerund: *vedendolo*, seeing him. *Vado a comprarla*, I am going to buy it.
? "I am going to buy it" (*la pizza*): *Vado a ...* | comprarla | la comprare | comprare la | *Comprare* is an infinitive, so the pronoun is joined on.
== Commands
A command to a friend takes it on the end: *Prendilo!*, Take it! A polite command takes it before: *Lo prenda!*
? To a friend: "Buy it!" (*il libro*) | Compralo! | Lo compra! | Comprilo! | A command to a friend has the pronoun on its end.
# comp.a
== More and less
"Taller" is *più alto*, "more tall". "Less tall" is *meno alto*. The adjective agrees as usual: *Anna è più alta*.
? "Maria is taller" | Maria è più alta | Maria è alta più | Maria è più alto | *Più* comes first, and *alta* agrees with Maria.
== Than: di, between two people or things
*Marco è più alto di Luca*, Marco is taller than Luca. Two people are compared, and "than" is *di*. It joins with an article: *più alto del padre*.
After *di* the pronoun is *me, te, lui*: *più alto di me*.
? "Anna is taller than me" | Anna è più alta di me | Anna è più alta che me | Anna è più alta di io | Two people: *di*, and then *me*.
== Than: che, within one person or thing
When there is only one person, and two of their qualities, actions or things are compared, "than" is *che*.
*È più simpatico che bello*, He is nice rather than handsome. *Mi piace più nuotare che correre*, I like swimming more than running.
? "I have more books than films" | Ho più libri che film | Ho più libri di film | Ho più libri come film | One person, two things that they have: *che*.
? "Rome is bigger than Florence" | Roma è più grande di Firenze | Roma è più grande che Firenze | Roma è più grande come Firenze | Two different things are compared: *di*.
# comp.b
== As tall as
*Marco è alto come Luca*, or *così alto come Luca*. For amounts use *quanto*: *Studio quanto te*, I study as much as you.
? "Anna is as tall as Maria" | Anna è alta come Maria | Anna è alta di Maria | Anna è più alta come Maria | Equal: *come*, with no *più*.
== The tallest
Put the article before *più*: *il più alto*, the tallest. "In" a group is *di*: *la più alta della classe*, the tallest in the class.
If the noun comes first, the article is not repeated: *la città più bella d'Italia*.
? "the most beautiful city" | la città più bella | la città la più bella | la più città bella | The article is there once, before the noun.
? "the tallest in the class" (a girl) | la più alta della classe | la più alta nella classe | più alta della classe | "In" after "the most" is *di*: *di* + *la* = *della*.
# comp.c
== Very: -issimo
Take off the last vowel and add *-issimo*: *bello, bellissimo*, very beautiful. It agrees: *una casa bellissima*.
An *h* keeps the hard sound: *stanco, stanchissimo*.
? "very easy": *facile*, for a feminine noun | facilissima | facilissime | facilessima | *Facil-* and *-issima*.
== Better and worse
*Buono* and *cattivo* have forms of their own: *migliore*, better; *peggiore*, worse. *Il migliore* is "the best".
With a verb use *meglio* and *peggio*: *Parla meglio di me*, He speaks better than me.
? "This film is better": *Questo film è ...* | migliore | migliori | bene | It describes the film, a noun: *migliore*.
? "Anna sings better": *Anna canta ...* | meglio | migliore | più buona | It describes how she sings, a verb: *meglio*.
# si.a
== Doing it to yourself
*Lavo la macchina*, I wash the car. *Mi lavo*, I wash myself. The verb is reflexive: the person does it and receives it.
| *mi lavo* | I wash | *ci laviamo* | we wash |
| *ti lavi* | you wash | *vi lavate* | you wash |
| *si lava* | he, she washes | *si lavano* | they wash |
The dictionary form ends in *-si*: *lavarsi*.
? "We get up": *alzarsi* | Ci alziamo | Si alziamo | Vi alziamo | The pronoun for *noi* is *ci*.
== Reflexive in Italian, not in English
Many verbs are reflexive although English has no "self": *svegliarsi*, to wake up; *sedersi*, to sit down; *chiamarsi*, to be called: *Mi chiamo Anna*.
? "I am called Marco" | Mi chiamo Marco | Chiamo Marco | Me chiamo Marco | *Chiamo Marco* would mean "I call Marco".
== Each other
In the plural it can mean "each other": *Ci vediamo domani*, We will see each other tomorrow.
In the past all of them take *essere*: *Ci siamo visti ieri*.
? "Luca and Anna greet each other": *salutarsi* | Luca e Anna si salutano | Luca e Anna salutano | Luca e Anna ci salutano | *Si* is the form for *loro*.
# si.b
== People in general
English says "one", "you" or "people": "You eat well here." Italian says *si* and the form for "he" or "she": *Qui si mangia bene*.
? "People eat late in Italy" | In Italia si mangia tardi | In Italia ci mangia tardi | In Italia mangia si tardi | *Si* and the singular verb mean people in general.
== When there is a thing, the verb agrees with it
*Si vende una casa*, A house is for sale. *Si vendono due case*, Two houses are for sale. The house is one, the houses are two, and the verb follows them.
? "Two languages are spoken here": *Qui si ... due lingue* | parlano | parla | parliamo | *Due lingue* is plural, so the verb is plural.
? "How do you write this word?": *Come si ... questa parola?* | scrive | scrivono | scrivi | *Questa parola* is singular.
# imper.a
== Telling a friend: tu
*-are* verbs end in *-a*: *Parla!*, Speak! The others end in *-i*: *Prendi!*, Take! *Dormi!*, Sleep!
Only *-are* verbs differ from the present, where "you speak" is *parli*.
? To a friend: "Look!" (*guardare*) | Guarda! | Guardi! | Guardo! | An *-are* verb ends in *-a* for a friend.
? To a friend: "Write!" (*scrivere*) | Scrivi! | Scriva! | Scrive! | An *-ere* verb ends in *-i*.
== Let us, and several people
"Let us go" and a command to several people are the same as the present: *Andiamo!*, Let us go! *Aspettate!*, Wait!
? "Let us eat!" | Mangiamo! | Mangiate! | Mangia! | It is the form for "we".
== Telling a stranger politely: Lei
Here the vowels are the other way round: *-are* verbs take *-i*, the others *-a*: *Parli!*, *Prenda!*, *Dorma!*
You hear this in every shop: *Scusi*, Excuse me; *Senta*, Listen.
? To a stranger: "Wait!" (*aspettare*) | Aspetti! | Aspetta! | Aspettate! | Polite: an *-are* verb takes *-i*.
== Irregular ones
To a friend: *Va'!* or *Vai!*, Go! *Fa'!* or *Fai!*, Do! *Di'!*, Say! *Da'!* or *Dai!*, Give! *Sta'!* or *Stai!*, Stay! *Abbi!*, Have! *Sii!*, Be!
To a stranger: *Vada! Faccia! Dica! Dia! Stia! Abbia! Sia!*
? A waiter asks politely "Tell me": | Mi dica! | Dimmi! | Mi dici! | The polite command of *dire* is *dica*. *Dimmi* is for a friend.
# imper.b
== Do not: to a friend, the infinitive
"Speak!" to a friend is *Parla!* But "Do not speak!" is *Non parlare!*, "not to speak".
? To a friend: "Do not eat!" | Non mangiare! | Non mangia! | Non mangi! | For a friend, *non* is followed by the infinitive.
== To everyone else, just add non
*Parli! Non parli!* (polite). *Parlate! Non parlate!* (several people). *Andiamo! Non andiamo!*
? To several people: "Do not wait!" | Non aspettate! | Non aspettare! | Non aspetti! | The infinitive is only for one friend.
# imper.c
== Joined to the end
To a friend, to several people and with "let us", pronouns are joined on: *Prendilo!*, Take it! *Scriveteci!*, Write to us! *Facciamolo!*, Let us do it!
? To a friend: "Call me!" | Chiamami! | Mi chiama! | Chiamimi! | *Chiama* and *mi* become one word.
== A double letter after short commands
After *da', di', fa', sta', va'* the first letter of the pronoun is doubled: *dammi*, give me; *dimmi*, tell me; *fallo*, do it. Only *gli* is not doubled: *digli*, tell him.
? To a friend: "Tell me!" | Dimmi! | Dimi! | Mi di'! | *Di'* and *mi*, with the *m* doubled.
== Before a polite command
With *Lei* the pronoun stands in front, as a separate word: *Mi dica!*, Tell me! *Si accomodi!*, Have a seat!
? To a stranger: "Take it!" (*il libro*) | Lo prenda! | Prendalo! | Prendilo! | Polite: the pronoun comes first.
# confused.a
== To know: two verbs
*Conoscere* is to know a person, a place or a thing, because you have met it: *Conosco Anna. Conosco Roma.*
*Sapere* is to know a fact: *So che Anna è a Roma*, I know that Anna is in Rome.
? "I know Marco" | Conosco Marco | So Marco | Sappio Marco | A person: *conoscere*.
? "Do you know where he lives?" | Sai dove abita? | Conosci dove abita? | Conosci abita? | "Where he lives" is a fact: *sapere*.
== To know how to
*Sapere* and an infinitive is "can", in the sense of having learnt it: *So nuotare*, I can swim.
? "She can swim" (she has learnt) | Sa nuotare | Conosce nuotare | Sa a nuotare | A skill: *sapere* and the infinitive, with no other word between.
# confused.b
== To be: usually essere
*Essere* says who or what someone is, what they are like, and where things are: *Sono inglese. È alto. Il libro è sul tavolo.*
How someone feels is *essere* as well when there is an adjective: *Sono stanco*, I am tired.
? "The soup is cold" | La zuppa è fredda | La zuppa sta fredda | La zuppa ha fredda | What something is like: *essere*.
== Stare: how you are, and staying
*Stare* asks and answers about health: *Come stai? Sto bene.* It also means to stay: *Sto a casa*, I am staying at home.
And it makes "I am doing": *Sto mangiando*.
? "How are you?" | Come stai? | Come sei? | Come hai? | About health: *stare*. *Come sei?* asks what you are like.
# confused.c
== Words that look like English and are not
| Italian | means | not |
| *genitori* | parents | |
| *parenti* | relatives | parents |
| *libreria* | bookshop | library |
| *biblioteca* | library | |
| *fabbrica* | factory | fabric |
? You want to borrow a book. Where do you go? | In biblioteca | In libreria | In fabbrica | In a *libreria* you buy books.
? "my parents" | i miei genitori | i miei parenti | i miei padri | *Parenti* are uncles, cousins and all the family.
== People and time
*sensibile* is "sensitive", and "sensible" is *ragionevole*. *simpatico* is "nice", and "sympathetic" is *comprensivo*.
*attualmente* is "at the moment", and "actually" is *in realtà*.
? What does *attualmente* mean? | At the moment | Actually | In the end | "Actually" is *in realtà*.
# confused.d
== Good or well
*Buono* is an adjective and describes a noun: *un buon libro*. *Bene* describes a verb: *Parli bene*, You speak well.
In the same way *cattivo* is "bad" and *male* "badly".
? "You speak Italian well" | Parli bene l'italiano | Parli buono l'italiano | Parli buon l'italiano | It says how you speak: *bene*.
== Much, very
*Molto* before a noun agrees: *molta acqua*, a lot of water; *molti libri*, many books.
*Molto* before an adjective means "very" and never changes: *Maria è molto stanca*.
? "Anna is very tall" | Anna è molto alta | Anna è molta alta | Anna è molti alta | Before an adjective *molto* does not change.
? "many girls" | molte ragazze | molto ragazze | molti ragazze | Before a noun it agrees: feminine plural.
# rel.a
== Che: who, which, that
*Che* joins two sentences about the same person or thing. *Ho un amico. L'amico abita a Roma. Ho un amico che abita a Roma.*
It never changes, for people and for things. English can leave it out, Italian cannot: *il libro che leggo*, the book I am reading.
? "the film I saw" | il film che ho visto | il film ho visto | il film cui ho visto | *Che* is needed, although English can leave out "that".
== After a preposition: cui
After *con, di, a, per, in, da* and *su*, "whom" and "which" are *cui*: *l'amico con cui parlo*, the friend I am speaking with.
English can put "with" at the end. Italian puts it before *cui*.
? "the girl I am speaking with" | la ragazza con cui parlo | la ragazza che parlo con | la ragazza con che parlo | First the preposition, *con*, and then *cui*.
? "the house I live in" | la casa in cui abito | la casa che abito in | la casa in che abito | *In* comes first, and then *cui*.
# rel.b
== Whose: il cui
"A friend whose sister is a doctor": *un amico la cui sorella è medico*.
Put an article before *cui*. It belongs to the thing owned: *la sorella*, so *la cui sorella*.
? "a friend whose father is English" | un amico il cui padre è inglese | un amico la cui padre è inglese | un amico cui il padre è inglese | *Il padre* is masculine singular, so *il cui padre*.
? "an artist whose paintings are famous": *i quadri* | un artista i cui quadri sono famosi | un artista il cui quadri sono famosi | un artista cui quadri sono famosi | The article agrees with *quadri*, not with the artist.
# rel.c
== What, meaning "the thing that"
In "I do not understand what you say", "what" means "the thing that". That is *quello che* or *ciò che*: *Non capisco quello che dici*.
*Che cosa* is only for questions: *Che cosa dici?*
"All that" is *tutto quello che*.
? "Do what you want" | Fa' quello che vuoi | Fa' che vuoi | Fa' quale vuoi | "What" is here "the thing that": *quello che*.
== Those who: chi
*Chi* can mean "those who" or "anyone who", and the verb is singular: *Chi studia impara*, Those who study learn.
? "Those who sleep do not catch fish": *Chi ... non piglia pesci* | dorme | dormono | dormi | *Chi* always takes a singular verb.
== Il quale
In writing, *il quale, la quale, i quali, le quali* can replace *cui*. They show gender and number: *la ragazza con la quale parlo*.
? *gli amici con ...* | i quali | il quale | che | *Amici* is masculine plural.
# subj.a
== What the subjunctive is
*Marco è a casa*, Marco is at home. That is a fact. *Penso che Marco sia a casa*, I think that Marco is at home. That is only my view.
After words such as *penso che*, the verb changes to the subjunctive: *è* becomes *sia*.
? In which sentence does Italian need the subjunctive? | I think that he is ill | He is ill | I know that he is ill | "I think" gives a view, not a fact.
== Swap the vowel
In the present, *-are* verbs have *-a* and the others *-e*. In the subjunctive they change places.
| | *parlare* | *vendere* | *dormire* |
| *io, tu, lui, lei* | *parli* | *venda* | *dorma* |
| *noi* | *parliamo* | *vendiamo* | *dormiamo* |
| *voi* | *parliate* | *vendiate* | *dormiate* |
| *loro* | *parlino* | *vendano* | *dormano* |
The first three persons are the same, so the pronoun is often added.
? *Penso che lui ...* (*parlare*) | parli | parla | parlino | An *-are* verb takes *-i*.
? *Penso che loro ...* (*dormire*) | dormano | dormono | dormino | The form for *lui* is *dorma*, and *-no* is added.
== Irregular ones start from "io"
Take the form for *io* and change *-o* to *-a*: *vado, vada; faccio, faccia; vengo, venga; dico, dica; posso, possa*.
Five have to be learnt: *essere, sia; avere, abbia; sapere, sappia; dare, dia; stare, stia*.
? The subjunctive of *fare* for *lui* | faccia | fa | facca | From *faccio*: *faccia*.
? *Penso che Anna ... ragione* (*avere*) | abbia | ha | avrà | *Avere* is one of the five to learn.
# subj.b
== The imperfect subjunctive
When the first verb is in the past, the second is in the imperfect subjunctive: *Pensavo che Marco fosse a casa*, I thought that Marco was at home.
Take off the *-re* of the infinitive and add *-ssi, -ssi, -sse, -ssimo, -ste, -ssero*: *parlassi, vendessi, dormissi*.
? *Pensavo che lui ... italiano* (*parlare*) | parlasse | parlassi | parli | The ending for *lui* is *-sse*.
? *Pensavo che loro ...* (*dormire*) | dormissero | dormivano | dormissimo | The ending for *loro* is *-ssero*.
== Irregular ones
*essere, fossi; dare, dessi; stare, stessi; fare, facessi; dire, dicessi; bere, bevessi*.
Three of them have the longer stem that you know from the imperfect: *facevo, facessi*.
? *Volevo che tu ... qui* (*essere*) | fossi | essessi | eri | *Essere* has a stem of its own, *fo-*.
== When you need it
After a verb in the past or in the conditional: *Vorrei che tu venissi*, I would like you to come.
? *Vorrei che lui ...* (*venire*) | venisse | venga | viene | *Vorrei* is a conditional, so the imperfect subjunctive follows.
# subjuse.a
== Opinion and doubt
After *penso che, credo che, mi sembra che* and *non sono sicuro che*, use the subjunctive: *Credo che sia vero*, I think it is true.
? *Credo che Anna ... stanca* | sia | è | essere | *Credo che* gives a view.
== Wishes and feelings
After *voglio che, spero che, ho paura che, sono contento che*: *Voglio che tu venga*, I want you to come.
English says "I want you to come". Italian says "I want that you come".
? "I want him to speak" | Voglio che lui parli | Voglio lui parlare | Voglio che lui parla | *Voglio che* and the subjunctive.
== Impersonal phrases
After *è possibile che, è importante che, bisogna che*: *È importante che tu studi*, It is important that you study.
? *È possibile che ...* (*piovere*) | piova | piove | piovere | It may happen, but it is not a fact.
# subjuse.b
== Facts: no subjunctive
After *so che, è vero che, sono sicuro che* and *dice che*, the thing is presented as a fact: *So che Marco è qui*.
? *So che lei ... a Roma* (*abitare*) | abita | abiti | abitare | *So che* gives a fact.
== The same person: an infinitive
If both verbs have the same subject, use an infinitive. *Penso di partire*, I think I will leave. *Voglio partire*, I want to leave.
With two different people it is *che* and the subjunctive: *Voglio che tu parta*.
? "I hope to come" | Spero di venire | Spero che io venga | Spero a venire | I hope, and I come: one person, so *di* and the infinitive.
== Secondo me
After *secondo me*, in my opinion, the ordinary form is used: *Secondo me è vero*.
? *Secondo me lui ... ragione* | ha | abbia | avere | *Secondo me* does not change the verb.
# subjuse.c
== Look at the first verb
| First verb | Second verb | Example |
| present or future | present subjunctive | *Penso che venga* |
| past or conditional | imperfect subjunctive | *Pensavo che venisse* |
? *Pensavo che lui ... stanco* | fosse | sia | è | *Pensavo* is in the past.
? *Penso che lui ... stanco* | sia | fosse | essere | *Penso* is in the present.
== When the second thing happened earlier
Use the subjunctive of *avere* or *essere* and the participle: *Penso che sia partito*, I think he has left. *Pensavo che fosse partito*, I thought he had left.
? "I think he has eaten" | Penso che abbia mangiato | Penso che mangi | Penso che abbia mangiare | The eating came earlier: *abbia* and the participle.
# subjuse.d
== Small words that need the subjunctive
| *benché, sebbene* | although |
| *perché, affinché* | so that |
| *prima che* | before |
| *purché, a condizione che* | provided that |
| *senza che* | without |
*Benché sia stanco, lavora*, Although he is tired, he works.
? *Benché ... tardi, non dormo* (*essere*) | sia | è | sarà | *Benché* always takes the subjunctive.
== Because, or so that
*Perché* with the ordinary form is "because": *Parlo piano perché è tardi*. With the subjunctive it is "so that": *Parlo piano perché tu capisca*, I speak slowly so that you understand.
? "I am speaking slowly so that you understand": *Parlo piano perché tu ...* | capisca | capisci | capirai | A purpose takes the subjunctive.
# cond.a
== If it happens
A real possibility uses the ordinary tenses, never the subjunctive: *Se piove, resto a casa*, If it rains, I stay at home.
With the future, both halves are in the future: *Se pioverà, resterò a casa*.
? "If I have time, I read": *Se ... tempo, leggo* | ho | abbia | avrei | A real possibility: the ordinary present.
? *Se verrai, ti ...* (*aiutare*) | aiuterò | aiuterei | aiutassi | The first half is in the future, so the second is too.
# cond.b
== If it were so
"If I had time, I would come." I have no time: this is imagined. Italian uses two forms.
After *se*, the imperfect subjunctive: *Se avessi tempo*. In the other half, the conditional: *verrei*.
? *Se ... ricco, viaggerei* (*essere*, *io*) | fossi | sarei | ero | After *se*: the imperfect subjunctive.
? *Se avessi tempo, ...* (*leggere*, *io*) | leggerei | leggessi | leggo | The half without *se* has the conditional.
== Never "would" after se
English has "would" in only one half, and so has Italian. The conditional never comes straight after *se*: not "se avrei".
? Which is right? | Se potessi, verrei | Se potrei, verrei | Se potrei, venissi | *Se* and the subjunctive, then the conditional.
# cond.c
== What might have been
"If I had known, I would have come." It did not happen. Each half now has two parts.
After *se*: *avessi* or *fossi* and the participle: *Se avessi saputo*. The other half: *avrei* or *sarei* and the participle: *sarei venuto*.
? *Se ... studiato, avrei passato l'esame* (*io*) | avessi | avrei | avevo | After *se* the subjunctive: *avessi*.
? *Se avessi saputo, ... venuto* (a man, *io*) | sarei | fossi | avrei | The conditional, and *venire* takes *essere*.
== Avere or essere?
The choice is the same as in *ho mangiato* and *sono andato*: *avrei mangiato*, I would have eaten; *sarei andato*, I would have gone.
? "I would have eaten" | avrei mangiato | sarei mangiato | avessi mangiato | *Mangiare* takes *avere*.
# passive.a
== Turning the sentence round
*Marco scrive la lettera*, Marco writes the letter. *La lettera è scritta da Marco*, The letter is written by Marco.
The object becomes the subject. The verb becomes *essere* and the participle, which agrees: *la lettera è scritta*.
? "The houses are sold": *Le case sono ...* (*vendere*) | vendute | venduto | venduti | *Le case* is feminine plural.
== By: da
The person who does it follows *da*, which joins with the article: *dal medico*, by the doctor.
? "The book is read by the students": *... studenti* | dagli | dai | degli | *da* + *gli* = *dagli*.
== In the past
Change the tense of *essere*: *era scritta*, was written; *sarà scritta*, will be written; *è stata scritta*, has been written. *Stato* agrees as well.
? "The letter has been written" | La lettera è stata scritta | La lettera ha stato scritta | La lettera è stato scritto | Both participles agree with *la lettera*.
# passive.b
== Venire: it is being done
In simple tenses *venire* can replace *essere*. It stresses the action: *La porta viene chiusa alle otto*, The door is closed at eight (someone closes it).
*La porta è chiusa* can also mean that it is shut now.
? Which can only mean that someone closes the door? | La porta viene chiusa | La porta è chiusa | La porta sta chiusa | *Venire* always shows the action.
== Not in compound tenses
*Venire* is not used with *stato*: "has been closed" is only *è stata chiusa*.
? "The door has been closed" | La porta è stata chiusa | La porta è venuta chiusa | La porta viene stata chiusa | In a compound tense only *essere* is possible.
== Andare: it has to be done
*Andare* and a participle means "must be": *Questa regola va imparata*, This rule must be learnt.
? *I compiti vanno fatti.* What does it mean? | The homework has to be done | The homework is going to be done | The homework was done | *Andare* and a participle show a duty.
# passive.c
== The compound tenses
| has been sold | *è stato venduto* |
| had been sold | *era stato venduto* |
| will have been sold | *sarà stato venduto* |
Both participles agree: *le case sono state vendute*.
? "The keys have been found": *Le chiavi sono ...* | state trovate | stato trovate | state trovato | Both participles are feminine plural.
== What Italians often say instead
With no "by", Italian often avoids the passive. *Si vendono due case*, Two houses are sold. Or "they": *Mi hanno rubato la borsa*, My bag has been stolen, "they have stolen my bag".
? "My bag has been stolen": *Mi ... la borsa* | hanno rubato | è rubato | sono rubati | "They have stolen": nobody in particular is meant.
# irr.a
== Principal parts
For an irregular verb learn a few forms, and the others follow from them, as in Latin: the infinitive, the form for *io* in the present, the past participle, and the form for *io* in the passato remoto.
*scrivere, scrivo, scritto, scrissi*. *prendere, prendo, preso, presi*.
? What is *scritto*? | The past participle | The present | The infinitive | *Ho scritto*, I have written.
== Two families
Verbs in *-ndere* mostly have a participle in *-so*: *prendere, preso; chiudere, chiuso; spendere, speso*.
Verbs in *-gere* and *-cere* mostly have one in *-to*: *leggere, letto; vincere, vinto; piangere, pianto*.
? The participle of *spendere* | speso | spenduto | spento | *-ndere* gives *-so*. *Spento* is from *spegnere*.
? The participle of *vincere* | vinto | vinciuto | vinso | *-cere* after *n* gives *-to*.
# irr.b
== A past for stories
The passato remoto tells of finished events in the distant past. You meet it in novels and history: *Dante scrisse la Commedia*, Dante wrote the Comedy.
In conversation most people use the passato prossimo instead, especially in the north.
? Where will you mostly meet *scrisse*? | In a novel | In a text message | In a menu | It is above all the tense of written stories.
== The regular endings
| | *parlare* | *dormire* |
| *io* | *parlai* | *dormii* |
| *tu* | *parlasti* | *dormisti* |
| *lui, lei* | *parlò* | *dormì* |
| *noi* | *parlammo* | *dormimmo* |
| *voi* | *parlaste* | *dormiste* |
| *loro* | *parlarono* | *dormirono* |
Verbs in *-ere* have two sets for some persons: *vendei* or *vendetti*, *vendé* or *vendette*.
? "He spoke" | parlò | parlo | parlai | With the accent it is "he spoke". *Parlo* is "I speak".
== Irregular in three persons only
Most irregular verbs are irregular for *io, lui* and *loro*: *presi, prese, presero*. The other three are regular: *prendesti, prendemmo, prendeste*.
So one form gives you the rest: from *scrissi* come *scrisse* and *scrissero*.
? "They wrote": from *scrissi* | scrissero | scriverono | scrissimo | Take *scriss-* and add *-ero*.
? "You wrote" (*tu*) | scrivesti | scrissesti | scrissi | The form for *tu* is regular, from the infinitive.
== The most useful ones
*essere*: *fui, fosti, fu, fummo, foste, furono*. *avere*: *ebbi, ebbe, ebbero*. *fare*: *feci, fece, fecero*. *dire*: *dissi, disse, dissero*. *vedere*: *vidi, vide, videro*. *venire*: *venni, venne, vennero*.
? "He was" (long ago) | fu | fui | fece | *Fu* is from *essere*, *fece* from *fare*.
`);
