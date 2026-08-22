import { api } from '../api.js';
import { getPlacePhoto } from '../utils/photoHelper.js';

export async function renderProfile(container) {
  container.innerHTML = buildNavbar('profile') + `
  <div class="page">
    <div class="container" style="padding-top:var(--gap-xl);">
      <!-- Profile Header -->
      <div class="card" style="margin-bottom:var(--gap-xl);display:flex;gap:var(--gap-xl);align-items:flex-start;flex-wrap:wrap;">
        <div style="text-align:center;flex-shrink:0;">
          <div id="profile-photo-wrap" class="photo-upload-circle" style="width:110px;height:110px;margin:0 auto;cursor:pointer;position:relative;overflow:hidden;border:2px dashed var(--color-primary);" title="Click to upload profile photo" onclick="document.getElementById('profile-photo-input').click()">
            <span class="photo-upload-icon" style="font-size:36px;">👤</span>
          </div>
          <input type="file" id="profile-photo-input" accept="image/*" style="display:none;" />
          <button class="btn btn-primary btn-sm" style="margin-top:12px;" onclick="document.getElementById('profile-photo-input').click()">
            <i data-lucide="camera" width="14" height="14"></i> Upload Photo
          </button>
        </div>
        <div style="flex:1;min-width:260px;" id="profile-details-area">
          <div class="skeleton skeleton-title" style="width:200px;"></div>
          <div class="skeleton skeleton-text" style="width:150px;"></div>
          <div class="skeleton skeleton-text" style="width:250px;"></div>
        </div>
      </div>

      <!-- Preplanned Trips -->
      <div class="section-header"><h2>📋 Preplanned Trips</h2></div>
      <div class="trips-grid" id="preplanned-grid">
        <div class="skeleton skeleton-img"></div>
        <div class="skeleton skeleton-img"></div>
      </div>

      <!-- Previous Trips -->
      <div class="section-header" style="margin-top:var(--gap-xl);"><h2>📍 Previous Trips</h2></div>
      <div class="trips-grid" id="prev-trips-grid">
        <div class="skeleton skeleton-img"></div>
        <div class="skeleton skeleton-img"></div>
        <div class="skeleton skeleton-img"></div>
      </div>
      <div style="height:60px;"></div>
    </div>
  </div>

  <!-- Edit Profile Modal -->
  <div id="edit-modal" class="modal-overlay" style="display:none;">
    <div class="modal">
      <div class="modal-header">
        <h2 class="modal-title">✏️ Edit Profile</h2>
        <button class="modal-close" onclick="document.getElementById('edit-modal').style.display='none'">✕</button>
      </div>
      <form id="edit-profile-form">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">First Name</label>
            <input id="ep-firstName" class="form-input" type="text" />
          </div>
          <div class="form-group">
            <label class="form-label">Last Name</label>
            <input id="ep-lastName" class="form-input" type="text" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Phone</label>
            <input id="ep-phone" class="form-input" type="tel" />
          </div>
          <div class="form-group">
            <label class="form-label">City</label>
            <input id="ep-city" class="form-input" type="text" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Country</label>
          <input id="ep-country" class="form-input" type="text" />
        </div>
        <div class="form-group">
          <label class="form-label">About Me</label>
          <textarea id="ep-info" class="form-textarea"></textarea>
        </div>
        <button type="submit" class="btn btn-primary btn-full">Save Changes</button>
      </form>
    </div>
  </div>`;

  function tripCardHTML(trip) {
    const imgUrl = getPlacePhoto(trip.place, trip.country, trip.coverImage);
    return `
    <div class="trip-card hover-lift stagger-item" onclick="navigate('#/itinerary-view?id=${trip._id}')">
      <div class="trip-card-img" style="background: url('${imgUrl}') center/cover no-repeat; height: 150px; position: relative;">
        <span class="badge badge-${trip.status}" style="position: absolute; top: 10px; right: 10px; backdrop-filter: blur(4px); text-transform: uppercase;">
          ${trip.status}
        </span>
      </div>
      <div class="trip-card-body">
        <div class="trip-card-title">${trip.title}</div>
        <div class="trip-card-meta"><i data-lucide="map-pin" width="12" height="12"></i> ${trip.place}${trip.country?', '+trip.country:''}</div>
      </div>
      <div class="trip-card-footer">
        <button class="btn btn-ghost btn-sm" onclick="event.stopPropagation();navigate('#/itinerary-view?id=${trip._id}')">
          View Details
        </button>
      </div>
    </div>`;
  }

  try {
    const { user, preplannedTrips, previousTrips } = await api.getProfile();
    window._gt?.store?.updateUser(user);

    // Render profile info
    document.getElementById('profile-details-area').innerHTML = `
      <div style="display:flex;align-items:center;gap:var(--gap-md);margin-bottom:var(--gap-md);flex-wrap:wrap;">
        <h2 style="font-size:26px;">${user.firstName} ${user.lastName}</h2>
        <span class="badge badge-${user.role==='admin'?'ongoing':'upcoming'}">${user.role}</span>
        <button class="btn btn-outline btn-sm" onclick="openEditModal()">
          <i data-lucide="edit" width="14" height="14"></i> Edit
        </button>
      </div>
      <p style="color:var(--color-primary);font-size:14px;margin-bottom:8px;">@${user.username}</p>
      <p style="color:var(--color-text-2);font-size:14px;margin-bottom:4px;">
        <i data-lucide="mail" width="13" height="13"></i> ${user.email}
      </p>
      ${user.phoneNumber ? `<p style="color:var(--color-text-2);font-size:14px;margin-bottom:4px;">
        <i data-lucide="phone" width="13" height="13"></i> ${user.phoneNumber}</p>` : ''}
      ${user.city || user.country ? `<p style="color:var(--color-text-2);font-size:14px;margin-bottom:4px;">
        <i data-lucide="map-pin" width="13" height="13"></i> ${[user.city,user.country].filter(Boolean).join(', ')}</p>` : ''}
      ${user.additionalInfo ? `<p style="color:var(--color-text-3);font-size:13px;margin-top:8px;">${user.additionalInfo}</p>` : ''}`;

    // Profile photo
    const photoWrap = document.getElementById('profile-photo-wrap');
    if (user.profilePhoto) {
      photoWrap.innerHTML = `<img src="${user.profilePhoto}" alt="profile" style="width:110px;height:110px;border-radius:50%;object-fit:cover;" />`;
    }

    // Trips
    const preGrid = document.getElementById('preplanned-grid');
    preGrid.innerHTML = preplannedTrips?.length
      ? preplannedTrips.map(t => tripCardHTML(t)).join('')
      : `<div class="empty-state" style="grid-column:1/-1;"><div class="empty-icon">📋</div><h3>No preplanned trips</h3></div>`;

    const prevGrid = document.getElementById('prev-trips-grid');
    prevGrid.innerHTML = previousTrips?.length
      ? previousTrips.map(t => tripCardHTML(t)).join('')
      : `<div class="empty-state" style="grid-column:1/-1;"><div class="empty-icon">📍</div><h3>No completed trips yet</h3></div>`;

    // Pre-fill edit modal
    document.getElementById('ep-firstName').value = user.firstName || '';
    document.getElementById('ep-lastName').value  = user.lastName  || '';
    document.getElementById('ep-phone').value     = user.phoneNumber || '';
    document.getElementById('ep-city').value      = user.city      || '';
    document.getElementById('ep-country').value   = user.country   || '';
    document.getElementById('ep-info').value      = user.additionalInfo || '';

  } catch (e) { console.error(e); }

  // Photo upload listener
  document.getElementById('profile-photo-input').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    showToast('Uploading profile photo...', 'info');
    const form = new FormData();
    form.append('photo', file);
    try {
      const res = await api.updateProfilePhoto(form);
      const photoUrl = res.profilePhoto;
      document.getElementById('profile-photo-wrap').innerHTML =
        `<img src="${photoUrl}" alt="profile" style="width:110px;height:110px;border-radius:50%;object-fit:cover;" />`;
      
      // Update navbar avatar dynamically
      const navAvatar = document.querySelector('.nav-avatar');
      if (navAvatar) {
        navAvatar.innerHTML = `<img src="${photoUrl}" alt="profile" style="width:100%;height:100%;object-fit:cover;" />`;
      }
      showToast('Profile photo updated! 🎉', 'success');
    } catch (e) { showToast(e.message, 'error'); }
  });

  window.openEditModal = () => {
    document.getElementById('edit-modal').style.display = 'flex';
  };

  document.getElementById('edit-profile-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await api.updateProfile({
        firstName:      document.getElementById('ep-firstName').value.trim(),
        lastName:       document.getElementById('ep-lastName').value.trim(),
        phoneNumber:    document.getElementById('ep-phone').value.trim(),
        city:           document.getElementById('ep-city').value.trim(),
        country:        document.getElementById('ep-country').value.trim(),
        additionalInfo: document.getElementById('ep-info').value.trim(),
      });
      showToast('Profile updated! ✅', 'success');
      document.getElementById('edit-modal').style.display = 'none';
      renderProfile(container);
    } catch (e) { showToast(e.message, 'error'); }
  });

  if (window.lucide) lucide.createIcons();
}
