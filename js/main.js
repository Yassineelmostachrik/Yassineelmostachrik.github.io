/*
  Affiche le site à partir des données de js/data.js.
  Rien à modifier ici pour ajouter un projet : tout se passe dans data.js.
*/
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var PROJECTS = window.PROJECTS || [];
  var ATTACK = window.ATTACK || [];

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  /* ---------- Matrice MITRE ATT&CK ---------- */

  // Nombre de cases grisées par colonne : purement décoratif, il ne reflète pas
  // le nombre réel de techniques ATT&CK.
  var DEPTH = [4, 3, 4, 5, 7, 5, 12, 6, 10, 4, 6, 6, 4, 5];
  var LIT_AFTER = 2; // la case allumée apparaît après 2 cases grisées

  function renderMatrix() {
    var matrix = document.getElementById("matrix");
    if (!matrix) return;

    var litIndex = 0;
    ATTACK.forEach(function (tactic, i) {
      var col = el("div", "tactic");
      col.setAttribute("role", "listitem");
      col.appendChild(el("div", "t-name", tactic.name));

      var count = DEPTH[i % DEPTH.length];
      for (var n = 0; n < count; n++) {
        if (tactic.lit && n === LIT_AFTER) {
          col.classList.add("has-lit");
          var lit = el("div", "cell lit");
          lit.style.setProperty("--i", litIndex++);
          lit.appendChild(el("b", null, tactic.lit.id));
          lit.appendChild(el("span", null, tactic.lit.name));
          lit.appendChild(el("span", "sr", "Couvert par une règle de détection que j'ai écrite : " + tactic.lit.note));
          col.appendChild(lit);
        }
        var dim = el("div", "cell");
        dim.setAttribute("aria-hidden", "true");
        col.appendChild(dim);
      }
      matrix.appendChild(col);
    });

    fitMatrix(matrix);
    window.addEventListener("resize", function () { fitMatrix(matrix); });
  }

  // Sur petit écran la matrice défile : on la centre sur les cases allumées
  // et on la rend atteignable au clavier.
  function fitMatrix(matrix) {
    var scrollable = matrix.scrollWidth > matrix.clientWidth + 1;
    if (scrollable) matrix.setAttribute("tabindex", "0");
    else matrix.removeAttribute("tabindex");
    if (!scrollable || matrix.dataset.centered) return;

    var lits = matrix.querySelectorAll(".tactic.has-lit");
    if (!lits.length) return;
    var first = lits[0];
    var last = lits[lits.length - 1];
    var middle = (first.offsetLeft + last.offsetLeft + last.offsetWidth) / 2;
    matrix.scrollLeft = Math.max(0, middle - matrix.clientWidth / 2);
    matrix.dataset.centered = "1";
  }

  /* ---------- Projets et langue ---------- */

  var lang = "fr", filter = "", showAll = false, PAGE = 6;
  try { if (localStorage.getItem("lang") === "en") lang = "en"; } catch (e) {}
  var q = /[?&]lang=(fr|en)/.exec(location.search);
  if (q) lang = q[1];
  var SLUG = { "Red Team": "red", "IA": "ia", "SOC": "soc", "Forensique": "forensics", "Blockchain": "blockchain", "CTF": "ctf" };
  function catName(c) { return lang === "en" && c === "Forensique" ? "Forensics" : lang === "en" && c === "IA" ? "AI" : c; }

  function buildProject(p) {
    var article = el("article", "project");
    var fig = el("div", "p-fig"), img = el("img");
    img.src = "assets/covers/" + (SLUG[p.category] || "default") + ".svg";
    img.alt = "";
    fig.appendChild(img);
    var body = el("div", "p-body"), meta = el("p", "p-meta");
    meta.appendChild(el("span", "p-cat", catName(p.category)));
    meta.appendChild(el("span", null, p.year[lang]));
    body.appendChild(meta);
    body.appendChild(el("h3", null, p.title[lang]));
    body.appendChild(el("p", "p-sum", p.bullets[lang][0]));
    var stack = el("ul", "stack");
    p.stack.forEach(function (s) { stack.appendChild(el("li", null, s)); });
    body.appendChild(stack);
    var more = el("details");
    more.appendChild(el("summary", null, lang === "en" ? "Read the full case" : "Lire le cas en détail"));
    p.details[lang].forEach(function (sec) {
      var ul = el("ul", "p-bullets");
      more.appendChild(el("h4", null, sec[0]));
      sec[1].forEach(function (b) { ul.appendChild(el("li", null, b)); });
      more.appendChild(ul);
    });
    body.appendChild(more);
    if (p.link) {
      var own = p.link.indexOf("github.com/Yassineelmostachrik/") > -1;
      var a = el("a", "p-link", own ? (lang === "en" ? "GitHub repository ↗" : "Dépôt GitHub ↗")
        : (lang === "en" ? "Team GitHub repository ↗" : "Dépôt GitHub de l'équipe ↗"));
      a.href = p.link;
      body.appendChild(a);
    }
    article.appendChild(fig);
    article.appendChild(body);
    return article;
  }

  function renderProjects() {
    var box = document.getElementById("projects"), filters = document.getElementById("filters");
    var moreBtn = document.getElementById("more");
    box.textContent = "";
    filters.textContent = "";
    var cats = [""];
    PROJECTS.forEach(function (p) { if (cats.indexOf(p.category) === -1) cats.push(p.category); });
    cats.forEach(function (c) {
      var n = PROJECTS.filter(function (p) { return !c || p.category === c; }).length;
      var btn = el("button", null, (c ? catName(c) : lang === "en" ? "All" : "Tous") + " " + n);
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(c === filter));
      btn.addEventListener("click", function () { filter = c; renderProjects(); });
      filters.appendChild(btn);
    });
    var list = PROJECTS.filter(function (p) { return !filter || p.category === filter; });
    (filter || showAll ? list : list.slice(0, PAGE)).forEach(function (p) { box.appendChild(buildProject(p)); });
    moreBtn.hidden = !!filter || PROJECTS.length <= PAGE;
    moreBtn.textContent = showAll ? (lang === "en" ? "Show fewer" : "Voir moins") : (lang === "en" ? "See all projects" : "Voir tous les projets");
  }

  function applyLang() {
    document.documentElement.lang = lang;
    Array.prototype.forEach.call(document.querySelectorAll("[data-en]"), function (n) {
      if (n.dataset.fr === undefined) n.dataset.fr = n.innerHTML;
      n.innerHTML = lang === "en" ? n.dataset.en : n.dataset.fr;
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang]"), function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    renderProjects();
  }

  function initLang() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang]"), function (b) {
      b.addEventListener("click", function () {
        lang = b.dataset.lang;
        try { localStorage.setItem("lang", lang); } catch (e) {}
        applyLang();
      });
    });
    document.getElementById("more").addEventListener("click", function () { showAll = !showAll; renderProjects(); });
    applyLang();
  }

  /* ---------- Contact ---------- */

  function renderContact() {
    var list = document.getElementById("contact-links");
    if (!list) return;

    var items = [];
    if (SITE.email) items.push({ label: "E-mail", text: SITE.email, href: "mailto:" + SITE.email });
    if (SITE.github) items.push({ label: "GitHub", text: SITE.github.replace(/^https?:\/\//, ""), href: SITE.github });
    if (SITE.linkedin) items.push({ label: "LinkedIn", text: SITE.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: SITE.linkedin });

    items.forEach(function (it) {
      var li = el("li");
      var a = el("a");
      a.href = it.href;
      a.appendChild(el("span", "l-label", it.label));
      a.appendChild(el("span", "l-val", it.text));
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  /* ---------- Thème ---------- */

  function initTheme() {
    var btn = document.getElementById("theme-btn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var root = document.documentElement;
      var current = root.dataset.theme ||
        (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      var next = current === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  function initForm() {
    var form = document.getElementById("mail-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var f = form.elements;
      location.href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent(f.subject.value) +
        "&body=" + encodeURIComponent(f.message.value + "\n\n" + f.name.value);
    });
  }

  initForm();
  renderMatrix();
  initLang();
  renderContact();
  initTheme();
})();
