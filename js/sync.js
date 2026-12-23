/* Linked devices: keeps one copy of the progress in the owner's own private GitHub repository and combines it with this device's.
   Nothing is sent anywhere until a device is linked in Settings. The access key stays in this device's localStorage: it is never
   part of the progress, a backup or a message. */
const Sync = (function () {
  const KEY = 'italiano-sync', API = 'https://api.github.com/repos/', FILE = 'progress.json';
  let C = null, busy = null, again = false, timer = 0, quiet = false, state = '', error = '', failed = 0;
  const heard = [];
  try { C = JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { C = null; }
  const keep = () => { if (C) localStorage.setItem(KEY, JSON.stringify(C)); else localStorage.removeItem(KEY); };
  const tell = changed => heard.forEach(f => f(changed));
  const practising = () => document.body.classList.contains('insession');
  class Trouble extends Error { constructor(kind, msg) { super(msg); this.kind = kind; } }

  async function call(cfg, path, opt) {
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 25000); let r, body = null;
    try {
      r = await fetch(API + cfg.repo + path, Object.assign({ cache: 'no-store', signal: stop.signal, headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + cfg.key } }, opt));
      try { body = await r.json(); } catch (e) { if (r.ok) throw e; }
    } catch (e) { throw new Trouble('offline', 'GitHub could not be reached. Your progress is safe on this device and will be sent next time.'); }
    finally { clearTimeout(t); }
    if (r.status === 401) throw new Trouble('key', 'GitHub did not accept the access key. It may have expired or been mistyped. Unlink this device, then link it with a new key.');
    if (r.status === 429 || (r.status === 403 && r.headers.get('x-ratelimit-remaining') === '0')) throw new Trouble('offline', 'GitHub asked the app to wait. It will try again later.');
    if (r.status === 403) throw new Trouble('key', 'The access key is not allowed to do this. It needs the Contents permission, set to read and write.');
    if (r.status >= 500) throw new Trouble('offline', 'GitHub is having trouble. The app will try again later.');
    return { status: r.status, ok: r.ok, body };
  }
  const pack = s => { const b = new TextEncoder().encode(s); let out = ''; for (let i = 0; i < b.length; i += 8192) out += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(out); };
  const unpack = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, '')), c => c.charCodeAt(0)));
  const lost = () => new Trouble('key', 'The repository was not found. Check its name, and that the access key covers it.');

  async function read(cfg, file = FILE) {
    const r = await call(cfg, '/contents/' + file); if (r.status === 404) return null; if (!r.ok || !r.body.sha) throw new Trouble('file', 'GitHub sent an answer the app did not understand.');
    let text = r.body.encoding === 'base64' ? r.body.content : '';
    if (!text && r.body.size) { const b = await call(cfg, '/git/blobs/' + r.body.sha); if (!b.ok) throw new Trouble('file', 'The saved progress could not be read.'); text = b.body.content; }   // over 1 MB
    let data; try { data = JSON.parse(unpack(text)); } catch (e) { throw new Trouble('file', 'The saved progress on GitHub is damaged. Nothing was changed. GitHub keeps the earlier versions.'); }
    return { sha: r.body.sha, data };
  }
  /* Fetch, combine, send. If the other device got there first, GitHub refuses the save and the round starts again. */
  async function round(cfg) {
    for (let n = 0; n < 4; n++) {
      const there = await read(cfg);
      if (practising() || cfg !== C) { again = true; return; }
      const before = Store.shared(); quiet = true;
      try { if (there) Store.merge(there.data, !!cfg.first); } catch (e) { throw new Trouble('file', 'The file on GitHub is not progress from this app. Nothing was changed.'); } finally { quiet = false; }
      const mine = Store.shared(); if (mine !== before) tell(true);
      if (!there || Store.plain(there.data) !== mine) {
        const r = await call(cfg, '/contents/' + FILE, { method: 'PUT', body: JSON.stringify(Object.assign({ message: 'Update progress', content: pack(mine) }, there ? { sha: there.sha } : {})) });
        if (r.status === 409 || r.status === 422) { await new Promise(f => setTimeout(f, 400 * (n + 1))); continue; }
        if (r.status === 404) throw lost(); if (!r.ok) throw new Trouble('file', 'GitHub did not save the progress. The app will try again later.');
      }
      if (cfg !== C) return;
      cfg.first = false; cfg.last = Date.now(); keep(); return;
    }
    throw new Trouble('offline', 'Another device was saving at the same time. The app will try again later.');
  }
  /* Other small files in the same repository (js/remind.js). `change` gets what is there and returns what should be; the same object means no change. */
  async function edit(file, change) {
    if (!C) throw new Error('Link this device first.'); const cfg = C;
    for (let n = 0; n < 5; n++) {
      const there = await read(cfg, file), was = there ? there.data : null, next = change(was); if (next === was) return was;
      const r = await call(cfg, '/contents/' + file, { method: 'PUT', body: JSON.stringify(Object.assign({ message: 'Update reminders', content: pack(JSON.stringify(next)) }, there ? { sha: there.sha } : {})) });
      if (r.ok) return next; if (r.status !== 409 && r.status !== 422) throw lost(); await new Promise(f => setTimeout(f, 400 * (n + 1)));
    }
    throw new Trouble('offline', 'Another device was saving at the same time. Try again in a moment.');
  }
  const look = async file => { const r = await read(C, file); return r && r.data; }, has = async file => (await call(C, '/contents/' + file)).ok, about = async () => (await call(C, '')).body || {};
  function now() {
    if (!C) return Promise.resolve(); if (busy) { again = true; return busy; } if (practising()) { again = true; return Promise.resolve(); }
    clearTimeout(timer); again = false; state = 'busy'; tell(false);
    busy = round(C).then(() => { state = ''; error = ''; failed = 0; }, e => { state = 'error'; error = e.kind ? e.message : 'Something went wrong. Your progress is safe on this device.'; failed = Date.now(); if (!e.kind) console.warn(e); })
      .then(() => { busy = null; tell(false); if (again && C && !practising()) soon(); });
    return busy;
  }
  function soon() { if (!C || quiet) return; clearTimeout(timer); timer = setTimeout(() => { if (!practising()) now(); }, 2500); }   // practice saves once more when it ends

  async function link(repo, key) {
    repo = repo.trim().replace(/^(https?:\/\/)?(www\.)?github\.com\//i, '').replace(/\.git$|\/+$/g, ''); key = key.trim();
    if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) throw new Error('Write the repository as account/name, for example yourname/si-progress.');
    if (!/^[\x21-\x7e]+$/.test(key)) throw new Error('Paste the access key from GitHub.');
    const cfg = { repo, key, first: true, last: 0 }, r = await call(cfg, '');
    if (!r.ok) throw lost();
    if (r.body.private !== true) throw new Error('That repository is public, so anyone could read your progress. Make it private, or use another one.');
    C = cfg; await (busy || Promise.resolve()); await now();
    if (state === 'error') { const m = error; if (cfg.first) { C = null; keep(); state = error = ''; tell(false); } throw new Error(m); }
  }
  function unlink() { C = null; clearTimeout(timer); state = error = ''; keep(); tell(false); }

  Store.onsave(soon);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && C && Date.now() - Math.max(C.last || 0, failed) > 20000) now(); });
  window.addEventListener('online', () => now());
  return { now, link, unlink, edit, look, has, about, listen: f => heard.push(f), get linked() { return !!C; }, get repo() { return C ? C.repo : ''; }, get last() { return C ? C.last : 0; }, get state() { return state; }, get error() { return error; } };
})();
