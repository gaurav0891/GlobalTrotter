import { api } from '../api.js';

let sections = [];
let tripId = null;

function sectionHTML(s, i) {
  const startVal = s.dateRange?.start ? s.dateRange.start.split('T')[0] : '';
  const endVal   = s.dateRange?.end   ? s.dateRange.end.split('T')[0]   : '';

  return `
  <div class="itinerary-section stagger-item" id="section-${i}" style="border: 1px solid var(--color-border-2); border-radius: var(--radius-lg); padding: var(--gap-lg); margin-bottom: var(--gap-lg); background: var(--color-surface);">
    
    <!-- Section Title Header -->
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--gap-sm);">
      <h3 style="font-size: 18px; font-weight: 700; color: #fff;">Section ${i + 1}:</h3>
      <button class="btn btn-danger btn-sm" onclick="removeSection(${i})" title="Remove Section">
        <i data-lucide="trash-2" width="14" height="14"></i>
      </button>
    </div>

    <!-- Section Title & Category Input -->
    <div class="form-group" style="margin-bottom: var(--gap-sm);">
      <input class="form-input" type="text" placeholder="Section Name (e.g. Travel, Hotel, Activity...)"
        value="${s.title || ''}" oninput="updateSection(${i},'title',this.value)" style="font-weight: 600;" />
    </div>

    <!-- Description Textarea -->
    <div class="form-group" style="margin-bottom: var(--gap-md);">
      <textarea class="form-textarea" style="min-height:75px; font-size: 13px; color: var(--color-text-2);" 
        placeholder="All the necessary information about this section. This can be anything like travel section, hotel or any other activity"
        oninput="updateSection(${i},'description',this.value)">${s.description || ''}</textarea>
    </div>

    <!-- Side-by-Side: Date Range & Budget (Exact Wireframe Screen 5 Layout) -->
    <div class="form-row" style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--gap-md);">
      <div class="form-group" style="margin-bottom: 0;">
        <label class="form-label" style="font-size: 11px;">Date Range: start to end</label>
        <div style="display: flex; gap: 6px; align-items: center;">
          <input class="form-input" type="date" value="${startVal}"
            oninput="updateSection(${i},'startDate',this.value)" style="font-size: 12px; padding: 8px 10px;" />
          <span style="color: var(--color-text-3);">to</span>
          <input class="form-input" type="date" value="${endVal}"
            oninput="updateSection(${i},'endDate',this.value)" style="font-size: 12px; padding: 8px 10px;" />
        </div>
      </div>

      <div class="form-group" style="margin-bottom: 0;">
        <label class="form-label" style="font-size: 11px;">Budget of this section (₹ / $)</label>
        <input class="form-input" type="number" placeholder="Budget of this section" min="0"
          value="${s.budget || ''}" oninput="updateSection(${i},'budget',Number(this.value))" style="padding: 10px 14px;" />
      </div>
    </div>

  </div>`;
}

function renderSections() {
  const list = document.getElementById('sections-list');
  if (!list) return;
  list.innerHTML = sections.map((s, i) => sectionHTML(s, i)).join('');
  if (window.lucide) lucide.createIcons();
}

