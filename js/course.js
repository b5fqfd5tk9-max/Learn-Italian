/* The course: four stages, the topics in each, and the short steps in each topic.
   step: k key, t title, s sections of the notes to show, f focus keys (one or more), m model sentences to show (by index),
   only: restrict question ids, id: also draw 'identify' questions whose id matches. */
const COURSE = [
  { n: 1, t: 'The basics', d: 'Sentences in the present, with articles, nouns, possessives and numbers.', topics: ['present', 'articles', 'nouns', 'possdem', 'numbers'] },
  { n: 2, t: 'Talking about the past', d: 'Pronouns first, then the two main past tenses and when to use each.', topics: ['pronouns', 'pp', 'impf', 'tenses'] },
  { n: 3, t: 'Everyday constructions', d: 'Negatives, comparisons, si, imperatives and the words that trip people up.', topics: ['neg', 'comp', 'si', 'imper', 'confused'] },
  { n: 4, t: 'Longer sentences', d: 'Relative clauses, the subjunctive, conditional sentences, the passive and the verbs of written stories.', topics: ['rel', 'subj', 'subjuse', 'cond', 'passive', 'irr'] }
];
const STEPS = {
  present: [
    { k: 'a', t: 'Regular verbs', s: [0, 1, 2], f: ['regular'] },
    { k: 'b', t: 'Irregular verbs', s: [3], f: ['irregular'] }],
  articles: [
    { k: 'a', t: 'The, a and an', s: [0, 1], f: ['articles'] },
    { k: 'b', t: 'Del, nello, sulla: contracted forms', s: [2], f: ['contractions'] },
    { k: 'c', t: 'Choosing the preposition', s: [3], f: ['sentences', 'phrases'] }],
  nouns: [
    { k: 'a', t: 'Gender and plurals', s: [0, 1, 2, 3, 4], f: ['pl'], id: /^gn:/ },
    { k: 'b', t: 'Adjectives that agree', s: [5], f: ['ag'] }],
  possdem: [
    { k: 'a', t: 'My, your, their', s: [0, 1], f: ['poss'] },
    { k: 'b', t: 'This: questo', s: [2], f: ['qz'], only: /^qs:/ },
    { k: 'c', t: 'That and beautiful: quello, bello', s: [3], f: ['qb', 'qz'], only: /^(qb|pr):/ }],
  numbers: [
    { k: 'a', t: 'Numbers', s: [0], f: ['nm'] },
    { k: 'b', t: 'Ordinals, days and dates', s: [1, 2], f: ['dt', 'or'] },
    { k: 'c', t: 'Telling the time', s: [3], f: ['tm'], xf: ['t24'] }],
  pronouns: [
    { k: 'a', t: 'The forms, and direct or indirect', s: [0, 1], f: ['fm'], only: /^ob:/ },
    { k: 'b', t: 'Pronouns in the sentence', s: [2, 3, 5], f: ['sn'] },
    { k: 'c', t: 'Two together: me lo, glielo', s: [4], f: ['fm'], only: /^cb:/ }],
  pp: [
    { k: 'a', t: 'Past participles', s: [0, 1, 2], f: ['pt'] },
    { k: 'b', t: 'With avere', s: [3], f: ['a'], id: /^aux:/ },
    { k: 'c', t: 'With essere, and agreement', s: [3, 4], f: ['e'], id: /^agr:/ },
    { k: 'd', t: 'Reflexive verbs and word order', s: [4, 5], f: ['r'] }],
  impf: [
    { k: 'a', t: 'The imperfect', s: [0, 4], f: ['i'] },
    { k: 'b', t: 'The future', s: [1, 2], f: ['f'] },
    { k: 'c', t: 'The conditional', s: [3, 2], f: ['c'] }],
  tenses: [
    { k: 'a', t: 'Passato prossimo or imperfetto?', s: [0], f: ['pi'] },
    { k: 'b', t: 'How long and how long ago: da, per, fa', s: [1], f: ['da'] },
    { k: 'c', t: 'Using the future', s: [2], f: ['fut'] },
    { k: 'd', t: 'Doing it now: stare + gerund', s: [3], f: ['prog'] }],
  neg: [
    { k: 'a', t: 'Never, nothing, nobody', s: [0], f: ['nm'] },
    { k: 'b', t: 'Where the pronouns go', s: [1], f: ['ng'], id: /^w/ }],
  comp: [
    { k: 'a', t: 'Than: di or che', s: [0], f: ['dc'] },
    { k: 'b', t: 'As much as, and the most', s: [1, 2], f: ['eq', 'su'] },
    { k: 'c', t: 'Very: -issimo, and irregular forms', s: [3, 4], f: ['as', 'ir'] }],
  si: [
    { k: 'a', t: 'Reflexive verbs', s: [0], f: ['rf', 'rc'] },
    { k: 'b', t: 'One does, it is done: si', s: [1, 2], f: ['im', 'ic'], id: /^k/ }],
  imper: [
    { k: 'a', t: 'Imperatives', s: [0, 2], f: ['pos'] },
    { k: 'b', t: 'Do not!', s: [1], f: ['neg'] },
    { k: 'c', t: 'Imperatives with pronouns', s: [3], f: ['pron'] }],
  confused: [
    { k: 'a', t: 'Conoscere or sapere', s: [0], f: ['cs'] },
    { k: 'b', t: 'Stare or essere', s: [1], f: ['se'] },
    { k: 'c', t: 'False friends', s: [2], f: ['ff'], id: /^w/ },
    { k: 'd', t: 'Small words', s: [3], f: ['ad'] }],
  rel: [
    { k: 'a', t: 'Che or cui', s: [0], f: ['ch'] },
    { k: 'b', t: 'Whose: il cui', s: [1], f: ['cu'] },
    { k: 'c', t: 'What and those who', s: [2, 3], f: ['qc', 'iq'] }],
  subj: [
    { k: 'a', t: 'The present subjunctive', s: [0, 1], f: ['pres'] },
    { k: 'b', t: 'The imperfect subjunctive', s: [2, 3], f: ['imp'] }],
  subjuse: [
    { k: 'a', t: 'After opinion, doubt and desire', s: [0], f: ['op', 'ds'] },
    { k: 'b', t: 'When not to use it', s: [1], f: ['no', 'inf'] },
    { k: 'c', t: 'Which tense?', s: [2], f: ['tm', 'pt'] },
    { k: 'd', t: 'After benché, purché, prima che', s: [0], f: ['cj'], ext: true }],
  cond: [
    { k: 'a', t: 'Real conditions', s: [0], f: ['t1'], id: /^k/ },
    { k: 'b', t: 'Imagined conditions', s: [0, 1], f: ['t2'] },
    { k: 'c', t: 'What might have been', s: [0, 1], f: ['pf', 't3'], ext: true }],
  passive: [
    { k: 'a', t: 'Essere and the agent', s: [0], f: ['es', 'ag'] },
    { k: 'b', t: 'Venire and andare', s: [1, 2], f: ['vn'] },
    { k: 'c', t: 'Compound tenses, and alternatives', s: [0, 3], f: ['ct'], id: /^w/ }],
  irr: [
    { k: 'a', t: 'Principal parts', s: [0, 2], f: ['pp', 'pres'] },
    { k: 'b', t: 'The passato remoto', s: [1], f: ['rem'], id: /^ir:/ }]
};
/* The questions on the rule itself (`understand` in the topic file, by row) that belong to each step: asked when the learner comes back to it. */
const RULE_QS = {
  'present.a': [0, 1, 2, 3, 4], 'present.b': [5], 'articles.a': [0, 1, 2], 'articles.b': [3, 4], 'articles.c': [5], 'nouns.a': [0, 1, 2, 3, 4], 'nouns.b': [5],
  'possdem.a': [0, 1, 2, 3], 'possdem.b': [6], 'possdem.c': [4, 5], 'numbers.a': [0, 1, 2], 'numbers.b': [3, 4], 'numbers.c': [5],
  'pronouns.a': [0], 'pronouns.b': [1, 2, 3, 6], 'pronouns.c': [4, 5], 'pp.a': [4, 5], 'pp.b': [2], 'pp.c': [0, 1], 'pp.d': [3],
  'impf.a': [0, 1], 'impf.b': [2, 3], 'impf.c': [4], 'tenses.a': [0, 1, 2], 'tenses.b': [3, 4], 'tenses.c': [5], 'tenses.d': [6],
  'neg.a': [0, 1, 2, 3], 'neg.b': [4, 5], 'comp.a': [0, 1, 2], 'comp.b': [3], 'comp.c': [4, 5], 'si.a': [0, 1], 'si.b': [2, 3, 4, 5],
  'imper.a': [0, 1, 3], 'imper.b': [2], 'imper.c': [4, 5], 'confused.a': [0, 1], 'confused.b': [2], 'confused.c': [3, 4], 'confused.d': [5],
  'rel.a': [0, 1, 5], 'rel.b': [2], 'rel.c': [3, 4], 'subj.a': [0, 1, 2], 'subj.b': [3, 4, 5], 'subjuse.a': [0, 1], 'subjuse.b': [2], 'subjuse.c': [3, 4], 'subjuse.d': [5],
  'cond.a': [2], 'cond.b': [0, 4, 5], 'cond.c': [1, 3], 'passive.a': [3, 5], 'passive.b': [1, 2], 'passive.c': [0, 4], 'irr.a': [6], 'irr.b': [0, 1, 2, 3, 4, 5]
};
const TOPIC_ORDER = COURSE.flatMap(l => l.topics);
const STEP_ORDER = TOPIC_ORDER.flatMap(t => STEPS[t].map(s => t + '.' + s.k));
const stepOf = key => { const [t, k] = key.split('.'); return STEPS[t].find(s => s.k === k); };
