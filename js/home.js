// Dashboard: unit cards, progress, feedback form

const UNITS = [
  { key: "web", href: "unit-web.html", icon: "🌐", title: "Introduction to the Web", desc: "Internet vs Web, protocols, DNS, client-server." },
  { key: "html", href: "unit-html.html", icon: "📄", title: "HTML", desc: "Semantic tags, forms, page structure, SEO." },
  { key: "css", href: "unit-css.html", icon: "🎨", title: "CSS & Flexbox", desc: "Selectors, box model, Flexbox layout, responsive." },
  { key: "js", href: "unit-js.html", icon: "⚙️", title: "JavaScript", desc: "Variables, types, arrays, loops, functions." },
  { key: "dom", href: "unit-dom.html", icon: "🌳", title: "DOM & Events", desc: "Selection, manipulation, event listeners, propagation." },
  { key: "async", href: "unit-async.html", icon: "⚡", title: "Async & Fetch", desc: "Sync vs async, async/await, Fetch API." },
];

function renderUnits() {
  const grid = document.getElementById("units-grid");
  const prog = App.progress.get();
  grid.innerHTML = UNITS.map((u) => {
    const done = prog[u.key];
    const badge = done
      ? `<span class="badge done">✓ Quiz ${done.score}/${done.total}</span>`
      : `<span class="badge">Not completed</span>`;
    return `<a class="card card-link" href="${u.href}">
      <div class="card-icon">${u.icon}</div>
      <span class="tag">Unit</span>
      <h3>${u.title}</h3>
      <p>${u.desc}</p>
      ${badge}
    </a>`;
  }).join("");

  const done = UNITS.filter((u) => prog[u.key]).length;
  document.getElementById("progress-label").textContent = `${done} of ${UNITS.length} units completed`;
  document.getElementById("progress-bar").style.width = `${(done / UNITS.length) * 100}%`;
}

function setupFeedback() {
  const form = document.getElementById("feedback-form");
  const f = form.elements;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = [
      App.setError(f.name, f.name.value.trim() ? "" : "Enter your name"),
      App.setError(f.email, App.isEmail(f.email.value) ? "" : "Invalid email"),
      App.setError(f.message, f.message.value.trim().length >= 5 ? "" : "At least 5 characters"),
    ].every(Boolean);
    if (!ok) { App.toast("Check the highlighted fields", "error"); return; }
    console.log("[FEEDBACK] submit →", { name: f.name.value, email: f.email.value, message: f.message.value });
    App.toast("Thanks for your feedback! 🙌", "success");
    form.reset();
    form.querySelectorAll(".field").forEach((x) => x.classList.remove("valid", "invalid"));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderUnits();
  setupFeedback();
});
