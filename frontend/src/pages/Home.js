import { api } from '../api.js';
import { getPlacePhoto } from '../utils/photoHelper.js';

let currentDestinations = [];
let topOverall = [];
let topIndia = [];
let topInternational = [];

function destinationCardHTML(dest) {
  return `
  <div class="region-card hover-lift stagger-item" 
       style="flex: 0 0 220px; height: 180px; background: url('${dest.coverImage}') center/cover no-repeat; border-radius: var(--radius-lg); position: relative; overflow: hidden; cursor: pointer; border: 1px solid var(--color-border);"
       onclick="openDestinationModal('${dest._id}')">
    <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(10,14,26,0.95) 0%, rgba(10,14,26,0.3) 60%, transparent 100%);"></div>
    
    <!-- Rank & Rating Badges -->
    <div style="position: absolute; top: 10px; left: 10px; right: 10px; display: flex; justify-content: space-between; align-items: center; z-index: 2;">
      <span class="badge" style="background: rgba(0, 212, 255, 0.25); color: var(--color-primary); backdrop-filter: blur(8px); border: 1px solid rgba(0, 212, 255, 0.4);">
        #${dest.ranking} Top
      </span>
      <span class="badge" style="background: rgba(255, 215, 0, 0.25); color: var(--color-gold); backdrop-filter: blur(8px); border: 1px solid rgba(255, 215, 0, 0.4);">
        ⭐ ${dest.rating}
      </span>
    </div>

    <!-- Title & Country -->
    <div style="position: absolute; bottom: 12px; left: 14px; right: 14px; z-index: 2;">
      <div style="font-family: var(--font-heading); font-size: 17px; font-weight: 700; color: #fff; text-shadow: 0 2px 4px rgba(0,0,0,0.8);">${dest.name}</div>
      <div style="font-size: 12px; color: var(--color-text-2); display: flex; align-items: center; gap: 4px; margin-top: 2px;">
        <i data-lucide="map-pin" width="12" height="12"></i> ${dest.country} • <span style="color:var(--color-primary);">${dest.category}</span>
      </div>
    </div>
  </div>`;
}

function tripCardHTML(trip) {
  const statusClass = `badge-${trip.status}`;
  const imgUrl = getPlacePhoto(trip.place, trip.country, trip.coverImage);
  const start = new Date(trip.startDate).toLocaleDateString('en', { month: 'short', day: 'numeric' });
  const end   = new Date(trip.endDate).toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' });

  return `
  <div class="trip-card hover-lift stagger-item" onclick="navigate('#/itinerary-view?id=${trip._id}')">
    <div class="trip-card-img" style="background: url('${imgUrl}') center/cover no-repeat; height: 160px; position: relative;">
      <span class="badge ${statusClass}" style="position: absolute; top: 10px; right: 10px; backdrop-filter: blur(4px); text-transform: uppercase;">
        ${trip.status}
      </span>
    </div>
    <div class="trip-card-body">
      <div class="trip-card-title">${trip.title}</div>
      <div class="trip-card-meta">
        <i data-lucide="map-pin" width="12" height="12"></i> ${trip.place}${trip.country ? ', ' + trip.country : ''}
      </div>
    </div>
    <div class="trip-card-footer">
      <span style="font-size:12px;color:var(--color-primary);font-weight:600;">📅 ${start} – ${end}</span>
      <button class="btn btn-ghost btn-sm" onclick="event.stopPropagation();navigate('#/itinerary-view?id=${trip._id}')">
        View
      </button>
    </div>
  </div>`;
}

