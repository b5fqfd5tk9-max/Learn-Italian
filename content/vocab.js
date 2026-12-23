/* Vocabulary Tester. Notes are in sections (one per heading); the function holds the exercise data and is run by js/engine.js. */
TOPICS['vocab-tester'] = {
  title: 'Vocabulary Tester',
  desc: `Words by theme and by word type, Italian to English and English to Italian. Every noun is shown with its article, which shows its gender.`,
  latin: `<strong>Latin comparison.</strong> Many everyday words are close to Latin: <i>padre</i> (pater), <i>madre</i> (mater), <i>acqua</i> (aqua), <i>vino</i> (vinum), <i>libro</i> (liber), <i>amico</i> (amicus), <i>ora</i> (hora). Italian nouns usually descend from the Latin accusative: <i>pane</i> (panem), <i>mese</i> (mensem), <i>città</i> (civitatem). The Latin neuter has gone, but <i>uovo</i> has the plural <i>le uova</i>, a survivor of the Latin neuter plural <i>ova</i>.`,
  sections: [
    { h: `How the lists are organised`, html: `
<p>The topic lists follow the five themes of the Edexcel GCSE Italian specification (identity and culture, local area and travel, school, future and work, the wider world), preceded by high-frequency verbs, adjectives, adverbs, numbers, time words and everyday expressions. The words were chosen and written for this file. I checked their spellings and genders against Appendix 3 of the specification; entries I could not find there are marked "not in the Edexcel list". Core holds the most common words, and Extended adds less common ones, in the spirit of the Higher tier.</p>` },
    { h: `Gender and articles`, html: `
<ul>
<li>Learn each noun with its article: <i lang="it">il pane, la mela, l'acqua, lo zaino</i>. The article follows the rules on the Articles and prepositions page.</li>
<li>Most nouns in <i lang="it">-o</i> are masculine and most in <i lang="it">-a</i> feminine. Nouns in <i lang="it">-e</i> can be either (<i lang="it">il nome</i>, <i lang="it">la notte</i>). Nouns in <i lang="it">-zione</i> and <i lang="it">-tà</i> are feminine (<i lang="it">la stazione, la città</i>). Some nouns in <i lang="it">-ma</i> and <i lang="it">-a</i> are masculine (<i lang="it">il programma, il pianeta</i>).</li>
<li>Some nouns are used only in the plural: <i lang="it">i soldi</i> (money), <i lang="it">i pantaloni</i> (trousers), <i lang="it">le vacanze</i> (holidays).</li>
<li>Adjectives are given as <i lang="it">rosso/a</i>, which means <i lang="it">rosso</i> (masculine) and <i lang="it">rossa</i> (feminine). Verbs are given in the infinitive.</li>
</ul>` },
    { h: `Accents and pronunciation`, html: `
<ul>
<li>A written accent marks stress on a final vowel: <i lang="it">città, caffè, lunedì, università</i>. The "Accept answers without accents" setting on the hub lets you leave accents out, and the feedback will still tell you where they belong.</li>
<li><i lang="it">c</i> and <i lang="it">g</i> are soft before <i lang="it">e</i> and <i lang="it">i</i> (<i lang="it">cena</i> like "chena", <i lang="it">gelato</i> like "jelato") and hard before <i lang="it">a, o, u</i> or <i lang="it">h</i> (<i lang="it">casa, gatto, che</i>). <i lang="it">sc</i> before <i lang="it">e</i> or <i lang="it">i</i> sounds like "sh": <i lang="it">pesce</i>.</li>
<li>Double consonants are held longer: <i lang="it">notte</i> (night) is not <i lang="it">note</i> (notes). Stress is usually on the next-to-last syllable.</li>
</ul>` },
  ],
  run: function (QE, document) {
/* Vocabulary data, part A: high-frequency language. Format: italian|english alternatives (;)|code|e
   code: m, f, mpl, fpl = noun; v = verb; a = adjective; d = adverb; x = other word or phrase.
   A trailing |e marks Extended; no flag means Core. Written for this file; checked against the specification separately. */
const VOCAB_A = `
## Common verbs
essere|to be|v
avere|to have|v
fare|to do;to make|v
andare|to go|v
venire|to come|v
potere|to be able to;can|v
volere|to want|v
dovere|to have to;must|v
sapere|to know (a fact);to know how to|v
conoscere|to know (a person or place)|v
dire|to say;to tell|v
vedere|to see|v
guardare|to watch;to look at|v
sentire|to hear;to feel|v
mangiare|to eat|v
bere|to drink|v
dormire|to sleep|v
parlare|to speak;to talk|v
capire|to understand|v
pensare|to think|v
credere|to believe|v
amare|to love|v
abitare|to live (reside)|v
lavorare|to work|v
studiare|to study|v
giocare|to play|v
leggere|to read|v
scrivere|to write|v
ascoltare|to listen to|v
comprare|to buy|v
vendere|to sell|v
prendere|to take;to catch|v
aprire|to open|v
chiudere|to close|v
partire|to leave;to depart|v
arrivare|to arrive|v
tornare|to return;to come back|v
rimanere|to remain;to stay|v
uscire|to go out|v
entrare|to enter;to go in|v
aspettare|to wait for|v
cercare|to look for|v
trovare|to find|v
chiedere|to ask (for)|v
rispondere|to answer;to reply|v
aiutare|to help|v
ricordare|to remember|v
dimenticare|to forget|v
imparare|to learn|v
cominciare|to begin;to start|v
finire|to finish|v
preferire|to prefer|v
viaggiare|to travel|v
pagare|to pay|v
costare|to cost|v
cucinare|to cook|v
ballare|to dance|v
cantare|to sing|v
nuotare|to swim|v
correre|to run|v
camminare|to walk|v
telefonare|to phone|v
incontrare|to meet|v
scegliere|to choose|v|e
spiegare|to explain|v|e
decidere|to decide|v|e
spendere|to spend (money)|v|e
risparmiare|to save|v|e
sperare|to hope|v|e
consigliare|to advise|v|e
evitare|to avoid|v|e
accettare|to accept|v|e
proteggere|to protect|v|e
riciclare|to recycle|v|e
inquinare|to pollute|v|e
sprecare|to waste|v|e

## Common adjectives
grande|big;large;great|a
piccolo/a|small;little|a
bello/a|beautiful;nice|a
brutto/a|ugly|a
buono/a|good|a
cattivo/a|bad;naughty|a
nuovo/a|new|a
vecchio/a|old|a
giovane|young|a
alto/a|tall;high|a
basso/a|short;low|a
lungo/a|long|a
corto/a|short|a
facile|easy|a
difficile|difficult;hard|a
importante|important|a
interessante|interesting|a
noioso/a|boring|a
simpatico/a|nice;friendly|a
felice|happy|a
triste|sad|a
stanco/a|tired|a
contento/a|pleased;happy|a
pronto/a|ready|a
vero/a|true|a
caro/a|dear;expensive|a
ricco/a|rich|a
povero/a|poor|a
caldo/a|hot;warm|a
freddo/a|cold|a
pieno/a|full|a
vuoto/a|empty|a
aperto/a|open|a
chiuso/a|closed|a
libero/a|free|a
occupato/a|busy|a
sano/a|healthy|a
malato/a|ill;sick|a
divertente|fun;funny|a
tranquillo/a|calm;quiet|a
pulito/a|clean|a
sporco/a|dirty|a
veloce|fast|a
lento/a|slow|a
antipatico/a|unpleasant;unfriendly|a|e
arrabbiato/a|angry|a|e
economico/a|cheap|a|e
rumoroso/a|noisy|a|e
pericoloso/a|dangerous|a|e
utile|useful|a|e
inutile|useless|a|e
migliore|better;best|a|e
peggiore|worse;worst|a|e

## Adverbs and connecting words
molto|very;a lot;much|d
poco|little;not much|d
troppo|too;too much|d
abbastanza|enough;quite|d
bene|well|d
male|badly|d
sempre|always|d
mai|never;ever|d
spesso|often|d
qualche volta|sometimes|d
ancora|still;again;yet|d
già|already|d
presto|early;soon|d
tardi|late|d
subito|immediately;at once|d
qui|here|d
là|there|d
vicino|near;nearby|d
lontano|far;far away|d
insieme|together|d
solo|only;alone|d
e|and|x
ma|but|x
o|or|x
perché|because;why|x
quando|when|x
se|if|x
anche|also;too;even|x
però|however;but|x
quindi|therefore;so|x
poi|then;afterwards|x
dopo|after;afterwards|x
prima|before;first|x
oppure|or else;or|x|e
purtroppo|unfortunately|d|e
finalmente|finally;at last|d|e
infatti|in fact;indeed|x|e
invece|instead;on the other hand|x|e
anche se|even if;although|x|e
poiché|since;because|x|e

## Numbers, colours and quantities
uno|one|x
due|two|x
tre|three|x
quattro|four|x
cinque|five|x
sei|six|x
sette|seven|x
otto|eight|x
nove|nine|x
dieci|ten|x
venti|twenty|x
trenta|thirty|x
cento|a hundred;one hundred|x
mille|a thousand;one thousand|x
primo/a|first|a
secondo/a|second|a
terzo/a|third|a
numero|number|m
rosso/a|red|a
blu|blue|a
azzurro/a|light blue;sky blue|a
verde|green|a
giallo/a|yellow|a
nero/a|black|a
bianco/a|white|a
grigio/a|grey|a
marrone|brown|a
rosa|pink|a
viola|purple;violet|a
arancione|orange|a
chilo|kilo|m
litro|litre|m
metro|metre|m
pezzo|piece|m
un po'|a little;a bit|x
metà|half|f|e

## Time: days, months and seasons
lunedì|Monday|m
martedì|Tuesday|m
mercoledì|Wednesday|m
giovedì|Thursday|m
venerdì|Friday|m
sabato|Saturday|m
domenica|Sunday|f
gennaio|January|m
febbraio|February|m
marzo|March|m
aprile|April|m
maggio|May|m
giugno|June|m
luglio|July|m
agosto|August|m
settembre|September|m
ottobre|October|m
novembre|November|m
dicembre|December|m
primavera|spring|f
estate|summer|f
autunno|autumn|m
inverno|winter|m
oggi|today|d
domani|tomorrow|d
ieri|yesterday|d
giorno|day|m
settimana|week|f
mese|month|m
anno|year|m
mattina|morning|f
pomeriggio|afternoon|m
sera|evening|f
notte|night|f
ora|hour|f
minuto|minute|m
fine settimana|weekend|m|e

## Question words and useful expressions
chi|who|x
che cosa|what|x
dove|where|x
come|how;like|x
quanto|how much|x
quanti|how many|x
quale|which|x
sì|yes|x
no|no|x
per favore|please|x
grazie|thank you;thanks|x
prego|you are welcome|x
scusi|excuse me (formal)|x
mi dispiace|I am sorry|x
buongiorno|good morning;good day|x
buonasera|good evening|x
buonanotte|good night|x
arrivederci|goodbye|x
ciao|hello;hi;bye|x
a presto|see you soon|x
va bene|OK;all right|x
certo|certainly;of course|x
forse|perhaps;maybe|d
ecco|here is;here are;there you are|x
scusa|excuse me (informal)|x|e
non importa|never mind;it does not matter|x|e
`;
/* Vocabulary data, part B: topic-specific language, following the five themes of the Edexcel GCSE Italian specification.
   Same format as part A. Written for this file; checked against the specification separately. */
const VOCAB_B = `
## Family, friends and relationships
famiglia|family|f
madre|mother|f
padre|father|m
mamma|mum;mother|f
papà|dad;father|m
genitori|parents|mpl
fratello|brother|m
sorella|sister|f
figlio|son|m
figlia|daughter|f
nonno|grandfather|m
nonna|grandmother|f
zio|uncle|m
zia|aunt|f
cugino|cousin (male)|m
cugina|cousin (female)|f
marito|husband|m
moglie|wife|f
amico|friend (male)|m
amica|friend (female)|f
ragazzo|boy;boyfriend|m
ragazza|girl;girlfriend|f
bambino|child;little boy|m
bambina|little girl|f
persona|person|f
uomo|man|m
donna|woman|f
vicino di casa|neighbour (male)|m|e
fidanzato|boyfriend;fiancé|m|e
fidanzata|girlfriend;fiancée|f|e
gemello|twin (male)|m|e
carattere|character;personality|m|e
fiducia|trust;confidence|f|e

## Food and drink
pane|bread|m
latte|milk|m
formaggio|cheese|m
burro|butter|m
uovo|egg|m
carne|meat|f
pollo|chicken|m
pesce|fish|m
prosciutto|ham|m
riso|rice|m
pasta|pasta|f
patata|potato|f
pomodoro|tomato|m
insalata|salad|f
frutta|fruit|f
mela|apple|f
banana|banana|f
arancia|orange (fruit)|f
fragola|strawberry|f
acqua|water|f
caffè|coffee|m
tè|tea|m
birra|beer|f
vino|wine|m
succo di frutta|fruit juice|m
gelato|ice cream|m
torta|cake|f
biscotto|biscuit|m
zucchero|sugar|m
sale|salt|m
colazione|breakfast|f
pranzo|lunch|m
cena|dinner;supper|f
ristorante|restaurant|m
menù|menu|m
conto|bill|m
cameriere|waiter|m
cameriera|waitress|f
bicchiere|glass|m
bottiglia|bottle|f
piatto|plate;dish|m
forchetta|fork|f
coltello|knife|m
panino|sandwich;roll|m
pizza|pizza|f
cioccolato|chocolate|m
cucchiaio|spoon|m|e
olio|oil|m|e
fame|hunger|f|e
sete|thirst|f|e
dolce|sweet|a|e
salato/a|salty;savoury|a|e

## Shopping, clothes and money
negozio|shop|m
supermercato|supermarket|m
mercato|market|m
farmacia|chemist;pharmacy|f
libreria|bookshop|f
prezzo|price|m
soldi|money|mpl
euro|euro|m
borsa|bag;handbag|f
maglietta|T-shirt|f
camicia|shirt|f
pantaloni|trousers|mpl
gonna|skirt|f
vestito|dress;suit|m
scarpe|shoes|fpl
giacca|jacket|f
cappotto|coat|m
cappello|hat|m
calzini|socks|mpl
regalo|present;gift|m
panetteria|bakery|f|e
macelleria|butcher's|f|e
taglia|size (clothes)|f|e
saldi|sales|mpl|e
sconto|discount|m|e
cassa|till;checkout|f|e
portafoglio|wallet|m|e
carta di credito|credit card|f|e

## Free time, sport and media
tempo libero|free time|m
sport|sport|m
calcio|football|m
tennis|tennis|m
nuoto|swimming|m
pallacanestro|basketball|f
pallavolo|volleyball|f
squadra|team|f
partita|match;game|f
musica|music|f
canzone|song|f
chitarra|guitar|f
pianoforte|piano|m
concerto|concert|m
film|film|m
cinema|cinema|m
teatro|theatre|m
programma|programme|m
televisione|television|f
libro|book|m
giornale|newspaper|m
rivista|magazine|f
telefono|telephone|m
cellulare|mobile phone|m
computer|computer|m
festa|party;festival|f
compleanno|birthday|m
Natale|Christmas|m
Pasqua|Easter|f
romanzo|novel|m|e
passatempo|hobby;pastime|m|e
videogioco|video game|m|e
macchina fotografica|camera|f|e

## Holidays and travel
vacanze|holidays|fpl
viaggio|journey;trip|m
albergo|hotel|m
camera|room;bedroom|f
prenotazione|booking;reservation|f
biglietto|ticket|m
treno|train|m
autobus|bus|m
aereo|plane|m
aeroporto|airport|m
stazione|station|f
macchina|car|f
bicicletta|bicycle;bike|f
valigia|suitcase|f
passaporto|passport|m
spiaggia|beach|f
mare|sea|m
montagna|mountain|f
lago|lake|m
a destra|on the right;to the right|x
a sinistra|on the left;to the left|x
sempre dritto|straight on|x
nave|ship|f|e
traghetto|ferry|m|e
porto|port|m|e
campeggio|campsite;camping|m|e
turismo|tourism|m|e
cartina|map (of a town)|f|e
incrocio|crossroads|m|e
semaforo|traffic lights|m|e
partenza|departure|f|e
arrivo|arrival|m|e
ritardo|delay|m|e
dogana|customs|f|e

## Town, region and weather
città|town;city|f
paese|village;country|m
piazza|square|f
strada|street;road|f
via|street|f
chiesa|church|f
museo|museum|m
castello|castle|m
parco|park|m
banca|bank|f
posta|post office|f
ospedale|hospital|m
biblioteca|library|f
piscina|swimming pool|f
stadio|stadium|m
casa|house;home|f
appartamento|flat;apartment|m
giardino|garden|m
campagna|countryside|f
regione|region|f
tempo|weather;time|m
sole|sun|m
pioggia|rain|f
neve|snow|f
vento|wind|m
nuvola|cloud|f
piove|it is raining|x
nevica|it is snowing|x
fa caldo|it is hot|x
fa freddo|it is cold|x
c'è il sole|it is sunny|x
ponte|bridge|m|e
nebbia|fog|f|e
temporale|storm;thunderstorm|m|e
temperatura|temperature|f|e

## School
scuola|school|f
classe|class;classroom|f
aula|classroom|f
professore|teacher (male);professor|m
professoressa|teacher (female)|f
studente|student (male)|m
studentessa|student (female)|f
materia|subject|f
matematica|mathematics;maths|f
scienze|science|fpl
storia|history|f
geografia|geography|f
inglese|English|m
francese|French|m
arte|art|f
informatica|ICT;computer science|f
educazione fisica|PE;physical education|f
lezione|lesson|f
compiti|homework|mpl
esame|exam|m
voto|mark;grade|m
intervallo|break|m
mensa|canteen|f
zaino|rucksack|m
quaderno|exercise book;notebook|m
penna|pen|f
matita|pencil|f
gomma|rubber;eraser|f
lavagna|board;blackboard|f
regola|rule|f
alunno|pupil (male)|m|e
compagno di classe|classmate (male)|m|e
orario|timetable|m|e
astuccio|pencil case|m|e
uniforme|uniform|f|e
gita scolastica|school trip|f|e

## Work and future plans
lavoro|work;job|m
medico|doctor|m
infermiere|nurse (male)|m
infermiera|nurse (female)|f
avvocato|lawyer|m
ingegnere|engineer|m
commesso|shop assistant (male)|m
commessa|shop assistant (female)|f
cuoco|cook;chef|m
meccanico|mechanic|m
ufficio|office|m
futuro|future|m
università|university|f
esperienza|experience|f
sogno|dream|m
progetto|plan;project|m
lingua|language|f
mestiere|trade;occupation|m|e
professione|profession|f|e
idraulico|plumber|m|e
poliziotto|police officer|m|e
contadino|farmer|m|e
fabbrica|factory|f|e
azienda|company;firm|f|e
stipendio|salary|m|e
carriera|career|f|e
volontariato|voluntary work|m|e
colloquio|interview|m|e

## Environment and the wider world
ambiente|environment|m
natura|nature|f
inquinamento|pollution|m
rifiuti|rubbish;waste|mpl
energia|energy|f
aria|air|f
mondo|world|m
terra|earth;land|f
animale|animal|m
guerra|war|f
riciclaggio|recycling|m|e
pianeta|planet|m|e
clima|climate|m|e
foresta|forest|f|e
pace|peace|f|e
povertà|poverty|f|e
plastica|plastic|f|e
cambiamento climatico|climate change|m|e
risorsa|resource|f|e
`;
/* Entries of this file's own word lists that could not be found in Appendix 3 of the Edexcel specification (Issue 5). */
/* Added later, for the gaps left by the Edexcel themes. Not checked against the specification. */
const VOCAB_C = `
## Body and health
testa|head|f
mano|hand|f
occhio|eye|m
orecchio|ear|m
bocca|mouth|f
naso|nose|m
dente|tooth|m
gola|throat|f
schiena|back|f
gamba|leg|f
braccio|arm|m
piede|foot|m
ginocchio|knee|m
stomaco|stomach|m
cuore|heart|m
capelli|hair|mpl
faccia|face|f
corpo|body|m
salute|health|f
febbre|fever;high temperature|f
tosse|cough|f
raffreddore|cold (illness)|m
dolore|pain|m
medicina|medicine|f
ricetta|prescription;recipe|f
dentista|dentist|m
incidente|accident|m
dito|finger|m|e
spalla|shoulder|f|e
collo|neck|m|e
pelle|skin|f|e
sangue|blood|m|e
osso|bone|m|e
influenza|flu|f|e
compressa|tablet|f|e
dieta|diet|f|e

## House and home
porta|door|f
finestra|window|f
cucina|kitchen|f
bagno|bathroom|m
soggiorno|living room|m
camera da letto|bedroom|f
letto|bed|m
tavolo|table|m
sedia|chair|f
divano|sofa|m
armadio|wardrobe|m
chiave|key|f
scala|staircase;ladder|f
piano|floor (storey)|m
luce|light|f
doccia|shower|f
specchio|mirror|m
frigorifero|fridge|m
affitto|rent|m|e
ascensore|lift|m|e
cortile|courtyard|m|e
muro|wall|m|e
tetto|roof|m|e
pavimento|floor (surface)|m|e
riscaldamento|heating|m|e
lavatrice|washing machine|f|e
forno|oven|m|e
cuscino|pillow;cushion|m|e
coperta|blanket|f|e
asciugamano|towel|m|e
cassetto|drawer|m|e

## Everyday actions
mettere|to put|v
portare|to bring;to carry;to wear|v
dare|to give|v
stare|to be (health or position)|v
perdere|to lose;to miss|v
lasciare|to leave (behind);to let|v
chiamare|to call|v
svegliarsi|to wake up|v
alzarsi|to get up|v
lavarsi|to wash oneself|v
vestirsi|to get dressed|v
sedersi|to sit down|v
divertirsi|to enjoy oneself|v
riposarsi|to rest|v
sentirsi|to feel (well or ill)|v
cambiare|to change|v
usare|to use|v
provare|to try|v
mostrare|to show|v
ricevere|to receive|v
mandare|to send|v
salire|to go up;to get on|v
scendere|to go down;to get off|v
ridere|to laugh|v
piangere|to cry|v
vincere|to win|v
rompere|to break|v
riuscire|to manage;to succeed|v|e
accorgersi|to notice;to realise|v|e
prestare|to lend|v|e
restituire|to give back|v|e
riparare|to repair|v|e
nascere|to be born|v|e
morire|to die|v|e
crescere|to grow|v|e
succedere|to happen|v|e
raccontare|to tell (a story)|v|e
sembrare|to seem|v|e
affittare|to rent|v|e
trasferirsi|to move (house)|v|e
raggiungere|to reach|v|e
sollevare|to lift|v|e

## Feelings and opinions
secondo me|in my opinion|x
sono d'accordo|I agree|x
non sono d'accordo|I disagree;I do not agree|x
hai ragione|you are right|x
ho paura|I am afraid|x
ho bisogno di|I need|x
ho voglia di|I feel like|x
idea|idea|f
opinione|opinion|f
problema|problem|m
paura|fear|f
gioia|joy|f
sorpresa|surprise|f
gentile|kind|a
bravo/a|good (at something);clever|a
nervoso/a|nervous|a
preoccupato/a|worried|a
strano/a|strange|a
sicuro/a|sure;safe|a
forte|strong;loud|a
debole|weak|a
dunque|therefore|x|e
comunque|anyway;in any case|x|e
mentre|while|x|e
finché|until;as long as|x|e
benché|although|x|e
a causa di|because of|x|e
per esempio|for example|x|e
da una parte|on the one hand|x|e
dall'altra parte|on the other hand|x|e
deluso/a|disappointed|a|e
orgoglioso/a|proud|a|e
geloso/a|jealous|a|e
spaventato/a|frightened|a|e
imbarazzato/a|embarrassed|a|e
testardo/a|stubborn|a|e
generoso/a|generous|a|e
egoista|selfish|a|e

## Nature and animals
cane|dog|m
gatto|cat|m
cavallo|horse|m
uccello|bird|m
albero|tree|m
fiore|flower|m
erba|grass|f
fiume|river|m
isola|island|f
cielo|sky|m
luna|moon|f
stella|star|f
fuoco|fire|m
pietra|stone|f
sabbia|sand|f
foglia|leaf|f|e
mucca|cow|f|e
pecora|sheep|f|e
maiale|pig|m|e
coniglio|rabbit|m|e
ape|bee|f|e
collina|hill|f|e
bosco|wood (trees)|m|e
onda|wave|f|e
terremoto|earthquake|m|e
vulcano|volcano|m|e

## Art, history and society
statua|statue|f
quadro|painting|m
mostra|exhibition|f
secolo|century|m
re|king|m
legge|law|f
governo|government|m
notizia|piece of news|f
documento|document|m
diritto|right (entitlement)|m|e
società|society|f|e
cittadino|citizen|m|e
immigrazione|immigration|f|e
elezione|election|f|e
sciopero|strike|m|e
disoccupazione|unemployment|f|e
salvare|to save (from danger)|v|e
scoprire|to discover|v|e
scoperta|discovery|f|e
opera|work (of art);opera|f|e
scavo|excavation|m|e
impero|empire|m|e
imperatore|emperor|m|e
soldato|soldier|m|e
battaglia|battle|f|e
tempio|temple|m|e
rovine|ruins|fpl|e
bronzo|bronze|m|e
marmo|marble|m|e
`;
const NOT_IN_SPEC = new Set(["avvocato|m", "bambina|f", "calzini|mpl", "cambiamento climatico|m", "carta di credito|f", "commessa|f", "commesso|m", "compagno di classe|m", "contadino|m", "cucinare|v", "economico/a|a", "fa caldo|x", "fa freddo|x", "fiducia|f", "gemello|m", "guardare|v", "importante|a", "infatti|x", "infermiera|f", "interessante|a", "invece|x", "lento/a|a", "libreria|f", "malato/a|a", "medico|m", "mestiere|m", "migliore|a", "pace|f", "peggiore|a", "pericoloso/a|a", "plastica|f", "poco|d", "poi|x", "povero/a|a", "risorsa|f", "romanzo|m", "saldi|mpl", "sconto|m", "sprecare|v", "stipendio|m", "va bene|x", "vicino di casa|m", "vuoto/a|a", "zaino|m"]);

const { h, sample } = QE;
const THEMES = [], ENTRIES = [];
const EDEXCEL = 15;   // the first themes follow the specification; the rest were added for the app
(VOCAB_A + '\n' + VOCAB_B + '\n' + VOCAB_C).split('\n').forEach(line => {
  line = line.trim(); if (!line) return;
  if (line.startsWith('## ')) { THEMES.push(line.slice(3)); return; }
  const f = line.split('|');
  ENTRIES.push({ i: ENTRIES.length, theme: THEMES.length - 1, it: f[0], en: f[1].split(';'), code: f[2], lvl: f[3] === 'e' ? 'e' : 'c' });
});
const NOUN = new Set(['m', 'f', 'mpl', 'fpl']);
const LABEL = { noun: 'Noun', verb: 'Verb', adjective: 'Adjective', adverb: 'Adverb', other: 'Word or phrase' };
const POSOPTS = [['all', 'All word types'], ['noun', 'Nouns'], ['verb', 'Verbs'], ['adjective', 'Adjectives'], ['adverb', 'Adverbs'], ['other', 'Phrases and other words']];
const pos = e => NOUN.has(e.code) ? 'noun' : e.code === 'v' ? 'verb' : e.code === 'a' ? 'adjective' : e.code === 'd' ? 'adverb' : 'other';
const inSpec = e => e.theme < EDEXCEL && !NOT_IN_SPEC.has(e.it + '|' + e.code);
const phrase = (a, w) => a.endsWith("'") ? a + w : a + ' ' + w;
function article(e) {
  const w = e.it.toLowerCase(), vowel = /^[aeiouàèéìòù]/.test(w), sp = /^(z|gn|ps|pn|x|y)/.test(w) || /^s[^aeiouàèéìòù]/.test(w);
  if (e.code === 'mpl') return (vowel || sp) ? 'gli' : 'i';
  if (e.code === 'fpl') return 'le';
  if (e.code === 'f') return vowel ? "l'" : 'la';
  return vowel ? "l'" : (sp ? 'lo' : 'il');
}
const display = e => NOUN.has(e.code) ? phrase(article(e), e.it) : e.it;
const sayText = e => display(e).split('/')[0];
function wrongArticle(e) { return { m: 'la', f: 'il', mpl: 'le', fpl: 'i' }[e.code] + ' ' + e.it; }
function itVariants(e) { const d = display(e); return pos(e) === 'adjective' && d.includes('/') ? [d, d.split('/')[0]] : [d]; }
function enVariants(e) {
  const out = new Set(), p = pos(e);
  e.en.forEach(a => [a, a.replace(/\s*\([^)]*\)/g, '').trim()].forEach(b => {
    if (!b) return; out.add(b);
    if (p === 'verb') out.add(b.replace(/^to /, ''));
    if (p === 'noun') { out.add('the ' + b); out.add('a ' + b); out.add('an ' + b); }
  }));
  return [...out];
}
const GTEXT = { m: 'masculine', f: 'feminine', mpl: 'masculine plural (the word is normally used in the plural)', fpl: 'feminine plural (the word is normally used in the plural)' };
function explainText(e) {
  const p = pos(e), d = display(e), en = e.en.join(', ');
  if (p === 'noun') {
    let s = d + ' is ' + GTEXT[e.code] + ': ' + en + '.';
    if ((e.code === 'f') && /(zione|sione|tà)$/.test(e.it)) s += ' Nouns ending in -zione, -sione or -tà are feminine.';
    else if (e.code === 'm' && /(ma|eta)$/.test(e.it)) s += ' Some nouns ending in -ma or -eta are masculine, so learn the article.';
    else if ((e.code === 'm' || e.code === 'f') && /e$/.test(e.it)) s += ' Nouns ending in -e can be either gender, so learn the article.';
    if (e.it === 'uovo') s += ' The plural is le uova.';
    return s;
  }
  if (p === 'verb') return e.it + ': ' + en + '. Verbs are listed in the infinitive.';
  if (p === 'adjective') {
    if (e.it.includes('/')) { const [a, b] = e.it.split('/'); return e.it + ': ' + en + '. It changes to agree with the noun: ' + a + ' (masculine), ' + a.slice(0, -1) + b + ' (feminine).'; }
    if (['blu', 'rosa', 'viola'].includes(e.it)) return e.it + ': ' + en + '. This colour never changes: it is the same with every noun, singular or plural.';
    return e.it + ': ' + en + '. It agrees with the noun in number (plural in -i).';
  }
  if (p === 'adverb') return e.it + ': ' + en + '. Adverbs do not change their form.';
  return e.it + ': ' + en + '.';
}
function pickDistractors(e, n, keyFn, nounAny) {
  const same = x => x.en.some(a => e.en.includes(a));
  const ok = ENTRIES.filter(x => x !== e && !same(x) && (nounAny ? NOUN.has(x.code) : pos(x) === pos(e)));
  const near = sample(ok.filter(x => x.theme === e.theme), 99), far = sample(ok.filter(x => x.theme !== e.theme), 99);
  const out = [], seen = new Set([keyFn(e)]);
  for (const x of near.concat(far)) { const k = keyFn(x); if (seen.has(k)) continue; seen.add(k); out.push(x); if (out.length === n) break; }
  return out;
}
const UND = QE.understand(document.getElementById('understand'), [
 [
  "How are adjectives such as rosso/a shown in the word lists?",
  "rosso/a means rosso (masculine) and rossa (feminine)",
  [
   "rosso/a means red or reddish",
   "rosso/a means singular or plural",
   "rosso/a means the adjective never changes"
  ],
  "Adjectives are given as rosso/a, which means rosso (masculine) and rossa (feminine). Verbs are given in the infinitive."
 ],
 [
  "What is the gender of nouns ending in -zione and -tà?",
  "Feminine: la stazione, la città",
  [
   "Masculine: il stazione, il città",
   "Either: each one must be learnt",
   "Neuter: lo stazione, lo città"
  ],
  "Nouns in -zione and -tà are feminine. Nouns in -e can be either gender, so each is learnt with its article: il nome, la notte."
 ],
 [
  "Which of these nouns is used only in the plural?",
  "i soldi (money)",
  [
   "il pane (bread)",
   "la mela (apple)",
   "l'acqua (water)"
  ],
  "Some nouns are used only in the plural: i soldi, i pantaloni, le vacanze."
 ],
 [
  "How are c and g pronounced before e and i?",
  "Soft: cena like \"chena\", gelato like \"jelato\"",
  [
   "Hard: cena like \"kena\"",
   "Silent",
   "Like an English s"
  ],
  "C and g are soft before e and i, and hard before a, o, u or h: casa, gatto, che."
 ],
 [
  "What does a written accent on a final vowel, as in città and caffè, show?",
  "Where the stress falls",
  [
   "That the vowel is long",
   "That the word is plural",
   "That the word is feminine"
  ],
  "A written accent marks stress on a final vowel: città, caffè, lunedì, università."
 ]
]);
function makeItem(id) {
  if (id.startsWith('u:')) return UND.make(id);
  const [k, n] = id.split(':'), e = ENTRIES[+n]; if (!e) return null;
  const p = pos(e), disp = display(e);
  if (k === 'ie') {
    const ans = enVariants(e);
    return { id, kind: 'meaning', prompt: disp, gloss: LABEL[p] + '. What does it mean?', answers: [e.en[0], ...ans.filter(x => x !== e.en[0])],
      opts: () => [e.en[0], ...pickDistractors(e, 3, x => x.en[0]).map(x => x.en[0])], explain: explainText(e), say: sayText(e) };
  }
  if (k === 'ei') {
    const twins = ENTRIES.filter(x => pos(x) === p && x.en.some(a => e.en.includes(a)));
    const answers = []; itVariants(e).forEach(v => answers.push(v));
    twins.filter(x => x !== e).forEach(x => itVariants(x).forEach(v => { if (!answers.includes(v)) answers.push(v); }));
    const others = twins.filter(x => x !== e).map(display);
    return { id, kind: 'word', prompt: e.en.join(', '), gloss: LABEL[p] + (p === 'noun' ? '. Write it with its article.' : '. Write the Italian.'), answers,
      opts: () => p === 'noun' ? [disp, wrongArticle(e), ...pickDistractors(e, 2, display, true).map(display)] : [disp, ...pickDistractors(e, 3, display).map(display)],
      explain: explainText(e) + (others.length ? ' Also accepted: ' + others.join(', ') + '.' : ''), say: sayText(e) };
  }
  return null;
}

const F = { theme: 'all', pos: 'all', spec: false };
const pool = lvl => ENTRIES.filter(e => (lvl === 'extended' || e.lvl === 'c') && (F.theme === 'all' || e.theme === +F.theme) && (F.pos === 'all' || pos(e) === F.pos) && (!F.spec || inSpec(e)));

function startQuiz(stage, ctx, k) {
  const list = pool(ctx.level);
  if (!list.length) { stage.append(h('p', { class: 'card', text: 'No words match these filters. Try another theme or word type.' })); return; }
  QE.quiz(stage, { ids: sample(list, 10).map(e => k + ':' + e.i), make: makeItem, mode: ctx.style, onNew: () => startQuiz(stage, ctx, k) });
}
let hideEn = false;
function renderList(stage, ctx) {
  stage.replaceChildren();
  const list = pool(ctx.level);
  const cb = h('input', { type: 'checkbox', id: 'hide' }); cb.checked = hideEn;
  cb.addEventListener('change', () => { hideEn = cb.checked; renderList(stage, ctx); });
  stage.append(h('div', { class: 'row', style: 'margin-bottom:.5rem' }, h('label', { class: 'chk', for: 'hide' }, cb, 'Hide the English to test myself'), h('span', { class: 'muted', role: 'status', text: list.length + ' words' })));
  if (!list.length) { stage.append(h('p', { class: 'card', text: 'No words match these filters. Try another theme or word type.' })); return; }
  const ul = h('ul', { class: 'wl' });
  list.forEach(e => {
    const p = pos(e), left = h('div');
    const en = e.en.join(', ');
    left.append(h('div', { class: 'it', lang: 'it', text: display(e) }));
    const meta = h('div', { class: 'tag' }, LABEL[p] + (e.code === 'mpl' || e.code === 'fpl' ? ' (plural only)' : '') + (inSpec(e) ? '' : e.theme < EDEXCEL ? ', not in the Edexcel list' : ', not checked against the Edexcel list'));
    if (hideEn) {
      const slot = h('span');
      const btn = h('button', { type: 'button', class: 'btn small', 'aria-label': 'Show the English for ' + display(e), onclick: () => { slot.textContent = en; btn.remove(); } }, 'Show');
      slot.append(btn); left.append(slot);
    } else left.append(h('div', { text: en }));
    left.append(meta);
    ul.append(h('li', {}, left, QE.listenBtn(sayText(e))));
  });
  stage.append(ul);
}

const sh = QE.shell({
  controls: document.getElementById('controls'), stage: document.getElementById('stage'), make: makeItem,
  modes: [
    { id: 'list', label: 'Word lists', style: false, render: (stage, ctx) => renderList(stage, ctx) },
    { id: 'ie', label: 'Italian to English', style: true, render: (stage, ctx) => startQuiz(stage, ctx, 'ie') },
    { id: 'ei', label: 'English to Italian', style: true, render: (stage, ctx) => startQuiz(stage, ctx, 'ei') }
  ]
});
(function filters() {
  const box = document.getElementById('filters');
  const sel = (id, label, opts, key) => {
    const s = h('select', { class: 'inp', id }, opts.map(([v, t]) => h('option', { value: v, text: t })));
    s.value = F[key]; s.addEventListener('change', () => { F[key] = s.value; sh.redraw(); });
    return h('div', { class: 'field' }, h('label', { class: 't', for: id }, label), s);
  };
  const cb = h('input', { type: 'checkbox', id: 'spec' });
  cb.addEventListener('change', () => { F.spec = cb.checked; sh.redraw(); });
  box.append(sel('f-theme', 'Theme', [['all', 'All themes'], ...THEMES.map((t, i) => [String(i), t])], 'theme'), sel('f-pos', 'Word type', POSOPTS, 'pos'),
    h('label', { class: 'chk', for: 'spec' }, cb, 'Only words in the Edexcel list'));
})();
QE.connect(sh);
QE.ready();
return { ENTRIES, THEMES, display, sayText, pos, makeItem };
  }
};
