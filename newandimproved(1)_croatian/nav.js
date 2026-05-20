// nav.js — Aegis navigacijski sustav (HR)

(function () {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  function isActive(href) {
    return currentPage === href ? 'class="active"' : '';
  }
  function navItemActive(href) {
    return currentPage === href ? 'active' : '';
  }
  function getLogoHTML() {
    const isDark = document.body.classList.contains('dark');
    const mode = isDark ? 'Noir' : 'Blanc';
    return `Aegis<span class="logo-slash">//</span><span class="logo-mode">${mode}</span>`;
  }

  const headerHTML = `
    <div class="container nav-wrapper">
      <a href="index.html" class="logo" id="aegisLogo" style="text-decoration:none;">${getLogoHTML()}</a>

      <nav id="nav">
        <a href="index.html" ${isActive('index.html')}>Početna</a>

        <div class="nav-item">
          <a href="basics.html" class="has-dropdown ${navItemActive('basics.html')}">Osnove</a>
          <div class="dropdown">
            <a href="basics.html#foundations">
              <span class="dd-icon">◈</span>
              <span class="dd-text">Temelji<small>CIA trojka · Ključni pojmovi</small></span>
            </a>
            <a href="basics.html#passwords">
              <span class="dd-icon">◈</span>
              <span class="dd-text">Lozinke & 2FA<small>Autentifikacija</small></span>
            </a>
            <a href="basics.html#privacy">
              <span class="dd-icon">◈</span>
              <span class="dd-text">Privatnost & Pretraživanje<small>HTTPS · VPN · Praćenje</small></span>
            </a>
            <div class="dropdown-divider"></div>
            <a href="basics.html#devices">
              <span class="dd-icon">◈</span>
              <span class="dd-text">Uređaji & Mreže<small>Vatrozidi · Ažuriranja</small></span>
            </a>
            <a href="basics.html#data">
              <span class="dd-icon">◈</span>
              <span class="dd-text">Podaci & Sigurnosne kopije<small>Enkripcija · Pravilo 3-2-1</small></span>
            </a>
          </div>
        </div>

        <div class="nav-item">
          <a href="threats.html" class="has-dropdown ${navItemActive('threats.html')}">Prijetnje</a>
          <div class="dropdown">
            <a href="threats.html#phishing-details">
              <span class="dd-icon">◈</span>
              <span class="dd-text">Phishing<small>E-mail prijevare</small></span>
            </a>
            <a href="threats.html#malware-details">
              <span class="dd-icon">◈</span>
              <span class="dd-text">Malware & Ransomware<small>Zlonamjerni softver</small></span>
            </a>
            <a href="threats.html#mitm-details">
              <span class="dd-icon">◈</span>
              <span class="dd-text">MitM & DDoS<small>Mrežni napadi</small></span>
            </a>
            <div class="dropdown-divider"></div>
            <a href="threats.html#cred-details">
              <span class="dd-icon">◈</span>
              <span class="dd-text">Punjenje vjerodajnicama<small>Krađa lozinki</small></span>
            </a>
          </div>
        </div>

        <div class="nav-item">
          <a href="advanced.html" class="has-dropdown ${navItemActive('advanced.html')}">Napredno</a>
          <div class="dropdown">
            <a href="advanced.html#web">
              <span class="dd-icon">◈</span>
              <span class="dd-text">Web sigurnost<small>XSS · SQL injekcija · CTF</small></span>
            </a>
            <a href="advanced.html#kriptografija">
              <span class="dd-icon">◈</span>
              <span class="dd-text">Kriptografija<small>Base64 · Vigenerova šifra</small></span>
            </a>
            <a href="advanced.html#os">
              <span class="dd-icon">◈</span>
              <span class="dd-text">Operativni sustavi<small>Windows · Linux · macOS</small></span>
            </a>
            <div class="dropdown-divider"></div>
            <a href="advanced.html#forenzika">
              <span class="dd-icon">◈</span>
              <span class="dd-text">Forenzika & Reverzno inženjerstvo<small>Analiza · IDS · IPS</small></span>
            </a>
          </div>
        </div>

        <a href="quiz.html" ${isActive('quiz.html')}>Kviz</a>
        <a href="contact.html" ${isActive('contact.html')}>Kontakt</a>
      </nav>

      <div class="nav-actions">
        <button id="darkToggle" aria-label="Promijeni temu">◑ NAČIN</button>
        <div id="menuToggle" class="menu-toggle" aria-label="Otvori izbornik" aria-expanded="false">≡</div>
      </div>
    </div>
  `;

  const header = document.querySelector('header');
  if (header) header.innerHTML = headerHTML;

  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 10);
  });

  document.addEventListener('modeChanged', () => {
    const logo = document.getElementById('aegisLogo');
    if (logo) logo.innerHTML = getLogoHTML();
  });
})();
