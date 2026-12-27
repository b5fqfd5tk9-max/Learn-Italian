/* Morning reminders, version 2. Shared by the author's learning apps: the same file in each, never changed for one app alone.
   A phone cannot wake a web app by itself, so a timer in the owner's private repository sends the messages. The Italian app sets
   it up (starts: true) and makes the key that signs them, once; the key lives only in that private file. A linked device adds
   itself to the list there (reminders.json).

   const Remind = MorningReminder({ key: 'gr-remind', app: 'greek', id: () => 'greek-' + device, title: 'Greek review', icon: 'icon.png', sync: Sync, starts: false }); */
window.MorningReminder = function (app) {
  const LIST = 'reminders.json', Sync = app.sync; let id = null; try { id = localStorage.getItem(app.key); } catch (e) { /* no storage */ }
  const can = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const phone = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  const device = () => /iPhone|iPod/.test(navigator.userAgent) ? 'iPhone' : phone() ? 'iPad' : /Mac/.test(navigator.userAgent) ? 'Mac' : 'Another device';
  const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const text = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const worker = () => Promise.race([navigator.serviceWorker.ready, new Promise((_, no) => setTimeout(() => no(new Error('The app is not fully installed yet. Close it, open it again and try once more.')), 8000))]);
  async function makeKeys() {
    const k = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign']), { kty, crv, x, y, d } = await crypto.subtle.exportKey('jwk', k.privateKey);
    return { pub: text(await crypto.subtle.exportKey('raw', k.publicKey)), priv: { kty, crv, x, y, d } };
  }
  async function enrol() {
    let there = await Sync.look(LIST);
    if (app.starts && !(there && there.keys)) { await worker(); const keys = await makeKeys(); there = await Sync.edit(LIST, f => f && f.keys ? f : { v: 1, keys, devices: {} }); }
    if (!there || !there.keys) throw new Error('First switch on the morning reminder in the Italian app: this one uses the same timer.');
    const reg = await worker(), pub = there.keys.pub; let sub = await reg.pushManager.getSubscription();
    if (sub && !(sub.options && sub.options.applicationServerKey && text(sub.options.applicationServerKey) === pub)) { await sub.unsubscribe(); sub = null; }
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(pub) });
    const j = sub.toJSON(), me = app.id(), mine = { app: app.app, name: device(), sub: { endpoint: j.endpoint, keys: { p256dh: j.keys.p256dh, auth: j.keys.auth } } };
    const old = (there.devices || {})[me]; if (!old || old.sub.endpoint !== j.endpoint) await Sync.edit(LIST, f => Object.assign({}, f, { devices: Object.assign({}, f && f.devices, { [me]: mine }) }));
    id = me; localStorage.setItem(app.key, me); return reg;
  }
  async function on() {
    if (await Notification.requestPermission() !== 'granted') throw new Error('Notifications are not allowed for this app. Allow them in the settings of ' + (phone() ? 'your phone, under Notifications,' : 'your browser') + ' and try again.');   // first, while the tap still counts
    let reg; try { reg = await enrol(); } catch (e) { throw e.kind || e.name === 'Error' ? e : new Error('This device could not be registered for notifications. Try again later.'); }
    await reg.showNotification(app.title, { body: 'This is how a reminder will look.', icon: app.icon, tag: 'reminder' });
  }
  async function off() {
    await Sync.edit(LIST, f => { const mine = [id, app.id()].filter(k => f && (f.devices || {})[k]); if (!mine.length) return null; const d = Object.assign({}, f.devices); mine.forEach(k => { delete d[k]; }); return Object.assign({}, f, { devices: d }); });
    try { const s = await (await worker()).pushManager.getSubscription(); if (s) await s.unsubscribe(); } catch (e) { /* the timer no longer knows this device */ } id = null; localStorage.removeItem(app.key);
  }
  const isOn = () => !!id && can() && Notification.permission === 'granted';
  /* A phone can change its address for messages: put the new one in place when the app is opened. */
  return { can, phone, on, off, refresh: async () => { if (isOn() && Sync.linked) await enrol().catch(() => {}); }, makeKeys, bytes, get isOn() { return isOn(); } };
};