export async function renderHome(container) {
  container.innerHTML = buildNavbar('home') + `
  <div class="page">
    <div class="container" style="padding-top:var(--gap-xl);">
      <!-- Hero Banner -->
      <div class="hero-banner">
        <div class="hero-content">
          <div class="hero-badge">✈️ Explore The World</div>
          <h1>Where Will You Go Next?</h1>
          <p>Discover top-ranked places, plan trips, build itineraries, and connect worldwide.</p>
          <div style="margin-top:var(--gap-lg);display:flex;gap:var(--gap-md);justify-content:center;flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="navigate('#/trips/new')">
              <i data-lucide="plus" width="16" height="16"></i> Plan a Trip
            </button>
            <button class="btn btn-outline" onclick="navigate('#/search')">
              <i data-lucide="search" width="16" height="16"></i> Explore 50+ Destinations
            </button>
          </div>
        </div>
      </div>

      <!-- Search Bar -->
      <div class="search-bar-wrap">
        <div class="search-input-wrap">
          <i data-lucide="search" class="search-icon" width="16" height="16"></i>
          <input class="search-input" type="text" placeholder="Search 50+ destinations, activities, places..."
            onkeydown="if(event.key==='Enter') navigate('#/search?q='+encodeURIComponent(this.value))" />
        </div>
        <button class="btn btn-ghost" onclick="navigate('#/search')">
          <i data-lucide="compass" width="16" height="16"></i> Browse All
        </button>
        <button class="btn btn-ghost" onclick="navigate('#/calendar')">
          <i data-lucide="calendar" width="16" height="16"></i> Calendar
        </button>
      </div>

      <!-- Top Regional Selections Header & Filter Tabs -->
      <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--gap-md); margin-bottom: var(--gap-md);">
        <div class="section-header" style="margin-bottom:0; flex:1;">
          <h2>🌏 Top Regional Selections</h2>
        </div>
        <div style="display: flex; gap: 8px;">
          <button class="btn btn-ghost btn-sm active-tab-btn" id="tab-all" onclick="filterRegional('all')">🌟 All Top</button>
          <button class="btn btn-ghost btn-sm" id="tab-india" onclick="filterRegional('india')">🇮🇳 India</button>
          <button class="btn btn-ghost btn-sm" id="tab-intl" onclick="filterRegional('intl')">✈️ International</button>
        </div>
      </div>

      <!-- Horizontal Scrollable Regional Selections -->
      <div class="h-scroll" style="margin-bottom:var(--gap-xl);" id="regions-row">
        ${[1,2,3,4,5].map(() => `<div class="skeleton skeleton-img" style="flex:0 0 220px;height:180px;"></div>`).join('')}
      </div>

      <!-- Previous Trips -->
      <div class="section-header">
        <h2>📍 Previous Trips</h2>
        <button class="btn btn-ghost btn-sm" onclick="navigate('#/trips')">View all</button>
      </div>
      <div class="trips-grid" id="prev-trips-grid">
        <div class="skeleton skeleton-img" style="width:100%"></div>
        <div class="skeleton skeleton-img" style="width:100%"></div>
        <div class="skeleton skeleton-img" style="width:100%"></div>
      </div>

      <!-- Upcoming Trips -->
      <div class="section-header" style="margin-top:var(--gap-xl);">
        <h2>🚀 Upcoming Trips</h2>
      </div>
      <div class="trips-grid" id="upcoming-trips-grid">
        <div class="skeleton skeleton-img" style="width:100%"></div>
        <div class="skeleton skeleton-img" style="width:100%"></div>
      </div>
      <div style="height:80px;"></div>
    </div>
  </div>

  <!-- Destination Details Modal -->
  <div id="dest-modal" class="modal-overlay" style="display:none;" onclick="closeDestinationModal(event)">
    <div class="modal" style="max-width: 680px; padding: 0; overflow: hidden; position: relative;" onclick="event.stopPropagation()">
      <button class="modal-close" style="position: absolute; top: 16px; right: 16px; z-index: 10; background: rgba(0,0,0,0.6); color: #fff; border: 1px solid rgba(255,255,255,0.2);" onclick="closeDestinationModal()">✕</button>
      
      <!-- Modal Content Body -->
      <div id="dest-modal-body">
        <!-- Rendered by JS -->
      </div>
    </div>
  </div>

  <!-- FAB -->
  <button class="fab" onclick="navigate('#/trips/new')" title="Plan a Trip">+</button>`;

  // Filter regional handler
  window.filterRegional = (type) => {
    ['all', 'india', 'intl'].forEach(t => {
      const btn = document.getElementById(`tab-${t}`);
      if (btn) {
        if (t === type) {
          btn.style.background = 'var(--grad-primary)';
          btn.style.color = 'var(--color-bg)';
        } else {
          btn.style.background = 'transparent';
          btn.style.color = 'var(--color-text-2)';
        }
      }
    });

    const row = document.getElementById('regions-row');
    if (!row) return;

    let list = topOverall;
    if (type === 'india') list = topIndia;
    if (type === 'intl') list = topInternational;

    row.innerHTML = list.length
      ? list.map(d => destinationCardHTML(d)).join('')
      : `<div style="padding:20px;color:var(--color-text-3);">No destinations found.</div>`;

    if (window.lucide) lucide.createIcons();
  };

  // Open Destination Details Modal
  window.openDestinationModal = async (id) => {
    const modal = document.getElementById('dest-modal');
    const modalBody = document.getElementById('dest-modal-body');
    modal.style.display = 'flex';
    modalBody.innerHTML = `<div style="padding: 40px; text-align: center;"><div class="loader-globe">🌍</div><p>Loading destination details...</p></div>`;

    try {
      const res = await api.getDestinationById(id);
      const dest = res.destination;
      currentDestinations[dest._id] = dest;

      modalBody.innerHTML = `
      <!-- Hero Header Image -->
      <div style="height: 260px; background: url('${dest.coverImage}') center/cover no-repeat; position: relative;">
        <div style="position: absolute; inset: 0; background: linear-gradient(to top, var(--color-bg-2) 0%, rgba(15,22,40,0.4) 50%, transparent 100%);"></div>
        <div style="position: absolute; bottom: 20px; left: 24px; right: 24px;">
          <div style="display: flex; gap: 8px; margin-bottom: 6px; align-items: center;">
            <span class="badge" style="background: var(--color-primary); color: var(--color-bg); font-weight: 800;">
              #${dest.ranking} RANKED DESTINATION
            </span>
            <span class="badge badge-upcoming">${dest.category}</span>
            <span class="badge" style="background: rgba(255,215,0,0.2); color: var(--color-gold);">⭐ ${dest.rating} (${dest.reviewsCount} REVIEWS)</span>
          </div>
          <h1 style="font-size: 32px; font-weight: 800; color: #fff; margin: 0;">${dest.name}</h1>
          <p style="color: var(--color-text-2); margin-top: 2px; font-size: 15px;">
            <i data-lucide="map-pin" width="14" height="14"></i> ${dest.country} (${dest.region})
          </p>
        </div>
      </div>

      <!-- Detail Body -->
      <div style="padding: 24px; max-height: 60vh; overflow-y: auto;">
        
        <!-- Gallery Images Thumbnails if available -->
        ${dest.images?.length > 1 ? `
          <div style="display: flex; gap: 10px; margin-bottom: 20px; overflow-x: auto;">
            ${dest.images.map(img => `
              <img src="${img}" style="width: 100px; height: 65px; object-fit: cover; border-radius: var(--radius-md); border: 1px solid var(--color-border); cursor: pointer;"
                onclick="document.querySelector('#dest-modal-body div').style.backgroundImage = 'url(&quot;${img}&quot;)'" />
            `).join('')}
          </div>
        ` : ''}

        <!-- Description -->
        <h3 style="font-size: 16px; margin-bottom: 8px; color: var(--color-primary);">About ${dest.name}</h3>
        <p style="font-size: 14px; color: var(--color-text-2); line-height: 1.7; margin-bottom: 20px;">
          ${dest.description}
        </p>

        <!-- Quick Travel Info -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px; background: var(--color-surface); padding: 16px; border-radius: var(--radius-lg); border: 1px solid var(--color-border);">
          <div>
            <div style="font-size: 12px; color: var(--color-text-3); text-transform: uppercase; font-weight: 700;">🗓️ BEST TIME TO VISIT</div>
            <div style="font-size: 14px; font-weight: 600; margin-top: 4px; color: var(--color-text);">${dest.bestTimeToVisit}</div>
          </div>
          <div>
            <div style="font-size: 12px; color: var(--color-text-3); text-transform: uppercase; font-weight: 700;">💰 ESTIMATED BUDGET</div>
            <div style="font-size: 14px; font-weight: 600; margin-top: 4px; color: var(--color-green);">₹${dest.budgetEstimatePerDay.toLocaleString()} / day</div>
          </div>
        </div>

        <!-- Key Highlights -->
        ${dest.highlights?.length ? `
          <h3 style="font-size: 15px; margin-bottom: 10px;">⭐ Must-See Highlights</h3>
          <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px;">
            ${dest.highlights.map(h => `<span class="badge" style="background: var(--color-surface-2); color: var(--color-text); padding: 6px 12px; border: 1px solid var(--color-border); font-size: 12px;">📍 ${h}</span>`).join('')}
          </div>
        ` : ''}

        <!-- Top Activities -->
        ${dest.topActivities?.length ? `
          <h3 style="font-size: 15px; margin-bottom: 10px;">🎯 Top Things to Do</h3>
          <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px;">
            ${dest.topActivities.map(a => `<span class="badge" style="background: rgba(0, 212, 255, 0.1); color: var(--color-primary); padding: 6px 12px; border: 1px solid rgba(0, 212, 255, 0.2); font-size: 12px;">✨ ${a}</span>`).join('')}
          </div>
        ` : ''}

        <!-- Action Button -->
        <button class="btn btn-primary btn-full btn-lg" onclick="planTripToDestination('${dest.name}', '${dest.country}')">
          <i data-lucide="plus-circle" width="18" height="18"></i> Plan a Trip to ${dest.name}
        </button>
      </div>`;

      if (window.lucide) lucide.createIcons();
    } catch (e) {
      modalBody.innerHTML = `<div style="padding: 40px; text-align: center; color: var(--color-accent)">Failed to load details: ${e.message}</div>`;
    }
  };

  window.closeDestinationModal = (e) => {
    const modal = document.getElementById('dest-modal');
    if (modal) modal.style.display = 'none';
  };

  window.planTripToDestination = (place, country) => {
    closeDestinationModal();
    navigate(`#/trips/new?place=${encodeURIComponent(place)}&country=${encodeURIComponent(country)}`);
  };

  // Fetch data
  try {
    // 1. Fetch Top Regional Selections from API
    const regRes = await api.getTopRegional();
    topOverall = regRes.topOverall || [];
    topIndia = regRes.topIndia || [];
    topInternational = regRes.topInternational || [];

    filterRegional('all');

    // 2. Fetch User Landing Data
    const { data } = await api.getLanding();

    // Previous trips
    const prevGrid = document.getElementById('prev-trips-grid');
    if (data.previousTrips?.length) {
      prevGrid.innerHTML = data.previousTrips.map(t => tripCardHTML(t)).join('');
    } else {
      prevGrid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">
        <div class="empty-icon">🗺️</div><h3>No completed trips yet</h3>
        <p>Start planning your first adventure!</p>
        <button class="btn btn-primary" style="margin-top:16px" onclick="navigate('#/trips/new')">Plan a Trip</button>
      </div>`;
    }

    // Upcoming trips
    const upGrid = document.getElementById('upcoming-trips-grid');
    if (data.upcomingTrips?.length) {
      upGrid.innerHTML = data.upcomingTrips.map(t => tripCardHTML(t)).join('');
    } else {
      upGrid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">
        <div class="empty-icon">🚀</div><h3>No upcoming trips</h3>
        <p>Time to plan something exciting!</p>
      </div>`;
    }
  } catch (err) {
    console.error(err);
  }

  if (window.lucide) lucide.createIcons();
}
