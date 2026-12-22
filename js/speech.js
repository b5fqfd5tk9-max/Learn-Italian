/* Reading Italian aloud with the voices on the device. */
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
  function say(text, o) {
    o = o || {};
    return new Promise(res => {
      if (!synth) return res(false);
      const vs = voices(), v = pick(); if (!v) return res(false);
      const u = new SpeechSynthesisUtterance(plain(text));
      const second = o.other && vs.find(x => x.name !== v.name && rank(x) <= 2);
      u.lang = 'it-IT'; u.voice = second || v; u.rate = +Store.S.set.rate || 0.9; if (o.other && !second) u.pitch = 0.8;
      let done = false; const end = r => { if (!done) { done = true; clearTimeout(t); res(r); } };
      const t = setTimeout(() => end(true), 4000 + text.length * 160);   // some browsers never report the end
      u.onend = () => end(true); u.onerror = () => end(false);
      if (!o.queue) { run++; synth.cancel(); }
      synth.speak(u);
    });
  }
  /* Play several lines in turn. onLine(i) is called before each, and with -1 at the end. */
  async function play(lines, onLine) {
    stop(); const me = run;
    for (let i = 0; i < lines.length; i++) {
      if (me !== run) return; onLine(i);
      const ok = await say(lines[i].text, { other: lines[i].other, queue: true });
      if (me !== run) return; if (!ok) break;
      await new Promise(r => setTimeout(r, 350));
    }
    if (me === run) onLine(-1);
  }
  function stop() { run++; if (synth) synth.cancel(); }
  return { say, play, stop, voices, plain, ready: () => voices().length > 0 };
})();
