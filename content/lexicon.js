/* Words that are in no topic table or vocabulary list, for the explanations of sentences (js/explain.js).
   small: the little words, [English, what it is]. The rest: nouns [singular, gender, English, plural if it is not regular],
   adjectives [masculine, English], verbs {infinitive: English}, forms [form, infinitive, tense, person 0 to 5, or 'g' for a participle]. */
const LEXICON = (function () {
  const small = {}, add = (gr, l) => Object.keys(l).forEach(k => { small[k] = [l[k], gr]; }), C = '[contracted preposition]';
  add('[subject pronoun]', { io: 'I', tu: 'you', noi: 'we', voi: 'you (plural)' });
  add('[pronoun]: subject, or stressed after a preposition', { lui: 'he; him', lei: 'she; her; you (formal, Lei)' });
  add('[pronoun], or [possessive]', { loro: 'they; them; their' });
  add('[stressed pronoun]', { me: 'me', te: 'you', 's\u00e9': 'himself, herself, itself' });
  add('[object pronoun]', { mi: 'me, to me; myself', ti: 'you, to you; yourself', "m'": 'me, to me', "t'": 'you, to you', ve: 'to you (plural)', ce: 'to us; there', vi: 'you, to you (plural); yourselves', ne: 'of it, of them; some' });
  add('[object pronoun], or [ci] for a place', { ci: 'us, to us; ourselves; there, to it', "c'": 'there' });
  add('[reflexive pronoun], or [impersonal] si', { si: 'himself, herself, themselves; one, people', "s'": 'himself, herself; one' });
  add('two [pronouns] together', { glielo: 'it to him, to her', gliela: 'it to him, to her', glieli: 'them to him, to her', gliele: 'them to him, to her', gliene: 'some to him, to her' });
  add('[indefinite article]', { un: 'a, an; one', uno: 'a, an; one', una: 'a, an; one', "un'": 'a, an' });
  [['di', 'of, from; some', ['del', 'dello', "dell'", 'della', 'dei', 'degli', 'delle']], ['a', 'to, at, in', ['al', 'allo', "all'", 'alla', 'ai', 'agli', 'alle']], ['da', 'from, by; for, since', ['dal', 'dallo', "dall'", 'dalla', 'dai', 'dagli', 'dalle']], ['in', 'in, to', ['nel', 'nello', "nell'", 'nella', 'nei', 'negli', 'nelle']], ['su', 'on, about', ['sul', 'sullo', "sull'", 'sulla', 'sui', 'sugli', 'sulle']]]
    .forEach(([p, m, l]) => l.forEach((f, i) => { small[f] = [m.replace(/[,;] /g, ' the, ').replace(/$/, ' the').replace('some the', 'some'), C + ': {' + p + '} + {' + ['il', 'lo', "l'", 'la', 'i', 'gli', 'le'][i] + '}']; }));
  add('[preposition]', { di: 'of, from; than', "d'": 'of', a: 'to, at, in', ad: 'to, at', da: 'from, by; for, since; at the house of', in: 'in, to; by (transport)', con: 'with', su: 'on, about', per: 'for; in order to; through', tra: 'between, among; in (time from now)', fra: 'between, among; in (time from now)', senza: 'without', "senz'": 'without', dopo: 'after; later', durante: 'during', "n'": 'of it', verso: 'towards; at about', entro: 'by, within', sotto: 'under', sopra: 'above, on', dietro: 'behind', dentro: 'inside', fuori: 'outside', contro: 'against', davanti: 'in front', accanto: 'beside, next', vicino: 'near', lontano: 'far', fino: 'until, as far as', oltre: 'beyond, besides', secondo: 'according to; second' });
  add('[possessive]', { mio: 'my', mia: 'my', miei: 'my', mie: 'my', tuo: 'your', tua: 'your', tuoi: 'your', tue: 'your', suo: 'his, her, your (formal)', sua: 'his, her, your (formal)', suoi: 'his, her, your (formal)', sue: 'his, her, your (formal)', nostro: 'our', nostra: 'our', nostri: 'our', nostre: 'our', vostro: 'your (plural)', vostra: 'your (plural)', vostri: 'your (plural)', vostre: 'your (plural)' });
  add('[demonstrative]', { questo: 'this', questa: 'this', questi: 'these', queste: 'these', "quest'": 'this', quel: 'that', quello: 'that; what', quella: 'that', "quell'": 'that', quei: 'those', quegli: 'those', quelli: 'those', quelle: 'those', 'ci\u00f2': 'that, what' });
  add('[conjunction]', { e: 'and', ed: 'and', o: 'or', ma: 'but', 'per\u00f2': 'but, however', se: 'if, whether', 'perch\u00e9': 'because; why', quando: 'when', mentre: 'while', quindi: 'so, therefore', 'perci\u00f2': 'so, therefore', anche: 'also, too, even', 'bench\u00e9': 'although', sebbene: 'although', 'purch\u00e9': 'provided that', 'affinch\u00e9': 'so that', 'n\u00e9': 'neither, nor', oppure: 'or else', infatti: 'in fact', appena: 'as soon as; just, hardly', 'finch\u00e9': 'until, as long as', 'poich\u00e9': 'since, because', 'cos\u00ec': 'so, thus; like this' });
  add('[relative pronoun], [conjunction] or [question word]', { che: 'that, which, who; than; what' });
  add('[relative pronoun]', { cui: 'which, whom; whose (after an article)' });
  add('[question word]', { chi: 'who; he who, whoever', cosa: 'what; thing', dove: 'where', "dov'": 'where', come: 'how; as, like', "com'": 'how', quanto: 'how much', quanta: 'how much', quanti: 'how many', quante: 'how many', "quant'": 'how much', quale: 'which, what', quali: 'which', qual: 'which, what' });
  add('[negative]', { non: 'not', no: 'no', mai: 'never; ever', niente: 'nothing', nulla: 'nothing', nessuno: 'nobody; no', nessuna: 'no, none', neanche: 'not even, neither', nemmeno: 'not even, neither', neppure: 'not even, neither', affatto: '(not) at all', mica: '(not) at all' });
  add('[quantity word]', { ogni: 'every', qualche: 'some, a few', tutto: 'all, everything', tutta: 'all, whole', tutti: 'all, everyone', tutte: 'all', molto: 'very; much', molta: 'much, a lot of', molti: 'many', molte: 'many', tanto: 'so much, a lot', tanta: 'so much', tanti: 'so many', tante: 'so many', troppo: 'too, too much', troppa: 'too much', troppi: 'too many', troppe: 'too many', poco: 'little, not very', poca: 'little', pochi: 'few', poche: 'few', "po'": 'a little (short for poco)', altro: 'other', altra: 'other', altri: 'others, other', altre: 'other', alcuni: 'some', alcune: 'some', qualcosa: 'something', qualcuno: 'someone', ognuno: 'everyone, each one', stesso: 'same', stessa: 'same', stessi: 'same', stesse: 'same', ciascuno: 'each', altrettanto: 'the same to you; as much', diverse: 'several; different', diversi: 'several; different' });
  add('[adverb]', { 's\u00ec': 'yes', 'gi\u00e0': 'already', ancora: 'still, yet; again', sempre: 'always', 'pi\u00f9': 'more; (not) any more', meno: 'less; minus', bene: 'well', ben: 'well', male: 'badly', mal: 'badly', benissimo: 'very well', meglio: 'better', peggio: 'worse', qui: 'here', qua: 'here', 'l\u00ec': 'there', 'l\u00e0': 'there', oggi: 'today', ieri: 'yesterday', domani: 'tomorrow', ora: 'now; hour', adesso: 'now', poi: 'then', prima: 'before; first', presto: 'early, soon', tardi: 'late', subito: 'at once', quasi: 'almost', solo: 'only; alone', proprio: 'really, just; own', davvero: 'really', forse: 'perhaps', insieme: 'together', circa: 'about', intanto: 'meanwhile', avanti: 'forward; come in', indietro: 'back', ecco: 'here is, here are', stanotte: 'tonight, last night', stasera: 'this evening', attualmente: 'at present', improvvisamente: 'suddenly', separatamente: 'separately', profondamente: 'deeply', allegramente: 'cheerfully', moltissimo: 'very much', bis: 'an encore, a second helping' });
  add('[exclamation]', { ciao: 'hello, goodbye', grazie: 'thank you', prego: 'you are welcome; please do', ah: 'ah', eh: 'eh', ehi: 'hey', beh: 'well', pronto: 'hello (on the phone); ready' });
  add('[adverb]', { invece: 'instead, on the other hand' }); add('[conjunction]', { dunque: 'so, therefore', comunque: 'anyway, however' }); add('[adverb], or [adjective]', { certo: 'certainly, of course; certain' });
  add('greeting', { buongiorno: 'good morning, hello', buonasera: 'good evening', buonanotte: 'good night', arrivederci: 'goodbye' });
  add('[Lei] [command] of {scusare}', { scusi: 'excuse me, sorry (formal)' }); add('[tu] [command] of {scusare}', { scusa: 'excuse me, sorry (to a friend)' });
  add('half', { mezzo: 'half; middle', mezza: 'half', "mezz'": 'half' });
  add('number', { "vent'": 'twenty', "trent'": 'thirty', "cinquant'": 'fifty', "ottant'": 'eighty', milioni: 'millions', milione: 'million', migliaia: 'thousands' });
  const nouns = [
    ["favore", "m", "favour"], ["ragione", "f", "reason; (avere ragione) to be right"], ["centro", "m", "centre"], ["volta", "f", "time, occasion"], ["quarto", "m", "quarter"], ["lettera", "f", "letter"],
    ["verità", "f", "truth"], ["scaffale", "m", "shelf"], ["palestra", "f", "gym"], ["destra", "f", "right (side)"], ["sinistra", "f", "left (side)"], ["messaggio", "m", "message"],
    ["momento", "m", "moment"], ["scarpa", "f", "shoe"], ["vacanza", "f", "holiday"], ["accordo", "m", "agreement; (d'accordo) agreed"], ["guerriero", "m", "warrior"], ["dottore", "m", "doctor"],
    ["gnomo", "m", "gnome"], ["bisogno", "m", "need"], ["polizia", "f", "police"], ["giro", "m", "tour, turn"], ["artista", "m", "artist", "artisti"], ["autore", "m", "author"],
    ["ritorno", "m", "return"], ["binario", "m", "platform"], ["signora", "f", "lady, Mrs"], ["signore", "m", "gentleman, Mr"], ["signor", "m", "Mr", "signori"], ["fondo", "m", "bottom, end"],
    ["monte", "m", "mountain"], ["cappuccino", "m", "cappuccino"], ["psicologo", "m", "psychologist", "psicologi"], ["pneumatico", "m", "tyre", "pneumatici"], ["xilofono", "m", "xylophone"], ["hotel", "m", "hotel", "hotel"],
    ["vita", "f", "life"], ["direttore", "m", "director, manager"], ["fretta", "f", "hurry"], ["realtà", "f", "reality"], ["lotteria", "f", "lottery"], ["attenzione", "f", "attention"],
    ["ladro", "m", "thief"], ["insegnante", "m", "teacher"], ["cornetto", "m", "croissant"], ["crema", "f", "custard, cream"], ["banco", "m", "counter, desk"], ["carta", "f", "paper; card"],
    ["scontrino", "m", "receipt"], ["noce", "f", "walnut"], ["bagaglio", "m", "luggage"], ["taxi", "m", "taxi", "taxi"], ["fine", "f", "end"], ["gnocco", "m", "gnocchi (small dumplings)"],
    ["pasto", "m", "meal"], ["campo", "m", "field"], ["dottoressa", "f", "doctor"], ["controllo", "m", "check"], ["appuntamento", "m", "appointment"], ["inizio", "m", "beginning"],
    ["pagina", "f", "page"], ["miele", "m", "honey"], ["gente", "f", "people"], ["nipote", "m", "grandchild; nephew, niece"], ["spettacolo", "m", "show"], ["spaghetti", "m", "spaghetti", ""],
    ["espresso", "m", "espresso"], ["tazza", "f", "cup"], ["parete", "f", "wall"], ["turista", "m", "tourist", "turisti"], ["turista", "f", "tourist", "turiste"], ["repubblica", "f", "republic"],
    ["mezzanotte", "f", "midnight"], ["test", "m", "test", "test"], ["odore", "m", "smell"], ["parola", "f", "word"], ["cosa", "f", "thing"], ["radio", "f", "radio", "radio"],
    ["argomento", "m", "topic, subject"], ["lite", "f", "quarrel"], ["moda", "f", "fashion"], ["parente", "m", "relative"], ["stoffa", "f", "fabric"], ["automobile", "f", "car"],
    ["latino", "m", "Latin"], ["motivo", "m", "reason"], ["collega", "m", "colleague", "colleghi"], ["scrittrice", "f", "writer"], ["scrittore", "m", "writer"], ["attore", "m", "actor"],
    ["premio", "m", "prize", "premi"], ["compito", "m", "task, homework"], ["errore", "m", "mistake"], ["figura", "f", "figure; impression"], ["gladiatore", "m", "gladiator"], ["monumento", "m", "monument"],
    ["legno", "m", "wood"], ["pallone", "m", "ball"], ["principe", "m", "prince"], ["regina", "f", "queen"], ["mercante", "m", "merchant"], ["marmellata", "f", "jam"],
    ["piacere", "m", "pleasure"], ["password", "f", "password", "password"], ["serata", "f", "evening"], ["posto", "m", "place, seat"], ["fronte", "f", "forehead; (di fronte) opposite"], ["angolo", "m", "corner"],
    ["trattoria", "f", "trattoria"], ["vongola", "f", "clam"], ["raviolo", "m", "ravioli"], ["salvia", "f", "sage"], ["bistecca", "f", "steak"], ["tiramisù", "m", "tiramisù"],
    ["cucchiaino", "m", "teaspoon"], ["contorno", "m", "side dish"], ["servizio", "m", "service"], ["penicillina", "f", "penicillin"], ["sciroppo", "m", "syrup"], ["camerino", "m", "fitting room"],
    ["occhiata", "f", "look, glance"], ["colore", "m", "colour"], ["pacchetto", "m", "packet, parcel"], ["attimo", "m", "moment"], ["passo", "m", "step"], ["linea", "f", "line"],
    ["strappo", "m", "tear"], ["finale", "m", "ending"], ["finale", "f", "final"], ["lupo", "m", "wolf"], ["torto", "m", "wrong"], ["pena", "f", "trouble; (vale la pena) it is worth it"],
    ["gas", "m", "gas", "gas"], ["mobile", "m", "piece of furniture"], ["corridoio", "m", "corridor"], ["firma", "f", "signature"], ["contratto", "m", "contract"], ["carrozza", "f", "carriage"],
    ["finestrino", "m", "window (of a train or car)"], ["tasca", "f", "pocket"], ["cerniera", "f", "zip"], ["maglione", "m", "sweater"], ["occhiali", "m", "glasses", ""], ["identità", "f", "identity"],
    ["oggetto", "m", "object"], ["denuncia", "f", "report (to the police)"], ["sedile", "m", "seat"], ["sollievo", "m", "relief"], ["volo", "m", "flight"], ["salita", "f", "climb"],
    ["matrimonio", "m", "wedding"], ["terrazza", "f", "terrace"], ["est", "m", "east", "est"], ["meraviglia", "f", "wonder"], ["amicizia", "f", "friendship"], ["orecchietta", "f", "orecchiette (ear-shaped pasta)"],
    ["gita", "f", "trip"], ["barca", "f", "boat"], ["abbraccio", "m", "hug"], ["visita", "f", "visit; examination"], ["calma", "f", "calm"], ["segreteria", "f", "answering machine; office"],
    ["tesoro", "m", "darling; treasure"], ["lasagna", "f", "lasagne"], ["bacio", "m", "kiss"], ["palazzo", "m", "building, palace"], ["tonno", "m", "tuna"], ["ingresso", "m", "entrance"],
    ["cantina", "f", "cellar"], ["cesto", "m", "basket"], ["veterinario", "m", "vet"], ["calendario", "m", "calendar"], ["farina", "f", "flour"], ["mistero", "m", "mystery"],
    ["impasto", "m", "dough, mixture"], ["traffico", "m", "traffic"], ["questione", "f", "matter, question"], ["benzina", "f", "petrol"], ["assicurazione", "f", "insurance"], ["parcheggio", "m", "parking"],
    ["tram", "m", "tram", "tram"], ["comodità", "f", "convenience"], ["ascoltatore", "m", "listener"], ["alternativa", "f", "alternative"], ["pista", "f", "track; (pista ciclabile) cycle lane"], ["cliente", "m", "customer"],
    ["tavolino", "m", "small table"], ["golfo", "m", "gulf, bay"], ["forma", "f", "shape"], ["pino", "m", "pine"], ["tronco", "m", "trunk"], ["ramo", "m", "branch"],
    ["studioso", "m", "scholar"], ["fumo", "m", "smoke, fumes"], ["amore", "m", "love"], ["coraggio", "m", "courage"], ["profondità", "f", "depth"], ["autorità", "f", "authority"],
    ["superficie", "f", "surface", "superfici"], ["carabiniere", "m", "carabiniere (police officer)"], ["restauro", "m", "restoration"], ["argento", "m", "silver"], ["labbro", "m", "lip"], ["coda", "f", "tail; queue"],
    ["sala", "f", "room, hall"], ["certezza", "f", "certainty"], ["tempesta", "f", "storm"], ["silenzio", "m", "silence"], ["pubblico", "m", "public, audience"], ["freccia", "f", "arrow"],
    ["vongole", "f", "clams", ""], ["persona", "f", "person"], ["zucchero", "m", "sugar"], ["clima", "m", "climate", "climi"], ["spazio", "m", "space"], ["cristo", "m", "Christ", ""]
  ];
  nouns.push(['parte', 'f', 'part'], ['riunione', 'f', 'meeting'], ['mail', 'f', 'e-mail', 'mail'], ['wi-fi', 'm', 'wi-fi', 'wi-fi'], ['peccato', 'm', 'pity, shame'], ['dottor', 'm', 'Dr', 'dottori'], ['labbra', 'f', 'lips', 'labbra']);
  const adjectives = [
    ["primo", "first"], ["secondo", "second"], ["terzo", "third"], ["quarto", "fourth"], ["quinto", "fifth"], ["sesto", "sixth"],
    ["settimo", "seventh"], ["ottavo", "eighth"], ["nono", "ninth"], ["decimo", "tenth"], ["undicesimo", "eleventh"], ["dodicesimo", "twelfth"],
    ["tredicesimo", "thirteenth"], ["ventesimo", "twentieth"], ["ventunesimo", "twenty-first"], ["centesimo", "hundredth"], ["ultimo", "last"], ["prossimo", "next"],
    ["passato", "past, last"], ["vero", "true"], ["solito", "usual"], ["famoso", "famous"], ["straniero", "foreign"], ["perfetto", "perfect"],
    ["freddo", "cold"], ["elegante", "elegant"], ["malato", "ill"], ["allergico", "allergic"], ["possibile", "possible"], ["impossibile", "impossible"],
    ["costoso", "expensive"], ["educato", "polite"], ["sicuro", "sure, safe"], ["attento", "careful, attentive"], ["contento", "glad, pleased"], ["chiaro", "clear; light"],
    ["tranquillo", "calm, quiet"], ["arrabbiato", "angry"], ["corretto", "correct"], ["regionale", "regional"], ["libero", "free"], ["leggero", "light"],
    ["grave", "serious"], ["duro", "hard"], ["storico", "historic"], ["affamato", "hungry"], ["popolare", "popular"], ["timido", "shy"],
    ["giapponese", "Japanese"], ["strano", "strange"], ["bravo", "good, clever"], ["solo", "alone"], ["paziente", "patient"], ["maggiore", "older; greater"],
    ["maggior", "greater"], ["minore", "younger; lesser"], ["comprensivo", "understanding"], ["fotografico", "photographic"], ["ragionevole", "sensible"], ["morbido", "soft"],
    ["sensibile", "sensitive"], ["noioso", "boring"], ["pieno", "full"], ["onesto", "honest"], ["ovvio", "obvious"], ["nervoso", "nervous"],
    ["puntuale", "punctual"], ["recente", "recent"], ["antico", "ancient"], ["fortunato", "lucky"], ["vuoto", "empty"], ["frizzante", "sparkling"],
    ["naturale", "natural; still (water)"], ["matrimoniale", "double (room)"], ["giusto", "right, fair"], ["condizionato", "conditioned"], ["caldo", "hot, warm"], ["diretto", "direct"],
    ["speciale", "special"], ["pronto", "ready"], ["vegetariano", "vegetarian"], ["secco", "dry"], ["grasso", "fat, rich"], ["stretto", "tight, narrow"],
    ["comodo", "comfortable"], ["sbagliato", "wrong"], ["pesante", "heavy"], ["muscolare", "muscular"], ["breve", "short"], ["stupendo", "wonderful"],
    ["convinto", "convinced"], ["luminoso", "bright"], ["rumoroso", "noisy"], ["arredato", "furnished"], ["scuro", "dark"], ["romano", "Roman"],
    ["unico", "only, unique"], ["preoccupato", "worried"], ["povero", "poor"], ["puro", "pure"], ["minuto", "tiny"], ["mobile", "moving"],
    ["ciclabile", "for bicycles"], ["comprensibile", "understandable"], ["audace", "bold"], ["terrorizzato", "terrified"], ["agitato", "upset, restless"], ["intatto", "intact"],
    ["immerso", "submerged"], ["straordinario", "extraordinary"], ["pubblico", "public"], ["greco", "Greek"], ["intero", "whole"], ["gran", "great"],
    ["divino", "divine"], ["compreso", "included"], ["interessato", "interested"], ["legato", "tied"]
  ];
  adjectives.push(["azzurro", "light blue"], ["brutto", "ugly"], ["corto", "short"], ["deluso", "disappointed"], ["fisico", "physical"], ["climatico", "of the climate"], ["scolastico", "of the school"], ["geloso", "jealous"], ["generoso", "generous"], ["imbarazzato", "embarrassed"], ["lento", "slow"], ["orgoglioso", "proud"], ["pericoloso", "dangerous"], ["salato", "salty"], ["sano", "healthy"], ["spaventato", "frightened"], ["sporco", "dirty"], ["testardo", "stubborn"]);
  nouns.push(["causa", "f", "cause; (a causa di) because of"], ["credito", "m", "credit"], ["esempio", "m", "example", "esempi"], ["compagno", "m", "companion"], ["cambiamento", "m", "change"], ["educazione", "f", "education"], ["succo", "m", "juice"], ["voglia", "f", "wish; (avere voglia di) to feel like"]);
  const verbs = {
    "prenotare": "to book", "iniziare": "to begin", "visitare": "to visit", "mettere": "to put",
    "raccomandare": "to recommend", "preparare": "to prepare", "sposare": "to marry", "sposarsi": "to get married",
    "dubitare": "to doubt", "funzionare": "to work, function", "attraversare": "to cross", "ordinare": "to order",
    "passare": "to pass; to spend (time)", "richiamare": "to call back", "promettere": "to promise", "squillare": "to ring",
    "smettere": "to stop", "disturbare": "to disturb", "preoccupare": "to worry", "preoccuparsi": "to worry",
    "salutare": "to greet", "divertire": "to amuse", "fumare": "to smoke", "fingere": "to pretend",
    "restituire": "to give back", "pretendere": "to demand, expect", "piangere": "to weep", "insegnare": "to teach",
    "suonare": "to play (an instrument); to ring", "invitare": "to invite", "ammirare": "to admire", "pigliare": "to catch",
    "temere": "to fear", "desiderare": "to wish", "continuare": "to continue", "superare": "to pass, overcome",
    "punire": "to punish", "arrestare": "to arrest", "organizzare": "to organise", "costruire": "to build",
    "distruggere": "to destroy", "inaugurare": "to inaugurate", "conservare": "to keep, preserve", "proteggere": "to protect",
    "restaurare": "to restore", "risolvere": "to solve", "rimproverare": "to tell off", "dipingere": "to paint",
    "cancellare": "to cancel, rub out", "rispettare": "to respect", "presentare": "to present, introduce", "figurarsi": "to imagine; (si figuri) not at all",
    "piovere": "to rain", "scottare": "to burn", "riportare": "to bring back", "accomodarsi": "to make oneself comfortable, sit down",
    "succedere": "to happen", "spostare": "to move", "piegare": "to bend", "guarire": "to recover, get well",
    "dipendere": "to depend", "mancare": "to be missing", "trasferire": "to move", "trasferirsi": "to move (house)",
    "distare": "to be distant", "descrivere": "to describe", "ringraziare": "to thank", "consegnare": "to hand over, deliver",
    "rubare": "to steal", "smarrire": "to lose", "avvisare": "to inform", "scambiare": "to exchange",
    "regalare": "to give (as a present)", "servire": "to serve; to be needed", "compiere": "to complete; (compiere anni) to have a birthday", "bisognare": "to be necessary",
    "svuotare": "to empty", "annotare": "to note down", "ridere": "to laugh", "muovere": "to move",
    "negare": "to deny", "perdere": "to lose", "comandare": "to command", "indicare": "to point to, show",
    "accompagnare": "to accompany", "avvicinarsi": "to approach", "avvicinare": "to bring near", "sbarcare": "to land",
    "tranquillizzare": "to calm", "cenare": "to have dinner", "pranzare": "to have lunch", "tremare": "to shake",
    "soffocare": "to suffocate", "spuntare": "to stick out", "toccare": "to touch", "durare": "to last",
    "controllare": "to check", "affondare": "to sink", "rovinare": "to ruin", "rivedere": "to see again",
    "rientrare": "to come back", "dispiacere": "to be sorry; to displease", "piacere": "to please; (mi piace) I like", "accorgersi": "to notice",
    "riuscire": "to manage, succeed", "arredare": "to furnish", "servirsi": "to help oneself", "lavorare": "to work",
    "usare": "to use", "cuocere": "to cook", "comprendere": "to understand; to include", "coprire": "to cover",
    "mostrare": "to show", "girare": "to turn", "scoprire": "to discover", "consigliare": "to advise",
    "giocare": "to play", "affittare": "to rent", "respirare": "to breathe", "riposarsi": "to rest",
    "riposare": "to rest", "cominciare": "to begin"
  };
  Object.assign(verbs, { nevicare: 'to snow', restare: 'to stay', sedere: 'to sit', vestire: 'to dress', importare: 'to matter; to import' });
  const forms = [
    ["piace", "piacere", "pres", 2], ["piacciono", "piacere", "pres", 5], ["piaciuto", "piacere", "ptc", "g"], ["piacerà", "piacere", "fut", 2], ["piacerebbe", "piacere", "cond", 2], ["dispiace", "dispiacere", "pres", 2],
    ["vedono", "vedere", "pres", 5], ["vede", "vedere", "pres", 2], ["vedete", "vedere", "pres", 4], ["vediamo", "vedere", "pres", 3], ["vedesse", "vedere", "ci", 2], ["mette", "mettere", "pres", 2],
    ["messo", "mettere", "ptc", "g"], ["accorto", "accorgersi", "ptc", "g"], ["promesso", "promettere", "ptc", "g"], ["smesso", "smettere", "ptc", "g"], ["smetti", "smettere", "imp", 1], ["smetti", "smettere", "pres", 1],
    ["piova", "piovere", "cj", 2], ["piove", "piovere", "pres", 2], ["compreso", "comprendere", "ptc", "g"], ["costruito", "costruire", "ptc", "g"], ["distrutto", "distruggere", "ptc", "g"], ["riesco", "riuscire", "pres", 0],
    ["riesce", "riuscire", "pres", 2], ["finito", "finire", "ptc", "g"], ["finge", "fingere", "pres", 2], ["restituisco", "restituire", "pres", 0], ["restituisca", "restituire", "cj", 0], ["restituisca", "restituire", "cj", 2],
    ["restituisca", "restituire", "cj", 1], ["pretende", "pretendere", "pres", 2], ["piange", "piangere", "pres", 2], ["temo", "temere", "pres", 0], ["temono", "temere", "pres", 5], ["punito", "punire", "ptc", "g"],
    ["protetto", "proteggere", "ptc", "g"], ["risolto", "risolvere", "ptc", "g"], ["dipinto", "dipingere", "ptc", "g"], ["succede", "succedere", "pres", 2], ["servito", "servire", "ptc", "g"], ["serve", "servire", "pres", 2],
    ["guarisca", "guarire", "imp", 2], ["guarisca", "guarire", "cj", 2], ["dipende", "dipendere", "pres", 2], ["smarrito", "smarrire", "ptc", "g"], ["compie", "compiere", "pres", 2], ["riderebbe", "ridere", "cond", 2],
    ["chiederebbe", "chiedere", "cond", 2], ["muove", "muovere", "pres", 2], ["perderebbero", "perdere", "cond", 5], ["bisognerebbe", "bisognare", "cond", 2], ["figuri", "figurarsi", "imp", 2], ["cotto", "cuocere", "ptc", "g"],
    ["siedo", "sedere", "pres", 0], ["compiuto", "compiere", "ptc", "g"], ["coperto", "coprire", "ptc", "g"], ["scoperto", "scoprire", "ptc", "g"], ["accomodi", "accomodarsi", "imp", 2], ["diverte", "divertire", "pres", 2],
    ["preoccupi", "preoccuparsi", "imp", 2], ["resti", "restare", "cj", 2], ["esca", "uscire", "cj", 2]
  ];
  'credere creduto salire salito ripetere ripetuto spedire spedito divertire divertito sedere seduto scendere sceso riuscire riuscito restituire restituito crescere cresciuto succedere successo trasferire trasferito raggiungere raggiunto pretendere preteso temere temuto piovere piovuto guarire guarito dipendere dipeso descrivere descritto muovere mosso rivedere rivisto dispiacere dispiaciuto'.split(' ').forEach((w, i, l) => { if (i % 2) forms.push([w, l[i - 1], 'ptc', 'g']); });   // participles that no table has
  forms.push(['vesto', 'vestire', 'pres', 0], ['accorge', 'accorgersi', 'pres', 2], ['crescono', 'crescere', 'pres', 5], ['decide', 'decidere', 'pres', 2], ['importa', 'importare', 'pres', 2], ['ride', 'ridere', 'pres', 2], ['ridono', 'ridere', 'pres', 5], ['vince', 'vincere', 'pres', 2], ['raggiungo', 'raggiungere', 'pres', 0], ['trasferisco', 'trasferire', 'pres', 0], ['ricevo', 'ricevere', 'pres', 0], ['proteggiamo', 'proteggere', 'pres', 3]);
  forms.push(['nevica', 'nevicare', 'pres', 2], ['aver', 'avere', 'inf', null], ['pulito', 'pulire', 'ptc', 'g'], ['divertiamo', 'divertire', 'pres', 3]);
  add('[adjective], a form of {bello}', { bel: 'beautiful', "bell'": 'beautiful', bei: 'beautiful', begli: 'beautiful' }); add('short for {buono}', { buon: 'good' });
  return { small, nouns, adjectives, verbs, forms, essere: ['rientrare', 'piacere', 'dispiacere', 'succedere', 'durare', 'trasferirsi', 'accorgersi', 'sposarsi', 'dipendere', 'mancare', 'bastare', 'costare', 'sembrare', 'riuscire', 'guarire', 'tornare', 'ritornare', 'scendere', 'salire', 'crescere', 'morire', 'nascere', 'partire', 'arrivare', 'entrare', 'uscire', 'andare', 'venire', 'restare', 'rimanere', 'diventare', 'cadere', 'stare', 'essere'], either: ['ora', 'secondo', 'solo'], swap: {} };
})();
