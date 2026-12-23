// ════════════════════════════════════════════
// 🔐 CHOCOLANDO — Auth System
// ════════════════════════════════════════════

const ADMIN_USER = 'admin';
const ADMIN_PASS = 'choco2024';
const SESSION_KEY = 'chocolando_admin_session';

function isLoggedIn() {
  return localStorage.getItem(SESSION_KEY) === 'authenticated';
}

function logout() {
  localStorage.removeItem(SESSION_KEY);
  window.location.href = 'login.html';
}

// Protect admin pages
(function protectAdmin() {
  if (window.location.pathname.endsWith('admin.html')) {
    if (!isLoggedIn()) {
      window.location.href = 'login.html';
    }
  }
})();
