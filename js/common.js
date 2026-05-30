// Shared chrome (header/nav/footer), toast feedback and theme

const NAV = [
  { href: "index.html", label: "Home" },
  { href: "unit-web.html", label: "Web" },
  { href: "unit-html.html", label: "HTML" },
  { href: "unit-css.html", label: "CSS & Flexbox" },
  { href: "unit-js.html", label: "JavaScript" },
  { href: "unit-dom.html", label: "DOM & Events" },
  { href: "unit-async.html", label: "Async & Fetch" },
];

const LOGO = `<svg class="logo" viewBox="0 0 32 32" aria-hidden="true">
  <defs><linearGradient id="lg" x1="0" y1="1" x2="1" y2="0">
  <stop offset="0" stop-color="#6d28d9"/><stop offset="1" stop-color="#e6007e"/></linearGradient></defs>
  <g fill="url(#lg)">
    <polygon points="3,24 11,8 15,8 7,24"/>
    <polygon points="10,24 18,8 22,8 14,24"/>
    <polygon points="17,24 25,8 29,8 21,24"/>
  </g></svg>`;

// Feedback notifications (success / error / info)
App.toast = function (msg, type = "info", ms = 3200) {
  let wrap = document.querySelector(".toast-wrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.className = "toast-wrap";
    document.body.appendChild(wrap);
  }
  const t = document.createElement("div");
  t.className = `toast ${type}`;
  t.setAttribute("role", "status");
  t.textContent = msg;
  wrap.appendChild(t);
  setTimeout(() => { t.classList.add("hide"); setTimeout(() => t.remove(), 300); }, ms);
};

// Light/dark theme
App.theme = {
  get() { return localStorage.getItem("wd_theme") || "light"; },
  set(t) {
    localStorage.setItem("wd_theme", t);
    document.documentElement.setAttribute("data-theme", t);
    const btn = document.querySelector(".theme-btn");
    if (btn) btn.textContent = t === "dark" ? "☀️" : "🌙";
  },
  toggle() { App.theme.set(App.theme.get() === "dark" ? "light" : "dark"); },
};

// Validation helper: set/clear a field error, returns validity
App.setError = function (input, msg) {
  const field = input.closest(".field");
  const box = field.querySelector(".error-msg");
  field.classList.toggle("invalid", !!msg);
  field.classList.toggle("valid", !msg);
  if (box) box.textContent = msg || "";
  return !msg;
};

App.isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

function currentPage() { return location.pathname.split("/").pop() || "index.html"; }

function buildHeader() {
  const here = currentPage();
  const links = NAV.map(
    (n) => `<li><a href="${n.href}"${n.href === here ? ' class="active"' : ""}>${n.label}</a></li>`
  ).join("");

  const user = App.auth.getUser();
  const auth = user
    ? `<a class="btn btn-sm btn-outline" href="profile.html">👤 ${user.name}</a>
       <button class="btn btn-sm" id="logout-btn">Logout</button>`
    : `<a class="btn btn-sm btn-primary" href="login.html">Sign in</a>`;

  return `<header class="site-header"><nav class="nav" aria-label="Main navigation">
    <a class="brand" href="index.html">${LOGO} WebDev Academy</a>
    <button class="nav-toggle" id="nav-toggle" aria-label="Open menu" aria-expanded="false">☰</button>
    <ul class="nav-links" id="nav-links">${links}</ul>
    <div class="nav-actions">
      <button class="theme-btn" id="theme-btn" aria-label="Toggle theme">🌙</button>
      ${auth}
    </div>
  </nav></header>`;
}

function buildFooter() {
  return `<footer class="site-footer"><div class="container footer-inner">
    <small>WebDev Academy · Interactive guide to the EPICODE course</small>
    <ul class="footer-links">
      <li><a href="index.html">Home</a></li>
      <li><a href="unit-async.html">Async & Fetch</a></li>
      <li><a href="profile.html">Profile</a></li>
    </ul>
  </div></footer>`;
}

App.renderChrome = function () {
  document.body.insertAdjacentHTML("afterbegin", buildHeader());
  document.body.insertAdjacentHTML("beforeend", buildFooter());

  App.theme.set(App.theme.get());

  document.getElementById("theme-btn").addEventListener("click", App.theme.toggle);
  document.getElementById("nav-toggle").addEventListener("click", (e) => {
    const links = document.getElementById("nav-links");
    const open = links.classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", String(open));
  });
  const logout = document.getElementById("logout-btn");
  if (logout)
    logout.addEventListener("click", () => {
      App.auth.logout();
      App.toast("Logged out", "info");
      setTimeout(() => (location.href = "index.html"), 600);
    });
};

document.addEventListener("DOMContentLoaded", App.renderChrome);
