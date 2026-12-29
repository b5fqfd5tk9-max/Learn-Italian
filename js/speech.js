/* Italian aloud: a recording where there is one (content/audio.js), otherwise a voice on the device. */
const Speech = (function () {
  const synth = window.speechSynthesis;
  let run = 0;
  const all = () => synth ? synth.getVoices().filter(v => /^it([-_]|$)/i.test(v.lang)) : [];
  if (synth && synth.addEventListener) synth.addEventListener('voiceschanged', () => {});
  /* Better voices first: downloaded "enhanced" ones, then the usual Apple and Google voices. */
  const rank = v => (/premium/i.test(v.name + v.voiceURI) ? 0 : /enhanced/i.test(v.name + v.voiceURI) ? 1 : /siri|google|federica|alice|emma|luca|paola/i.test(v.name) ? 2 : 3);
  const voices = () => all().sort((a, b) => rank(a) - rank(b));
  function pick() { const vs = voices(); return vs.find(v => v.voiceURI === Store.S.set.voice) || vs[0]; }
  const plain = t => t.replace(/[{}]/g, '').replace(/\[([^|\]]*)\|[^\]]*\]/g, '$1');

  /* ---------- recordings ---------- */
  /* A line's id is a hash of its words, so a line that is edited stops matching its old recording. */
  function id(text) {
    const t = plain(text).trim().toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').replace(/\.+$/, '');
    let a = 0x811c9dc5, b = 0x1000193;
    for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 0x01000193); b = Math.imul(b ^ c, 0x5bd1e995) ^ (b >>> 13); }
    return (a >>> 0).toString(36) + (b >>> 0).toString(36).slice(-3);
  }
  const HAVE = { s: new Set(AUDIO.s.split(' ')), g: new Set(AUDIO.g.split(' ')) }; HAVE.s.delete(''); HAVE.g.delete('');
  /* Who speaks: s is a woman, g a man. "Tu" is always g, so the other speaker is always s. A text with no speakers keeps one voice. */
  const WOMEN = ['Giulia', 'Anna', 'Marta', 'Madre', 'Signora', 'Impiegata', 'Receptionist', 'Barista', 'Passante', 'Cameriera', 'Farmacista', 'Commessa', 'Segretaria', 'Nonna', 'Giornalista', 'Dottoressa', 'Chiara', 'Proprietaria'];
  const HERS = ['tenses', 'articles', 'possdem', 'impf', 'si', 'passive'];
  const voiceOf = (name, topic) => name ? (WOMEN.includes(name) ? 's' : 'g') : (HERS.includes(topic) ? 's' : 'g');
  function file(text, v) { const k = id(text), w = v || 's', o = w === 's' ? 'g' : 's'; return HAVE[w].has(k) ? 'audio/' + w + '/' + k + '.mp3' : HAVE[o].has(k) ? 'audio/' + o + '/' + k + '.mp3' : ''; }
  const files = () => ['s', 'g'].flatMap(v => [...HAVE[v]].map(k => 'audio/' + v + '/' + k + '.mp3'));
  const CACHE = 'audio-italiano';   // kept when the app is updated: a recording never changes under the same name
  const store = () => window.caches ? caches.open(CACHE).catch(() => null) : Promise.resolve(null);
  async function blob(f) {
    const c = await store(), hit = c && await c.match(f); if (hit) return hit.blob();
    const r = await fetch(f); if (!r.ok) throw new Error(f);
    const b = await r.blob(); if (c) c.put(f, new Response(b, { headers: { 'Content-Type': 'audio/mpeg' } })).catch(() => {});
    return b;
  }
  async function saved() { const c = await store(); if (!c) return 0; const have = new Set((await c.keys()).map(r => new URL(r.url).pathname.split('/').slice(-3).join('/'))); return files().filter(f => have.has(f)).length; }
  /* Fetch every recording. onStep(done, total). Resolves to the number that could not be fetched. */
  async function saveAll(onStep) {
    const list = files(), c = await store(); if (!c) return list.length; let i = 0, done = 0, bad = 0;
    await Promise.all([1, 2, 3, 4, 5, 6].map(async () => { while (i < list.length) { const f = list[i++]; try { if (!await c.match(f)) { const r = await fetch(f); if (!r.ok) throw 0; await c.put(f, r); } } catch (e) { bad++; } onStep(++done, list.length); } }));
    return bad;
  }
  /* One player is used for everything: once a tap has started it, iPhones let it start again without another. */
  const player = new Audio(); let url = '', ending = null, unlocked = false;
  const SILENCE = 'data:audio/wav;base64,' + btoa('\x52\x49\x46\x46\xb4\x01\x00\x00\x57\x41\x56\x45\x66\x6d\x74\x20\x10\x00\x00\x00\x01\x00\x01\x00\x40\x1f\x00\x00\x40\x1f\x00\x00\x01\x00\x08\x00\x64\x61\x74\x61\x90\x01\x00\x00' + '\x80'.repeat(400));   // a twentieth of a second
  function unlock() { if (unlocked || ending) return; player.src = SILENCE; const p = player.play(); if (p) p.then(() => { unlocked = true; }, () => {}); }
  ['pointerup', 'touchend', 'click', 'keydown'].forEach(e => document.addEventListener(e, unlock, { capture: true, passive: true }));
  function hush() { player.pause(); if (ending) { const f = ending; ending = null; f(true); } }
  /* Resolves true when it has been played or stopped, false when it could not be. */
  function sound(b, rate) {
    return new Promise(res => {
      hush(); if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(b);
      player.src = url; player.defaultPlaybackRate = player.playbackRate = rate || 1; player.preservesPitch = true; player.onloadedmetadata = () => { player.playbackRate = rate || 1; };   // some browsers forget the speed while loading
      let t = 0; const end = ok => { if (ending !== end) return res(ok); ending = null; clearTimeout(t); res(ok); }; ending = end;
      player.onended = () => { if (ending === end) end(true); }; player.onerror = () => { if (ending === end) end(false); };
      t = setTimeout(() => { if (ending === end) end(true); }, 60000);
      player.play().then(() => { unlocked = true; }, e => { if (ending === end) end(e && e.name === 'NotAllowedError'); });   // not allowed without a tap: stay quiet, the button still works
    });
  }

  /* o: v 's' or 'g' (who speaks), slow true, queue true (part of a longer run) */
  async function say(text, o) {
    o = o || {}; if (!o.queue) stop(); const me = run, f = file(text, o.v), rate = (+Store.S.set.rate || 0.9) * (o.slow ? 0.75 : 1);
    if (f) { try { const b = await blob(f); if (me !== run) return true; if (await sound(b, rate / 0.9)) return true; } catch (e) {} if (me !== run) return true; }   // recorded at the "clear" speed
    return speak(plain(text), o, rate, me);
  }
  /* Devices often ignore a slower rate (Apple's voices keep it for the first thing said only), so slow speech is said in pieces with a silence between them:
     word by word for "Slowly", three at a time for the Slow setting. A word of one or two letters stays with the next, as it is in speech. */
  function pieces(text, size) {
    const out = []; let hold = '', n = 0;
    text.split(/\s+/).filter(Boolean).forEach(w => { hold += (hold ? ' ' : '') + w; if (w.replace(/[^\p{L}\d]/gu, '').length > 2) n++; if (n && (n >= size || /[.,;:!?]$/.test(w))) { out.push(hold); hold = ''; n = 0; } });
    if (hold) { if (out.length) out[out.length - 1] += ' ' + hold; else out.push(hold); }
    return out;
  }
  const wait = ms => new Promise(r => setTimeout(r, ms)); let cut = 0, saying = null;   // cut: when speech was last stopped; saying is kept, or some browsers forget what they are saying
  async function speak(text, o, rate, me) {
    if (!synth) return false;
    const slow = o.slow ? 1 : +Store.S.set.rate < 0.8 ? 3 : 0, list = slow ? pieces(text, slow) : [text], since = Date.now() - cut;
    if (since < 120) await wait(120 - since);   // straight after a stop, the first sound would be lost
    for (let i = 0; i < list.length; i++) {
      if (me !== run) return true; if (i) { await wait(o.slow ? 300 : 200); if (me !== run) return true; }
      if (!await utter(list[i], o, rate)) return me !== run;   // stopped on purpose is not a failure
    }
    return true;
  }
  function utter(text, o, rate) {
    return new Promise(res => {
      const vs = voices(), v = pick(); if (!v) return res(false);
      /* A second voice for the other speaker only if it is as good as the first. The pitch is never changed: that made the words unclear. */
      const u = saying = new SpeechSynthesisUtterance(text), second = o.v === 's' && vs.find(x => x.name !== v.name && rank(x) <= rank(v));
      u.lang = 'it-IT'; u.voice = second || v; u.rate = rate;
      let done = false; const end = r => { if (!done) { done = true; clearTimeout(t); res(r); } };
      const t = setTimeout(() => end(true), 4000 + text.length * 160);   // some browsers never report the end
      u.onend = () => end(true); u.onerror = () => end(false);
      synth.speak(u);
    });
  }
  /* Play several lines in turn. onLine(i) is called before each, and with -1 at the end. */
  async function play(lines, onLine) {
    stop(); const me = run;
    for (let i = 0; i < lines.length; i++) {
      if (me !== run) return; onLine(i); if (lines[i + 1]) { const n = file(lines[i + 1].text, lines[i + 1].v); if (n) blob(n).catch(() => {}); }
      const ok = await say(lines[i].text, { v: lines[i].v, queue: true });
      if (me !== run) return; if (!ok) break;
      await new Promise(r => setTimeout(r, 350));
    }
    if (me === run) onLine(-1);
  }
  function stop() { run++; hush(); if (synth && (synth.speaking || synth.pending)) { synth.cancel(); cut = Date.now(); } }
  return { say, play, stop, pieces, sound: b => { stop(); return sound(b); }, voices, plain, id, file, files, voiceOf, saved, saveAll, ready: t => (t ? !!file(t) : HAVE.s.size > 0) || voices().length > 0 };
})();
