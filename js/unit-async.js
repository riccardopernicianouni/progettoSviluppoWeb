// Async unit demos: live Fetch API + sync vs async

const API = "https://jsonplaceholder.typicode.com/";

function cardFor(endpoint, item) {
  if (endpoint === "users")
    return `<article class="card"><h3>${item.name}</h3><p>📧 ${item.email}<br>🏢 ${item.company.name}</p></article>`;
  if (endpoint === "todos")
    return `<article class="card"><span class="badge ${item.completed ? "done" : ""}">${item.completed ? "✓ done" : "to do"}</span><p>${item.title}</p></article>`;
  return `<article class="card"><h3>${item.title}</h3><p>${item.body}</p></article>`;
}

async function loadData(url, endpoint) {
  const out = document.getElementById("fetch-out");
  out.innerHTML = `<div class="spinner"></div>`;
  console.log("[FETCH] →", url);
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("HTTP response " + res.status);
    const data = await res.json();
    const items = data.slice(0, 6);
    out.innerHTML = items.map((it) => cardFor(endpoint, it)).join("");
    App.toast(`Loaded ${items.length} items`, "success");
  } catch (err) {
    out.innerHTML = `<div class="card" style="border-color:var(--err)"><h3 style="color:var(--err)">Error</h3><p>${err.message}</p></div>`;
    App.toast("Fetch failed: " + err.message, "error");
    console.error("[FETCH] error →", err.message);
  }
}

function setupSyncAsync() {
  const out = document.getElementById("async-out");
  document.getElementById("async-run").addEventListener("click", () => {
    out.textContent = "";
    const log = (t) => (out.textContent += t + "\n");
    log("1 · synchronous");
    setTimeout(() => log("4 · setTimeout (macrotask)"), 0);
    Promise.resolve().then(() => log("3 · promise (microtask)"));
    log("2 · synchronous");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const ep = document.getElementById("endpoint");
  document.getElementById("fetch-btn").addEventListener("click", () => loadData(API + ep.value, ep.value));
  document.getElementById("fetch-err").addEventListener("click", () => loadData(API + "does-not-exist-404", ep.value));
  setupSyncAsync();
  App.renderQuiz("async", "#quiz");
});
