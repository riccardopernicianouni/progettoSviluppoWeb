// CSS unit demos: Flexbox playground + Box Model

function setupFlexbox() {
  const stage = document.getElementById("flex-stage");
  const css = document.getElementById("flex-css");
  const ctrl = ["fd", "jc", "ai", "fw"].map((id) => document.getElementById(id));
  const gap = document.getElementById("gap");
  let count = 4;

  const drawBoxes = () => {
    stage.innerHTML = "";
    for (let i = 1; i <= count; i++) {
      const b = document.createElement("div");
      b.className = "flex-box";
      // varied heights to make align-items visible
      b.style.height = 40 + (i % 3) * 24 + "px";
      b.textContent = i;
      stage.appendChild(b);
    }
  };

  const apply = () => {
    const [fd, jc, ai, fw] = ctrl.map((c) => c.value);
    Object.assign(stage.style, { flexDirection: fd, justifyContent: jc, alignItems: ai, flexWrap: fw, gap: gap.value + "px" });
    document.getElementById("gap-val").textContent = gap.value;
    css.textContent = `.container {
  display: flex;
  flex-direction: ${fd};
  justify-content: ${jc};
  align-items: ${ai};
  flex-wrap: ${fw};
  gap: ${gap.value}px;
}`;
  };

  [...ctrl, gap].forEach((c) => c.addEventListener("input", apply));
  document.getElementById("add-box").addEventListener("click", () => { if (count < 8) { count++; drawBoxes(); } });
  document.getElementById("remove-box").addEventListener("click", () => { if (count > 1) { count--; drawBoxes(); } });

  drawBoxes();
  apply();
}

function setupBoxModel() {
  const demo = document.getElementById("bm-demo");
  const total = document.getElementById("bm-total");
  const get = (id) => Number(document.getElementById(id).value);

  const draw = () => {
    const m = get("bm-margin"), b = get("bm-border"), p = get("bm-padding"), w = get("bm-width");
    ["margin", "border", "padding", "width"].forEach((k) => (document.getElementById("v-" + k).textContent = get("bm-" + k)));
    demo.className = "bm-margin";
    demo.style.padding = m + "px";
    demo.innerHTML = `<div class="bm-border" style="padding:${b}px">
      <div class="bm-padding" style="padding:${p}px">
        <div class="bm-content" style="width:${w}px">content</div>
      </div></div>`;
    total.textContent = `Total width occupied: ${w} + 2×(${p}+${b}+${m}) = ${w + 2 * (p + b + m)}px`;
  };

  ["bm-margin", "bm-border", "bm-padding", "bm-width"].forEach((id) =>
    document.getElementById(id).addEventListener("input", draw)
  );
  draw();
}

document.addEventListener("DOMContentLoaded", () => {
  setupFlexbox();
  setupBoxModel();
  App.renderQuiz("css", "#quiz");
});
