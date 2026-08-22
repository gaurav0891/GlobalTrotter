import { api } from '../api.js';

export async function renderItineraryView(container) {
  const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
  const tripId = params.get('id');

  container.innerHTML = buildNavbar('trips') + `
  <div class="page">
    <div class="container" style="padding-top:var(--gap-xl);">
      <div style="display:flex;align-items:center;gap:var(--gap-md);margin-bottom:var(--gap-xl);">
        <button class="btn btn-ghost btn-sm" onclick="history.back()">
          <i data-lucide="arrow-left" width="16" height="16"></i> Back
        </button>
        <div id="trip-header-area">
          <div class="skeleton skeleton-title" style="width:250px;"></div>
        </div>
      </div>
      <div id="itinerary-view-content">
        ${[1,2].map(()=>`
          <div class="itinerary-section" style="margin-bottom:16px;">
            <div class="skeleton skeleton-title" style="width:180px;"></div>
            <div class="skeleton skeleton-text"></div>
            <div class="skeleton skeleton-text" style="width:70%;"></div>
          </div>`).join('')}
      </div>
      <div style="height:60px;"></div>
    </div>
  </div>`;

  if (!tripId) {
    document.getElementById('itinerary-view-content').innerHTML =
      `<div class="empty-state"><div class="empty-icon">❌</div><h3>No trip selected</h3></div>`;
    return;
  }

  try {
    const { trip } = await api.getTripById(tripId);
    const startDate = new Date(trip.startDate);
    const endDate   = new Date(trip.endDate);
    const days = Math.ceil((endDate - startDate) / (1000*60*60*24)) + 1;

    document.getElementById('trip-header-area').innerHTML = `
      <div style="display:flex;align-items:center;gap:var(--gap-md);flex-wrap:wrap;">
        <h1 style="font-size:26px;">${trip.title}</h1>
        <span class="badge badge-${trip.status}">${trip.status}</span>
        <button class="btn btn-outline btn-sm" onclick="navigate('#/itinerary?id=${trip._id}')">
          <i data-lucide="edit" width="14" height="14"></i> Edit
        </button>
      </div>
      <div style="display:flex;gap:var(--gap-lg);flex-wrap:wrap;margin-top:8px;font-size:14px;color:var(--color-text-2);">
        <span><i data-lucide="map-pin" width="14" height="14"></i> ${trip.place}${trip.country?', '+trip.country:''}</span>
        <span><i data-lucide="calendar" width="14" height="14"></i> ${startDate.toLocaleDateString()} – ${endDate.toLocaleDateString()}</span>
        <span><i data-lucide="clock" width="14" height="14"></i> ${days} day${days!==1?'s':''}</span>
        ${trip.totalBudget ? `<span><i data-lucide="wallet" width="14" height="14"></i> Budget: ₹${trip.totalBudget.toLocaleString()}</span>` : ''}
      </div>`;

    const content = document.getElementById('itinerary-view-content');

    if (!trip.sections?.length) {
      content.innerHTML = `<div class="empty-state">
        <div class="empty-icon">📋</div><h3>No itinerary built yet</h3>
        <p>Start building your day-by-day plan!</p>
        <button class="btn btn-primary" style="margin-top:16px;" onclick="navigate('#/itinerary?id=${trip._id}')">
          <i data-lucide="plus" width="16" height="16"></i> Build Itinerary
        </button>
      </div>`;
      return;
    }

    // Render sections with day-by-day activities
    content.innerHTML = `
      <!-- Trip Summary Card -->
      <div class="card" style="margin-bottom:var(--gap-xl);background:var(--grad-card);">
        <div style="display:flex;gap:var(--gap-xl);flex-wrap:wrap;text-align:center;">
          <div class="stat-card" style="flex:1;min-width:120px;">
            <div class="stat-number">${trip.sections.length}</div>
            <div class="stat-label">Sections</div>
          </div>
          <div class="stat-card" style="flex:1;min-width:120px;">
            <div class="stat-number">${days}</div>
            <div class="stat-label">Days</div>
          </div>
          <div class="stat-card" style="flex:1;min-width:120px;">
            <div class="stat-number">₹${(trip.totalBudget||0).toLocaleString()}</div>
            <div class="stat-label">Total Budget</div>
          </div>
          <div class="stat-card" style="flex:1;min-width:120px;">
            <div class="stat-number">₹${trip.sections.reduce((a,s)=>a+(s.budget||0),0).toLocaleString()}</div>
            <div class="stat-label">Planned Spend</div>
          </div>
        </div>
      </div>

      <!-- Title: Itinerary for selected place -->
      <h2 style="font-size:20px;margin-bottom:var(--gap-lg);color:var(--color-primary);">
        📍 Itinerary for ${trip.place}
      </h2>

      ${trip.sections.map((section, si) => {
        const sStart = section.dateRange?.start ? new Date(section.dateRange.start).toLocaleDateString() : '';
        const sEnd   = section.dateRange?.end   ? new Date(section.dateRange.end).toLocaleDateString() : '';
        const activities = section.days?.flatMap(d => d.activities) || [];

        return `
        <div class="itinerary-section stagger-item" style="margin-bottom:var(--gap-md);">
          <div class="itinerary-section-header">
            <div class="itinerary-section-title">Section ${si+1}: ${section.title}</div>
            ${section.budget ? `<span class="expense-badge">₹${section.budget.toLocaleString()}</span>` : ''}
          </div>
          ${section.description ? `<p style="color:var(--color-text-2);font-size:14px;margin-bottom:var(--gap-md);">${section.description}</p>` : ''}
          ${sStart || sEnd ? `<div style="font-size:13px;color:var(--color-text-3);margin-bottom:var(--gap-md);">
            <i data-lucide="calendar" width="12" height="12"></i> Date Range: ${sStart} ${sEnd?'→ '+sEnd:''}
          </div>` : ''}

          <!-- Day rows -->
          ${section.days?.length ? section.days.map((day, di) => `
            <div class="day-group">
              <div class="day-label">Day ${day.dayNumber || di+1}</div>
              ${day.activities?.map((act, ai) => `
                <div class="activity-row">
                  <div>
                    <div style="font-weight:600;font-size:14px;">${act.name}</div>
                    ${act.description ? `<div style="font-size:12px;color:var(--color-text-3);">${act.description}</div>` : ''}
                    ${act.time ? `<div style="font-size:12px;color:var(--color-text-3);">⏰ ${act.time}</div>` : ''}
                  </div>
                  ${act.expense ? `<span class="expense-badge">₹${act.expense.toLocaleString()}</span>` : ''}
                </div>
                ${ai < (day.activities.length-1) ? '<div style="text-align:center;color:var(--color-text-3);font-size:20px;padding:2px;">↓</div>' : ''}
              `).join('') || ''}
            </div>`).join('')
          : activities.length ? `
            <!-- Show activities without day structure -->
            <div style="color:var(--color-text-2);font-size:14px;padding:var(--gap-sm);">
              ${activities.map(a => `<div style="padding:6px 0;border-bottom:1px solid var(--color-border);">${a.name}${a.expense?` — ₹${a.expense}`:''}</div>`).join('')}
            </div>` : `<p style="color:var(--color-text-3);font-size:13px;">No activities added yet.</p>`}
        </div>`;
      }).join('')}

      ${trip.notes ? `
      <div class="card" style="margin-top:var(--gap-xl);background:rgba(0,212,255,0.05);">
        <h3 style="margin-bottom:var(--gap-sm);">📝 Notes</h3>
        <p style="color:var(--color-text-2);font-size:14px;line-height:1.6;">${trip.notes}</p>
      </div>` : ''}`;

  } catch (e) {
    document.getElementById('itinerary-view-content').innerHTML =
      `<div class="empty-state"><div class="empty-icon">❌</div><h3>${e.message}</h3></div>`;
  }

  if (window.lucide) lucide.createIcons();
}
