// ── LANGUAGE ──────────────────────────────────────────────────────────────
let currentLang = localStorage.getItem('cq_lang') || 'ru';
// ── AUTH CHECK ──
function isLoggedIn() {
  return localStorage.getItem('cq_user') !== null;
}

function requireAuth(redirectBack) {
  if (!isLoggedIn()) {
    localStorage.setItem('cq_redirect', redirectBack || window.location.href);
    window.location.href = 'register.html';
    return false;
  }
  return true;
}

function getUser() {
  return JSON.parse(localStorage.getItem('cq_user') || 'null');
}
function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('cq_lang', lang);
  applyTranslations();
  updateLangButtons();
}

function t(page, key) {
  const tr = TRANSLATIONS[currentLang];
  if (!tr || !tr[page]) return '';
  return tr[page][key] || TRANSLATIONS.ru[page][key] || '';
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const [page, key] = el.getAttribute('data-i18n').split('.');
    const text = TRANSLATIONS[currentLang]?.[page]?.[key];
    if (text !== undefined) el.textContent = text;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const [page, key] = el.getAttribute('data-i18n-ph').split('.');
    const text = TRANSLATIONS[currentLang]?.[page]?.[key];
    if (text !== undefined) el.placeholder = text;
  });
}

function updateLangButtons() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
}

// ── NAV INJECTION ──────────────────────────────────────────────────────────
function renderNav(activePage) {
  const pages = [
    { key: 'home', href: 'index.html', i18n: 'nav.home' },
    { key: 'test', href: 'register.html', i18n: 'nav.test' },
    { key: 'map', href: 'map.html', i18n: 'nav.map' },
    { key: 'cost', href: 'cost.html', i18n: 'nav.cost' },
    { key: 'stories', href: 'stories.html', i18n: 'nav.stories' },
    { key: 'chatbot', href: 'chatbot.html', i18n: 'nav.chatbot' },
    { key: 'profile', href: 'profile.html', i18n: 'nav.profile' },
  ];

  const navLinks = pages.map(p => {
    const [pg, key] = p.i18n.split('.');
    const label = TRANSLATIONS[currentLang]?.[pg]?.[key] || TRANSLATIONS.ru[pg][key];
    const active = activePage === p.key ? 'active' : '';
    return `<a href="${p.href}" class="${active}" data-i18n="${p.i18n}">${label}</a>`;
  }).join('');

  const langBtns = ['ru', 'uz', 'en'].map(l =>
    `<button class="lang-btn ${l === currentLang ? 'active' : ''}" data-lang="${l}" onclick="setLang('${l}')">${l.toUpperCase()}</button>`
  ).join('');

  const isLoggedIn = localStorage.getItem('cq_logged_in') === 'true';
  const authBtn = isLoggedIn
    ? `<button onclick="logout()" class="btn btn-outline btn-sm" style="font-size:13px">Выйти</button>`
    : `<a href="register.html" class="btn btn-primary btn-sm" style="font-size:13px">Войти</a>`;

  const html = `
    <nav class="navbar" id="navbar">
      <a href="index.html" class="logo">Career<span>Quest</span></a>
      <div class="nav-links" id="nav-links">${navLinks}</div>
      <div class="nav-right" style="display:flex;align-items:center;gap:12px;">
        <div class="lang-switcher">${langBtns}</div>
        ${authBtn}
        <button class="hamburger" id="hamburger" onclick="toggleMenu()">☰</button>
      </div>
    </nav>`;

  const placeholder = document.getElementById('nav-placeholder');
  if (placeholder) placeholder.innerHTML = html;
}

function toggleMenu() {
  const nav = document.querySelector('.navbar');
  const links = document.getElementById('nav-links');
  if (!links) return;
  const isOpen = links.style.display === 'flex';
  if (isOpen) {
    links.style.cssText = '';
  } else {
    links.style.cssText = `display:flex;flex-direction:column;position:fixed;top:70px;left:0;right:0;
      background:white;padding:16px;border-bottom:1px solid var(--border);gap:4px;z-index:999;`;
  }
}

// ── FOOTER INJECTION ───────────────────────────────────────────────────────
function renderFooter() {
  const l = TRANSLATIONS[currentLang]?.footer || TRANSLATIONS.ru.footer;
  const html = `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="footer-logo">Career<span>Quest</span></div>
            <div class="footer-tagline" data-i18n="footer.tagline">${l.tagline}</div>
          </div>
          <div>
            <div class="footer-col-title" data-i18n="footer.platform">${l.platform}</div>
            <div class="footer-links">
              <a href="test.html" data-i18n="footer.links_test">${l.links_test}</a>
              <a href="map.html" data-i18n="footer.links_map">${l.links_map}</a>
              <a href="cost.html" data-i18n="footer.links_cost">${l.links_cost}</a>
              <a href="simulation.html" data-i18n="footer.links_sim">${l.links_sim}</a>
            </div>
          </div>
          <div>
            <div class="footer-col-title" data-i18n="footer.product">${l.product}</div>
            <div class="footer-links">
              <a href="stories.html" data-i18n="footer.links_stories">${l.links_stories}</a>
              <a href="#" data-i18n="footer.links_about">${l.links_about}</a>
              <a href="#" data-i18n="footer.links_contact">${l.links_contact}</a>
              <a href="#" data-i18n="footer.links_privacy">${l.links_privacy}</a>
            </div>
          </div>
          <div>
            <div class="footer-col-title">CareerQuest</div>
            <div class="footer-links">
              <a href="profile.html" data-i18n="nav.profile">${l.links_test}</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span data-i18n="footer.copy">${l.copy}</span>
        </div>
      </div>
    </footer>`;
  const placeholder = document.getElementById('footer-placeholder');
  if (placeholder) placeholder.innerHTML = html;
}

function logout() {
  localStorage.removeItem('cq_logged_in');
  window.location.href = 'index.html';
}

// ── INIT ───────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const activePage = document.body.dataset.page || 'home';
  renderNav(activePage);
  renderFooter();
  applyTranslations();
  updateLangButtons();
});
