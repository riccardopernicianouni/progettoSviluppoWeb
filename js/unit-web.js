// Web unit demos: URL anatomy, request-response, protocols

function parseUrl() {
  const out = document.getElementById("url-out");
  try {
    const u = new URL(document.getElementById("url-input").value);
    const parts = [
      ["up-protocol", u.protocol.replace(":", ""), "protocol"],
      ["up-domain", u.hostname, "domain"],
      ["up-path", u.pathname, "path"],
      ["up-query", u.search, "query"],
      ["up-fragment", u.hash, "fragment"],
    ].filter((p) => p[1]);
    out.innerHTML = parts
      .map((p) => `<span class="url-part ${p[0]}" title="${p[2]}">${p[1]}</span>`)
      .join("");
  } catch {
    out.innerHTML = `<span style="color:var(--err)">Invalid URL</span>`;
  }
}

const FLOW = [
  "The browser (client) sends an HTTP request",
  "DNS translates the domain into an IP address",
  "The request goes through the router and the ISP",
  "It reaches the destination web server",
  "The server processes and prepares the response",
  "The client receives the data and renders the page",
];

function runFlow() {
  const flow = document.getElementById("req-flow");
  const status = document.getElementById("req-status");
  status.textContent = "";
  status.className = "badge";
  flow.innerHTML = FLOW.map(
    (s, i) => `<div class="flow-step"><span class="num">${i + 1}</span><span>${s}</span></div>`
  ).join("");
  const steps = flow.querySelectorAll(".flow-step");
  steps.forEach((step, i) => {
    setTimeout(() => {
      step.classList.add("on");
      if (i === steps.length - 1) {
        status.textContent = "200 OK";
        status.className = "badge done";
      }
    }, i * 600);
  });
}

const PROTOCOLS = {
  TCP: "Ensures reliable, ordered delivery of packets between sender and receiver.",
  IP: "Handles addressing and routing: every device has a unique IP address.",
  HTTP: "Defines how browser and server exchange resources. It is stateless: each request is independent.",
  HTTPS: "Encrypted version of HTTP over TLS: ensures confidentiality and integrity of data.",
  DNS: "Translates human-readable domain names into numeric IP addresses.",
  UDP: "Alternative to TCP: favors speed over reliability (streaming, gaming, VoIP).",
};

function setupProtocols() {
  const btns = document.getElementById("proto-btns");
  const desc = document.getElementById("proto-desc");
  btns.innerHTML = Object.keys(PROTOCOLS)
    .map((k) => `<button class="btn btn-sm btn-outline" data-k="${k}">${k}</button>`)
    .join("");
  btns.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    btns.querySelectorAll("button").forEach((x) => x.classList.remove("btn-primary"));
    b.classList.add("btn-primary");
    desc.textContent = PROTOCOLS[b.dataset.k];
    desc.classList.remove("fade-in");
    void desc.offsetWidth;
    desc.classList.add("fade-in");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("url-btn").addEventListener("click", parseUrl);
  document.getElementById("req-btn").addEventListener("click", runFlow);
  setupProtocols();
  parseUrl();
  App.renderQuiz("web", "#quiz");
});
