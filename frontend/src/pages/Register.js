import { api } from '../api.js';
import { store } from '../store.js';

export async function renderRegister(container) {
  container.innerHTML = `
  <div class="page auth-page" style="align-items:flex-start;padding:40px 0;overflow-y:auto;">
    <div class="auth-bg-shapes">
      <span></span><span></span><span></span>
    </div>
    <div class="auth-card" style="max-width:560px;animation:bounceIn 0.5s ease;margin:auto;">
      <div class="auth-card-logo">
        <img src="/logo.svg" alt="GlobalTrotter Logo" class="auth-logo-img" />
        <h2 style="font-size:20px;margin-top:6px;font-weight:700;">Create Account</h2>
        <p>Join the GlobalTrotter community</p>
      </div>

      <div class="photo-upload-circle" id="photo-upload-trigger" title="Upload profile photo">
        <span class="photo-upload-icon">📷</span>
        <span>Add Photo</span>
      </div>
      <input type="file" id="photo-file" accept="image/*" style="display:none;" />

      <form id="register-form">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">First Name</label>
            <input id="reg-firstName" class="form-input" type="text" placeholder="John" required />
          </div>
          <div class="form-group">
            <label class="form-label">Last Name</label>
            <input id="reg-lastName" class="form-input" type="text" placeholder="Doe" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Username</label>
            <input id="reg-username" class="form-input" type="text" placeholder="johndoe" required />
          </div>
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input id="reg-email" class="form-input" type="email" placeholder="john@example.com" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Phone Number</label>
            <input id="reg-phone" class="form-input" type="tel" placeholder="+91 9876543210" />
          </div>
          <div class="form-group">
            <label class="form-label">Password</label>
            <input id="reg-password" class="form-input" type="password" placeholder="Min. 6 characters" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">City</label>
            <input id="reg-city" class="form-input" type="text" placeholder="Mumbai" />
          </div>
          <div class="form-group">
            <label class="form-label">Country</label>
            <input id="reg-country" class="form-input" type="text" placeholder="India" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Additional Information</label>
          <textarea id="reg-info" class="form-textarea" placeholder="Tell us about your travel interests..." style="min-height:80px;"></textarea>
        </div>
        <div id="reg-error" class="form-error" style="margin-bottom:12px;display:none;"></div>
        <button id="register-btn" class="btn btn-primary btn-full btn-lg" type="submit">
          <i data-lucide="user-plus" width="18" height="18"></i> Register
        </button>
      </form>
      <div class="auth-switch">
        Already have an account? <a onclick="navigate('#/login')">Login here</a>
      </div>
    </div>
  </div>`;

  // Photo preview
  const trigger = document.getElementById('photo-upload-trigger');
  const fileInput = document.getElementById('photo-file');
  trigger.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        trigger.innerHTML = `<img src="${ev.target.result}" alt="preview" />`;
      };
      reader.readAsDataURL(file);
    }
  });

  document.getElementById('register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('register-btn');
    const err = document.getElementById('reg-error');
    btn.disabled = true;
    btn.textContent = 'Registering...';
    err.style.display = 'none';
    try {
      const body = {
        firstName:      document.getElementById('reg-firstName').value.trim(),
        lastName:       document.getElementById('reg-lastName').value.trim(),
        username:       document.getElementById('reg-username').value.trim(),
        email:          document.getElementById('reg-email').value.trim(),
        password:       document.getElementById('reg-password').value,
        phoneNumber:    document.getElementById('reg-phone').value.trim(),
        city:           document.getElementById('reg-city').value.trim(),
        country:        document.getElementById('reg-country').value.trim(),
        additionalInfo: document.getElementById('reg-info').value.trim(),
      };
      const res = await api.register(body);
      store.setAuth(res.token, res.user);
      showToast('Account created! Welcome to GlobalTrotter 🌍', 'success');
      navigate('#/home');
    } catch (error) {
      err.textContent = error.message;
      err.style.display = 'block';
      btn.disabled = false;
      btn.innerHTML = '<i data-lucide="user-plus" width="18" height="18"></i> Register';
      if (window.lucide) lucide.createIcons();
    }
  });

  if (window.lucide) lucide.createIcons();
}
