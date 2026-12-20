(function () {
  var BASE = "https://tyagoalves.github.io";

  var HEADER_HTML =
    '<div class="wrap">' +
    '  <a class="logo" href="' + BASE + '/">' +
    '    <img class="avatar-mini" src="https://avatars.githubusercontent.com/u/111445741?v=4" alt="Foto de perfil de Tyago Alves">' +
    '    <span>' +
    '      <span class="word">Tyago<b>Alves</b></span>' +
    '      <span class="tagline">projetos, Linux e tecnologia</span>' +
    '    </span>' +
    '  </a>' +
    '  <nav class="main" id="main-nav">' +
    '    <a href="' + BASE + '/">Início</a>' +
    '    <a href="' + BASE + '/#guias">Blog &amp; Guias</a>' +
    '    <a href="' + BASE + '/#projetos">Projetos</a>' +
    '    <a href="' + BASE + '/#sobre">Sobre</a>' +
    '    <a href="' + BASE + '/#contato">Contato</a>' +
    '  </nav>' +
    '  <div class="header-tools">' +
    '    <button type="button" class="theme-toggle" id="theme-toggle" aria-label="Alternar tema claro e escuro" title="Alternar tema claro/escuro">' +
    '      <svg id="theme-icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>' +
    '      <svg id="theme-icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>' +
    '      <span id="theme-label">Escuro</span>' +
    '    </button>' +
    '    <button type="button" class="menu-toggle" id="menu-toggle" aria-label="Abrir menu" aria-expanded="false" aria-controls="main-nav">' +
    '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>' +
    '    </button>' +
    '  </div>' +
    '</div>';

  var FOOTER_HTML =
    '<div class="wrap">' +
    '  <div class="cols">' +
    '    <div>' +
    '      <div class="brand">🐧 Tyago<b>Alves</b></div>' +
    '      <p>Portal pessoal, blog de tecnologia e vitrine de projetos open source — de Brasília para a comunidade Linux e dev.</p>' +
    '    </div>' +
    '    <div>' +
    '      <h4>Navegação</h4>' +
    '      <a href="' + BASE + '/">Início</a>' +
    '      <a href="' + BASE + '/#guias">Blog &amp; Guias</a>' +
    '      <a href="' + BASE + '/#projetos">Projetos</a>' +
    '      <a href="' + BASE + '/#sobre">Sobre mim</a>' +
    '    </div>' +
    '    <div>' +
    '      <h4>Páginas de Projetos</h4>' +
    '      <a href="' + BASE + '/wintools/">WinTools</a>' +
    '      <a href="' + BASE + '/projetos/antigravity-no-linux/">Antigravity no Linux</a>' +
    '      <a href="' + BASE + '/projetos/monitores-no-linux/">Monitores no Linux</a>' +
    '      <a href="' + BASE + '/projetos/opencode-lite/">opencode-lite</a>' +
    '      <a href="' + BASE + '/projetos/brsense/">BRSense</a>' +
    '    </div>' +
    '    <div>' +
    '      <h4>Contato &amp; Créditos</h4>' +
    '      <a href="https://github.com/TyagoAlves">GitHub (@TyagoAlves)</a>' +
    '      <a href="https://www.linkedin.com/in/tyago-alves-de-souza-26ba83180">LinkedIn</a>' +
    '      <a href="mailto:tyagoalvesds@outlook.com.br">tyagoalvesds@outlook.com.br</a>' +
    '    </div>' +
    '  </div>' +
    '  <div class="bottom">' +
    '    <span>© 2026 Tyago Alves · Projetos Open Source</span>' +
    '    <span>•</span>' +
    '    <a href="' + BASE + '/">tyagoalves.github.io</a>' +
    '  </div>' +
    '</div>';

  function mountLayout() {
    var header = document.getElementById("site-header");
    if (!header) {
      header = document.createElement("header");
      header.className = "site";
      header.id = "site-header";
      document.body.insertBefore(header, document.body.firstChild);
    }
    header.innerHTML = HEADER_HTML;

    var footer = document.querySelector("footer");
    if (!footer) {
      footer = document.createElement("footer");
      document.body.appendChild(footer);
    }
    footer.id = "contato";
    footer.innerHTML = FOOTER_HTML;

    var root = document.documentElement;
    var btn = document.getElementById("theme-toggle");
    var sun = document.getElementById("theme-icon-sun");
    var moon = document.getElementById("theme-icon-moon");
    var label = document.getElementById("theme-label");

    function applyUI(theme) {
      var isDark = theme === "dark";
      root.setAttribute("data-theme", theme);
      if (sun) sun.style.display = isDark ? "block" : "none";
      if (moon) moon.style.display = isDark ? "none" : "block";
      if (label) label.textContent = isDark ? "Claro" : "Escuro";
      if (btn) {
        btn.setAttribute("aria-pressed", String(isDark));
        btn.setAttribute("title", isDark ? "Mudar para tema claro" : "Mudar para tema escuro");
      }
    }

    var current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    applyUI(current);

    if (btn) {
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyUI(next);
        try {
          localStorage.setItem("tyagoalves-theme", next);
          localStorage.setItem("wintools-theme", next);
        } catch (e) {}
      });
    }

    function onScroll() {
      header.classList.toggle("scrolled", window.scrollY > 12);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var menuToggle = document.getElementById("menu-toggle");
    var mainNav = document.getElementById("main-nav");
    if (menuToggle && mainNav) {
      menuToggle.addEventListener("click", function () {
        var isOpen = mainNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
      });
      mainNav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          mainNav.classList.remove("open");
          menuToggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountLayout);
  } else {
    mountLayout();
  }
})();
