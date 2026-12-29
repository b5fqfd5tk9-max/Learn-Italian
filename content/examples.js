/* One short sentence for each word of content/vocab.js, shown when the word is first met. A line: word | Italian | English.
   {x} is the word in the sentence, in the form it needs there. Every word used must have a meaning in Explain (the content test checks). */
const EXAMPLES = (function () {
const LIST = `
essere|{Sono} inglese.|I am English.
avere|{Ho} un gatto.|I have a cat.
fare|Che lavoro {fai}?|What job do you do?
andare|{Vado} a scuola.|I go to school.
venire|{Vieni} con noi?|Are you coming with us?
potere|{Posso} provarlo?|Can I try it on?
volere|{Voglio} un gelato.|I want an ice cream.
dovere|{Devo} studiare.|I have to study.
sapere|{Sai} dove abita?|Do you know where he lives?
conoscere|{Conosci} Anna?|Do you know Anna?
dire|Che cosa {dici}?|What are you saying?
vedere|{Vedo} il mare.|I can see the sea.
guardare|{Guardo} un film.|I am watching a film.
sentire|{Sento} la musica.|I can hear the music.
mangiare|Non {mangio} mai carne.|I never eat meat.
bere|{Bevo} un caffè.|I am drinking a coffee.
dormire|{Dormo} bene.|I sleep well.
parlare|{Parlo} italiano.|I speak Italian.
capire|Non {capisco}.|I do not understand.
pensare|{Penso} di sì.|I think so.
credere|Non ci {credo}!|I do not believe it!
abitare|Il mio amico {abita} a Milano.|My friend lives in Milan.
lavorare|Mia madre {lavora} in centro.|My mother works in the centre.
studiare|{Studio} l'italiano da un anno.|I have been studying Italian for a year.
giocare|I miei fratelli {giocano} a calcio.|My brothers play football.
leggere|{Leggo} un libro.|I am reading a book.
scrivere|{Scrivo} una lettera.|I am writing a letter.
comprare|Dove posso {comprare} i biglietti?|Where can I buy the tickets?
vendere|Qui si {vendono} libri usati.|Used books are sold here.
prendere|{Prendo} il treno.|I take the train.
aprire|{Apro} la finestra.|I open the window.
partire|Il treno {parte} alle nove.|The train leaves at nine.
arrivare|L'autobus {arriva} tardi.|The bus arrives late.
tornare|{Torno} a casa.|I am going back home.
rimanere|{Rimango} a casa.|I am staying at home.
uscire|{Esco} con gli amici.|I go out with my friends.
aspettare|{Aspetto} l'autobus.|I am waiting for the bus.
cercare|{Cerco} le chiavi.|I am looking for the keys.
trovare|Non {trovo} le chiavi.|I cannot find the keys.
rispondere|Luca non {risponde}.|Luca does not answer.
aiutare|Posso {aiutare}?|Can I help?
imparare|{Imparo} l'italiano.|I am learning Italian.
cominciare|La lezione {comincia} alle nove.|The lesson begins at nine.
finire|Il film {finisce} tardi.|The film finishes late.
preferire|{Preferisco} il tè.|I prefer tea.
viaggiare|Mi piace {viaggiare}.|I like travelling.
pagare|Posso {pagare} con la carta?|Can I pay by card?
costare|Quanto {costa}?|How much does it cost?
cucinare|Mio padre {cucina} bene.|My father cooks well.
nuotare|Mia sorella sa {nuotare} molto bene.|My sister can swim very well.
correre|Marco {corre} ogni mattina.|Marco runs every morning.
camminare|{Camminiamo} sulla spiaggia.|We are walking on the beach.
telefonare|{Telefono} a mia nonna.|I am phoning my grandmother.
scegliere|{Scegli} tu!|You choose!
spendere|{Spendo} troppo.|I spend too much.
risparmiare|{Risparmio} per le vacanze.|I am saving for the holidays.
sperare|{Spero} di sì.|I hope so.
consigliare|Che cosa mi {consiglia}?|What do you recommend?
proteggere|{Proteggiamo} la natura.|We protect nature.
grande|Roma è {grande}.|Rome is big.
giovane|Il professore è {giovane}.|The teacher is young.
facile|L'esame è {facile}.|The exam is easy.
difficile|Il problema è molto {difficile}.|The problem is very difficult.
importante|La salute è {importante}.|Health is important.
interessante|Sto leggendo un libro {interessante}.|I am reading an interesting book.
divertente|Il film è {divertente}.|The film is funny.
veloce|Il treno è {veloce}.|The train is fast.
migliore|Il mio voto è {migliore} del tuo.|My mark is better than yours.
molto|Mi piace {molto}.|I like it a lot.
poco|Luca studia {poco}.|Luca does not study much.
troppo|Ieri ho mangiato {troppo}.|Yesterday I ate too much.
bene|Parli {bene} l'italiano.|You speak Italian well.
male|Ho dormito {male}.|I slept badly.
sempre|Luca è {sempre} in ritardo.|Luca is always late.
mai|Non bevo {mai} il caffè.|I never drink coffee.
spesso|Vado {spesso} al cinema.|I often go to the cinema.
ancora|Luca dorme {ancora}.|Luca is still asleep.
già|Sei {già} qui?|Are you here already?
presto|Mi alzo {presto}.|I get up early.
tardi|In Italia si mangia {tardi}.|In Italy people eat late.
subito|Torno {subito}.|I am coming straight back.
qui|È lontano da {qui}?|Is it far from here?
là|La stazione è {là}.|The station is there.
vicino|Il mare è {vicino}.|The sea is nearby.
lontano|È {lontano} da qui?|Is it far from here?
insieme|Mangiamo sempre {insieme} la domenica.|We always eat together on Sundays.
solo|Ho {solo} un'ora.|I have only an hour.
e|Marco {e} Anna sono amici.|Marco and Anna are friends.
ma|È bello, {ma} è caro.|It is beautiful, but it is expensive.
o|Vuoi un tè {o} un caffè?|Do you want a tea or a coffee?
perché|{Perché} studi l'italiano?|Why do you study Italian?
quando|{Quando} parti?|When are you leaving?
se|{Se} piove, resto a casa.|If it rains, I will stay at home.
anche|C'è {anche} un autobus?|Is there a bus too?
però|È caro, {però} mi piace.|It is expensive, but I like it.
poi|Prima mangio, {poi} studio.|First I eat, then I study.
dopo|{Dopo} la cena leggo.|After dinner I read.
prima|{Prima} della lezione prendo un caffè.|Before the lesson I have a coffee.
due|Ho {due} gatti.|I have two cats.
tre|Ho {tre} sorelle.|I have three sisters.
quattro|Il gatto ha {quattro} anni.|The cat is four years old.
cinque|Costa {cinque} euro.|It costs five euros.
sei|Ceniamo alle {sei}.|We have dinner at six.
sette|Marco si sveglia alle {sette}.|Marco wakes up at seven.
otto|Gli studenti arrivano alle {otto}.|The students arrive at eight.
nove|La banca apre alle {nove}.|The bank opens at nine.
dieci|Ho {dieci} euro.|I have ten euros.
trenta|Aprile ha {trenta} giorni.|April has thirty days.
mille|Questo computer costa {mille} euro.|This computer costs a thousand euros.
numero|Ha sbagliato {numero}.|You have the wrong number.
blu|La mia macchina è {blu}.|My car is blue.
marrone|Il mio cane è {marrone}.|My dog is brown.
lunedì|{Lunedì} ho un esame.|On Monday I have an exam.
sabato|{Sabato} vado al mare.|On Saturday I am going to the seaside.
domenica|{Domenica} c'è il mercato.|On Sunday there is a market.
gennaio|A {gennaio} fa freddo.|In January it is cold.
marzo|Parto a {marzo}.|I am leaving in March.
maggio|A {maggio} fa caldo.|In May it is hot.
giugno|La scuola finisce a {giugno}.|School finishes in June.
dicembre|Il venticinque {dicembre} è Natale.|The twenty-fifth of December is Christmas.
oggi|{Oggi} è lunedì.|Today is Monday.
domani|Parto {domani}.|I am leaving tomorrow.
ieri|Che cosa hai fatto {ieri}?|What did you do yesterday?
giorno|Studio ogni {giorno}.|I study every day.
settimana|Le scrivo ogni {settimana}.|I write to her every week.
mese|Parto tra un {mese}.|I am leaving in a month.
anno|Studio l'italiano da un {anno}.|I have been studying Italian for a year.
mattina|Marco corre ogni {mattina}.|Marco runs every morning.
sera|Che cosa hai fatto ieri {sera}?|What did you do yesterday evening?
notte|La {notte} è fredda.|The night is cold.
ora|Aspetto da un'{ora}.|I have been waiting for an hour.
chi|{Chi} parla, scusi?|Who is speaking, please?
dove|{Dove} abiti?|Where do you live?
come|{Come} ti chiami?|What is your name?
quanto|{Quanto} costa?|How much does it cost?
quanti|{Quanti} anni hai?|How old are you?
quale|{Quale} preferisci?|Which do you prefer?
sì|{Sì}, grazie.|Yes, please.
no|{No}, grazie.|No, thank you.
grazie|{Grazie}, sei molto gentile.|Thank you, you are very kind.
prego|{Prego}, da questa parte.|This way, please.
scusi|{Scusi}, dov'è la stazione?|Excuse me, where is the station?
buongiorno|{Buongiorno}, signora!|Good morning, madam!
buonasera|{Buonasera}, un tavolo per due.|Good evening, a table for two.
arrivederci|Grazie, {arrivederci}!|Thank you, goodbye!
ciao|{Ciao}, come stai?|Hi, how are you?
certo|{Certo}, arrivo subito.|Of course, I am coming straight away.
forse|{Forse} hai ragione.|Perhaps you are right.
ecco|{Ecco} il conto.|Here is the bill.
famiglia|La mia {famiglia} è grande.|My family is big.
madre|Anna parla con sua {madre} ogni sera.|Anna talks to her mother every evening.
padre|Mio {padre} è medico.|My father is a doctor.
mamma|La {mamma} è a casa.|Mum is at home.
genitori|I miei {genitori} lavorano.|My parents work.
fratello|Ho un {fratello}.|I have a brother.
sorella|Mia {sorella} studia medicina.|My sister studies medicine.
figlio|Mio {figlio} va a scuola.|My son goes to school.
nonno|Mio {nonno} legge il giornale.|My grandfather is reading the newspaper.
nonna|Mia {nonna} cucina bene.|My grandmother cooks well.
zio|Mio {zio} abita a Roma.|My uncle lives in Rome.
cugino|Mio {cugino} gioca a calcio.|My cousin plays football.
amico|Marco è un {amico}.|Marco is a friend.
amica|Ho un'{amica} a Roma.|I have a friend in Rome.
ragazzo|Il {ragazzo} gioca a calcio.|The boy is playing football.
ragazza|La {ragazza} legge un libro.|The girl is reading a book.
bambino|Il {bambino} dorme.|The child is asleep.
uomo|L'{uomo} aspetta il treno.|The man is waiting for the train.
pane|Compro il {pane}.|I am buying the bread.
formaggio|Mi piace il {formaggio}.|I like cheese.
uovo|Mangio un {uovo}.|I am eating an egg.
carne|Non mangio mai {carne}.|I never eat meat.
pasta|La {pasta} è pronta.|The pasta is ready.
acqua|Un bicchiere d'{acqua}, per favore.|A glass of water, please.
caffè|Vorrei un {caffè}, per favore.|I would like a coffee, please.
vino|Il {vino} è buono.|The wine is good.
colazione|A che ora è la {colazione}?|What time is breakfast?
pranzo|Il {pranzo} è pronto.|Lunch is ready.
cena|La {cena} è alle otto.|Dinner is at eight.
conto|Il {conto}, per favore.|The bill, please.
bicchiere|Un {bicchiere} d'acqua, per favore.|A glass of water, please.
piatto|Il {piatto} è caldo.|The plate is hot.
panino|Mangio un {panino}.|I am eating a sandwich.
pizza|Vorrei una {pizza}.|I would like a pizza.
fame|Ho {fame}.|I am hungry.
dolce|La torta è molto {dolce}.|The cake is very sweet.
negozio|Il {negozio} è chiuso.|The shop is closed.
mercato|Compro la frutta al {mercato}.|I buy fruit at the market.
farmacia|C'è una {farmacia} qui vicino?|Is there a chemist near here?
libreria|Compro i libri in {libreria}.|I buy books in a bookshop.
euro|Costa due {euro}.|It costs two euros.
borsa|Mi hanno rubato la {borsa}.|My bag has been stolen.
camicia|Vorrei cambiare questa {camicia}.|I would like to change this shirt.
vestito|Questo {vestito} è elegante.|This dress is elegant.
scarpe|Le mie {scarpe} sono nuove.|My shoes are new.
giacca|Ho una {giacca} nera.|I have a black jacket.
regalo|Compro un {regalo}.|I am buying a present.
taglia|Che {taglia} porta?|What size do you take?
sconto|C'è uno {sconto}?|Is there a discount?
portafoglio|Ho perso il {portafoglio}.|I have lost my wallet.
sport|Fai {sport}?|Do you do any sport?
calcio|Marco gioca a {calcio}.|Marco plays football.
musica|Ascolto la {musica}.|I am listening to music.
film|Il {film} comincia alle nove.|The film begins at nine.
cinema|Vado spesso al {cinema}.|I often go to the cinema.
libro|Questo {libro} è mio.|This book is mine.
telefono|Il {telefono} non funziona.|The telephone does not work.
computer|Il mio {computer} è nuovo.|My computer is new.
festa|La {festa} è sabato.|The party is on Saturday.
compleanno|Oggi è il mio {compleanno}.|Today is my birthday.
Natale|A {Natale} mangiamo insieme.|At Christmas we eat together.
viaggio|Il {viaggio} è lungo.|The journey is long.
camera|Ho prenotato una {camera}.|I have booked a room.
biglietto|Un {biglietto} di andata e ritorno, per favore.|A return ticket, please.
treno|Il {treno} è in ritardo.|The train is late.
autobus|Dove si prende l'{autobus}?|Where do you catch the bus?
aereo|L'{aereo} è in ritardo.|The plane is late.
stazione|Scusi, dov'è la {stazione}?|Excuse me, where is the station?
macchina|La mia {macchina} è rossa.|My car is red.
valigia|La {valigia} è pesante.|The suitcase is heavy.
passaporto|Ecco il mio {passaporto}.|Here is my passport.
spiaggia|La {spiaggia} è bella.|The beach is beautiful.
mare|Il {mare} è blu.|The sea is blue.
lago|Il {lago} è tranquillo.|The lake is calm.
porto|La nave è nel {porto}.|The ship is in the port.
semaforo|Giri a sinistra al {semaforo}.|Turn left at the traffic lights.
ritardo|Il treno è in {ritardo}.|The train is late.
città|Roma è una {città} antica.|Rome is an ancient city.
piazza|Il mercato è in {piazza}.|The market is in the square.
strada|La {strada} è chiusa.|The road is closed.
via|Abito in {Via} Garibaldi.|I live in Via Garibaldi.
museo|Come si arriva al {museo}?|How do you get to the museum?
castello|Il {castello} è vecchio.|The castle is old.
casa|Torno a {casa}.|I am going back home.
appartamento|Cerco un {appartamento} in affitto.|I am looking for a flat to rent.
giardino|I bambini giocano in {giardino}.|The children are playing in the garden.
campagna|Abito in {campagna}.|I live in the countryside.
tempo|Non ho {tempo}.|I do not have time.
sole|Oggi c'è il {sole}.|It is sunny today.
vento|Oggi c'è molto {vento}.|It is very windy today.
ponte|Il {ponte} è vecchio.|The bridge is old.
scuola|La {scuola} è chiusa.|The school is closed.
classe|Nella {classe} ci sono venti studenti.|There are twenty students in the class.
professore|Il {professore} è gentile.|The teacher is kind.
studente|Marco è uno {studente}.|Marco is a student.
inglese|Studio l'{inglese}.|I study English.
francese|Parli {francese}?|Do you speak French?
lezione|La {lezione} è interessante.|The lesson is interesting.
compiti|Faccio i {compiti}.|I am doing my homework.
esame|Domani ho un {esame}.|Tomorrow I have an exam.
zaino|Lo {zaino} di Marco è nuovo.|Marco's rucksack is new.
penna|Hai una {penna}?|Do you have a pen?
alunno|L'{alunno} scrive.|The pupil is writing.
lavoro|Cerco {lavoro}.|I am looking for work.
medico|Ho bisogno di un {medico}.|I need a doctor.
meccanico|Il {meccanico} ripara la macchina.|The mechanic is repairing the car.
ufficio|Lavoro in {ufficio}.|I work in an office.
sogno|È solo un {sogno}.|It is only a dream.
contadino|Il {contadino} lavora molto.|The farmer works a lot.
aria|L'{aria} è fredda.|The air is cold.
terra|La {Terra} è un pianeta.|The Earth is a planet.
animale|Il cavallo è un {animale}.|The horse is an animal.
testa|Ho mal di {testa}.|I have a headache.
mano|Scrivo con la {mano} destra.|I write with my right hand.
gola|Mi fa male la {gola}.|My throat hurts.
piede|Mi fanno male i {piedi}.|My feet hurt.
ginocchio|Mi fa male il {ginocchio}.|My knee hurts.
febbre|Ho la {febbre}.|I have a temperature.
tosse|Ho la {tosse}.|I have a cough.
raffreddore|Ho il {raffreddore}.|I have a cold.
medicina|Prendo la {medicina}.|I am taking the medicine.
ricetta|Ho bisogno di una {ricetta}.|I need a prescription.
dentista|Vado dal {dentista}.|I am going to the dentist.
pelle|Ho la {pelle} secca.|I have dry skin.
compressa|Prendo una {compressa}.|I am taking a tablet.
cucina|La {cucina} è piccola.|The kitchen is small.
bagno|Il {bagno} è in fondo al corridoio.|The bathroom is at the end of the corridor.
letto|Il {letto} è comodo.|The bed is comfortable.
tavolo|Avete un {tavolo} libero?|Do you have a free table?
chiave|Ho perso la {chiave}.|I have lost the key.
piano|A che {piano} è la camera?|What floor is the room on?
luce|La {luce} è accesa.|The light is on.
affitto|Quanto costa l'{affitto} al mese?|How much is the rent per month?
ascensore|C'è l'{ascensore}?|Is there a lift?
cortile|I bambini giocano in {cortile}.|The children are playing in the courtyard.
tetto|Il gatto è sul {tetto}.|The cat is on the roof.
riscaldamento|Non funziona il {riscaldamento}.|The heating does not work.
mettere|{Metto} il libro sul tavolo.|I put the book on the table.
portare|{Porto} una bottiglia di vino.|I am bringing a bottle of wine.
dare|Ti {do} un libro.|I am giving you a book.
stare|Come {stai}?|How are you?
perdere|Ho {perso} il treno.|I have missed the train.
lasciare|Posso {lasciare} qui i bagagli?|Can I leave the luggage here?
chiamare|{Chiamo} un taxi.|I am calling a taxi.
svegliarsi|{Mi sveglio} alle sette.|I wake up at seven.
alzarsi|{Mi alzo} presto.|I get up early.
lavarsi|{Mi lavo} subito.|I wash straight away.
sedersi|{Mi siedo} qui.|I sit here.
divertirsi|Noi {ci siamo divertiti} molto.|We enjoyed ourselves a lot.
riposarsi|La domenica {mi riposo}.|On Sundays I rest.
cambiare|Vorrei {cambiare} questa camicia.|I would like to change this shirt.
usare|{Uso} il computer ogni giorno.|I use the computer every day.
provare|{Provo} le scarpe.|I am trying on the shoes.
mandare|Ti {mando} un messaggio.|I will send you a message.
salire|{Salgo} sul treno.|I get on the train.
scendere|Dove devo {scendere}?|Where do I have to get off?
piangere|Il bambino {piange}.|The child is crying.
vincere|La mia squadra {vince} sempre.|My team always wins.
rompere|Ho {rotto} un bicchiere.|I have broken a glass.
riuscire|Non {riesco} a dormire.|I cannot manage to sleep.
accorgersi|Luca non {si accorge} di niente.|Luca does not notice anything.
nascere|Mia nonna è {nata} in Italia.|My grandmother was born in Italy.
morire|Il re {è morto}.|The king has died.
succedere|Che cosa {succede}?|What is happening?
affittare|{Affittiamo} una casa al mare.|We are renting a house by the sea.
trasferirsi|{Mi trasferisco} a Roma.|I am moving to Rome.
sollevare|Non posso {sollevare} la valigia.|I cannot lift the suitcase.
idea|Ho un'{idea}.|I have an idea.
problema|Il {problema} è molto difficile.|The problem is very difficult.
gioia|I bambini sono una {gioia}.|Children are a joy.
sorpresa|La festa è una {sorpresa}.|The party is a surprise.
gentile|Sei molto {gentile}.|You are very kind.
forte|Il vento è {forte}.|The wind is strong.
mentre|Leggo {mentre} mangio.|I read while I eat.
benché|{Benché} faccia freddo, usciamo.|Although it is cold, we are going out.
cane|Il {cane} dorme.|The dog is asleep.
gatto|Ho un {gatto}.|I have a cat.
quadro|Questo {quadro} è famoso.|This painting is famous.
re|Il {re} abita in un castello.|The king lives in a castle.
documento|Ha un {documento}, per favore?|Do you have an identity document, please?
battaglia|I Romani vinsero la {battaglia}.|The Romans won the battle.
rovine|Visitiamo le {rovine}.|We are visiting the ruins.
bronzo|La statua è di {bronzo}.|The statue is made of bronze.
amare|{Amo} la musica.|I love music.
ascoltare|{Ascolto} una canzone.|I am listening to a song.
chiudere|{Chiudo} la porta.|I close the door.
entrare|{Entriamo} in classe.|We go into the classroom.
chiedere|{Chiedo} il conto.|I ask for the bill.
ricordare|Non {ricordo} il numero.|I do not remember the number.
dimenticare|{Dimentico} sempre le chiavi.|I always forget the keys.
ballare|Anna {balla} bene.|Anna dances well.
cantare|Mia sorella {canta} bene.|My sister sings well.
incontrare|{Incontro} gli amici in piazza.|I meet my friends in the square.
spiegare|Il professore {spiega} la regola.|The teacher explains the rule.
decidere|{Decidi} tu!|You decide!
evitare|{Evito} il centro il sabato.|I avoid the centre on Saturdays.
accettare|{Accettate} la carta di credito?|Do you accept credit cards?
riciclare|{Ricicliamo} la plastica.|We recycle plastic.
inquinare|Le macchine {inquinano} l'aria.|Cars pollute the air.
sprecare|Non {sprecare} l'acqua!|Do not waste water!
piccolo/a|La cucina è {piccola}.|The kitchen is small.
bello/a|Il giardino è {bello}.|The garden is beautiful.
brutto/a|Il quadro è {brutto}.|The painting is ugly.
buono/a|La pizza è {buona}.|The pizza is good.
cattivo/a|Il lupo è {cattivo}.|The wolf is bad.
nuovo/a|La mia macchina è {nuova}.|My car is new.
vecchio/a|Il ponte è {vecchio}.|The bridge is old.
alto/a|Mio fratello è {alto}.|My brother is tall.
basso/a|Il muro è {basso}.|The wall is low.
lungo/a|Il viaggio è {lungo}.|The journey is long.
corto/a|La gonna è {corta}.|The skirt is short.
noioso/a|Il film è {noioso}.|The film is boring.
simpatico/a|Tua sorella è {simpatica}.|Your sister is nice.
felice|Anna è {felice}.|Anna is happy.
triste|La canzone è {triste}.|The song is sad.
stanco/a|Luca è {stanco}.|Luca is tired.
contento/a|La mamma è {contenta}.|Mum is pleased.
pronto/a|La cena è {pronta}.|Dinner is ready.
vero/a|Non è {vero}!|It is not true!
caro/a|L'albergo è {caro}.|The hotel is expensive.
ricco/a|Il re è {ricco}.|The king is rich.
povero/a|Il contadino è {povero}.|The farmer is poor.
caldo/a|Il tè è {caldo}.|The tea is hot.
freddo/a|L'acqua è {fredda}.|The water is cold.
pieno/a|Il bicchiere è {pieno}.|The glass is full.
vuoto/a|La bottiglia è {vuota}.|The bottle is empty.
aperto/a|La finestra è {aperta}.|The window is open.
chiuso/a|Il negozio è {chiuso}.|The shop is closed.
libero/a|Avete un tavolo {libero}?|Do you have a free table?
occupato/a|Il bagno è {occupato}.|The bathroom is occupied.
sano/a|La frutta è {sana}.|Fruit is healthy.
malato/a|Mio nonno è {malato}.|My grandfather is ill.
tranquillo/a|Il mare è {tranquillo}.|The sea is calm.
pulito/a|La camera è {pulita}.|The room is clean.
sporco/a|Il piatto è {sporco}.|The plate is dirty.
lento/a|L'autobus è {lento}.|The bus is slow.
antipatico/a|Il cameriere è {antipatico}.|The waiter is unpleasant.
arrabbiato/a|La mamma è {arrabbiata}.|Mum is angry.
economico/a|L'albergo è {economico}.|The hotel is cheap.
rumoroso/a|La strada è {rumorosa}.|The street is noisy.
pericoloso/a|La strada è {pericolosa}.|The road is dangerous.
utile|La cartina è {utile}.|The map is useful.
inutile|Piangere è {inutile}.|It is useless to cry.
peggiore|Il mio voto è {peggiore} del tuo.|My mark is worse than yours.
abbastanza|Parli {abbastanza} bene.|You speak quite well.
qualche volta|{Qualche volta} vado al cinema.|Sometimes I go to the cinema.
quindi|Piove, {quindi} resto a casa.|It is raining, so I am staying at home.
oppure|Andiamo al mare {oppure} in montagna?|Shall we go to the sea or to the mountains?
purtroppo|{Purtroppo} non ho tempo.|Unfortunately I do not have time.
finalmente|{Finalmente} è arrivato!|He has arrived at last!
infatti|Luca è stanco, {infatti} dorme.|Luca is tired; in fact, he is asleep.
invece|Io bevo il tè, Anna {invece} beve il caffè.|I drink tea; Anna, on the other hand, drinks coffee.
anche se|Esco {anche se} piove.|I am going out even if it is raining.
poiché|{Poiché} piove, resto a casa.|Since it is raining, I am staying at home.
uno|Ho {uno} zaino nuovo.|I have a new rucksack. (one rucksack)
venti|Ho {venti} euro.|I have twenty euros.
cento|Costa {cento} euro.|It costs a hundred euros.
primo/a|È il mio {primo} giorno di scuola.|It is my first day of school.
secondo/a|Prenda la {seconda} strada a destra.|Take the second road on the right.
terzo/a|Abito al {terzo} piano.|I live on the third floor.
rosso/a|La mia macchina è {rossa}.|My car is red.
azzurro/a|Il cielo è {azzurro}.|The sky is blue.
verde|L'erba è {verde}.|The grass is green.
giallo/a|La banana è {gialla}.|The banana is yellow.
nero/a|Il gatto è {nero}.|The cat is black.
bianco/a|La neve è {bianca}.|The snow is white.
grigio/a|Il cielo è {grigio}.|The sky is grey.
rosa|Il fiore è {rosa}.|The flower is pink.
viola|La gonna è {viola}.|The skirt is purple.
arancione|Il mio zaino è {arancione}.|My rucksack is orange.
chilo|Un {chilo} di mele, per favore.|A kilo of apples, please.
litro|Compro un {litro} di latte.|I am buying a litre of milk.
metro|Il tavolo è lungo un {metro}.|The table is one metre long.
pezzo|Vorrei un {pezzo} di torta.|I would like a piece of cake.
un po'|Sono {un po'} triste.|I am a little sad.
metà|Mangio {metà} della pizza.|I am eating half of the pizza.
martedì|{Martedì} vado dal dentista.|On Tuesday I am going to the dentist.
mercoledì|{Mercoledì} ho lezione.|On Wednesday I have a lesson.
giovedì|{Giovedì} vado al cinema.|On Thursday I am going to the cinema.
venerdì|{Venerdì} esco con gli amici.|On Friday I am going out with my friends.
febbraio|{Febbraio} è un mese freddo.|February is a cold month.
aprile|Ad {aprile} piove molto.|In April it rains a lot.
luglio|A {luglio} andiamo al mare.|In July we go to the seaside.
agosto|Ad {agosto} fa molto caldo.|In August it is very hot.
settembre|La scuola comincia a {settembre}.|School begins in September.
ottobre|A {ottobre} torno a Roma.|In October I am going back to Rome.
novembre|A {novembre} piove spesso.|In November it often rains.
primavera|La {primavera} comincia a marzo.|Spring begins in March.
estate|In {estate} andiamo al mare.|In summer we go to the seaside.
autunno|In {autunno} le foglie sono rosse.|In autumn the leaves are red.
inverno|In {inverno} nevica.|In winter it snows.
pomeriggio|Il {pomeriggio} studio.|In the afternoon I study.
minuto|Aspetta un {minuto}!|Wait a minute!
fine settimana|Il {fine settimana} non lavoro.|At the weekend I do not work.
che cosa|{Che cosa} fai?|What are you doing?
per favore|Un caffè, {per favore}.|A coffee, please.
mi dispiace|{Mi dispiace}, non lo so.|I am sorry, I do not know.
buonanotte|{Buonanotte}, mamma!|Good night, Mum!
a presto|Grazie, {a presto}!|Thank you, see you soon!
va bene|{Va bene}, andiamo!|All right, let us go!
scusa|{Scusa}, dove abiti?|Excuse me, where do you live?
non importa|{Non importa}, grazie.|It does not matter, thank you.
papà|{Papà} cucina bene.|Dad cooks well.
figlia|Mia {figlia} studia medicina.|My daughter studies medicine.
zia|Mia {zia} abita a Milano.|My aunt lives in Milan.
cugina|Mia {cugina} balla bene.|My cousin dances well.
marito|Mio {marito} è italiano.|My husband is Italian.
moglie|Mia {moglie} è italiana.|My wife is Italian.
bambina|La {bambina} ride.|The little girl is laughing.
persona|Anna è una {persona} gentile.|Anna is a kind person.
donna|La {donna} legge il giornale.|The woman is reading the newspaper.
vicino di casa|Il mio {vicino di casa} è simpatico.|My neighbour is nice.
fidanzato|Il {fidanzato} di Anna è francese.|Anna's boyfriend is French.
fidanzata|La {fidanzata} di Luca è inglese.|Luca's girlfriend is English.
gemello|Marco ha un {gemello}.|Marco has a twin.
carattere|Mio fratello ha un buon {carattere}.|My brother has a pleasant character.
fiducia|Ho {fiducia} in te.|I have confidence in you.
latte|Bevo il {latte}.|I am drinking milk.
burro|Vorrei il pane con il {burro}.|I would like bread and butter.
pollo|Mangio il {pollo}.|I am eating chicken.
pesce|Non mi piace il {pesce}.|I do not like fish.
prosciutto|Un panino con il {prosciutto}, per favore.|A ham sandwich, please.
riso|Il {riso} è pronto.|The rice is ready.
patata|La {patata} è calda.|The potato is hot.
pomodoro|Il {pomodoro} è rosso.|The tomato is red.
insalata|L'{insalata} è verde.|The salad is green.
frutta|La {frutta} è sana.|Fruit is healthy.
mela|Mangio una {mela}.|I am eating an apple.
banana|La {banana} è gialla.|The banana is yellow.
arancia|L'{arancia} è dolce.|The orange is sweet.
fragola|La {fragola} è rossa.|The strawberry is red.
tè|Preferisco il {tè}.|I prefer tea.
birra|Vorrei una {birra}.|I would like a beer.
succo di frutta|Bevo un {succo di frutta}.|I am drinking a fruit juice.
gelato|Voglio un {gelato}.|I want an ice cream.
torta|La {torta} è molto dolce.|The cake is very sweet.
biscotto|Vuoi un {biscotto}?|Do you want a biscuit?
zucchero|Bevo il caffè senza {zucchero}.|I drink coffee without sugar.
sale|Dov'è il {sale}?|Where is the salt?
ristorante|Mangiamo al {ristorante}.|We are eating at the restaurant.
menù|Il {menù}, per favore.|The menu, please.
cameriere|Il {cameriere} porta il conto.|The waiter brings the bill.
cameriera|La {cameriera} è gentile.|The waitress is kind.
bottiglia|Una {bottiglia} d'acqua, per favore.|A bottle of water, please.
forchetta|Mangio con la {forchetta}.|I eat with a fork.
coltello|Il {coltello} è sul tavolo.|The knife is on the table.
cioccolato|Mi piace il {cioccolato}.|I like chocolate.
cucchiaio|Il {cucchiaio} è sul tavolo.|The spoon is on the table.
olio|L'{olio} è nella bottiglia.|The oil is in the bottle.
sete|Ho {sete}.|I am thirsty.
salato/a|La pasta è troppo {salata}.|The pasta is too salty.
supermercato|Il {supermercato} è aperto.|The supermarket is open.
prezzo|Il {prezzo} è troppo alto.|The price is too high.
soldi|Non ho {soldi}.|I do not have any money.
maglietta|La {maglietta} è bianca.|The T-shirt is white.
pantaloni|I {pantaloni} sono neri.|The trousers are black.
gonna|La {gonna} è corta.|The skirt is short.
cappotto|Il {cappotto} è caldo.|The coat is warm.
cappello|Porto un {cappello} nero.|I am wearing a black hat.
calzini|I {calzini} sono sporchi.|The socks are dirty.
panetteria|Compro il pane in {panetteria}.|I buy bread at the bakery.
macelleria|Compro la carne in {macelleria}.|I buy meat at the butcher's.
saldi|I {saldi} cominciano a gennaio.|The sales begin in January.
cassa|Si paga alla {cassa}.|You pay at the till.
carta di credito|Pago con la {carta di credito}.|I am paying by credit card.
tempo libero|Nel {tempo libero} leggo.|In my free time I read.
tennis|Gioco a {tennis}.|I play tennis.
nuoto|Mi piace il {nuoto}.|I like swimming.
pallacanestro|Gioco a {pallacanestro}.|I play basketball.
pallavolo|Anna gioca a {pallavolo}.|Anna plays volleyball.
squadra|La mia {squadra} vince sempre.|My team always wins.
partita|La {partita} comincia alle otto.|The match begins at eight.
canzone|Ascolto una {canzone}.|I am listening to a song.
chitarra|Marco suona la {chitarra}.|Marco plays the guitar.
pianoforte|Mia zia suona il {pianoforte}.|My aunt plays the piano.
concerto|Il {concerto} è sabato.|The concert is on Saturday.
teatro|Andiamo a {teatro}.|We are going to the theatre.
programma|Guardo un {programma} interessante.|I am watching an interesting programme.
televisione|La sera guardo la {televisione}.|In the evening I watch television.
giornale|Mio nonno legge il {giornale}.|My grandfather is reading the newspaper.
rivista|Leggo una {rivista}.|I am reading a magazine.
cellulare|Dov'è il mio {cellulare}?|Where is my mobile phone?
Pasqua|{Pasqua} è in primavera.|Easter is in spring.
romanzo|Leggo un {romanzo}.|I am reading a novel.
passatempo|Il mio {passatempo} è la musica.|My hobby is music.
videogioco|Il {videogioco} è divertente.|The video game is fun.
macchina fotografica|La {macchina fotografica} è nella borsa.|The camera is in the bag.
vacanze|Le {vacanze} cominciano domani.|The holidays begin tomorrow.
albergo|L'{albergo} è in centro.|The hotel is in the centre.
prenotazione|Ho una {prenotazione}.|I have a booking.
aeroporto|L'{aeroporto} è lontano.|The airport is far away.
bicicletta|Vado a scuola in {bicicletta}.|I go to school by bicycle.
montagna|La {montagna} è alta.|The mountain is high.
a destra|La banca è {a destra}.|The bank is on the right.
a sinistra|La chiesa è {a sinistra}.|The church is on the left.
sempre dritto|Vada {sempre dritto}.|Go straight on.
nave|La {nave} è nel porto.|The ship is in the port.
traghetto|Il {traghetto} parte alle dieci.|The ferry leaves at ten.
campeggio|Il {campeggio} è vicino al lago.|The campsite is near the lake.
turismo|Il {turismo} è importante per la città.|Tourism is important for the city.
cartina|Ha una {cartina} della città?|Do you have a map of the city?
incrocio|All'{incrocio} giri a destra.|At the crossroads, turn right.
partenza|La {partenza} è alle otto.|The departure is at eight.
arrivo|L'{arrivo} è alle dieci.|The arrival is at ten.
dogana|La {dogana} è in aeroporto.|Customs is in the airport.
paese|Abito in un piccolo {paese}.|I live in a small village.
chiesa|La {chiesa} è antica.|The church is ancient.
parco|I bambini giocano nel {parco}.|The children are playing in the park.
banca|La {banca} è chiusa.|The bank is closed.
posta|Vado alla {posta}.|I am going to the post office.
ospedale|Mia zia lavora in {ospedale}.|My aunt works in a hospital.
biblioteca|Studio in {biblioteca}.|I study in the library.
piscina|Nuoto in {piscina}.|I swim in the swimming pool.
stadio|Lo {stadio} è pieno.|The stadium is full.
regione|La Toscana è una {regione}.|Tuscany is a region.
pioggia|Non mi piace la {pioggia}.|I do not like the rain.
neve|La {neve} è bianca.|The snow is white.
nuvola|C'è una {nuvola} nel cielo.|There is a cloud in the sky.
piove|Oggi {piove}.|It is raining today.
nevica|In inverno {nevica}.|In winter it snows.
fa caldo|In estate {fa caldo}.|In summer it is hot.
fa freddo|In inverno {fa freddo}.|In winter it is cold.
c'è il sole|Oggi {c'è il sole}.|It is sunny today.
nebbia|C'è molta {nebbia}.|There is a lot of fog.
temporale|Stasera arriva un {temporale}.|A storm is coming this evening.
temperatura|La {temperatura} è alta.|The temperature is high.
aula|L'{aula} è grande.|The classroom is big.
professoressa|La {professoressa} è simpatica.|The teacher is nice.
studentessa|La {studentessa} scrive.|The student is writing.
materia|La storia è la mia {materia} preferita.|History is my favourite subject.
matematica|La {matematica} è difficile.|Mathematics is difficult.
scienze|Oggi studiamo {scienze}.|Today we are studying science.
storia|La {storia} è interessante.|History is interesting.
geografia|Studio la {geografia}.|I study geography.
arte|Amo l'{arte} italiana.|I love Italian art.
informatica|Mio fratello studia {informatica}.|My brother studies computer science.
educazione fisica|Oggi abbiamo {educazione fisica}.|Today we have PE.
voto|Ho preso un bel {voto}.|I got a good mark.
intervallo|L'{intervallo} è alle undici.|The break is at eleven.
mensa|Mangio alla {mensa}.|I eat in the canteen.
quaderno|Scrivo nel {quaderno}.|I write in the exercise book.
matita|Scrivo con la {matita}.|I write with a pencil.
gomma|Hai una {gomma}?|Do you have a rubber?
lavagna|Il professore scrive alla {lavagna}.|The teacher writes on the board.
regola|La {regola} è facile.|The rule is easy.
compagno di classe|Luca è un mio {compagno di classe}.|Luca is a classmate of mine.
orario|Ecco l'{orario} delle lezioni.|Here is the timetable of lessons.
astuccio|La penna è nell'{astuccio}.|The pen is in the pencil case.
uniforme|A scuola porto l'{uniforme}.|At school I wear a uniform.
gita scolastica|Domani c'è la {gita scolastica}.|Tomorrow there is the school trip.
infermiere|L'{infermiere} lavora di notte.|The nurse works at night.
infermiera|Mia sorella è {infermiera}.|My sister is a nurse.
avvocato|Mio zio è {avvocato}.|My uncle is a lawyer.
ingegnere|Mio padre è {ingegnere}.|My father is an engineer.
commesso|Il {commesso} è gentile.|The shop assistant is kind.
commessa|La {commessa} è gentile.|The shop assistant is kind.
cuoco|Il {cuoco} prepara la cena.|The cook is preparing dinner.
futuro|Penso al {futuro}.|I am thinking about the future.
università|Mia sorella va all'{università}.|My sister goes to university.
esperienza|Il viaggio è una bella {esperienza}.|The journey is a good experience.
progetto|Il {progetto} è interessante.|The project is interesting.
lingua|L'italiano è una bella {lingua}.|Italian is a beautiful language.
mestiere|Il cuoco è un {mestiere} difficile.|Being a cook is a difficult trade.
professione|Che {professione} fai?|What is your profession?
idraulico|L'{idraulico} ripara la doccia.|The plumber is repairing the shower.
poliziotto|Il {poliziotto} è in piazza.|The police officer is in the square.
fabbrica|Mio zio lavora in {fabbrica}.|My uncle works in a factory.
azienda|Lavoro in una piccola {azienda}.|I work in a small company.
stipendio|Lo {stipendio} è basso.|The salary is low.
carriera|La sua {carriera} è importante.|His career is important.
volontariato|Il sabato faccio {volontariato}.|On Saturdays I do voluntary work.
colloquio|Domani ho un {colloquio} di lavoro.|Tomorrow I have a job interview.
ambiente|Proteggiamo l'{ambiente}!|Let us protect the environment!
natura|Amo la {natura}.|I love nature.
inquinamento|L'{inquinamento} è un problema.|Pollution is a problem.
rifiuti|I {rifiuti} sono un problema.|Waste is a problem.
energia|Non sprecare l'{energia}!|Do not waste energy!
mondo|Il {mondo} è grande.|The world is big.
guerra|La {guerra} è finita.|The war is over.
riciclaggio|Il {riciclaggio} è importante.|Recycling is important.
pianeta|La Terra è un {pianeta}.|The Earth is a planet.
clima|Il {clima} cambia.|The climate is changing.
foresta|La {foresta} è verde.|The forest is green.
pace|Vogliamo la {pace}.|We want peace.
povertà|La {povertà} è un problema.|Poverty is a problem.
plastica|La bottiglia è di {plastica}.|The bottle is made of plastic.
cambiamento climatico|Il {cambiamento climatico} è un problema.|Climate change is a problem.
risorsa|L'acqua è una {risorsa} importante.|Water is an important resource.
occhio|Mi fa male un {occhio}.|One of my eyes hurts.
orecchio|Mi fa male l'{orecchio}.|My ear hurts.
bocca|Apra la {bocca}!|Open your mouth!
naso|Il cane ha il {naso} nero.|The dog has a black nose.
dente|Mi fa male un {dente}.|One of my teeth hurts.
schiena|Mi fa male la {schiena}.|My back hurts.
gamba|Mi fa male la {gamba}.|My leg hurts.
braccio|Marco ha rotto il {braccio}.|Marco has broken his arm.
stomaco|Mi fa male lo {stomaco}.|My stomach hurts.
cuore|Anna ha un {cuore} buono.|Anna has a good heart.
capelli|Anna ha i {capelli} neri.|Anna has black hair.
faccia|Mi lavo la {faccia}.|I am washing my face.
corpo|Il {corpo} ha bisogno di acqua.|The body needs water.
salute|La {salute} è importante.|Health is important.
dolore|Ho un {dolore} alla gamba.|I have a pain in my leg.
incidente|C'è stato un {incidente}.|There has been an accident.
dito|Mi fa male un {dito}.|One of my fingers hurts.
spalla|Mi fa male la {spalla}.|My shoulder hurts.
collo|Mi fa male il {collo}.|My neck hurts.
sangue|Il {sangue} è rosso.|Blood is red.
osso|Il cane ha un {osso}.|The dog has a bone.
influenza|Ho l'{influenza}.|I have flu.
dieta|Sono a {dieta}.|I am on a diet.
porta|Chiudo la {porta}.|I close the door.
finestra|Apro la {finestra}.|I open the window.
soggiorno|Il divano è in {soggiorno}.|The sofa is in the living room.
camera da letto|La {camera da letto} è piccola.|The bedroom is small.
sedia|Il gatto dorme sulla {sedia}.|The cat is asleep on the chair.
divano|Il {divano} è comodo.|The sofa is comfortable.
armadio|Il cappotto è nell'{armadio}.|The coat is in the wardrobe.
scala|La {scala} è lunga.|The staircase is long.
doccia|Faccio la {doccia}.|I am having a shower.
specchio|Mi guardo allo {specchio}.|I look at myself in the mirror.
frigorifero|Il latte è nel {frigorifero}.|The milk is in the fridge.
muro|Il {muro} è bianco.|The wall is white.
pavimento|Il {pavimento} è sporco.|The floor is dirty.
lavatrice|La {lavatrice} non funziona.|The washing machine does not work.
forno|La pizza è nel {forno}.|The pizza is in the oven.
cuscino|Il {cuscino} è sul letto.|The pillow is on the bed.
coperta|La {coperta} è calda.|The blanket is warm.
asciugamano|L'{asciugamano} è in bagno.|The towel is in the bathroom.
cassetto|Le chiavi sono nel {cassetto}.|The keys are in the drawer.
vestirsi|{Mi vesto} subito.|I am getting dressed straight away.
sentirsi|Non {mi sento} bene.|I do not feel well.
mostrare|Ti {mostro} la casa.|I will show you the house.
ricevere|{Ricevo} molti messaggi.|I receive many messages.
ridere|I bambini {ridono}.|The children are laughing.
prestare|Mi {presti} una penna?|Will you lend me a pen?
restituire|Ti {restituisco} il libro.|I am giving you back the book.
riparare|Il meccanico {ripara} la macchina.|The mechanic is repairing the car.
crescere|I bambini {crescono}.|Children grow.
raccontare|La nonna {racconta} una storia.|Grandmother is telling a story.
sembrare|{Sembra} facile.|It seems easy.
raggiungere|Ti {raggiungo} al ristorante.|I will join you at the restaurant.
secondo me|{Secondo me} è una buona idea.|In my opinion it is a good idea.
sono d'accordo|{Sono d'accordo} con te.|I agree with you.
non sono d'accordo|{Non sono d'accordo} con te.|I do not agree with you.
hai ragione|Forse {hai ragione}.|Perhaps you are right.
ho paura|{Ho paura} del cane.|I am afraid of the dog.
ho bisogno di|{Ho bisogno di} un medico.|I need a doctor.
ho voglia di|{Ho voglia di} un gelato.|I feel like an ice cream.
opinione|Qual è la tua {opinione}?|What is your opinion?
paura|Il bambino ha {paura}.|The child is afraid.
bravo/a|Anna è una {brava} studentessa.|Anna is a good student.
nervoso/a|Luca è {nervoso}.|Luca is nervous.
preoccupato/a|La mamma è {preoccupata}.|Mum is worried.
strano/a|È una storia {strana}.|It is a strange story.
sicuro/a|Sei {sicuro}?|Are you sure?
debole|Il nonno è {debole}.|Grandfather is weak.
dunque|Penso, {dunque} sono.|I think, therefore I am.
comunque|{Comunque}, non importa.|Anyway, it does not matter.
finché|Resto {finché} vuoi.|I will stay as long as you want.
a causa di|Il treno è in ritardo {a causa di} un incidente.|The train is late because of an accident.
per esempio|Mi piace lo sport, {per esempio} il tennis.|I like sport, for example tennis.
da una parte|{Da una parte} è bello, dall'altra parte è caro.|On the one hand it is beautiful, on the other hand it is expensive.
dall'altra parte|Da una parte è utile, {dall'altra parte} è difficile.|On the one hand it is useful, on the other hand it is difficult.
deluso/a|Anna è {delusa}.|Anna is disappointed.
orgoglioso/a|Il padre è {orgoglioso}.|The father is proud.
geloso/a|Luca è {geloso}.|Luca is jealous.
spaventato/a|Il gatto è {spaventato}.|The cat is frightened.
imbarazzato/a|Marco è {imbarazzato}.|Marco is embarrassed.
testardo/a|Mio fratello è {testardo}.|My brother is stubborn.
generoso/a|La zia è {generosa}.|My aunt is generous.
egoista|Luca è {egoista}.|Luca is selfish.
cavallo|Il {cavallo} corre.|The horse is running.
uccello|L'{uccello} canta.|The bird is singing.
albero|L'{albero} è alto.|The tree is tall.
fiore|Il {fiore} è rosso.|The flower is red.
erba|L'{erba} è verde.|The grass is green.
fiume|Il {fiume} è lungo.|The river is long.
isola|La Sicilia è un'{isola}.|Sicily is an island.
cielo|Il {cielo} è azzurro.|The sky is blue.
luna|La {luna} è piena.|The moon is full.
stella|Guardo una {stella}.|I am looking at a star.
fuoco|Il {fuoco} è caldo.|The fire is hot.
pietra|Il ponte è di {pietra}.|The bridge is made of stone.
sabbia|La {sabbia} è calda.|The sand is hot.
foglia|La {foglia} è verde.|The leaf is green.
mucca|La {mucca} mangia l'erba.|The cow is eating the grass.
pecora|La {pecora} è bianca.|The sheep is white.
maiale|Il {maiale} mangia molto.|The pig eats a lot.
coniglio|Il {coniglio} corre.|The rabbit is running.
ape|L'{ape} è sul fiore.|The bee is on the flower.
collina|La casa è sulla {collina}.|The house is on the hill.
bosco|Camminiamo nel {bosco}.|We are walking in the wood.
onda|L'{onda} è alta.|The wave is high.
terremoto|Ieri c'è stato un {terremoto}.|There was an earthquake yesterday.
vulcano|Il Vesuvio è un {vulcano}.|Vesuvius is a volcano.
statua|La {statua} è antica.|The statue is ancient.
mostra|La {mostra} è al museo.|The exhibition is at the museum.
secolo|Un {secolo} ha cento anni.|A century has a hundred years.
legge|La {legge} è importante.|The law is important.
governo|Il {governo} decide.|The government decides.
notizia|Ho una buona {notizia}.|I have a piece of good news.
diritto|Il lavoro è un {diritto}.|Work is a right.
società|La {società} cambia.|Society is changing.
cittadino|Ogni {cittadino} ha dei diritti.|Every citizen has rights.
immigrazione|Parliamo di {immigrazione}.|We are talking about immigration.
elezione|L'{elezione} è domenica.|The election is on Sunday.
sciopero|Domani c'è uno {sciopero}.|Tomorrow there is a strike.
disoccupazione|La {disoccupazione} è alta.|Unemployment is high.
salvare|{Salviamo} il pianeta!|Let us save the planet!
scoprire|Ho {scoperto} un piccolo ristorante.|I have discovered a small restaurant.
scoperta|È una {scoperta} importante.|It is an important discovery.
opera|L'{opera} è famosa.|The work is famous.
scavo|Visitiamo lo {scavo}.|We are visiting the excavation.
impero|L'{impero} romano era grande.|The Roman empire was large.
imperatore|Augusto fu il primo {imperatore}.|Augustus was the first emperor.
soldato|Il {soldato} torna a casa.|The soldier is going back home.
tempio|Il {tempio} è antico.|The temple is ancient.
marmo|La statua è di {marmo}.|The statue is made of marble.
`;
  const by = {}; LIST.trim().split('\n').forEach(l => { const [w, it, en] = l.split('|'); by[w] = { it, en }; });
  return by;
})();
