// JS unit demos: mini-console, array methods, loop visualizer

function setupConsole() {
  const input = document.getElementById("js-input");
  const out = document.getElementById("js-out");
  const run = () => {
    const expr = input.value.trim();
    if (!expr) return;
    let line;
    try {
      const val = new Function("return (" + expr + ")")(); // local educational sandbox
      const shown = typeof val === "object" ? JSON.stringify(val) : String(val);
      line = `> ${expr}\n${shown}   // typeof: ${typeof val}`;
    } catch (err) {
      line = `> ${expr}\n⚠️ ${err.message}`;
    }
    out.textContent += (out.textContent ? "\n\n" : "") + line;
    out.scrollTop = out.scrollHeight;
    console.log("[JS console] →", expr);
  };
  document.getElementById("js-run").addEventListener("click", run);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") run(); });
  run();
}

const ARR_OPS = {
  "map (×2)": { code: "arr.map(n => n * 2)", fn: (a) => a.map((n) => n * 2) },
  "filter (even)": { code: "arr.filter(n => n % 2 === 0)", fn: (a) => a.filter((n) => n % 2 === 0) },
  "reduce (sum)": { code: "arr.reduce((s, n) => s + n, 0)", fn: (a) => a.reduce((s, n) => s + n, 0) },
  "sort (asc.)": { code: "[...arr].sort((a, b) => a - b)", fn: (a) => [...a].sort((x, y) => x - y) },
};

function setupArrays() {
  const btns = document.getElementById("arr-btns");
  const code = document.getElementById("arr-code");
  const result = document.getElementById("arr-result");
  const parse = () =>
    document.getElementById("arr-input").value.split(",").map((s) => Number(s.trim())).filter((n) => !Number.isNaN(n));

  btns.innerHTML = Object.keys(ARR_OPS)
    .map((k) => `<button class="btn btn-sm btn-outline" data-op="${k}">${k}</button>`)
    .join("");

  btns.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const op = ARR_OPS[b.dataset.op];
    const arr = parse();
    const res = op.fn(arr);
    btns.querySelectorAll("button").forEach((x) => x.classList.remove("btn-primary"));
    b.classList.add("btn-primary");
    code.textContent = `const arr = [${arr.join(", ")}];\n${op.code};`;
    result.textContent = Array.isArray(res) ? `[${res.join(", ")}]` : res;
  });
}

function setupLoops() {
  const n = document.getElementById("loop-n");
  const out = document.getElementById("loop-out");
  const code = document.getElementById("loop-code");
  const type = document.getElementById("loop-type");

  const snippet = () => {
    const c = n.value;
    return {
      for: `for (let i = 0; i < ${c}; i++) {\n  console.log(i);\n}`,
      while: `let i = 0;\nwhile (i < ${c}) {\n  console.log(i);\n  i++;\n}`,
      do: `let i = 0;\ndo {\n  console.log(i);\n  i++;\n} while (i < ${c});`,
    }[type.value];
  };
  const showCode = () => { code.textContent = snippet(); document.getElementById("loop-n-val").textContent = n.value; };

  const run = () => {
    out.innerHTML = "";
    const count = Number(n.value);
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const chip = document.createElement("div");
        chip.className = "flex-box fade-in";
        chip.textContent = "i = " + i;
        out.appendChild(chip);
        console.log("[loop] i =", i);
      }, i * 250);
    }
  };

  n.addEventListener("input", showCode);
  type.addEventListener("change", showCode);
  document.getElementById("loop-run").addEventListener("click", run);
  showCode();
}

document.addEventListener("DOMContentLoaded", () => {
  setupConsole();
  setupArrays();
  setupLoops();
  App.renderQuiz("js", "#quiz");
});
