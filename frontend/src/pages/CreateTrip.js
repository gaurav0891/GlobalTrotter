import { api } from '../api.js';

export async function renderCreateTrip(container) {
  const SUGGESTIONS = [
    { emoji: '🗼', name: 'Paris', type: 'Landmark City', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=400&q=80' },
    { emoji: '🏖️', name: 'Goa Beaches', type: 'Beach Activity', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=400&q=80' },
    { emoji: '🕌', name: 'Taj Mahal', type: 'Heritage Sightseeing', img: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=400&q=80' },
    { emoji: '🏔️', name: 'Leh Ladakh', type: 'Adventure Trek', img: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=400&q=80' },
    { emoji: '⛩️', name: 'Tokyo Shrines', type: 'Culture Tour', img: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=400&q=80' },
    { emoji: '🌴', name: 'Bali Resort', type: 'Island Vacation', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400&q=80' },
  ];

  container.innerHTML = buildNavbar('trips') + `
  <div class="page">
    <div class="container" style="padding-top:var(--gap-xl);max-width:840px;">
      <div style="display:flex;align-items:center;gap:var(--gap-md);margin-bottom:var(--gap-xl);">
        <button class="btn btn-ghost btn-sm" onclick="navigate('#/trips')">
          <i data-lucide="arrow-left" width="16" height="16"></i> Back
        </button>
        <h1 style="font-size:28px;">✈️ Plan a New Trip</h1>
      </div>

      <!-- Plan New Trip Form (Screen 4 Layout) -->
      <div class="card" style="margin-bottom:var(--gap-xl);">
        <h2 style="font-size:18px;margin-bottom:var(--gap-lg);color:var(--color-primary);">
          <i data-lucide="map-pin" width="18" height="18"></i> Plan a New Trip
        </h2>
        <form id="create-trip-form">
          <div class="form-group">
            <label class="form-label">Trip Title</label>
            <input id="ct-title" class="form-input" type="text" placeholder="e.g. Summer Vacation" required />
          </div>

          <div class="form-group">
            <label class="form-label">Select a Place :</label>
            <input id="ct-place" class="form-input" type="text" placeholder="Type or select a place (e.g. Jaipur, Paris, Goa)..." required />
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Start Date:</label>
              <input id="ct-start" class="form-input" type="date" required />
            </div>
            <div class="form-group">
              <label class="form-label">End Date:</label>
              <input id="ct-end" class="form-input" type="date" required />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Country (Optional)</label>
              <input id="ct-country" class="form-input" type="text" placeholder="e.g. India" />
            </div>
            <div class="form-group">
              <label class="form-label">Budget (₹ / $)</label>
              <input id="ct-budget" class="form-input" type="number" placeholder="e.g. 50000" min="0" />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Selected Activities / Notes</label>
            <textarea id="ct-notes" class="form-textarea" placeholder="Selected activities will appear here..." style="min-height:80px;"></textarea>
          </div>

          <div id="ct-error" class="form-error" style="display:none;margin-bottom:12px;"></div>

          <div style="display:flex;gap:var(--gap-md);">
            <button type="submit" id="ct-btn" class="btn btn-primary btn-lg" style="flex:1;">
              <i data-lucide="arrow-right" width="18" height="18"></i> Proceed to Build Itinerary
            </button>
          </div>
        </form>
      </div>

      <!-- Suggestion for Places to Visit / Activities to perform (Screen 4 2x3 Grid) -->
      <div class="section-header">
        <h2>Suggestion for Places to Visit / Activities to perform</h2>
      </div>

      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:var(--gap-md);margin-bottom:var(--gap-xl);" id="suggestions-2x3-grid">
        ${SUGGESTIONS.map((s) => `
          <div class="card hover-lift stagger-item" style="padding:0;overflow:hidden;cursor:pointer;position:relative;"
               onclick="selectSuggestion('${s.name}', '${s.type}')">
            <div style="height:110px;background:url('${s.img}') center/cover no-repeat;position:relative;">
              <div style="position:absolute;inset:0;background:linear-gradient(to top, rgba(10,14,26,0.9), transparent);"></div>
              <span class="badge badge-upcoming" style="position:absolute;top:8px;left:8px;font-size:10px;">${s.type}</span>
            </div>
            <div style="padding:12px;">
              <div style="font-weight:700;font-size:14px;color:#fff;">${s.emoji} ${s.name}</div>
              <div style="font-size:11px;color:var(--color-primary);margin-top:4px;display:flex;align-items:center;gap:4px;">
                <i data-lucide="plus-circle" width="12" height="12"></i> Add to Trip
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <div style="height:60px;"></div>
    </div>
  </div>`;

  // Parse query params if redirected from Destination Detail Modal
  const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
  const initPlace = params.get('place') || '';
  const initCountry = params.get('country') || '';

  // Set default date to today & 7 days later
  const todayObj = new Date();
  const nextWeekObj = new Date(todayObj.getTime() + 7 * 24 * 60 * 60 * 1000);

  document.getElementById('ct-start').value = todayObj.toISOString().split('T')[0];
  document.getElementById('ct-end').value = nextWeekObj.toISOString().split('T')[0];

  if (initPlace) {
    document.getElementById('ct-place').value = initPlace;
    document.getElementById('ct-title').value = `Trip to ${initPlace}`;
  }
  if (initCountry) {
    document.getElementById('ct-country').value = initCountry;
  }

  // Select Suggestion handler
  window.selectSuggestion = (name, type) => {
    const placeInput = document.getElementById('ct-place');
    const titleInput = document.getElementById('ct-title');
    const notesInput = document.getElementById('ct-notes');

    if (!placeInput.value) {
      placeInput.value = name;
      if (!titleInput.value) titleInput.value = `Trip to ${name}`;
      showToast(`Selected ${name} as destination!`, 'success');
    } else {
      const currentNotes = notesInput.value ? notesInput.value + '\n' : '';
      notesInput.value = currentNotes + `• ${name} (${type})`;
      showToast(`Added ${name} to activities!`, 'success');
    }
  };

  // Form submit -> saves trip and goes directly to Build Itinerary Screen (Screen 5)
  document.getElementById('create-trip-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('ct-btn');
    const err = document.getElementById('ct-error');
    btn.disabled = true;
    btn.textContent = 'Saving & Loading Itinerary Builder...';
    err.style.display = 'none';
    try {
      const titleVal = document.getElementById('ct-title').value.trim() || `Trip to ${document.getElementById('ct-place').value.trim()}`;
      const res = await api.createTrip({
        title:       titleVal,
        place:       document.getElementById('ct-place').value.trim(),
        country:     document.getElementById('ct-country').value.trim(),
        startDate:   document.getElementById('ct-start').value,
        endDate:     document.getElementById('ct-end').value,
        totalBudget: Number(document.getElementById('ct-budget').value) || 0,
        notes:       document.getElementById('ct-notes').value.trim(),
      });

      showToast('Trip saved! Proceeding to Build Itinerary screen... 🎉', 'success');
      navigate(`#/itinerary?id=${res.trip._id}`);
    } catch (error) {
      err.textContent = error.message;
      err.style.display = 'block';
      btn.disabled = false;
      btn.innerHTML = '<i data-lucide="arrow-right" width="18" height="18"></i> Proceed to Build Itinerary';
    }
    if (window.lucide) lucide.createIcons();
  });

  if (window.lucide) lucide.createIcons();
}
