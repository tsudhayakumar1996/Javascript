// PageTurn app (module)
devlog('app.js (module)         readyState=' + document.readyState);

// ── Read the store config (created by config.js) ──
const config = window.PAGETURN_CONFIG;
document.getElementById('store-name').textContent = config.storeName;
devlog('app.js read config: ' + config.storeName);

// ── Theme toggle ──
document.getElementById('theme-toggle').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('pt-theme', next);
});

// ── Page lifecycle events ──
document.addEventListener('DOMContentLoaded', () => devlog('DOMContentLoaded'));
window.addEventListener('load', () => devlog('load'));

// TODO (Task 3): hide the splash screen.
//   const splash = document.getElementById('splash');
//   splash.classList.add('hidden');
// Try it inside a DOMContentLoaded listener first, then inside a load listener.
