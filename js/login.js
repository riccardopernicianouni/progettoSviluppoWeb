// Fake login: validation + simulated submit

const DEMO = { email: "demo@webdev.it", password: "password123" };

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(location.search);
  const redirect = params.get("redirect");
  if (redirect) App.toast("Sign in to continue", "info");

  const form = document.getElementById("login-form");
  const f = form.elements;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    // 1. Format validation
    const okEmail = App.setError(f.email, App.isEmail(f.email.value) ? "" : "Invalid email");
    const okPass = App.setError(f.password, f.password.value.length >= 6 ? "" : "At least 6 characters");
    if (!okEmail || !okPass) { App.toast("Check the fields", "error"); return; }

    // 2. Credential check against the demo account
    if (f.email.value.trim().toLowerCase() !== DEMO.email || f.password.value !== DEMO.password) {
      App.setError(f.email, " ");
      App.setError(f.password, "Wrong email or password");
      App.toast("Wrong credentials", "error");
      console.log("[LOGIN] failed attempt →", { email: f.email.value });
      return;
    }

    const name = DEMO.email.split("@")[0];
    App.auth.login({ name, email: DEMO.email, bio: "" });
    console.log("[LOGIN] success →", { email: DEMO.email });
    App.toast(`Welcome, ${name}!`, "success");
    setTimeout(() => (location.href = redirect || "index.html"), 700);
  });
});