export async function renderItinerary(container) {
  const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
  tripId = params.get('id');

  sections = [];
  let trip = null;

  // Load existing trip sections if tripId provided
  if (tripId) {
    try {
      const res = await api.getTripById(tripId);
      trip = res.trip;
      sections = (trip.sections || []).map(s => ({ ...s }));
    } catch (e) { console.error(e); }
  }

  // Pre-populate 3 Sections matching Wireframe Screen 5 if empty
  if (!sections || sections.length === 0) {
    const sDate = trip?.startDate ? trip.startDate.split('T')[0] : '';
    const eDate = trip?.endDate ? trip.endDate.split('T')[0] : '';
    sections = [
      {
        title: 'Travel & Flights',
        description: 'All the necessary information about this section. This can be anything like travel section, hotel or any other activity',
        dateRange: { start: sDate, end: eDate },
        budget: 15000,
      },
      {
        title: 'Hotel & Accommodation',
        description: 'All the necessary information about this section. This can be anything like travel section, hotel or any other activity',
        dateRange: { start: sDate, end: eDate },
        budget: 20000,
      },
      {
        title: 'Local Sightseeing & Activities',
        description: 'All the necessary information about this section. This can be anything like travel section, hotel or any other activity',
        dateRange: { start: sDate, end: eDate },
        budget: 10000,
      }
    ];
  }

  container.innerHTML = buildNavbar('trips') + `
  <div class="page">
    <div class="container" style="padding-top:var(--gap-xl);max-width:820px;">
      
      <!-- Top Title -->
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--gap-xl);">
        <div>
          <h1 style="font-size:26px;">📋 Build Itinerary</h1>
          ${trip ? `<p style="color:var(--color-primary);font-size:14px;margin-top:4px;">📍 ${trip.title} (${trip.place})</p>` : ''}
        </div>
        <button class="btn btn-ghost btn-sm" onclick="navigate('#/trips')">
          <i data-lucide="arrow-left" width="16" height="16"></i> Back to Trips
        </button>
      </div>

      <!-- Repeatable Sections Container -->
      <div id="sections-list"></div>

      <!-- Add another Section Button (Exact Wireframe Screen 5) -->
      <div style="text-align: center; margin-top: var(--gap-lg); margin-bottom: var(--gap-xl);">
        <button class="btn btn-outline btn-lg" style="width: 100%; border-style: dashed; padding: 16px;" id="add-section-btn">
          <i data-lucide="plus" width="20" height="20"></i> + Add another Section
        </button>
      </div>

      <!-- Save / View Actions Bar -->
      <div style="display:flex;gap:var(--gap-md);margin-bottom:var(--gap-2xl);">
        <button class="btn btn-primary btn-lg" style="flex:1;" id="save-itinerary-btn">
          <i data-lucide="check-circle" width="18" height="18"></i> Confirm
        </button>
        ${tripId ? `<button class="btn btn-ghost btn-lg" onclick="navigate('#/itinerary-view?id=${tripId}')">
          <i data-lucide="eye" width="18" height="18"></i> View Final Itinerary
        </button>` : ''}
      </div>

    </div>
  </div>`;

  renderSections();

  // Expose handlers globally
  window.removeSection = (i) => {
    sections.splice(i, 1);
    renderSections();
  };
  window.updateSection = (i, field, value) => {
    if (field === 'startDate') sections[i].dateRange = { ...sections[i].dateRange, start: value };
    else if (field === 'endDate') sections[i].dateRange = { ...sections[i].dateRange, end: value };
    else sections[i][field] = value;
  };

  document.getElementById('add-section-btn').addEventListener('click', () => {
    sections.push({
      title: `Section ${sections.length + 1}`,
      description: 'All the necessary information about this section. This can be anything like travel section, hotel or any other activity',
      dateRange: {},
      budget: 0,
    });
    renderSections();
    showToast(`Added Section ${sections.length}!`, 'info');
  });

  document.getElementById('save-itinerary-btn').addEventListener('click', async () => {
    const btn = document.getElementById('save-itinerary-btn');
    if (!tripId) {
      showToast('Please create a trip first!', 'error');
      navigate('#/trips/new');
      return;
    }
    btn.disabled = true;
    btn.textContent = 'Saving to MongoDB Atlas...';
    try {
      await api.updateTrip(tripId, { sections });
      showToast('Itinerary saved to Atlas! 🎉', 'success');
      navigate(`#/itinerary-view?id=${tripId}`);
    } catch (e) {
      showToast(e.message, 'error');
      btn.disabled = false;
      btn.innerHTML = '<i data-lucide="check-circle" width="18" height="18"></i> Confirm';
      if (window.lucide) lucide.createIcons();
    }
  });

  if (window.lucide) lucide.createIcons();
}
