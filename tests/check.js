/* Needs Playwright. The four parts do not depend on each other, so run them side by side:
   node tests/check.js content & node tests/check.js walk & node tests/check.js layout & node tests/check.js sync & wait
   With no part named, all four run in turn. A folder as the second argument collects screenshots. */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.mp3': 'audio/mpeg' };
const PART = process.argv[2] || 'all', SHOTS = process.argv[3], doing = x => PART === 'all' || PART === x;
let fails = 0, release = 0; const ok = (c, m) => { if (!c) { fails++; console.log('FAIL', m); } else console.log('ok  ', m); };
(async () => {
  const srv = http.createServer((q, r) => { let f = decodeURIComponent(q.url.split('?')[0]); if (f === '/') f = '/index.html'; const p = path.join(ROOT, f); if (f === '/sw.js' && release) { r.writeHead(200, { 'Content-Type': 'text/javascript' }); return r.end(fs.readFileSync(p, 'utf8').replace(/VERSION = '[^']+'/, "VERSION = 'italiano-t" + release + "'")); } if (!p.startsWith(ROOT) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'text/plain' }); fs.createReadStream(p).pipe(r); }).listen(0);
  const base = 'http://localhost:' + srv.address().port + '/';
  const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8'), idx = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const list = JSON.parse(sw.match(/FILES = (\[[\s\S]*?\])/)[1]);
  ok([...idx.matchAll(/(?:src|href)="([^"]+)"/g)].every(m => list.includes(m[1])), 'every file the page uses is in the offline list');
  ok(list.every(f => f === './' || fs.existsSync(path.join(ROOT, f))), 'every file in the offline list exists');
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=user-gesture-required'] }), errs = [];
  const open = async o => { const c = await b.newContext(Object.assign({ viewport: { width: 390, height: 844 }, hasTouch: true }, o)); const p = await c.newPage(); p.setDefaultTimeout(10000); p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); await p.goto(base); await p.waitForFunction('window.Italiano'); return p; };
  let p = await open();
  const shot = async n => { if (SHOTS) await p.screenshot({ path: path.join(SHOTS, n + '.png') }); };

  if (doing('content')) {
  const bad = await p.evaluate(() => {
    const out = [], X = window.Italiano;
    STEP_ORDER.forEach(k => {
      const t = k.split('.')[0], T = QE.topic(t), ids = new Set();
      for (let i = 0; i < 4; i++) X.stepIds(k, 12).concat(X.stepIds(k, 12, true)).forEach(q => ids.add(q));
      const st = stepOf(k), extra = X.stepChoiceIds(k, 12); if (ids.size + extra.length < 7) out.push(k + ' has only ' + (ids.size + extra.length) + ' questions');
      if (st.id && !extra.length) out.push(k + ' identify filter finds nothing');
      st.s.forEach(i => { if (!TOPICS[t].sections[i]) out.push(k + ' section ' + i); });
      [...ids, ...extra].forEach(q => { const it = T.make(q); if (!it) return out.push(k + ' cannot rebuild ' + q); if (!it.prompt || !it.answers.length || it.answers.some(a => !a || /undefined|\bnull\b|NaN/.test(a)) || /undefined|NaN/.test(it.prompt + it.explain)) out.push('bad item ' + t + ' ' + q);
        const o = it.choices || (it.opts && it.opts()); if (o && !o.some(x => it.answers.map(QE.norm).includes(QE.norm(x)))) out.push('no right option ' + t + ' ' + q); if (o && new Set(o).size < 2) out.push('too few options ' + t + ' ' + q); });
    });
    TOPIC_ORDER.forEach(t => { const T = QE.topic(t); if (!(T.models.length && T.writing.length && T.reading && T.understand.length)) out.push(t + ' is missing a part'); });
    const v = X.vocab(); if (Object.keys(v.by).length !== v.ENTRIES.length) out.push('word keys clash'); if (v.order.length !== v.ENTRIES.length) out.push('word order');
    SITUATIONS.forEach(s => { if (!TOPICS[s.pair]) out.push(s.id + ' pair'); s.lines.forEach(l => { if (l[0] === 'Tu' && !l[3]) out.push(s.id + ' cue: ' + l[1]); }); if (s.phrases.length !== 10) out.push(s.id + ' phrases'); s.questions.forEach(q => { if (q[2].length !== 3 || q[2].includes(q[1])) out.push(s.id + ' question'); }); });
    document.querySelectorAll('x'); return out;
  });
  ok(!bad.length, 'every step, word and conversation is complete ' + bad.slice(0, 12).join(' | '));
  const quiet = await p.evaluate(() => {
    const out = [], need = t => { if (!Speech.file(t)) out.push(t); };
    SITUATIONS.forEach(s => { s.lines.forEach(l => { need(l[1]); const v = Speech.voiceOf(l[0]); if (Speech.file(l[1]) && !Speech.file(l[1], v).startsWith('audio/' + v + '/')) out.push('wrong voice: ' + l[1]); }); s.phrases.forEach(x => need(x[0])); });
    STORIES.forEach(s => s.lines.forEach(l => { need(l[1]); const v = l[0] ? Speech.voiceOf(l[0]) : s.v; if (Speech.file(l[1]) && !Speech.file(l[1], v).startsWith('audio/' + v + '/')) out.push('wrong voice: ' + l[1]); }));
    TOPIC_ORDER.forEach(t => { const T = QE.topic(t); T.models.forEach(m => need(m[0])); T.reading.lines.forEach(l => need(l[1])); T.writing.forEach(w => need(w[1][0])); });
    Italiano.vocab().ENTRIES.forEach(e => need(Italiano.vocab().sayText(e))); return out; });
  const WAITING = 335;   // lines added in version 20, read by the device's voice until they are recorded: set this to 0 afterwards
  ok(quiet.length <= WAITING, 'every word, line and example has its recording, but for ' + quiet.length + ' still to be made ' + (quiet.length > WAITING ? quiet.slice(0, 8).join(' | ') : ''));
  const files = await p.evaluate(() => Speech.files()), gone = files.filter(f => !fs.existsSync(path.join(ROOT, f)) || fs.statSync(path.join(ROOT, f)).size < 2000); ok(files.length > 1000 && !gone.length, files.length + ' recordings are all there ' + gone.slice(0, 5));
  const dash = fs.readdirSync(path.join(ROOT, 'content/topics')).map(f => 'content/topics/' + f).concat(['content/vocab.js', 'content/situations.js', 'js/app.js', 'js/why.js']).filter(f => /[\u2013\u2014]/.test(fs.readFileSync(path.join(ROOT, f), 'utf8')));
  ok(!dash.length, 'no long dashes ' + dash);

  /* what a wrong answer was. Braces and square brackets are the two marks for the coloured words. */
  const notes = [['present', 'mk:partire:2', 'parto', '{parto} is the [io] form, not the [lui / lei] form.'], ['pp', 'mk:partire:1:f', 'hai partito', 'You used [avere], but {partire} takes [essere] here.'], ['pp', 'mk:partire:1:f', 'sei partito', '{partito} is [masculine], not [feminine].'],
    ['pp', 'mk:prendere:0:-', 'ho prenduto', 'The past participle is irregular: {preso}, not {prenduto}.'], ['pp', 'mk:fermarsi:3:f', 'siamo fermate', 'The reflexive pronoun {ci} is missing.'], ['impf', 'mk:f:preferire:2', 'preferirebbe', '{preferirebbe} is the [conditional], not the [future].'],
    ['subj', 'sp:dire:5', 'dica', '{dica} is the [io, tu or lui / lei] form, not the [loro] form.'], ['imper', 'in:andare:v', 'non andiamo', '{andiamo} is the [noi command], not the [voi command].'], ['irr', 'rm:accendere:2', 'acceso', '{acceso} is the [past participle], not the [loro] form of the [passato remoto].'],
    ['articles', 'art:indef:zia', 'un', '{un} is [masculine], before a vowel or most consonants.'], ['articles', 'con:su:i', 'sugli', '{sugli} is {su} + {gli}, not {su} + {i}.'], ['nouns', 'ag:spagnolo:lezione:p', 'spagnola', '{spagnola} is [singular], not [plural].'], ['nouns', 'pl:faccia', 'faccia', '{faccia} is still the [singular].'],
    ['possdem', 'ph:3:cane:s', 'il tuo cane', '{tuo} means [your (tu)], not [our].'], ['possdem', 'ph:3:cane:s', 'nostro cane', 'The article {il} is missing.'], ['numbers', 'nm:99', 'ottantanove', '{ottantanove} is [89].'], ['pronouns', 'cb:ti:ne', 'ne ti', 'The other way round: the [indirect] pronoun comes first.'],
    ['present', 'mk:partire:2', 'parla', '{parla} is from {parlare}, not {partire}.'], ['present', 'mk:partire:2', 'xyz', ''], ['present', 'mk:partire:2', 'partte', 'Nearly: one letter is different.'], ['impf', 'mk:f:preferire:2', 'preferira', 'The letters are right: check the [accent].']];
  const notesBad = await p.evaluate(l => l.map(([t, id, g, w]) => { const n = Why.note(t, QE.topic(t).make(id), g, true); return n === w ? '' : id + ' ' + g + ': ' + n; }).filter(Boolean), notes); ok(!notesBad.length, notes.length + ' notes on wrong answers read as they should ' + notesBad.join(' | '));
  const words = await p.evaluate(l => l.map(([d, w, g, want]) => { const v = Italiano.vocab(), e = v.ENTRIES.find(x => x.it === w), n = Why.note('', v.makeItem(d + ':' + e.i), g, true); return n === want ? '' : w + ' ' + g + ': ' + n; }).filter(Boolean),
    [['ei', 'casa', 'il casa', '{il} is [masculine singular], before most consonants. {casa} is [feminine].'], ['ei', 'libro', 'la penna', '{la penna} means [pen].'], ['ei', 'mangiare', 'mangio', '{mangio} is the [io] form of the [present]: give the [infinitive].'], ['ie', 'mangiare', 'to drink', '[to drink] is {bere}.'], ['ei', 'libro', 'i libri', '{libri} is the [plural]: give the [singular].']]); ok(!words.length, 'notes on wrong words ' + words.join(' | '));
  const sweep = await p.evaluate(() => { const out = []; let n = 0, m = 0; STEP_ORDER.forEach(k => { const t = k.split('.')[0], T = QE.topic(t); new Set(Italiano.stepIds(k, 200, true)).forEach(q => { const it = T.make(q); (it.choices || (it.opts && it.opts()) || []).concat(it.answers).forEach(c => { const right = it.answers.map(QE.norm).includes(QE.norm(c)); let w; try { w = Why.note(t, it, c, true); } catch (e) { out.push(q + ' ' + e.message); return; } if (!right) { n++; if (w) m++; } if (right && w) out.push(q + ' note on a right answer'); if (/undefined|null|NaN|\[\]|\{\}/.test(w)) out.push(q + ' ' + c + ': ' + w); }); }); }); return { out, n, m }; });
  ok(!sweep.out.length && sweep.m > sweep.n / 2, 'wrong choices explained: ' + sweep.m + ' of ' + sweep.n + ' ' + sweep.out.slice(0, 5).join(' | '));
  /* sentences: certain mistakes are marked, anything arguable is left to the learner */
  const sent = await p.evaluate(() => { const out = [], is = (g, m, w) => { if (Why.sentence(g, [m]).sure !== w) out.push(g); };
    [['Ho andato al mare', 'Sono andato al mare'], ['Ho prenduto il treno', 'Ho preso il treno'], ['Vorrei il casa', 'Vorrei la casa'], ['La problema è questo', 'Il problema è questo'], ['Mi ho lavato le mani', 'Mi sono lavato le mani'], ['Il mio telefino non funziona', 'Il mio telefono non funziona']].forEach(x => is(x[0], x[1], true));
    [['Sono andata al mare', 'Sono andato al mare'], ['Lo porta', 'La porta'], ['Prendo le foto', 'Prendo la foto'], ['Voglio un caffè', 'Vorrei un caffè'], ['Ho corso', 'Sono corso'], ['Il film comincia alle otto', 'Il film inizia alle otto'], ['Parla italiano', 'Parlo italiano']].forEach(x => is(x[0], x[1], false));
    const chk = l => l.forEach(a => { if (Why.sentence(a, l.filter(x => x !== a)).sure) out.push('accepted answer marked wrong: ' + a); });
    TOPIC_ORDER.forEach(t => QE.topic(t).writing.forEach(w => chk(w[1]))); SITUATIONS.forEach(s => { s.phrases.forEach(f => chk([f[0]].concat(f[2] || []))); s.lines.forEach(l => l[4] && chk([l[1]].concat(l[4]))); }); return out; });
  ok(!sent.length, 'sentences are marked only when certain ' + sent.slice(0, 5).join(' | '));

  }

  /* answer whatever is on the screen. right: 'yes' or 'no' */
  const finish = async (page, right, max) => {
    for (let n = 0; n < (max || 200); n++) {
      if (await page.locator('#session').isHidden()) return n;
      const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (over > 0) { ok(false, 'too wide in session: ' + (await page.locator('.sbody').innerText()).slice(0, 80)); }
      const has = s => page.locator('#session ' + s + ':visible').count();
      if (await has('.acts.foot')) { await page.locator('#session .acts.foot .btn').first().click(); continue; }
      if (await has('.opt:enabled')) { await page.locator('#session .opt').first().click(); continue; }
      if (await has('.in')) { if (right === 'aloud' && await page.getByRole('button', { name: 'I said it aloud' }).count()) await page.getByRole('button', { name: 'I said it aloud' }).click(); else { const s = page.getByRole('button', { name: /Show me|Skip|I don't know/ }); await s.click(); } continue; }
      throw new Error('stuck: ' + await page.locator('.sbody').innerText());
    }
    throw new Error('session did not end');
  };

  if (doing('layout')) {
  await shot('today-new');
  for (const r of ['today', 'learn', 'learn/pp', 'step/pp.c', 'notes/pp', 'tables/present', 'talk', 'talk/bar', 'story/plinio', 'words', 'words/6', 'progress', 'settings']) {
    await p.goto(base + '#/' + r); await p.waitForTimeout(60);
    const w = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(w <= 0 && (await p.locator('#main').innerText()).length > 40, 'page ' + r); await shot('p-' + r.replace(/\W/g, '-'));
  }
  }

  if (doing('walk')) {
  await p.goto(base + '#/today');
  await p.getByRole('button', { name: 'Start from the beginning' }).click(); await shot('teach');
  console.log('      first session screens:', await finish(p, 'aloud'));
  let st = await p.evaluate(() => JSON.parse(localStorage.getItem('italiano-v1')));
  ok(Object.keys(st.days[Object.keys(st.days)[0]].parts).length === 6, 'all six parts done'); ok(st.steps['present.a'] && st.steps['present.a'].n >= 8, 'grammar step has answers'); ok(st.sits.bar.listen, 'first conversation heard'); await shot('today-done');

  /* the next day */
  await p.clock.install({ time: new Date(Date.now() + 864e5) }); await p.reload(); await p.waitForFunction('window.Italiano');
  ok(/review/.test(await p.locator('.hero').innerText()), 'reviews are due the next day'); await p.locator('.hero .go').click(); console.log('      second session screens:', await finish(p, 'aloud', 400));
  st = await p.evaluate(() => JSON.parse(localStorage.getItem('italiano-v1'))); ok(st.sits.bar.phrases === 5, 'phrases follow the next day'); ok(/2 days in a row/.test(await p.locator('#main').innerText()), 'run of days counted');

  /* pace: what is waiting decides how much is new */
  { const q = await b.newContext(), t = await q.newPage(); t.on('pageerror', e => ok(false, e.message)); await t.goto(base); await t.waitForFunction('window.Italiano');
    const stuck = await t.evaluate(() => { const o = []; for (const k of STEP_ORDER) for (const bx of [1, 4]) { Store.S.cards = {}; Store.setCard('g:' + k, bx, 0); Italiano.reviewQ('g:' + k).forEach(x => x.after(true)); if (Store.due().length) o.push(k); } Store.S.cards = {}; return o; }); ok(!stuck.length, 'every grammar review can be cleared ' + stuck);
    const load = n => t.evaluate(n => { Store.S.cards = {}; Store.S.days = {}; Italiano.vocab().ENTRIES.slice(0, n).forEach(e => Store.setCard(e.key, 2, 0)); Store.S.steps = { 'present.a': { n: 1, h: '1', done: '', seen: true } }; Store.save(); location.hash = '#/learn'; }, n).then(() => t.waitForTimeout(80)).then(() => t.goto(base + '#/today')).then(() => t.waitForTimeout(120)).then(() => t.locator('.hero .go').isVisible()), text = () => t.locator('body').innerText();
    await load(10); ok(await t.evaluate(() => Italiano.pace()) === 0 && !/waiting/.test(await text()), 'an ordinary day');
    await load(30); ok(await t.evaluate(() => Italiano.pace()) === 1 && /less that is new/.test(await text()), 'a fuller day has less that is new'); await t.screenshot({ path: path.join(SHOTS || '.', 'pace1.png') });
    await load(60); ok(/catch-up day/.test(await text()) && /36 reviews/.test(await text()), 'a catch-up day'); await t.screenshot({ path: path.join(SHOTS || '.', 'pace2.png') }); await t.locator('.hero .go').click(); await t.waitForTimeout(100);
    ok(await t.evaluate(() => { const d = Store.day().parts; return d.grammar === 2 && d.words === 2 && !d.review && !d.talk; }), 'and only reviews and the conversation are left');
    ok(await t.evaluate(() => { const day = Store.today(), at = p => ({ v: 1, cards: {}, days: { [day]: { n: 0, ok: 0, parts: p, by: {} } } }); Store.merge(at({ words: 1 }), true); Store.merge(at({ words: 2 }), true); return Store.day().parts.words === 1; }), 'done on another device beats left out');
    ok(await t.evaluate(() => { Store.setCard('d:x', 0, 0); Store.S.cards['d:x'].t = 0; Store.grade('d:x', true); Store.setCard('v:x', 0, 0); Store.S.cards['v:x'].t = 0; Store.grade('v:x', true); return Store.card('d:x').b === 2 && Store.card('v:x').b === 1; }), 'long items move up faster'); await q.close(); }

  /* typing: right, accent hint, article hint */
  const typed = await p.evaluate(() => { const v = Italiano.vocab(), e = v.ENTRIES.find(x => x.it === 'città'); Italiano.run([{ part: 'T', type: true, it: Object.assign(v.makeItem('ei:' + e.i), { bare: e.it }) }]); return true; });
  await p.locator('.in').fill('città'); await p.locator('.in').press('Enter'); ok(/article/.test(await p.locator('.hint').innerText()), 'missing article gives a second try');
  await p.locator('.in').fill('la città'); await p.locator('.in').press('Enter'); ok(/Right/.test(await p.locator('.verdict').innerText()), 'right answer accepted'); await shot('right'); await p.locator('#session .foot .btn').first().click();
  /* spoken answers: dictated text, and an answer that nobody checked */
  { const go = o => p.evaluate(o => { window.R = 'none'; Italiano.run([Object.assign({ sentence: true, part: 'Conversation', noRetry: true, after: x => { window.R = x; } }, o)]); }, o), box = p.locator('#session textarea'), tap = n => p.locator('#session').getByRole('button', { name: n, exact: true }).click();
    const Q = { en: 'They have booked for eight.', ans: ['Hanno prenotato per le otto.'] };
    await go(Q); await tap('Speak your answer'); ok(await box.evaluate(x => x === document.activeElement) && /dictation|microphone/.test(await p.locator('#session .hint').innerText()), 'Speak your answer opens the box and says how'); await shot('speak'); await box.fill('Anno prenotato per le 8.'); await tap('Check'); const t = await p.locator('#session .verdict').innerText(); await shot('spoken'); ok(/^Right\./.test(t) && t.includes('Hanno prenotato per le otto.'), 'dictated words that sound right are right, and the spelling is shown'); await tap('Continue'); ok(await p.evaluate('window.R') === true, 'and count');
    await go(Q); await tap('Speak your answer'); await box.fill('Ho prenotato per le 8'); await tap('Check'); ok(/does not match yet/.test(await p.locator('#session .hint').innerText()) && !await p.locator('#session .verdict').count(), 'a second try before anything is shown'); await tap('Check'); ok(!/right/i.test(await p.locator('#session .verdict strong').innerText()), 'then it is marked'); 
    await go(Q); await box.fill('Anno prenotato per le otto'); await tap('Check'); ok(!/right/i.test(await p.locator('#session .verdict strong').innerText()), 'typed spelling is still marked strictly');
    await go(Q); await tap('I said it aloud'); ok(!await p.getByRole('button', { name: 'I was right' }).count(), 'said aloud: no judging yourself'); await shot('aloud'); await tap('Continue'); ok(await p.evaluate('window.R') === null, 'and it is not counted');
    ok(await p.evaluate(() => { const S = Store.S.cards, d = Store.today(); S['p:t'] = { b: 3, due: d, t: 1 }; Store.grade('p:t', null); Store.grade('p:u', null); const r = S['p:t'].b === 3 && S['p:t'].due === d && S['p:u'].b === 0 && S['p:u'].due === Store.addDays(d, 1); delete S['p:t']; delete S['p:u']; return r; }), 'it stays due, and a new one comes back tomorrow'); }
  await p.evaluate(() => { Italiano.run([Object.assign({}, Italiano.sitScreens(SITUATIONS[0], 'role')[1])]); });
  await p.locator('.in').fill('Buongiorno, voglio un cappuccino e un cornetto, per favore'); await p.locator('.in').press('Enter'); ok(await p.locator('.off').innerText() === 'voglio', 'a different word is marked'); await shot('compare'); await p.getByRole('button', { name: 'I was right' }).click();
  const play = () => p.evaluate(() => { window.R = null; Italiano.run([Object.assign({}, Italiano.sitScreens(SITUATIONS[0], 'role')[1], { en: 'I went to the sea.', ans: ['Sono andato al mare.', 'Sono andata al mare.', 'Sono andato lì.'], lead: null, after: x => { window.R = x; } })]); });
  await play(); await p.locator('.in').fill('Ho andato al mare'); await p.locator('.in').press('Enter'); ok(/Not quite/.test(await p.locator('.verdict').innerText()) && /avere/.test(await p.locator('.why-note .term').first().innerText()) && !await p.getByRole('button', { name: 'I was right' }).count(), 'a certain mistake in a sentence is marked by the app'); await shot('sentence-wrong'); await p.locator('#session .foot .btn').first().click(); ok(await p.evaluate(() => window.R) === false, 'and counts as wrong');
  await play(); await p.locator('.in').fill('Sono andato li'); await p.locator('.in').press('Enter'); ok(/accents/.test(await p.locator('.hint').innerText()), 'accents in a sentence get a second try'); await p.locator('.in').press('Enter'); ok(/Not quite[\s\S]*accents/.test(await p.locator('.verdict').innerText()), 'then they count'); await p.locator('#session .foot .btn').first().click();
  await p.evaluate(() => { const T = QE.topic('pp'); Italiano.run([{ part: 'T', type: true, rule: { t: 'pp' }, it: T.make('mk:partire:1:f'), after: () => {} }]); }); await p.locator('.in').fill('sei partito'); await p.locator('.in').press('Enter'); ok(/partito is masculine, not feminine/.test(await p.locator('.why-note').innerText()), 'a wrong form is named under the answer'); await shot('why');
  const con = await p.evaluate(() => { const lum = c => { const v = c.match(/\d+/g).slice(0, 3).map(x => { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; }, r = document.documentElement, was = r.dataset.theme, out = []; ['light', 'dark'].forEach(m => { r.dataset.theme = m; ['good', 'bad', 'plain'].forEach(k => { const d = document.createElement('div'); d.className = 'verdict ' + k; d.innerHTML = '<b class="term">x</b>'; document.body.append(d); const a = lum(getComputedStyle(d).backgroundColor), b = lum(getComputedStyle(d.firstChild).color); out.push((Math.max(a, b) + .05) / (Math.min(a, b) + .05)); d.remove(); }); }); if (was) r.dataset.theme = was; else delete r.dataset.theme; return Math.min(...out); }); ok(con >= 4.5, 'the coloured words are readable on every answer box: ' + con.toFixed(1)); await p.locator('.x').click();
  await p.evaluate(() => { Italiano.run(Italiano.stepQs('pp.c', 4)); }); await shot('question'); await p.locator('.x').click();

  { /* comprehension on the screen */
    const S = p.locator('#session'), tap = n => S.getByRole('button', { name: n, exact: true }).click(), one = k => p.evaluate(k => { Italiano.run([Italiano.compScreen(k, 'Review')]); }, k);
    await one('c:rest:e1'); ok(/_____/.test(await S.locator('.gapline').innerText()) && !/consiglio/.test(await S.innerText()), 'a missing word is not shown'); await shot('comp-gap'); await S.locator('.in').fill('conosco'); await tap('Check'); ok(/Try once more/.test(await S.locator('.hint').innerText()), 'one second try'); await S.locator('.in').fill('consiglio'); await tap('Check'); ok(/Right/.test(await S.locator('.verdict').innerText()) && /ravioli/.test(await S.innerText()), 'then right, with the line'); await tap('Continue');
    await one('c:rest:e2'); ok((await S.locator('.opt').allInnerTexts()).join() === 'True,False,Not mentioned' && !await S.locator('.line').count(), 'true, false, not mentioned, always in that order, and the text is hidden'); await shot('comp-tf'); await S.getByRole('button', { name: 'True', exact: true }).click(); ok(await S.locator('.line').count() === 2, 'the lines are shown afterwards'); await shot('comp-tf-after'); await tap('Continue'); ok(await p.evaluate(() => !!Store.card('c:rest:e2') && Italiano.reviewQ('c:rest:e2').length === 1), 'a missed question comes back in reviews');
    await one('c:rest:l0'); await S.locator('.in').fill('Per dolce prendono un tiramisù'); await tap('Check'); ok(/Right[\s\S]*Model answer/.test(await S.locator('.verdict').innerText()) && !await p.getByRole('button', { name: 'I was right' }).count(), 'a short answer is marked by the app'); await shot('comp-it'); await tap('Continue');
    await one('c:rest:l3'); await shot('comp-mc'); await S.locator('.opt').first().click(); await tap('Continue');
    await one('c:mail:l7'); await S.locator('.in').fill('Ti la porterò'); await tap('Check'); await tap('Check'); ok(/Not quite[\s\S]*Te la porterò/.test(await S.locator('.verdict').innerText()), 'a wrong form shows the right one'); await shot('comp-gr'); await tap('Continue');
    for (const [id, st] of [['rest', 'listen'], ['rest', 'close'], ['plinio', 'listen'], ['plinio', 'close']]) { await p.evaluate(([id, st]) => { const s = STORIES.find(x => x.id === id); Italiano.run(s ? Italiano.storyScreens(s, st) : Italiano.sitScreens(SITUATIONS.find(x => x.id === id), st)); }, [id, st]); if (id === 'plinio') await shot('story-' + st); await finish(p, 'no'); }
    ok(await p.evaluate(() => { const s = Store.S.sits; return !!(s.rest.listen && s.rest.close && s['st-plinio'].listen && s['st-plinio'].close); }), 'both layers can be finished, for a conversation and a longer text');
    ok(await p.evaluate(() => { const c = JSON.parse(JSON.stringify(Store.S)); delete Store.S.sits['st-plinio']; Store.S.sits.rest.close = ''; Store.merge(c); return !!Store.S.sits.rest.close && !!Store.S.sits['st-plinio'].close; }), 'and it is shared between devices'); await p.goto(base + '#/talk'); await p.waitForTimeout(80); await shot('talk-stories'); }
  /* sound, dictation, recording */
  await p.evaluate(() => { window.__play = []; const f = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { window.__play.push(this.src.slice(0, 5)); return f.call(this); }; });
  ok(await p.evaluate(() => Speech.say(Speech.plain(SITUATIONS[0].phrases[1][0]))) && await p.evaluate(() => window.__play.at(-1)) === 'blob:' && await p.evaluate(() => Speech.saved()) > 0, 'a recording plays and is kept');
  const line = await p.evaluate(() => { const k = 'd:present:m0'; delete Store.S.cards[k]; delete Store.S.cards['d:present:m1']; const q = Italiano.dictQ(k); Italiano.run([q, Italiano.dictQ('d:present:m1')]); return q.l.text; });
  await p.locator('.in').fill(line.toUpperCase().replace(/[.,!?]/g, '')); await p.locator('.in').press('Enter'); ok(/Exactly right/.test(await p.locator('.verdict').innerText()), 'dictation accepts the sentence without punctuation'); await shot('dictation');
  await p.getByRole('button', { name: 'Record yourself' }).click(); await p.locator('.btn.live').waitFor(); await p.clock.runFor(900); await p.waitForTimeout(700); await p.locator('.btn.live').click(); await p.getByRole('button', { name: 'Compare' }).waitFor(); ok(await p.getByRole('button', { name: 'Only me' }).count() === 1, 'a recording can be compared'); await shot('compare-voice');
  await p.locator('#session .foot .btn').first().click(); await shot('dictation-ask'); await p.locator('.in').fill('zzz'); await p.locator('.in').press('Enter'); ok(/Not quite/.test(await p.locator('.verdict').innerText()), 'a wrong dictation is marked'); await p.locator('#session .foot .btn').first().click(); if (await p.locator('.x').isVisible()) await p.locator('.x').click();
  ok(await p.evaluate(() => Store.card('d:present:m0').b === 2 && Store.card('d:present:m1').b === 0), 'dictation goes into the reviews');
  await p.evaluate(() => { const l = SITUATIONS[0].phrases[0]; Italiano.run([Italiano.speakScreen('Speaking', l[0], l[1])]); }); await shot('say-it'); await p.locator('#session .foot .btn').first().click();

  /* backup and merge */
  const m = await p.evaluate(() => { const a = JSON.parse(JSON.stringify(Store.S)); const n = Object.keys(a.cards).length; Store.reset(); const z = Object.keys(Store.S.cards).length; Store.merge(a, true); let threw = false; try { Store.merge({ hello: 1 }); } catch (e) { threw = true; } return { n, z, k: Object.keys(Store.S.cards).length, threw, steps: Object.keys(Store.S.steps).length }; });
  ok(m.n > 5 && m.z === 0 && m.k === m.n && m.steps && m.threw, 'backup restores, and a wrong file is refused');

  /* new words are tested: a word is known only when its meaning is picked and the Italian typed */
  const w = await p.evaluate(() => { Store.reset(); const l = Italiano.newWords(6); window.W = l; Italiano.run(Italiano.wordScreens(l, 4)); return l.map(e => ({ key: e.key, en: e.en, it: QE.topic('vocab-tester').extra.display(e) })); });
  const asked = async () => (await p.locator('.prompt').innerText()), next = () => p.locator('#session .acts.foot .btn').first().click(), stateOf = k => p.evaluate(k => { const c = Store.card(k); return c ? c.b : null; }, k);
  await shot('word-meaning'); ok(await p.locator('.opt').count() === 4 && await p.getByRole('button', { name: "I don't know" }).isVisible() && !await p.getByRole('button', { name: 'I know it' }).count(), 'a new word is a question with a way to say no');
  for (let n = 0; n < 4; n++) { const x = w.find(y => y.it === undefined) || w[n]; ok(await asked() === x.it, 'asks ' + x.it); if (n < 2) await p.locator('.opt', { hasText: new RegExp('^' + x.en[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }).click(); else if (n === 2) await p.getByRole('button', { name: "I don't know" }).click(); else { const os = await p.locator('.opt').allInnerTexts(); await p.locator('.opt').nth(os.findIndex(o => o !== x.en[0])).click(); } if (n === 2) await shot('word-new'); await next(); }
  ok(await asked() === w[4].it, 'spare words fill in for familiar ones'); for (const n of [4, 5]) { await p.getByRole('button', { name: "I don't know" }).click(); await next(); }
  ok(await p.evaluate(() => !(Store.S.days[Store.today()] || { n: 0 }).n) && await stateOf(w[0].key) === null, 'picking the meaning alone proves nothing, and not knowing is no mistake');
  for (let n = 0; n < 2; n++) { const q = await asked(), x = w.slice(0, 2).find(y => y.en.join(', ') === q); if (n === 0) { await shot('word-type'); await p.locator('.in').fill(x.it); await p.locator('.in').press('Enter'); await next(); ok(await stateOf(x.key) === 4, 'both right: known'); } else { await p.locator('.in').fill('zzz'); await p.locator('.in').press('Enter'); await next(); ok(await stateOf(x.key) === null, 'not typed: not known'); w.slow = x.key; } }
  await finish(p, 'no'); ok((await Promise.all(w.map(x => stateOf(x.key)))).filter(b => b === null).length === 0 && await stateOf(w.slow) < 3, 'everything missed is practised and stays in the reviews');
  await p.goto(base + '#/words/0'); ok(!await p.locator('.wl button.chip').count(), 'the word list cannot be ticked off by hand');
  const od = await (await b.newContext()).newPage(); await od.addInitScript(() => { if (!localStorage.getItem('italiano-v1')) localStorage.setItem('italiano-v1', JSON.stringify({ v: 1, cards: { 'v:a': { b: 4, due: '2027-01-10', t: 5 }, 'v:b': { b: 1, due: '2027-01-10', t: 5 }, 'g:c': { b: 4, due: '2027-01-10', t: 5 } }, steps: {}, sits: {}, read: {}, days: {}, placed: {}, set: {}, backup: '' })); }); await od.goto(base); await od.waitForFunction('window.Italiano');
  ok(await od.evaluate(() => Store.S.cards['v:a'].b === 2 && Store.due().join() === 'v:a'), 'words once marked known by hand are asked again');

  /* placement: answer the first stage correctly */
  p = await open({ colorScheme: 'dark' }); await p.getByRole('button', { name: 'Take the first test' }).click(); await shot('placement');
  let q = 0; while (await p.locator('#session').isVisible()) {
    q++; const ans = await p.evaluate(() => { const pr = document.querySelector('.prompt').textContent, gl = (document.querySelector('.q .meta') || {}).textContent; window.__k = window.__k || (() => { const all = []; const X = Italiano; COURSE[0].topics.forEach(t => { const T = QE.topic(t); T.understand.forEach(u => all.push(T.make(u.id))); STEPS[t].forEach(s => { for (let i = 0; i < 60; i++) X.stepIds(t + '.' + s.k, 12).forEach(id => all.push(T.make(id))); }); }); return all; })(); const it = window.__k.find(x => x.prompt === pr && (x.gloss || undefined) === gl); return it ? it.answers : null; });
    if (await p.locator('.opt').count()) { const os = await p.locator('.opt').allInnerTexts(); const i = ans ? os.findIndex(o => ans.includes(o)) : 0; await p.locator('.opt').nth(Math.max(0, i)).click(); } else { await p.locator('.in').fill(ans ? ans[0] : 'x'); await p.locator('.in').press('Enter'); }
  }
  ok(q === 20, 'placement has 20 questions: ' + q); ok(/[45] of 5 topics passed/.test(await p.locator('#main').innerText()), 'right answers pass the stage'); await shot('placed');
  ok(await p.getByRole('button', { name: 'Take the stage 2 test' }).count() === 1, 'the next test is offered'); await p.goto(base + '#/today'); await shot('today-dark'); await p.goto(base + '#/learn'); await shot('learn-dark');
  }

  if (doing('layout')) for (const [w, hh] of [[320, 640], [1280, 800]]) { p = await open({ viewport: { width: w, height: hh }, hasTouch: false }); for (const r of ['today', 'learn', 'tables/pronouns', 'words/0', 'settings', 'step/irr.b']) { await p.goto(base + '#/' + r); await p.waitForTimeout(40); const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(o <= 0, w + ' px: ' + r); } await p.goto(base + '#/today'); await shot('today-' + w); await p.evaluate(() => Italiano.run(Italiano.stepQs('pp.c', 4))); await shot('q-' + w); }
  if (doing('sync')) {   // two devices and a stand-in for GitHub
    const G = { sha: 0, text: null, priv: true, down: 0, clash: 0, puts: 0, auth: new Set(), hold: null, files: {} }, KEY = 'github_pat_TEST';
    const device = async o => {
      const c = await b.newContext(Object.assign({ viewport: { width: 390, height: 844 } }, o)), d = await c.newPage(); d.on('pageerror', e => errs.push(String(e)));
      await c.route('https://api.github.com/**', async r => {
        const q = r.request(), u = new URL(q.url()).pathname, H = { 'access-control-allow-origin': '*' }, send = (status, x) => r.fulfill({ status, headers: H, contentType: 'application/json', body: JSON.stringify(x) });
        if (G.down) return r.abort(); G.auth.add(q.headers().authorization); if (q.headers().authorization !== 'Bearer ' + KEY) return send(401, {});
        if (u === '/repos/me/si-progress') return send(200, { private: G.priv, default_branch: 'main' }); if (!u.startsWith('/repos/me/si-progress/')) return send(404, {});
        const f = decodeURIComponent(u.split('/contents/')[1] || ''); if (f && f !== 'progress.json') { const was = G.files[f]; if (q.method() === 'GET') return was ? send(200, { sha: 'f' + was.n, size: was.t.length, encoding: 'base64', content: Buffer.from(was.t).toString('base64') }) : send(404, {}); const x = JSON.parse(q.postData()); if (was ? x.sha !== 'f' + was.n : x.sha) return send(409, {}); G.files[f] = { n: (was ? was.n : 0) + 1, t: Buffer.from(x.content, 'base64').toString() }; return send(200, {}); }
        if (u.includes('/git/blobs/')) return send(200, { encoding: 'base64', content: Buffer.from(G.text).toString('base64') });
        if (q.method() === 'GET') { if (G.hold) await G.hold; const big = G.text && G.text.length > 1e6; return G.text === null ? send(404, {}) : send(200, { sha: 's' + G.sha, size: G.text.length, encoding: big ? 'none' : 'base64', content: big ? '' : Buffer.from(G.text).toString('base64').replace(/(.{60})/g, '$1\n') }); }
        const x = JSON.parse(q.postData()); if (G.clash) { G.clash--; return send(409, {}); } if (G.text !== null && x.sha !== 's' + G.sha) return send(x.sha ? 409 : 422, {}); G.text = Buffer.from(x.content, 'base64').toString(); G.sha++; G.puts++; return send(200, {});
      });
      await d.goto(base + '#/settings'); await d.waitForFunction('window.Italiano'); return d;
    };
    const join = async (d, key = KEY, repo = 'https://github.com/me/si-progress/') => { await d.getByLabel('Private repository').fill(repo); await d.getByLabel('Access key').fill(key); await d.getByRole('button', { name: 'Link this device' }).click(); await d.waitForFunction(() => Sync.linked && Sync.state !== 'busy' || /[a-z]\.$/.test(document.querySelector('#link [role=status]').textContent) && !document.querySelector('#link [type=submit]').disabled); return d.locator('#link').innerText(); };
    const sync = d => d.evaluate(() => Sync.now()), all = d => d.evaluate(() => Store.shared()), same = async () => { const x = await all(A), y = await all(B); return x === y && x === G.text; };
    const answer = (d, n, ok = true, pre = 'v:t') => d.evaluate(([n, ok, pre]) => { for (let i = 0; i < n; i++) { Store.count(ok); Store.grade(pre + i, ok); } Store.save(); }, [n, ok, pre]);
    const A = await device(), B = await device({ viewport: { width: 1360, height: 850 }, colorScheme: 'dark' });
    await A.evaluate(() => localStorage.setItem('x', 1)); p = A; await shot('link-a');
    ok(!G.auth.size, 'nothing is sent before a device is linked');
    ok(/did not accept/.test(await join(A, 'wrong')) && !await A.evaluate('Sync.linked'), 'a wrong key is explained');
    G.priv = false; ok(/public/.test(await join(A)) && !await A.evaluate('Sync.linked') && !G.puts, 'a public repository is refused'); G.priv = true;
    ok(/not found/.test(await join(A, KEY, 'me/other')), 'a wrong name is explained');
    await answer(A, 5); await A.evaluate(() => { const s = Italiano; Store.S.steps['articles.def'] = { n: 1, h: '1', done: '', seen: true }; Store.save(); }); await answer(B, 7, false, 'v:q'); await B.evaluate(() => { Store.S.steps['articles.def'] = { n: 1, h: '0', done: '', seen: false }; Store.save(); });
    ok(/Last updated/.test(await join(A)), 'the first device links'); await shot('linked-a'); ok(/Last updated/.test(await join(B)), 'the second device links'); p = B; await shot('linked-b'); await sync(A);
    const day = d => d.evaluate(() => { const x = Store.S.days[Store.today()]; return [x.n, x.ok, Object.keys(Store.S.cards).length]; });
    ok(await same() && String(await day(A)) === '12,5,12', 'both hold everything, and the day adds up (' + await day(A) + ')');
    const puts = G.puts; for (let i = 0; i < 3; i++) { await sync(A); await sync(B); } ok(G.puts === puts, 'nothing is sent when nothing has changed');
    await answer(A, 2, true, 'v:a'); await answer(B, 3, true, 'v:b'); await Promise.all([sync(A), sync(B)]); await sync(A); await sync(B); ok(await same() && (await day(B))[0] === 17, 'both saving at once loses nothing');
    G.clash = 2; await answer(A, 1, true, 'v:c'); await sync(A); ok(await A.evaluate(() => !Sync.error) && G.text.includes('v:c0'), 'a refused save is tried again');
    G.down = 1; await answer(B, 1, true, 'v:d'); await sync(B); ok(await B.evaluate(() => /safe on this device/.test(Sync.error) && !!Store.S.cards['v:d0'] && Sync.linked), 'offline: progress stays and the device stays linked'); G.down = 0; await sync(B); await sync(A); ok(await same() && await B.evaluate(() => !Sync.error), 'and it catches up');
    await A.evaluate(() => { location.hash = '#/today'; }); let free; G.hold = new Promise(r => { free = r; }); await answer(B, 1, true, 'v:e'); const wait1 = sync(A); await A.waitForTimeout(100);
    await A.evaluate(() => { document.querySelector('.scene .go, .scene .btn').click(); }); await A.waitForSelector('body.insession'); free(); G.hold = null; await wait1; await sync(B); await sync(A); ok(await A.evaluate(() => document.body.classList.contains('insession') && !Store.S.cards['v:e0']), 'progress never changes during practice');
    await A.evaluate(() => { location.hash = '#/learn'; }); await A.waitForFunction(() => !!Store.S.cards['v:e0'], null, { timeout: 8000 }); ok(true, 'and is fetched by itself afterwards');
    await A.reload(); await A.waitForFunction('window.Italiano && Sync.linked && !Sync.state'); ok(true, 'a linked device stays linked and updates on opening');
    const copy = await A.evaluate(() => JSON.stringify(Store.S)); ok(!copy.includes(KEY) && !G.text.includes(KEY) && !G.text.includes('"set"') && G.auth.size === 2, 'the key is in no backup and no shared file');
    await sync(B); await sync(A); await A.evaluate(() => Store.reset()); await sync(A); await sync(B); ok(await same() && String(await day(B).catch(() => '')) === '' || !await B.evaluate(() => Object.keys(Store.S.cards).length), 'erasing clears both');
    await sync(B); await sync(A); ok(!await A.evaluate(() => Object.keys(Store.S.cards).length), 'and it does not come back');
    await A.evaluate(c => Store.merge(JSON.parse(c), true), copy); await sync(A); await sync(B); ok(await same() && (await day(B))[0] >= 19, 'a backup brings it back on both');
    await A.evaluate(() => Store.merge({ v: 1, cards: {}, days: { '2026-01-05': { n: 9, ok: 4, parts: {} } } }, true)); await A.evaluate(() => Store.merge({ v: 1, cards: {}, days: { '2026-01-05': { n: 9, ok: 4, parts: {} } } }, true)); ok(await A.evaluate(() => Store.S.days['2026-01-05'].n) === 9, 'an old backup opened twice is not counted twice');
    await A.evaluate(() => { for (let i = 0; i < 20000; i++) Store.S.cards['v:big' + i] = { b: 2, due: '2027-01-01', t: 1e12 + i }; Store.save(); }); await sync(A); await sync(B); ok(G.text.length > 1e6 && await same(), 'a file over 1 MB still works (' + G.text.length + ')');
    const good = G.text; G.text = 'broken'; G.sha++; await sync(A); ok(G.text === 'broken' && /damaged/.test(await A.evaluate(() => Sync.error)) && await A.evaluate(() => !!Store.S.cards['v:big1']), 'a damaged file is reported and not overwritten'); G.text = good; G.sha++;
    await A.goto(base + '#/settings'); await A.getByRole('button', { name: 'Unlink this device' }).click(); ok(await A.evaluate(() => !Sync.linked && !localStorage.getItem('italiano-sync') && !!Store.S.cards['v:big1']), 'unlinking forgets the key and keeps the progress');
    /* reminders: the notification service itself is replaced, everything else is real */
    ok(/Link this device first/.test(await A.locator('#remind').innerText()), 'reminders need a linked device');
    const fake = d => d.evaluate(() => { let sub = null; const make = key => { const n = Math.random().toString(36).slice(2); return { endpoint: 'https://push.example/' + n, options: { applicationServerKey: key.buffer || key }, toJSON() { return { endpoint: this.endpoint, keys: { p256dh: 'P' + n, auth: 'A' + n } }; }, async unsubscribe() { sub = null; return true; } }; }; window.__shown = []; const reg = { pushManager: { getSubscription: async () => sub, subscribe: async o => (sub = make(o.applicationServerKey)) }, showNotification: async (t, o) => { window.__shown.push(o.body); } }; window.__lose = () => { sub = null; };
      Object.defineProperty(navigator, 'serviceWorker', { configurable: true, value: { ready: Promise.resolve(reg) } }); Object.defineProperty(window, 'PushManager', { configurable: true, value: function () {} }); window.__perm = 'denied'; window.Notification = { get permission() { return window.__perm === 'granted' ? 'granted' : 'default'; }, requestPermission: async () => window.__perm }; });
    await fake(A); await join(A); p = A; const card = A.locator('#remind'); await card.getByRole('button', { name: 'Remind me' }).click(); await A.waitForFunction(() => /not allowed/.test(document.querySelector('#remind').innerText)); ok(!G.files['reminders.json'], 'a refused permission is explained and nothing is stored');
    await A.evaluate(() => { window.__perm = 'granted'; }); await card.getByRole('button', { name: 'Remind me' }).click(); await card.getByRole('link', { name: 'Add the timer' }).waitFor(); await shot('remind-timer'); const list = () => JSON.parse(G.files['reminders.json'].t), href = new URL(await card.getByRole('link').getAttribute('href'));
    ok(Object.keys(list().devices).length === 1 && list().keys.priv.d && await A.evaluate(() => window.__shown.length === 1), 'switching on registers the device and shows an example');
    ok(href.pathname === '/me/si-progress/new/main' && href.searchParams.get('filename') === '.github/workflows/reminders.yml' && href.searchParams.get('value').includes("cron: '47 4,5 * * *'") && href.searchParams.get('value').includes('${{ github.token }}'), 'the timer is offered ready written');
    G.files['.github/workflows/reminders.yml'] = { n: 1, t: 'x' }; await card.getByRole('button', { name: 'Check again' }).click(); await A.waitForFunction(() => /first one comes tomorrow/.test(document.querySelector('#remind').innerText)); ok(true, 'and found once it is there'); await shot('remind-on');
    await fake(B); await B.evaluate(() => { window.__perm = 'granted'; location.hash = '#/learn'; }); await B.evaluate(() => { location.hash = '#/settings'; }); const was = list().keys.pub; await B.locator('#remind').getByRole('button', { name: 'Remind me' }).click(); await B.waitForFunction(() => /first one comes/.test(document.querySelector('#remind').innerText)); ok(Object.keys(list().devices).length === 2 && list().keys.pub === was, 'a second device joins with the same key'); p = B; await shot('remind-desktop');
    const ends = () => Object.values(list().devices).map(x => x.sub.endpoint).sort().join(), e0 = ends(); await A.evaluate(async () => { window.__lose(); await Remind.refresh(); }); ok(ends() !== e0 && Object.keys(list().devices).length === 2, 'a new address replaces the old one');
    ok(!G.files['reminders.json'].t.includes(KEY) && !(await all(A)).includes('push.example') && !G.text.includes(list().keys.priv.d), 'no key ends up in the wrong place');
    /* another app's code, as Practice room makes it */
    const other = await A.evaluate(async () => { const t = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), k = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign']), priv = await crypto.subtle.exportKey('jwk', k.privateKey); return 'REM1.' + t(new TextEncoder().encode(JSON.stringify({ app: 'practice', id: 'abc', name: 'iPhone', keys: { pub: t(await crypto.subtle.exportKey('raw', k.publicKey)), priv }, sub: { endpoint: 'https://push.example/p', p256dh: 'P', auth: 'A' } }))); });
    const oc = A.locator('#others'), put = async c => { await oc.getByLabel('Reminder code').fill(c); await oc.getByRole('button', { name: 'Add it' }).click(); await A.waitForFunction(() => /\.$/.test(document.querySelector('#others [role=status]').textContent) && !/moment/.test(document.querySelector('#others [role=status]').textContent)); return oc.innerText(); };
    ok(/not a whole reminder code/.test(await put(other.slice(0, -30))) && !list().devices['practice-abc'], 'half a code is refused'); ok(/Practice room is added/.test(await put('  ' + other.slice(0, 40) + '\n' + other.slice(40))) && list().devices['practice-abc'].keys.pub !== list().keys.pub && /Practice room, iPhone/.test(await oc.innerText()), 'another app joins with its own key'); await shot('others'); await put(other); ok(Object.keys(list().devices).length === 3, 'twice is no harm');
    await oc.getByRole('button', { name: 'Remove Practice room, iPhone' }).click(); await A.waitForFunction(() => /removed/.test(document.querySelector('#others').innerText)); ok(!list().devices['practice-abc'] && Object.keys(list().devices).length === 2, 'and can be removed');
    await card.getByRole('button', { name: 'Switch reminders off' }).click(); await card.getByRole('button', { name: 'Remind me' }).waitFor(); ok(Object.keys(list().devices).length === 1, 'switching off removes only this device');
    await B.getByRole('button', { name: 'Unlink this device' }).click(); await B.waitForFunction(() => !Sync.linked); ok(!Object.keys(list().devices).length, 'unlinking stops its reminders too');
    /* a real message to the real service worker */
    const wc = await b.newContext(), w = await wc.newPage(); await w.goto(base + '?sw'); await w.evaluate(() => navigator.serviceWorker.ready.then(() => 1));   // the test browser cannot show notifications, so only that last call is replaced
    const seen = await wc.serviceWorkers()[0].evaluate(async () => { const out = []; self.registration.showNotification = async (t, o) => { out.push(t + ': ' + o.body); }; self.dispatchEvent(new PushEvent('push', { data: JSON.stringify({ title: 'S\u00ec', body: 'hello' }) })); self.dispatchEvent(new PushEvent('push')); await new Promise(r => setTimeout(r, 200)); return out.join(' | '); }); ok(seen === 'S\u00ec: hello | S\u00ec: Time for some Italian.', 'a message becomes a notification, even an empty one');
    const old = await (await b.newContext()).newPage(); await old.addInitScript(() => { if (!localStorage.getItem('italiano-v1')) localStorage.setItem('italiano-v1', JSON.stringify({ v: 1, cards: { 'v:x': { b: 2, due: '2027-01-01', t: 5 } }, steps: {}, sits: {}, read: {}, days: { '2026-12-21': { n: 8, ok: 6, parts: {} } }, placed: {}, set: { len: 20 }, backup: '' })); }); await old.goto(base); await old.waitForFunction('window.Italiano');
    ok(await old.evaluate(() => Store.S.days['2026-12-21'].n === 8 && Object.values(Store.S.days['2026-12-21'].by)[0][0] === 8 && Store.S.set.len === 20 && !!Store.S.cards['v:x']), 'progress from the last version carries over');
  }
  if (doing('layout')) {   // a new version arrives when the app wakes, but never during practice
    release = 1; p = await open(); await p.clock.install(); await p.goto(base + '?sw'); await p.waitForFunction('navigator.serviceWorker.controller');
    const wake = async () => { await p.clock.fastForward(120000); await p.evaluate(() => { window.mark = 1; document.dispatchEvent(new Event('visibilitychange')); }); };
    const swapped = async () => { for (let i = 0; i < 40; i++) { if (!await p.evaluate('window.mark').catch(() => 1)) return true; await new Promise(r => setTimeout(r, 150)); } return false; };
    await wake(); ok(!await swapped(), 'waking without a new version changes nothing');
    release = 2; await wake(); ok(await swapped(), 'waking brings in a new version'); await p.waitForFunction('window.Italiano');
    await p.getByRole('button', { name: 'Start practice' }).click(); await p.waitForSelector('body.insession');
    release = 3; await wake(); ok(!await swapped() && await p.evaluate(async () => (await caches.keys()).includes('italiano-t3')), 'a new version waits while practice is open');
    await p.evaluate(() => { location.hash = '#/learn'; }); ok(await swapped(), 'and comes in afterwards'); release = 0; await p.context().close();
  }
  if (doing('layout')) for (const [w, th] of [[390, 'light'], [390, 'dark'], [1360, 'light'], [1360, 'dark']]) {   // the photograph in both themes
    p = await open({ viewport: { width: w, height: 800 }, colorScheme: th }); await p.goto(base + '#/today'); await p.waitForFunction(() => { const i = document.querySelector('.scene .day'); return i && i.complete; });
    const v = await p.evaluate(() => { const s = document.querySelector('.scene').getBoundingClientRect(), d = document.querySelector('.scene .day'), i = d.getBoundingClientRect(); return { on: d.naturalWidth > 0 && i.width * i.height > 0, dim: getComputedStyle(d).filter !== 'none', gap: s.bottom - i.bottom }; });
    ok(v.on && v.dim === (th === 'dark'), w + ' ' + th + ': the photograph, dimmed only in the dark'); if (w > 1000) ok(Math.abs(v.gap) < 2, 'the photograph fills the panel'); await shot('scene-' + w + th);
  }
  if (doing('layout')) for (const w of [1000, 1440, 2000]) {   // nothing hugs the left on a wide screen
    p = await open({ viewport: { width: w, height: 1000 }, colorScheme: 'dark' }); const off = [];
    for (const g of ['today', 'learn', 'talk', 'words', 'progress', 'settings', 'notes/articles']) { await p.goto(base + '#/' + g); await p.waitForTimeout(80); const x = await p.evaluate(() => [...document.querySelectorAll('.scene, main')].filter(e => e.offsetWidth).map(e => { const r = e.getBoundingClientRect(); return Math.abs((r.left - 224) - (document.documentElement.clientWidth - r.right)); })); if (g === 'today' && await p.evaluate(() => { const r = q => Math.max(...[...document.querySelectorAll(q)].map(e => e.getBoundingClientRect().right)); return Math.abs(r('main > :not(.span)') - r('.scene')) > 2; })) off.push('the cards on today'); if (x.some(n => n > 2) || await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) off.push(g); await shot('wide-' + w + g.replace('/', '-')); }
    ok(!off.length, w + ' px: pages are centred' + (off.length ? ', not ' + off : ''));
  }
  if (doing('layout')) {   // on a computer the rule stays hidden until the question is answered
    p = await open({ viewport: { width: 1360, height: 800 }, hasTouch: false }); await p.goto(base + '#/today'); ok(await p.locator('.tabbar .wide:visible').count() === 2, 'computer: the name and Settings are in the menu'); await p.evaluate(() => Italiano.run(Italiano.stepQs('pp.c', 4)));
    const box = p.locator('.rulebox'); ok(await box.isVisible() && !await box.locator('.notes').count(), 'computer: no rule before the answer');
    if (await p.locator('.opt').count()) await p.locator('.opt').first().click(); else { await p.locator('.in').first().fill('x'); await p.keyboard.press('Enter'); }
    ok(await box.locator('.notes').isVisible(), 'computer: the rule after the answer'); await p.keyboard.press('n'); ok(await box.isHidden(), 'N hides the rule'); await p.keyboard.press('n'); ok(await box.isVisible(), 'N shows it again');
    await p.keyboard.press('Enter'); ok(!await box.locator('.notes').count(), 'computer: the next question hides it');
    p = await open({}); await p.goto(base + '#/today'); await p.evaluate(() => Italiano.run(Italiano.stepQs('pp.c', 4))); ok(await p.locator('.tabbar .wide:visible, .rail:visible, .rulebox:visible').count() === 0 && !await p.getByText('Show the rule').count(), 'phone: no computer parts, no rule before the answer');
  }
  if (doing('content')) {
    const r = await p.evaluate(() => { const all = [], bad = []; TOPIC_ORDER.forEach(t => QE.topic(t).writing.forEach(w => all.push(w[1]))); SITUATIONS.forEach(s => { s.phrases.forEach(f => all.push([f[0]].concat(f[2] || []))); s.lines.forEach(l => { if (l[0] === 'Tu') all.push([l[1]].concat(l[4] || [])); }); });
      const num = {}; for (let n = 2; n < 100; n++) num[Heard.spell(n)] = n; num.cento = 100; let figs = 0, clash = [];
      all.forEach(ans => ans.forEach(a => { let d = a.replace(/[\p{L}]+/gu, w => { const n = num[w.toLowerCase()]; if (n) figs++; return n || w; }); d = d[0].toUpperCase() + d.slice(1); if (!Heard.fits(d, ans)) bad.push(a + ' > ' + d); }));
      const set = {}; all.forEach(ans => ans.forEach(a => { const k = Heard.sound(a), c = QE.norm(a).replace(/[^\p{L} ']/gu, '').trim(); if (set[k] && set[k] !== c) clash.push(set[k] + ' = ' + c); set[k] = c; }));
      const no = [['Parlò', 'Parlo'], ['la amica', "l'amico"], ['nono', 'nonno'], ['due birra', 'due birre'], ['sono andata', 'sono andato'], ['capito', 'capitò']].filter(x => Heard.fits(x[0], [x[1]])), yes = [['Alle 8:30.', 'Alle otto e mezza.'], ['1 birra', 'una birra'], ['20 €', 'venti euro'], ['1/2 litro', 'mezzo litro'], ['Un amica', "un'amica"], ['Sono le 21', 'sono le ventuno'], ['1.500 euro', 'millecinquecento euro'], ['33', 'trentatré'], ['Si, a fame', 'Sì, ha fame']].filter(x => !Heard.fits(x[0], [x[1]]));
      return { n: all.flat().length, figs, bad, no, yes, clash }; });
    console.log('      dictated answers:', r.n, 'with figures:', r.figs, 'same sound:', r.clash.join(' | ')); ok(!r.bad.length && !r.no.length && !r.yes.length, 'every answer is right when dictated, and wrong forms are not ' + JSON.stringify([r.bad.slice(0, 5), r.no, r.yes]));
  }
  if (doing('content')) {   // comprehension: every row is well formed, and answers are marked as an examiner would
    const r = await p.evaluate(() => { const bad = [], ids = SITUATIONS.concat(STORIES).map(x => x.id); let n = 0; const kinds = {}, pos = {};
      ids.forEach(id => { const P = Comp.piece(id), N = P.lines.length; [false, true].forEach(cl => { const ks = Comp.keys(id, cl); if (ks.length < 6) bad.push(id + ' too few'); ks.forEach(k => { const q = Comp.question(k), say = m => bad.push(k + ' ' + m); n++; if (!q) return say('missing'); kinds[q.kind] = (kinds[q.kind] || 0) + 1;
        if (!(q.at[0] >= 0 && q.at[0] <= q.at[1] && q.at[1] < N)) say('line'); if (!q.prompt || !q.note) say('text'); if (q.topic && !TOPICS[q.topic]) say('topic ' + q.topic);
        if (/[\u2013\u2014]|n't\b|\bit's\b|\bhe's\b/i.test([q.prompt, q.note, q.choices || ''].join(' '))) say('style');
        if (q.choices) { if (new Set(q.choices).size !== (q.kind === 'tf' ? 3 : 4) || !q.choices.includes(q.ans[0])) say('choices'); if (q.kind === 'tf') pos[q.ans[0]] = (pos[q.ans[0]] || 0) + 1; }
        else { q.ans.forEach(a => { if (Comp.mark(q, a) !== 'ok') say('own answer: ' + a); if (Comp.mark(q, a.toUpperCase().replace(/[.!?]$/, '')) !== 'ok') say('capitals: ' + a); }); if (Comp.mark(q, 'xyz') !== 'no') say('accepts anything'); if (q.kind === 'gap' && !q.gap) say('gap'); if (q.kind === 'gr' && q.ans.some(a => q.prompt.includes('"' + a + '"'))) say('gives the answer away'); }
      }); }); if (Comp.piece(id).story) P.lines.forEach(l => { if (!l[1] || !l[2]) bad.push(id + ' line'); }); });
      const m = (k, a) => Comp.mark(Comp.question(k), a), t = [['c:rest:l0', 'Ordinano un tiramisu', 'ok'], ['c:rest:l0', 'un gelato', 'no'], ['c:train:l0', '40 minuti', 'ok'], ['c:hotel:l0', '1 piano', 'ok'], ['c:hotel:l1', 'alle 11', 'ok'], ['c:hotel:l1', 'alle 10', 'no'], ['c:plinio:l0', 'voleva studiare', 'ok'], ['c:plinio:l0', 'aveva paura', 'no'], ['c:shop:l4', "La provo subito", 'ok'], ['c:quaderno:l7', 'se cucinero per loro, saranno felici', 'near'], ['c:mail:l7', 'Te la portero', 'near'], ['c:hotel:l5', 'L’ho prenotato', 'no'], ['c:phone:l5', 'ha detto che arriverà alle 10', 'ok'], ['c:auto:l0', 'Prende il tram', 'ok'], ['c:auto:l0', 'in bicicletta', 'no']].filter(x => m(x[0], x[1]) !== x[2]).map(x => x.concat(m(x[0], x[1])));
      return { bad, n, kinds, pos, t }; });
    console.log('      comprehension questions:', r.n, JSON.stringify(r.kinds), JSON.stringify(r.pos)); ok(!r.bad.length, 'every question is well formed ' + r.bad.slice(0, 8).join(' | ')); ok(!r.t.length, 'short answers are marked by their key points ' + JSON.stringify(r.t));
  }
  if (doing('content')) {   // the installed app must open without a connection
    p = await open(); await p.evaluate(() => navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready)); await p.reload(); await p.waitForFunction('navigator.serviceWorker.controller');
    await p.context().setOffline(true); srv.closeAllConnections(); await p.reload(); ok(await p.locator('.hero').count() === 1 && await p.evaluate(() => document.fonts.load('700 20px "Josefin Sans"').then(f => f.length)) === 1, 'opens offline, with its font');
  }
  ok(!errs.length, 'no errors ' + errs.slice(0, 5).join(' | '));
  await b.close(); srv.close(); console.log(fails ? fails + ' failed' : 'all passed'); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
