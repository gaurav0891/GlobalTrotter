import { api } from '../api.js';
import { getPlacePhoto } from '../utils/photoHelper.js';

export async function renderTripList(container) {
  container.innerHTML = buildNavbar('trips') + `
  <div class="page">
    <div class="container" style="padding-top:var(--gap-xl);">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--gap-xl);">
        <h1 style="font-size:28px;">🗺️ My Trips</h1>
        <button class="btn btn-primary" onclick="navigate('#/trips/new')">
          <i data-lucide="plus" width="16" height="16"></i> Plan a Trip
        </button>
      </div>

      <div class="search-bar-wrap">
        <div class="search-input-wrap">
          <i data-lucide="search" class="search-icon" width="16" height="16"></i>
          <input class="search-input" id="trip-search" type="text" placeholder="Search trips..."
            oninput="filterTrips(this.value)" />
        </div>
        <select class="form-input" id="status-filter" style="width:auto;" onchange="filterTrips()">
          <option value="">All Status</option>
          <option value="upcoming">Upcoming</option>
          <option value="ongoing">Ongoing</option>
          <option value="completed">Completed</option>
        </select>
        <button class="btn btn-ghost" onclick="navigate('#/calendar')">
          <i data-lucide="calendar" width="16" height="16"></i> Calendar View
        </button>
      </div>

      <!-- Ongoing -->
      <div id="section-ongoing" style="display:none;">
        <div class="section-header"><h2>🟢 Ongoing</h2></div>
        <div class="trips-grid" id="grid-ongoing"></div>
      </div>

      <!-- Upcoming -->
      <div id="section-upcoming" style="display:none;">
        <div class="section-header" style="margin-top:var(--gap-xl);"><h2>🚀 Upcoming</h2></div>
        <div class="trips-grid" id="grid-upcoming"></div>
      </div>

      <!-- Completed -->
      <div id="section-completed" style="display:none;">
        <div class="section-header" style="margin-top:var(--gap-xl);"><h2>✅ Completed</h2></div>
        <div class="trips-grid" id="grid-completed"></div>
      </div>

      <div id="trips-empty" class="empty-state" style="display:none;">
        <div class="empty-icon">🗺️</div>
        <h3>No trips found</h3>
        <p>Start planning your first adventure!</p>
        <button class="btn btn-primary" style="margin-top:16px;" onclick="navigate('#/trips/new')">
          <i data-lucide="plus" width="16" height="16"></i> Plan a Trip
        </button>
      </div>

      <div id="trips-loading">
        <div class="trips-grid">
          ${[1,2,3].map(()=>`<div class="skeleton skeleton-img"></div>`).join('')}
        </div>
      </div>
      <div style="height:80px;"></div>
    </div>
  </div>`;

  let allTrips = [];

  function tripCardHTML(trip) {
    const imgUrl = getPlacePhoto(trip.place, trip.country, trip.coverImage);
    const start = new Date(trip.startDate).toLocaleDateString('en', { month: 'short', day: 'numeric' });
    const end   = new Date(trip.endDate).toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' });
    return `
    <div class="trip-card hover-lift stagger-item">
      <div class="trip-card-img" style="background: url('${imgUrl}') center/cover no-repeat; height: 160px; position: relative; cursor: pointer;" onclick="navigate('#/itinerary-view?id=${trip._id}')">
        <span class="badge badge-${trip.status}" style="position: absolute; top: 10px; right: 10px; backdrop-filter: blur(4px); text-transform: uppercase;">
          ${trip.status}
        </span>
      </div>
      <div class="trip-card-body" onclick="navigate('#/itinerary-view?id=${trip._id}')" style="cursor: pointer;">
        <div class="trip-card-title">${trip.title}</div>
        <div class="trip-card-meta">
          <i data-lucide="map-pin" width="12" height="12"></i> ${trip.place}${trip.country?', '+trip.country:''}
        </div>
      </div>
      <div class="trip-card-footer">
        <span style="font-size:11px;color:var(--color-text-3)">📅 ${start} – ${end}</span>
        <div style="display:flex;gap:6px;">
          <button class="btn btn-ghost btn-sm" onclick="navigate('#/itinerary?id=${trip._id}')" title="Edit Itinerary">
            <i data-lucide="edit" width="12" height="12"></i>
          </button>
          <button class="btn btn-danger btn-sm" onclick="deleteTrip('${trip._id}')" title="Delete Trip">
            <i data-lucide="trash-2" width="12" height="12"></i>
          </button>
        </div>
      </div>
    </div>`;
  }

  function renderTrips(trips) {
    const ongoing   = trips.filter(t => t.status === 'ongoing');
    const upcoming  = trips.filter(t => t.status === 'upcoming');
    const completed = trips.filter(t => t.status === 'completed');

    const soEl = document.getElementById('section-ongoing');
    const suEl = document.getElementById('section-upcoming');
    const scEl = document.getElementById('section-completed');
    const emEl = document.getElementById('trips-empty');

    soEl.style.display = ongoing.length   ? 'block' : 'none';
    suEl.style.display = upcoming.length  ? 'block' : 'none';
    scEl.style.display = completed.length ? 'block' : 'none';
    emEl.style.display = trips.length     ? 'none'  : 'block';

    document.getElementById('grid-ongoing').innerHTML   = ongoing.map(tripCardHTML).join('');
    document.getElementById('grid-upcoming').innerHTML  = upcoming.map(tripCardHTML).join('');
    document.getElementById('grid-completed').innerHTML = completed.map(tripCardHTML).join('');
    if (window.lucide) lucide.createIcons();
  }

  window.filterTrips = () => {
    const q = (document.getElementById('trip-search')?.value||'').toLowerCase();
    const s = document.getElementById('status-filter')?.value||'';
    const filtered = allTrips.filter(t =>
      (!s || t.status === s) &&
      (!q || t.title.toLowerCase().includes(q) || t.place.toLowerCase().includes(q))
    );
    renderTrips(filtered);
  };

  window.deleteTrip = async (id) => {
    if (!confirm('Delete this trip?')) return;
    try {
      await api.deleteTrip(id);
      allTrips = allTrips.filter(t => t._id !== id);
      renderTrips(allTrips);
      showToast('Trip deleted', 'info');
    } catch (e) { showToast(e.message, 'error'); }
  };

  try {
    const res = await api.getTrips();
    allTrips = res.trips || [];
    document.getElementById('trips-loading').remove();
    renderTrips(allTrips);
  } catch (e) {
    document.getElementById('trips-loading').innerHTML = `<div class="empty-state"><h3>Failed to load trips</h3></div>`;
  }

  if (window.lucide) lucide.createIcons();
}
