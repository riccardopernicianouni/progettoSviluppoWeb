# WebDev Academy - Riccardo Perniciano - s00034224

This is my final project for the Web Development course. I didn't want to build the usual to-do app or clone an existing site, so I picked an idea that matched the course itself: a small interactive guide where each topic we studied gets its own page, with examples you can actually play with and a short quiz at the end to check what stuck.

The reasoning behind it is that some concepts only make sense once you touch them. You can read what `justify-content: space-between` does, but it's a lot clearer when you choose it from a dropdown and watch the boxes rearrange themselves. The same goes for the DOM, events or fetch, so instead of a wall of theory every topic comes with a working demo.

PS: you can reuse it for educational purposes

## The pages

The home page works as a dashboard, and from there you can open any of the units. Below is what each page does and, more to the point for the course, which topics from the material it puts into practice.

**Home.** Builds the unit cards dynamically and tracks which quizzes you've passed with a progress bar, reading the state back from `localStorage`; it also has a feedback form with validation. So it leans on DOM manipulation, browser storage and form handling.

**Login.** A simulated sign-in built around form validation and event listeners: it checks the email format and the password, then the demo account, using conditionals and saving the session to `localStorage`. It's the practical side of the "form events & validation" lesson, plus the basics on variables and operators.

**Profile.** Guarded by a simple conditional that redirects you when you're not signed in. It reads your stats from storage, fetches extra account details with `async/await` (Fetch API), and updates the page through the DOM once the edit form passes validation.

**Introduction to the Web** The whole first unit made interactive: the anatomy of a URL (protocol, domain, path, query, fragment), the request–response cycle and the client–server model, DNS resolution, and the main protocols, including why HTTP is stateless and how HTTPS, TCP/IP and UDP differ.

**HTML** Applies the base document structure and the semantic HTML5 elements (`header`, `nav`, `main`, `article`, `aside`, `footer`), and shows the link between HTML and the DOM through the live preview. The page itself also carries the SEO meta tags from the same unit.

**CSS & Flexbox** The Flexbox playground covers `flex-direction`, `justify-content`, `align-items`, `flex-wrap` and `gap`, while the visualizer beside it breaks down the box model (content, padding, border, margin). The page is built with the cascade, custom properties and responsive media queries from these same units.

**JavaScript** Brings the language basics together: variables and types checked with `typeof`, operators, the array methods `map`, `filter`, `reduce` and `sort`, the three kinds of loop (`for`, `while`, `do-while`), and functions, including arrow functions and the `Math` methods.

**DOM & Events** Hands-on DOM selection and manipulation (`createElement`, `append`, `remove`, editing text), event listeners with delegation, event propagation shown as bubbling and capturing with `stopPropagation()`, and a form validated live through the `input` event.

**Async & Fetch* Covers synchronous versus asynchronous execution, `async/await` and the Fetch API: reading a response with `.json()`, checking the HTTP status and handling failures with `try/catch`.

Each unit page also ends with a multiple-choice quiz on its own topic, and the score feeds the progress shown on the home page. A few ideas from the course show up everywhere rather than on a single page: semantic HTML, the Flexbox layout that stays responsive through media queries, event listeners that update the DOM, and `localStorage` keeping the login and the theme between visits.

To get past the login screen use the demo account `demo@webdev.it` with the password `password123`. Any other combination is rejected with an error message.

## How it's organized

It's plain HTML, CSS and JavaScript, no libraries or build step. The pages are `index.html`, `login.html`, `profile.html` and the six `unit-*.html` files. All the styling lives in `css/style.css`, including the theme variables and the responsive rules. The `js` folder holds the shared parts (login and progress in `auth.js`, the header/footer and toast notifications in `common.js`, the quiz engine in `quiz.js`) and then one small script per page that wires up its own demos.

## On the requirements

The project covers what the brief asked for: semantic HTML5, a Flexbox layout that stays responsive through media queries, a navigation menu, DOM manipulation and event listeners on every page, more than the two required forms with validation, the simulated login with its profile page, and the fetch call to an external API. The optional parts are in there too, namely the CSS animations and transitions, the SEO meta tags, the quizzes and the theme switch.
