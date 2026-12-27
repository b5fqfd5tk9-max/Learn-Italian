/* Linked devices: progress.json in the owner's own private GitHub repository. shared/link.js does the work; this says what is particular to this app.
   Nothing is sent anywhere until a device is linked in Settings. The access key stays in this device's localStorage: it is never
   part of the progress, a backup or a message. */
const Sync = LinkedDevices({
  key: 'italiano-sync', file: 'progress.json',
  hold: () => document.body.classList.contains('insession'),
  agree(there, first) {
    const before = Store.shared(); if (there) Store.merge(there, first);
    const mine = Store.shared(); return { changed: mine !== before, send: !there || Store.plain(there) !== mine ? mine : null };
  }
});
Store.onsave(() => Sync.soon());
