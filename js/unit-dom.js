// DOM unit demos: sandbox, event propagation, live validation

function setupSandbox() {
  const input = document.getElementById("todo-input");
  const list = document.getElementById("todo-list");

  const addItem = (text) => {
    const li = document.createElement("li");
    li.className = "card row fade-in";
    li.style.padding = ".6rem 1rem";
    li.innerHTML = `<span class="item-text">${text}</span>
      <span class="row" style="margin-left:auto;gap:.4rem">
        <button class="btn btn-sm btn-ghost" data-act="edit">✏️</button>
        <button class="btn btn-sm btn-ghost" data-act="del">🗑️</button>
      </span>`;
    list.appendChild(li);
  };

  document.getElementById("todo-add").addEventListener("click", () => {
    const v = input.value.trim();
    if (!v) { App.toast("Type something before adding", "error"); return; }
    addItem(v);
    input.value = "";
    input.focus();
  });
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") document.getElementById("todo-add").click(); });

  document.getElementById("todo-clear").addEventListener("click", () => (list.innerHTML = ""));

  // Delegation: edit / remove
  list.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const li = btn.closest("li");
    if (btn.dataset.act === "del") li.remove();
    if (btn.dataset.act === "edit") {
      const span = li.querySelector(".item-text");
      const v = prompt("Edit item:", span.textContent);
      if (v !== null && v.trim()) span.textContent = v.trim();
    }
  });

  ["Learn the DOM", "Try out events", "Pass the exam"].forEach(addItem);
}

function setupPropagation() {
  const boxes = [
    { el: document.getElementById("grand"), name: "grandparent" },
    { el: document.getElementById("parent"), name: "parent" },
    { el: document.getElementById("child"), name: "child" },
  ];
  const log = document.getElementById("prop-log");
  const capCb = document.getElementById("cap-cb");
  const stopCb = document.getElementById("stop-cb");
  let bound = [];

  const write = (t) => { log.textContent += t + "\n"; };
  const flash = (el) => { el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 300); };

  // Clear the log at the start of each click (capturing always runs first)
  boxes[0].el.addEventListener("click", () => (log.textContent = ""), true);

  const bind = () => {
    bound.forEach((b) => b.el.removeEventListener("click", b.h, b.cap));
    bound = [];
    const cap = capCb.checked;
    boxes.forEach((b) => {
      const h = (e) => {
        write(`${cap ? "CAPTURING ↓" : "BUBBLING ↑"}  ${b.name}`);
        flash(b.el);
        if (b.name === "child" && stopCb.checked) { e.stopPropagation(); write("→ stopPropagation(): the chain stops here"); }
      };
      b.el.addEventListener("click", h, cap);
      bound.push({ el: b.el, h, cap });
    });
  };

  capCb.addEventListener("change", bind);
  bind();
}

function setupLiveForm() {
  const form = document.getElementById("live-form");
  const f = form.elements;
  const checkUser = () => App.setError(f.username, /^[a-zA-Z0-9]{3,12}$/.test(f.username.value) ? "" : "3–12 alphanumeric characters");
  const checkAge = () => App.setError(f.age, f.age.value >= 18 && f.age.value <= 99 ? "" : "Age between 18 and 99");

  f.username.addEventListener("input", checkUser);
  f.age.addEventListener("input", checkAge);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (![checkUser(), checkAge()].every(Boolean)) { App.toast("Fix the fields", "error"); return; }
    console.log("[LIVE FORM] submit →", { username: f.username.value, age: f.age.value });
    App.toast("Form valid and submitted ✓", "success");
    form.reset();
    form.querySelectorAll(".field").forEach((x) => x.classList.remove("valid", "invalid"));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupSandbox();
  setupPropagation();
  setupLiveForm();
  App.renderQuiz("dom", "#quiz");
});
