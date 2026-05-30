// Profile: auth guard, stats, fetch demo data, edit

async function loadDemoData() {
  const box = document.getElementById("demo-data");
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const u = await res.json();
    box.innerHTML = `<ul style="list-style:none;display:flex;flex-direction:column;gap:.4rem">
      <li>🏢 <strong>Company:</strong> ${u.company.name}</li>
      <li>🌍 <strong>City:</strong> ${u.address.city}</li>
      <li>🔗 <strong>Website:</strong> ${u.website}</li>
      <li>📞 <strong>Phone:</strong> ${u.phone}</li>
    </ul>`;
  } catch (err) {
    box.innerHTML = `<p style="color:var(--err)">Unable to load data: ${err.message}</p>`;
  }
}

function renderStats() {
  const prog = App.progress.get();
  const entries = Object.values(prog);
  const units = entries.length;
  const score = entries.reduce((s, e) => s + e.score, 0);
  const total = entries.reduce((s, e) => s + e.total, 0);
  document.getElementById("s-units").textContent = units;
  document.getElementById("s-score").textContent = score;
  document.getElementById("s-avg").textContent = total ? Math.round((score / total) * 100) + "%" : "—";
}

document.addEventListener("DOMContentLoaded", () => {
  if (!App.auth.requireAuth()) return;
  const user = App.auth.getUser();

  document.getElementById("avatar").textContent = user.name.charAt(0).toUpperCase();
  document.getElementById("p-name").textContent = user.name;
  document.getElementById("p-email").textContent = user.email;

  renderStats();
  loadDemoData();

  document.getElementById("p-logout").addEventListener("click", () => {
    App.auth.logout();
    App.toast("Logged out", "info");
    setTimeout(() => (location.href = "index.html"), 600);
  });

  const form = document.getElementById("profile-form");
  const f = form.elements;
  f.name.value = user.name;
  f.bio.value = user.bio || "";

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!App.setError(f.name, f.name.value.trim() ? "" : "Name cannot be empty")) {
      App.toast("Check the fields", "error");
      return;
    }
    App.auth.update({ name: f.name.value.trim(), bio: f.bio.value.trim() });
    console.log("[PROFILE] submit →", { name: f.name.value, bio: f.bio.value });
    document.getElementById("p-name").textContent = f.name.value.trim();
    document.getElementById("avatar").textContent = f.name.value.trim().charAt(0).toUpperCase();
    const navBtn = document.querySelector('.nav-actions a[href="profile.html"]');
    if (navBtn) navBtn.textContent = "👤 " + f.name.value.trim();
    App.toast("Profile updated ✓", "success");
  });
});
