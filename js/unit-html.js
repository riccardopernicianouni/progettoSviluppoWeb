// HTML unit demos: live editor + semantic tag explorer

function setupEditor() {
  const src = document.getElementById("html-src");
  const frame = document.getElementById("html-preview");
  const render = () => {
    frame.srcdoc = `<style>body{font-family:system-ui;padding:12px;color:#1a1a4b}</style>${src.value}`;
  };
  src.addEventListener("input", render);
  render();
}

const TAGS = [
  { tag: "header", desc: "Introductory heading: logo, title, often the navigation." },
  { tag: "nav", desc: "Container for the site's main navigation links." },
  { tag: "main", desc: "The main, unique content of the page." },
  { tag: "article", desc: "Self-contained, reusable content (e.g. a post)." },
  { tag: "aside", desc: "Side content: sidebar, related boxes, ads." },
  { tag: "footer", desc: "Page footer: copyright, secondary links, contacts." },
];

function setupTags() {
  const chips = document.getElementById("tag-chips");
  const skeleton = document.getElementById("layout-skeleton");
  const desc = document.getElementById("tag-desc");

  chips.innerHTML = TAGS.map(
    (t) => `<button class="btn btn-sm btn-outline" data-tag="${t.tag}">&lt;${t.tag}&gt;</button>`
  ).join("");

  skeleton.innerHTML = TAGS.map(
    (t) => `<div class="prop-box" data-zone="${t.tag}" style="margin:0;padding:.9rem">&lt;${t.tag}&gt;</div>`
  ).join("");

  chips.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const tag = b.dataset.tag;
    chips.querySelectorAll("button").forEach((x) => x.classList.remove("btn-primary"));
    b.classList.add("btn-primary");
    skeleton.querySelectorAll(".prop-box").forEach((z) => z.classList.toggle("flash", z.dataset.zone === tag));
    const t = TAGS.find((x) => x.tag === tag);
    desc.innerHTML = `<h3>&lt;${t.tag}&gt;</h3><p>${t.desc}</p>`;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupEditor();
  setupTags();
  App.renderQuiz("html", "#quiz");
});
