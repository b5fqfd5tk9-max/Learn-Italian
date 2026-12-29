/* Makes the recordings in audio/ with ElevenLabs, for lines that do not have one yet.
   node tools/record.js list    count the lines and characters still to record (free)
   node tools/record.js make    record them (uses ElevenLabs credits, about one a character)
   node tools/record.js index   rewrite content/audio.js from the files in audio/
   Needs Playwright. The key comes from ELEVENLABS_API_KEY, or from a proxy that adds it. */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'audio'), DO = process.argv[2] || 'list';
const VOICES = { s: 'uV2Bhcm1HwmAqPqkbjfl', g: 'fzDFBB4mgvMlL36gPXcz' };   // Sara, Giovanni
const first = '(^|[^a-zàèéìòù])(io sono|sono|ero|ero molto|sono molto|mi sono|sono mai|se fossi|sarei|sono sempre) (molto |mai |più |sempre )?';
const HER = new RegExp(first + '\\w+a(?![a-zàèéìòù])|quando ero piccola|da piccola', 'i'), HIM = new RegExp(first + '\\w+o(?![a-zàèéìòù])|essere venuto', 'i');
const say = t => t.replace(/ \(\d+\)/g, '');   // a year given both in words and in figures

async function lines() {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
  const srv = http.createServer((q, r) => { let f = decodeURIComponent(q.url.split('?')[0]); if (f === '/') f = '/index.html'; const p = path.join(ROOT, f); if (!fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(0);
  const b = await chromium.launch(), p = await b.newPage(); await p.goto('http://localhost:' + srv.address().port + '/'); await p.waitForFunction('window.Italiano');
  const all = await p.evaluate(() => {
    const out = [], add = (k, t, v, en) => { t = Speech.plain(t).trim(); out.push({ k, t, v: v || '', id: Speech.id(t), en }); };
    SITUATIONS.forEach(s => s.lines.forEach(l => add('talk', l[1], Speech.voiceOf(l[0]))));
    STORIES.forEach(s => s.lines.forEach(l => add('talk', l[1], l[0] ? Speech.voiceOf(l[0]) : s.v)));
    TOPIC_ORDER.forEach(t => QE.topic(t).reading.lines.forEach(l => add('read', l[1], l[0] ? Speech.voiceOf(l[0]) : Speech.voiceOf(null, t))));
    SITUATIONS.forEach(s => s.phrases.forEach(x => add('phrase', x[0])));
    TOPIC_ORDER.forEach(t => { const T = QE.topic(t); T.models.forEach(m => add('model', m[0])); T.writing.forEach(w => add('write', w[1][0], '', w[0])); });
    TOPIC_ORDER.forEach(t => STEPS[t].forEach(s => { const T = QE.topic(t), k = t + '.' + s.k, seen = new Set(); for (let quiet = 0; quiet < 12;) { const n = seen.size; Italiano.stepIds(k, 60, true).concat(Italiano.stepChoiceIds(k, 60)).forEach(q => seen.add(q)); quiet = seen.size === n ? quiet + 1 : 0; }
      seen.forEach(q => { const it = T.make(q); if (it && it.say && /[.!?]$/.test(it.say) && it.say.split(' ').length > 2) add('drill', it.say); }); }));
    Object.values(EXAMPLES).forEach(x => add('example', x.it, '', x.en));
    const v = Italiano.vocab(); v.ENTRIES.forEach(e => add('word', v.sayText(e), e.code[0] === 'f' ? 's' : e.code[0] === 'm' ? 'g' : ''));
    return out;
  });
  await b.close(); srv.close();
  const got = new Map(), res = []; let turn = 0;
  const put = (x, v) => { const key = v + x.id, clash = got.get(key); if (clash) { return; } got.set(key, x); res.push(Object.assign({}, x, { v })); };
  all.filter(x => x.k === 'talk' || x.k === 'read').forEach(x => put(x, x.v));
  all.filter(x => x.k !== 'talk' && x.k !== 'read').forEach(x => {
    const force = x.k === 'word' ? '' : HER.test(x.t) ? 's' : HIM.test(x.t) ? 'g' : '';
    if (force) return put(x, force);
    if (got.has('s' + x.id) || got.has('g' + x.id)) return;
    const made = ['s', 'g'].find(v => fs.existsSync(path.join(OUT, v, x.id + '.mp3')));   // either voice will do, so keep the one there is
    put(x, made || x.v || 'sg'[turn++ % 2]);
  });
  res.forEach(x => { x.text = say(x.t); if (x.k !== 'word' && !/[.!?]$/.test(x.text)) x.text += /\?$/.test(x.en || '') ? '?' : '.'; });
  return res;
}
async function one(x) {
  const body = { text: x.text, model_id: 'eleven_multilingual_v2', voice_settings: { stability: 0.6, similarity_boost: 0.75, speed: 0.92 } };
  if (x.k === 'word') body.previous_text = 'Adesso leggo alcune parole italiane.';
  if (x.seed) body.seed = x.seed;
  const args = ['-sS', '-m', '60', '-w', '%{http_code}', '-o', x.file + '.part', '-H', 'content-type: application/json'];
  if (process.env.ELEVENLABS_API_KEY) args.push('-H', 'xi-api-key: ' + process.env.ELEVENLABS_API_KEY);
  args.push('-d', JSON.stringify(body), 'https://api.elevenlabs.io/v1/text-to-speech/' + VOICES[x.v] + '?output_format=mp3_44100_64');
  for (let n = 0; ; n++) {
    const code = await new Promise(r => cp.execFile('curl', args, (e, o) => r(e ? 'x' : o.trim())));
    if (code === '200') { fs.renameSync(x.file + '.part', x.file); return; }
    const why = fs.existsSync(x.file + '.part') ? fs.readFileSync(x.file + '.part', 'latin1').slice(0, 400) : ''; fs.rmSync(x.file + '.part', { force: true });
    if (n > 4 || !(code === 'x' || code === '429' || code[0] === '5')) throw new Error(code + ' ' + why);
    await new Promise(r => setTimeout(r, 1500 * 2 ** n));
  }
}
function index() {
  const f = v => fs.readdirSync(path.join(OUT, v)).filter(n => /\.mp3$/.test(n)).map(n => n.slice(0, -4)).sort().join(' ');
  fs.writeFileSync(path.join(ROOT, 'content/audio.js'), "/* Which lines have a recording: s Sara, g Giovanni. Written by tools/record.js. */\nconst AUDIO = {\n  s: '" + f('s') + "',\n  g: '" + f('g') + "'\n};\n");
}
(async () => {
  for (const v in VOICES) fs.mkdirSync(path.join(OUT, v), { recursive: true });
  if (DO === 'index') return index();
  const all = await lines(), ids = new Map();
  all.forEach(x => { x.file = path.join(OUT, x.v, x.id + '.mp3'); const n = x.t.toLowerCase().replace(/\.+$/, ''); if (ids.has(x.id) && ids.get(x.id) !== n) throw new Error('two lines share an id: ' + n + ' / ' + ids.get(x.id)); ids.set(x.id, n); });
  if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify(all, null, 1));
  const todo = all.filter(x => !fs.existsSync(x.file)), sum = a => a.reduce((n, x) => n + x.text.length, 0);
  console.log(all.length + ' recordings in all; to make: ' + todo.length + ', ' + sum(todo) + ' characters');
  if (DO !== 'make') return;
  let i = 0, stop = null; await Promise.all([1, 2, 3, 4].map(async () => { while (i < todo.length && !stop) { const x = todo[i++]; try { await one(x); } catch (e) { stop = e; } } }));
  index(); if (stop) { console.error('stopped: ' + stop.message); process.exit(1); } console.log('done');
})();
