// Global namespace + fake login (state in localStorage)
window.App = window.App || {};

const USER_KEY = "wd_user";

App.auth = {
  getUser() {
    try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch { return null; }
  },
  isLoggedIn() { return !!App.auth.getUser(); },
  login(user) { localStorage.setItem(USER_KEY, JSON.stringify(user)); },
  update(patch) {
    const u = App.auth.getUser() || {};
    App.auth.login({ ...u, ...patch });
  },
  logout() { localStorage.removeItem(USER_KEY); },
  // Protected pages: redirect to login if not authenticated
  requireAuth() {
    if (!App.auth.isLoggedIn()) {
      location.href = "login.html?redirect=" + encodeURIComponent(location.pathname.split("/").pop());
      return false;
    }
    return true;
  },
};

// Quiz progress per unit
App.progress = {
  get() {
    try { return JSON.parse(localStorage.getItem("wd_progress")) || {}; } catch { return {}; }
  },
  save(unit, data) {
    const p = App.progress.get();
    p[unit] = data;
    localStorage.setItem("wd_progress", JSON.stringify(p));
  },
  reset() { localStorage.removeItem("wd_progress"); },
};
