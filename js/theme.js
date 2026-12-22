/* Light and dark: follow the device, or stay light or dark. Runs in <head> so that the page never flashes the wrong colours. */
(function () {
  var KEY = 'italiano-theme';
  var mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  var pref = 'auto';
  try { pref = localStorage.getItem(KEY) || 'auto'; } catch (e) {}
  function apply() {
    var dark = pref === 'dark' || (pref === 'auto' && mq && mq.matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', dark ? '#13110e' : '#f6f3ec');
  }
  window.PaperTheme = {
    get: function () { return pref; },
    set: function (p) { pref = p === 'light' || p === 'dark' ? p : 'auto'; try { localStorage.setItem(KEY, pref); } catch (e) {} apply(); }
  };
  if (mq) { if (mq.addEventListener) mq.addEventListener('change', apply); else if (mq.addListener) mq.addListener(apply); }
  apply();
})();
