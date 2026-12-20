(function () {
  if (window.__TA_LAYOUT_MOUNTED__) return;
  window.__TA_LAYOUT_MOUNTED__ = true;

  var BASE = "https://tyagoalves.github.io";

  var HEADER_HTML =
    '<div class="ta-wrap">' +
    '  <a class="ta-logo" href="' + BASE + '/">' +
    '    <img class="ta-avatar" width="36" height="36" src="https://avatars.githubusercontent.com/u/111445741?v=4" alt="Foto de perfil de Tyago Alves">' +
    '    <span>' +
    '      <span class="ta-word">Tyago<b>Alves</b></span>' +
    '      <span class="ta-tagline">Linux, código aberto e guias</span>' +
    '    </span>' +
    '  </a>' +
    '  <nav class="ta-nav" id="ta-nav" aria-label="Navegação principal">' +
    '    <a href="' + BASE + '/" data-key="inicio">Início</a>' +
    '    <a href="' + BASE + '/guias/" data-key="guias">Blog &amp; Guias</a>' +
    '    <a href="' + BASE + '/projetos/" data-key="projetos">Projetos</a>' +
    '    <a href="' + BASE + '/sobre/" data-key="sobre">Sobre</a>' +
    '    <a href="' + BASE + '/contato/" data-key="contato">Contato</a>' +
    '  </nav>' +
    '  <div class="ta-tools">' +
    '    <button type="button" class="ta-theme-btn" id="ta-theme-toggle" aria-label="Alternar tema claro e escuro" title="Alternar tema claro/escuro">' +
    '      <svg id="ta-icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>' +
    '      <svg id="ta-icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>' +
    '      <span class="ta-theme-label" id="ta-theme-label">Escuro</span>' +
    '    </button>' +
    '    <button type="button" class="ta-menu-btn" id="ta-menu-toggle" aria-label="Abrir menu" aria-expanded="false" aria-controls="ta-nav">' +
    '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>' +
    '    </button>' +
    '  </div>' +
    '</div>';

  var FOOTER_HTML =
    '<div class="ta-wrap">' +
    '  <div class="ta-cols">' +
    '    <div>' +
    '      <div class="ta-brand">🐧 Tyago<b>Alves</b></div>' +
    '      <p>Blog de tecnologia, guias de Linux e projetos open source — de Brasília para a comunidade dev.</p>' +
    '    </div>' +
    '    <div>' +
    '      <h4>Navegação</h4>' +
    '      <a href="' + BASE + '/">Início</a>' +
    '      <a href="' + BASE + '/guias/">Blog &amp; Guias</a>' +
    '      <a href="' + BASE + '/projetos/">Projetos</a>' +
    '      <a href="' + BASE + '/sobre/">Sobre</a>' +
    '      <a href="' + BASE + '/contato/">Contato</a>' +
    '    </div>' +
    '    <div>' +
    '      <h4>Projetos em Destaque</h4>' +
    '      <a href="' + BASE + '/wintools/">WinTools</a>' +
    '      <a href="' + BASE + '/projetos/antigravity-no-linux/">Antigravity no Linux</a>' +
    '      <a href="' + BASE + '/projetos/monitores-no-linux/">Monitores sem EDID</a>' +
    '      <a href="' + BASE + '/projetos/opencode-lite/">OpenCode Lite</a>' +
    '      <a href="' + BASE + '/projetos/anonimizador-local-presidio-js/">Anonimizador Local</a>' +
    '      <a href="' + BASE + '/projetos/">Ver todos os projetos →</a>' +
    '    </div>' +
    '    <div>' +
    '      <h4>Contato</h4>' +
    '      <a href="https://github.com/TyagoAlves">GitHub (@TyagoAlves)</a>' +
    '      <a href="https://www.linkedin.com/in/tyago-alves-de-souza-26ba83180">LinkedIn</a>' +
    '      <a href="mailto:tyagoalvesds@outlook.com.br">tyagoalvesds@outlook.com.br</a>' +
    '    </div>' +
    '  </div>' +
    '  <div class="ta-bottom">' +
    '    <span>© 2026 Tyago Alves · Projetos Open Source</span>' +
    '    <span>·</span>' +
    '    <a href="' + BASE + '/">tyagoalves.github.io</a>' +
    '  </div>' +
    '</div>';

  var currentScript = document.currentScript;
  var activeKey = currentScript ? (currentScript.getAttribute("data-active") || "") : "";

  function setupLightbox() {
    var imgs = document.querySelectorAll("figure.cover img, img.thumb, article img, main img");
    var targets = [];
    imgs.forEach(function (img) {
      if (img.classList.contains("ta-avatar")) return;
      if (img.closest(".profile-mini") || img.closest("header") || img.closest("footer")) return;
      if (img.closest("a")) return; // não sequestrar cards que navegam ao clicar
      targets.push(img);
    });
    if (!targets.length) return;

    var modal = document.createElement("div");
    modal.className = "ta-lightbox";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Visualização ampliada da imagem");
    modal.innerHTML =
      '<button type="button" class="ta-lightbox-close" aria-label="Fechar visualização">&times;</button>' +
      '<div class="ta-lightbox-inner">' +
      '  <img class="ta-lightbox-img" src="" alt="">' +
      '  <p class="ta-lightbox-caption"></p>' +
      '</div>';
    document.body.appendChild(modal);

    var mImg = modal.querySelector(".ta-lightbox-img");
    var mCap = modal.querySelector(".ta-lightbox-caption");
    var closeBtn = modal.querySelector(".ta-lightbox-close");
    var lastTrigger = null;

    function openModal(img) {
      lastTrigger = img;
      mImg.src = img.currentSrc || img.src;
      mImg.alt = img.alt || "";
      var fig = img.closest("figure");
      var capEl = fig ? fig.querySelector("figcaption") : null;
      var text = capEl ? capEl.textContent.replace("· Clique na imagem para ampliar", "").trim() : (img.alt || "");
      mCap.textContent = text;
      modal.classList.add("open");
      document.body.classList.add("ta-lightbox-open");
      closeBtn.focus();
    }

    function closeModal() {
      if (!modal.classList.contains("open")) return;
      modal.classList.remove("open");
      document.body.classList.remove("ta-lightbox-open");
      mImg.src = "";
      if (lastTrigger && lastTrigger.focus) lastTrigger.focus();
    }

    targets.forEach(function (img) {
      img.classList.add("ta-zoomable");
      img.setAttribute("tabindex", "0");
      img.setAttribute("role", "button");
      img.setAttribute("title", "Clique para ampliar a imagem");
      var fig = img.closest("figure");
      var cap = fig ? fig.querySelector("figcaption") : null;
      if (cap && !cap.querySelector(".ta-zoom-hint")) {
        var hint = document.createElement("span");
        hint.className = "ta-zoom-hint";
        hint.textContent = "· Clique na imagem para ampliar";
        cap.appendChild(hint);
      }
      img.addEventListener("click", function () { openModal(img); });
      img.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          openModal(img);
        }
      });
    });

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", function (ev) {
      if (ev.target === modal) closeModal();
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") closeModal();
    });
  }

  function setupHashDetails() {
    function openTargetDetails() {
      var hash = window.location.hash;
      if (!hash || hash.length < 2) return;
      var target = document.getElementById(hash.slice(1));
      if (!target) return;
      var det = target.matches && target.matches("details") ? target : target.querySelector("details");
      if (det && !det.open) det.open = true;
    }
    window.addEventListener("hashchange", openTargetDetails);
    document.addEventListener("click", function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href^="#"]') : null;
      if (!a) return;
      var href = a.getAttribute("href");
      if (!href || href.length < 2) return;
      var target = document.getElementById(href.slice(1));
      if (!target) return;
      var det = target.matches && target.matches("details") ? target : target.querySelector("details");
      if (det && !det.open) det.open = true;
    });
    openTargetDetails();
  }

  function mountLayout() {
    if (!document.body) return;

    var headerHost = document.getElementById("site-navbar") || document.getElementById("ta-header") || document.getElementById("site-header");
    var header = document.createElement("header");
    header.className = "ta-site";
    header.id = "ta-header";
    header.innerHTML = HEADER_HTML;

    if (headerHost && headerHost.parentNode) {
      headerHost.parentNode.replaceChild(header, headerHost);
    } else {
      document.body.insertBefore(header, document.body.firstChild);
    }

    if (activeKey) {
      var activeLink = header.querySelector('nav.ta-nav a[data-key="' + activeKey + '"]');
      if (activeLink) activeLink.setAttribute("aria-current", "page");
    }

    var footerHost = document.getElementById("site-footer") || document.querySelector("footer");
    var footer = document.createElement("footer");
    footer.className = "ta-footer";
    footer.id = "contato";
    footer.innerHTML = FOOTER_HTML;

    if (footerHost && footerHost.parentNode) {
      footerHost.parentNode.replaceChild(footer, footerHost);
    } else {
      document.body.appendChild(footer);
    }

    var root = document.documentElement;
    var btn = document.getElementById("ta-theme-toggle");
    var sun = document.getElementById("ta-icon-sun");
    var moon = document.getElementById("ta-icon-moon");
    var label = document.getElementById("ta-theme-label");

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
    try {
      var saved = localStorage.getItem("tyagoalves-theme") || localStorage.getItem("wintools-theme");
      if (saved === "light" || saved === "dark") current = saved;
    } catch (e) {}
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

    window.addEventListener("storage", function (ev) {
      if ((ev.key === "tyagoalves-theme" || ev.key === "wintools-theme") && (ev.newValue === "light" || ev.newValue === "dark")) {
        applyUI(ev.newValue);
      }
    });

    function onScroll() {
      header.classList.toggle("scrolled", window.scrollY > 12);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var menuToggle = document.getElementById("ta-menu-toggle");
    var mainNav = document.getElementById("ta-nav");
    if (menuToggle && mainNav) {
      function closeMenu(returnFocus) {
        if (!mainNav.classList.contains("open")) return;
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        if (returnFocus) menuToggle.focus();
      }
      menuToggle.addEventListener("click", function () {
        var isOpen = mainNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
      });
      mainNav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () { closeMenu(false); });
      });
      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape") closeMenu(true);
      });
      document.addEventListener("click", function (ev) {
        if (!header.contains(ev.target)) closeMenu(false);
      });
    }

    setupLightbox();
    setupHashDetails();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountLayout);
  } else {
    mountLayout();
  }
})();
