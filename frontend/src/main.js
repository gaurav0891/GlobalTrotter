import './styles/index.css';
import './styles/components.css';
import './styles/animations.css';
import { initRouter } from './router.js';

// ── Toast utility ─────────────────────────────
export function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity 0.3s'; }, 3000);
  setTimeout(() => toast.remove(), 3300);
}

// ── Navbar builder ────────────────────────────
export function buildNavbar(activePage = '') {
  const { store } = window._gt || {};
  const user = store?.getUser?.() || {};
  const initial = user.firstName ? user.firstName[0].toUpperCase() : 'G';
  const isAdmin = user.role === 'admin';

  return `
  <nav class="navbar">
    <div class="navbar-brand" onclick="navigate('#/home')">
      <img src="/logo.svg" alt="GlobalTrotter Logo" class="navbar-logo-img" />
    </div>
    <div class="navbar-nav">
      <button class="nav-link ${activePage==='home'?'active':''}" onclick="navigate('#/home')">
        <i data-lucide="home" width="16" height="16"></i> Home
      </button>
      <button class="nav-link ${activePage==='trips'?'active':''}" onclick="navigate('#/trips')">
        <i data-lucide="map" width="16" height="16"></i> Trips
      </button>
      <button class="nav-link ${activePage==='calendar'?'active':''}" onclick="navigate('#/calendar')">
        <i data-lucide="calendar" width="16" height="16"></i> Calendar
      </button>
      <button class="nav-link ${activePage==='community'?'active':''}" onclick="navigate('#/community')">
        <i data-lucide="users" width="16" height="16"></i> Community
      </button>
      <button class="nav-link ${activePage==='search'?'active':''}" onclick="navigate('#/search')">
        <i data-lucide="search" width="16" height="16"></i> Explore
      </button>
      ${isAdmin ? `<button class="nav-link ${activePage==='admin'?'active':''}" onclick="navigate('#/admin')">
        <i data-lucide="shield" width="16" height="16"></i> Admin
      </button>` : ''}
    </div>
    <div class="navbar-right">
      <div class="dropdown" id="nav-dropdown">
        <div class="nav-avatar" onclick="toggleNavDropdown()" title="${user.firstName || 'Profile'}">
          ${user.profilePhoto
            ? `<img src="${user.profilePhoto}" alt="avatar" />`
            : initial}
        </div>
        <div class="dropdown-menu" id="nav-dropdown-menu" style="display:none;">
          <button class="dropdown-item" onclick="navigate('#/profile')">
            <i data-lucide="user" width="14" height="14"></i> My Profile
          </button>
          <button class="dropdown-item" onclick="navigate('#/trips/new')">
            <i data-lucide="plus-circle" width="14" height="14"></i> Plan a Trip
          </button>
          <hr style="border-color:var(--color-border);margin:4px 0;" />
          <button class="dropdown-item danger" onclick="handleLogout()">
            <i data-lucide="log-out" width="14" height="14"></i> Logout
          </button>
        </div>
      </div>
    </div>
  </nav>`;
}

// ── Global helpers exposed on window ─────────
function setupGlobals() {
  const { store } = window._gt;

  window.navigate = (hash) => { window.location.hash = hash; };

  window.toggleNavDropdown = () => {
    const menu = document.getElementById('nav-dropdown-menu');
    if (menu) menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
  };

  window.handleLogout = () => {
    store.clearAuth();
    window.navigate('#/login');
  };

  // Close dropdown on outside click
  document.addEventListener('click', (e) => {
    const dd = document.getElementById('nav-dropdown');
    const menu = document.getElementById('nav-dropdown-menu');
    if (menu && dd && !dd.contains(e.target)) {
      menu.style.display = 'none';
    }
  });
}

// ── Boot ──────────────────────────────────────
async function boot() {
  // Import store and expose globally
  const { store } = await import('./store.js');
  window._gt = { store };
  window.showToast = showToast;
  window.buildNavbar = buildNavbar;

  setupGlobals();

  // Hide loader
  setTimeout(() => {
    const loader = document.getElementById('page-loader');
    if (loader) { loader.classList.add('hidden'); setTimeout(() => loader.remove(), 500); }
  }, 600);

  initRouter();
}

boot();
