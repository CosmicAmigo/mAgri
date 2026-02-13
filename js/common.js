if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js'));
}

function cacheSet(key, data){ localStorage.setItem(key, JSON.stringify({data, at:Date.now()})); }
function cacheGet(key){ try { return JSON.parse(localStorage.getItem(key) || '{}').data; } catch { return null; } }
window.ss = { cacheSet, cacheGet };
