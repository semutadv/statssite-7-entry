// NusaStat boot: navigation, routing and the small interactions. The pages
// themselves live in views.js; this file only wires them up.

function buildNav() {
  const nav = document.getElementById('nav');
  for (const page of PAGES) {
    const a = document.createElement('a');
    a.className = 'nav-link';
    a.href = page.hash;
    a.textContent = page.label;
    nav.appendChild(a);
  }
}

function buildFooter() {
  const foot = document.getElementById('foot-note');
  foot.textContent = 'NusaStat — situs peraga statistik Indonesia. Angka resmi dari BPS & World Bank, dicek November 2026. Bukan situs resmi pemerintah.';
}

window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', () => {
  buildNav();
  buildFooter();
  render();
});
