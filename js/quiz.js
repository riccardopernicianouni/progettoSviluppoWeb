// Reusable quiz engine + per-unit questions

App.quizData = {
  web: [
    { q: "What is the difference between the Internet and the Web?", o: ["They are synonyms", "The Internet is the infrastructure, the Web a service running on top of it", "The Web is faster than the Internet", "The Internet only uses HTTP"], a: 1 },
    { q: "What makes HTTP a 'stateless' protocol?", o: ["It encrypts data", "It keeps the session between requests", "Each request is independent of the previous ones", "It only works over HTTPS"], a: 2 },
    { q: "What is DNS used for?", o: ["To encrypt traffic", "To translate domain names into IP addresses", "To compress pages", "To balance the load"], a: 1 },
    { q: "In the client-server model, who starts the communication?", o: ["The server", "The DNS", "The client", "The ISP"], a: 2 },
  ],
  html: [
    { q: "What is HTML?", o: ["A programming language", "A markup language to structure content", "A stylesheet", "A database"], a: 1 },
    { q: "Which element is semantic?", o: ["<div>", "<span>", "<article>", "<b>"], a: 2 },
    { q: "Where do metadata and CSS links go?", o: ["In the <body>", "In the <head>", "In the <footer>", "In a <meta-data> tag"], a: 1 },
    { q: "Which tag defines an input field in a form?", o: ["<field>", "<input>", "<text>", "<entry>"], a: 1 },
  ],
  css: [
    { q: "Which property enables the Flexbox layout?", o: ["display: block", "display: flex", "position: flex", "layout: flex"], a: 1 },
    { q: "What does 'justify-content' control in a row flex container?", o: ["Alignment on the cross axis", "Alignment on the main axis", "The color", "Wrapping"], a: 1 },
    { q: "What does the Box Model represent from inside to outside?", o: ["margin → border → padding → content", "content → padding → border → margin", "padding → content → margin → border", "border → margin → content → padding"], a: 1 },
    { q: "How do you create a responsive layout?", o: ["With media queries", "With cookies", "With fetch", "With events"], a: 0 },
  ],
  js: [
    { q: "Which keyword declares a block-scoped variable that cannot be reassigned?", o: ["var", "let", "const", "static"], a: 2 },
    { q: "What does typeof [] return?", o: ["'array'", "'object'", "'list'", "'undefined'"], a: 1 },
    { q: "Which method creates a new array by transforming each element?", o: ["forEach", "filter", "map", "reduce"], a: 2 },
    { q: "What is an arrow function?", o: ["A compact syntax for functions", "A type of loop", "An operator", "An array method"], a: 0 },
  ],
  dom: [
    { q: "What is the DOM?", o: ["A network protocol", "The tree representation of the page, manipulable via JS", "A stylesheet", "A browser database"], a: 1 },
    { q: "Which method selects the first element matching a selector?", o: ["getElement", "querySelector", "selectNode", "findOne"], a: 1 },
    { q: "What does 'event bubbling' mean?", o: ["The event goes from the document toward the target", "The event rises from the target toward its ancestors", "The event does not propagate", "The event repeats"], a: 1 },
    { q: "Which method stops the propagation of an event?", o: ["preventDefault()", "stopPropagation()", "return false", "cancel()"], a: 1 },
  ],
  async: [
    { q: "What does fetch() return?", o: ["The data directly", "A Promise", "An array", "A JSON string"], a: 1 },
    { q: "What is 'await' used for?", o: ["To create a loop", "To wait for a Promise to resolve", "To define a function", "To handle events"], a: 1 },
    { q: "Which response method converts the body into a JS object?", o: [".text()", ".json()", ".parse()", ".body()"], a: 1 },
    { q: "How do you handle an error with async/await?", o: ["With if/else", "With try/catch", "With switch", "With a loop"], a: 1 },
  ],
};

// Escape text so option labels like "<div>" render as text, not real tags
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

// Render the unit quiz into the container and handle submit
App.renderQuiz = function (unit, mount) {
  const data = App.quizData[unit];
  const el = typeof mount === "string" ? document.querySelector(mount) : mount;
  if (!data || !el) return;

  el.innerHTML = `<form class="quiz" novalidate>
    ${data.map((item, i) => `
      <fieldset class="quiz-q" data-i="${i}">
        <p>${i + 1}. ${esc(item.q)}</p>
        ${item.o.map((opt, j) => `
          <label class="quiz-opt">
            <input type="radio" name="q${i}" value="${j}" style="width:auto"> ${esc(opt)}
          </label>`).join("")}
      </fieldset>`).join("")}
    <div class="row">
      <button class="btn btn-primary" type="submit">Check quiz</button>
      <span class="quiz-result" aria-live="polite"></span>
    </div>
  </form>`;

  const form = el.querySelector("form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (data.some((_, i) => !form.querySelector(`input[name="q${i}"]:checked`))) {
      App.toast("Please answer all the questions", "error");
      return;
    }
    let score = 0;
    data.forEach((item, i) => {
      const chosen = Number(form.querySelector(`input[name="q${i}"]:checked`).value);
      const opts = form.querySelectorAll(`fieldset[data-i="${i}"] .quiz-opt`);
      opts.forEach((o) => o.classList.remove("correct", "wrong"));
      opts[item.a].classList.add("correct");
      if (chosen === item.a) score++;
      else opts[chosen].classList.add("wrong");
    });
    const res = form.querySelector(".quiz-result");
    res.textContent = `Score: ${score}/${data.length}`;
    App.progress.save(unit, { score, total: data.length });
    console.log(`[QUIZ ${unit}] submit →`, { score, total: data.length });
    App.toast(score === data.length ? "Perfect! Unit completed 🎉" : `You scored ${score}/${data.length}`, score === data.length ? "success" : "info");
  });
};
