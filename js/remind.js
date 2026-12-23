/* Morning reminders. A phone cannot wake a web app by itself, so a timer in the owner's private repository (TIMER, a GitHub workflow)
   runs reminders/send.mjs from this repository. The app registers this device in reminders.json there, through the link in js/sync.js.
   The key that signs the messages is made here once and lives only in that private file. */
const Remind = (function () {
  const FILE = 'reminders.json', FLOW = '.github/workflows/reminders.yml', KEY = 'italiano-remind';
  const TIMER = `name: Reminders
on:
  schedule:
    - cron: '47 4,5 * * *'
    - cron: '17 5,6,7 * * *'
  workflow_dispatch:
permissions:
  contents: write
concurrency: reminders
jobs:
  send:
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      - run: |
          curl -fsSL --retry 3 https://raw.githubusercontent.com/b5fqfd5tk9-max/Learn-Italian/main/reminders/send.mjs -o send.mjs
          node send.mjs
        env:
          GITHUB_TOKEN: \${{ github.token }}
`;
  const can = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const id = () => localStorage.getItem('italiano-device') || 'device', saved = () => localStorage.getItem(KEY) || '';
  const phone = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  const name = () => /iPhone|iPod/.test(navigator.userAgent) ? 'iPhone' : phone() ? 'iPad' : /Mac/.test(navigator.userAgent) ? 'Mac' : 'Another device';
  const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)), text = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const worker = () => Promise.race([navigator.serviceWorker.ready, new Promise((_, no) => setTimeout(() => no(new Error('The app is not fully installed yet. Close it, open it again and try once more.')), 8000))]);
  async function makeKeys() { const k = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign']), { kty, crv, x, y, d } = await crypto.subtle.exportKey('jwk', k.privateKey); return { pub: text(await crypto.subtle.exportKey('raw', k.publicKey)), priv: { kty, crv, x, y, d } }; }
  async function enrol() {
    const reg = await worker(), fresh = await makeKeys(), all = await Sync.edit(FILE, d => d && d.keys ? d : { v: 1, keys: fresh, devices: {} });
    let sub = await reg.pushManager.getSubscription(); const same = sub && sub.options && sub.options.applicationServerKey && text(sub.options.applicationServerKey) === all.keys.pub;
    if (sub && !same) { await sub.unsubscribe(); sub = null; }
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(all.keys.pub) });
    const j = sub.toJSON(), mine = { app: 'si', name: name(), sub: { endpoint: j.endpoint, keys: { p256dh: j.keys.p256dh, auth: j.keys.auth } } };
    await Sync.edit(FILE, d => JSON.stringify(d.devices[id()]) === JSON.stringify(mine) ? d : Object.assign({}, d, { devices: Object.assign({}, d.devices, { [id()]: mine }) }));
    localStorage.setItem(KEY, j.endpoint); return reg;
  }
  async function on() {
    const p = await Notification.requestPermission();   // first, while the tap still counts
    if (p !== 'granted') throw new Error('Notifications are not allowed for S\u00ec. Allow them in the settings of ' + (phone() ? 'your phone, under Notifications,' : 'your browser') + ' and try again.');
    let reg; try { reg = await enrol(); } catch (e) { if (e.kind || !e.name || e.name === 'Error') throw e; throw new Error('This device could not be registered for notifications. Try again later.'); }
    await reg.showNotification('S\u00ec', { body: 'This is how a reminder will look.', icon: 'icons/icon-192.png', tag: 'reminder' });
  }
  async function off() {
    await Sync.edit(FILE, d => { if (!d || !d.devices[id()]) return d; const devices = Object.assign({}, d.devices); delete devices[id()]; return Object.assign({}, d, { devices }); });
    localStorage.removeItem(KEY); try { const s = await (await worker()).pushManager.getSubscription(); if (s) await s.unsubscribe(); } catch (e) { /* the timer no longer knows this device */ }
  }
  /* A phone can change its address for messages; put the new one in place when the app is opened. */
  async function refresh() { if (!saved() || !Sync.linked || !can() || Notification.permission !== 'granted') return; try { const s = await (await worker()).pushManager.getSubscription(); if (!s || s.endpoint !== saved()) await enrol(); } catch (e) { /* next time */ } }
  /* Is the timer in place, and what happened last? */
  async function status() { const [timer, log, repo] = [await Sync.has(FLOW), await Sync.look('reminders-sent.json'), await Sync.about()], me = log && log.devices && log.devices[id()]; return { timer, last: me ? me.day : '', failed: me ? me.failed : '', add: 'https://github.com/' + Sync.repo + '/new/' + encodeURIComponent(repo.default_branch || 'main') + '?filename=' + encodeURIComponent(FLOW) + '&value=' + encodeURIComponent(TIMER) }; }
  /* Another app of the owner's (Practice room) makes a code for its own notifications; pasted here once, the same timer serves it too. */
  const OTHERS = { practice: 'Practice room', greek: 'Greek review' };
  async function add(code) {
    let x; try { const m = code.replace(/\s+/g, '').match(/REM1\.([\w-]+)/); x = JSON.parse(new TextDecoder().decode(bytes(m[1]))); } catch (e) { x = null; }
    const str = v => typeof v === 'string' && /^[\w-]+$/.test(v);
    if (!x || !OTHERS[x.app] || !str(x.id) || !x.sub || !/^https:\/\//.test(x.sub.endpoint) || !str(x.sub.p256dh) || !str(x.sub.auth) || !x.keys || !str(x.keys.pub) || !x.keys.priv || !str(x.keys.priv.d)) throw new Error('That is not a whole reminder code. Copy it again in the other app and paste all of it.');
    const { kty, crv, x: X, y, d } = x.keys.priv, mine = { app: x.app, name: String(x.name || 'device').slice(0, 30), keys: { pub: x.keys.pub, priv: { kty, crv, x: X, y, d } }, sub: { endpoint: x.sub.endpoint, keys: { p256dh: x.sub.p256dh, auth: x.sub.auth } } }, fresh = await makeKeys();
    await Sync.edit(FILE, f => { f = f && f.keys ? f : { v: 1, keys: fresh, devices: {} }; return Object.assign({}, f, { devices: Object.assign({}, f.devices, { [x.app + '-' + x.id]: mine }) }); }); return OTHERS[x.app];
  }
  const drop = k => Sync.edit(FILE, f => { if (!f || !f.devices[k]) return f; const devices = Object.assign({}, f.devices); delete devices[k]; return Object.assign({}, f, { devices }); });
  async function others() { const [f, log] = [await Sync.look(FILE), await Sync.look('reminders-sent.json')]; return Object.entries(f && f.devices || {}).filter(([, d]) => OTHERS[d.app]).map(([k, d]) => { const l = log && log.devices && log.devices[k] || {}; return { key: k, title: OTHERS[d.app] + ', ' + d.name, last: l.day || '', failed: l.failed && (!l.gone || l.gone === d.sub.endpoint) ? l.failed : '' }; }); }
  return { can, phone, add, drop, others, on, off, refresh, status, TIMER, get isOn() { return !!saved() && can() && Notification.permission === 'granted'; } };
})();
