import { api } from '../api.js';
import { store } from '../store.js';

export async function renderLogin(container) {
  container.innerHTML = `
  <div class="page auth-page">
    <div class="auth-bg-shapes">
      <span></span><span></span><span></span>
    </div>
    <div class="auth-card" style="animation:bounceIn 0.5s ease">
      <div class="auth-card-logo">
        <img src="/logo.svg" alt="GlobalTrotter Logo" class="auth-logo-img" />
        <p>Your journey begins here</p>
      </div>
      <form id="login-form">
        <div class="form-group">
          <label class="form-label">Username or Email</label>
          <input id="login-username" class="form-input" type="text" placeholder="Enter username or email" required />
        </div>
        <div class="form-group">
          <label class="form-label">Password</label>
          <input id="login-password" class="form-input" type="password" placeholder="Enter password" required />
        </div>
        <div id="login-error" class="form-error" style="margin-bottom:12px;display:none;"></div>
        <button id="login-btn" class="btn btn-primary btn-full btn-lg" type="submit">
          <i data-lucide="log-in" width="18" height="18"></i> Login
        </button>
      </form>
      <div class="auth-switch">
        Don't have an account? <a onclick="navigate('#/register')">Register here</a>
      </div>
    </div>
  </div>`;

  document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('login-btn');
    const err = document.getElementById('login-error');
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;
    btn.disabled = true;
    btn.textContent = 'Logging in...';
    err.style.display = 'none';
    try {
      const res = await api.login({ username, password });
      store.setAuth(res.token, res.user);
      showToast('Welcome back, ' + res.user.firstName + '! 🌍', 'success');
      window.navigate(res.user.role === 'admin' ? '#/admin' : '#/home');
    } catch (error) {
      err.textContent = error.message;
      err.style.display = 'block';
      btn.disabled = false;
      btn.innerHTML = '<i data-lucide="log-in" width="18" height="18"></i> Login';
      if (window.lucide) lucide.createIcons();
    }
  });

  if (window.lucide) lucide.createIcons();
}
