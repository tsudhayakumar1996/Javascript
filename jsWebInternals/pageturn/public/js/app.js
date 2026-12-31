import {PAGETURN_CONFIG} from "./config.js"
import './search.js';

// PageTurn app (module)
devlog('app.js (module)         readyState=' + document.readyState);

// ── Read the store config (created by config.js) ──
document.getElementById('store-name').textContent = PAGETURN_CONFIG.storeName;
devlog('app.js read config: ' + PAGETURN_CONFIG.storeName);

// ── Theme toggle ──
document.getElementById('theme-toggle').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('pt-theme', next);
});

// ── Page lifecycle events ──
document.addEventListener('DOMContentLoaded', () => devlog('DOMContentLoaded'));
window.addEventListener('load', () => {
  document.getElementById('splash').classList.add('hidden');
  devlog('load')
});

console.log(deferConst)
console.log(deferLet)
console.log(deferVar) 
console.log(deferFunction)
