import { api } from '../api.js';

let currentDate = new Date();

export async function renderCalendar(container) {
  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];

  container.innerHTML = buildNavbar('calendar') + `
  <div class="page">
    <div class="container" style="padding-top:var(--gap-xl);">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--gap-md);">
        <h1 style="font-size:28px;">📅 Calendar View</h1>
        <button class="btn btn-primary btn-sm" onclick="navigate('#/trips/new')">
          <i data-lucide="plus" width="16" height="16"></i> Plan Trip
        </button>
      </div>

      <!-- Search & Controls Bar (Wireframe Screen 11 Layout) -->
      <div class="search-bar-wrap" style="margin-bottom:var(--gap-xl); display:flex; gap:var(--gap-sm); align-items:center; flex-wrap:wrap;">
        <div class="search-input-wrap" style="flex:1; min-width:200px;">
          <i data-lucide="search" class="search-icon" width="16" height="16"></i>
          <input class="search-input" id="cal-search" type="text" placeholder="Search bar ...." oninput="updateCalendarDisplay()" />
        </div>

        <!-- Group by Dropdown -->
        <div style="position:relative;">
          <select class="form-input" id="cal-group-by" style="background:#0f1628; color:#ffffff; cursor:pointer; padding-right:28px; border:1px solid var(--color-border-2);" onchange="updateCalendarDisplay()">
            <option value="none" style="background:#0f1628; color:#ffffff;">Group by: None</option>
            <option value="status" style="background:#0f1628; color:#ffffff;">Group by: Status</option>
            <option value="country" style="background:#0f1628; color:#ffffff;">Group by: Country</option>
          </select>
        </div>

        <!-- Filter Dropdown -->
        <div style="position:relative;">
          <select class="form-input" id="cal-filter" style="background:#0f1628; color:#ffffff; cursor:pointer; padding-right:28px; border:1px solid var(--color-border-2);" onchange="updateCalendarDisplay()">
            <option value="all" style="background:#0f1628; color:#ffffff;">Filter: All Trips</option>
            <option value="upcoming" style="background:#0f1628; color:#ffffff;">Filter: Upcoming Only</option>
            <option value="ongoing" style="background:#0f1628; color:#ffffff;">Filter: Ongoing Only</option>
            <option value="completed" style="background:#0f1628; color:#ffffff;">Filter: Completed Only</option>
          </select>
        </div>

        <!-- Sort by Dropdown -->
        <div style="position:relative;">
          <select class="form-input" id="cal-sort" style="background:#0f1628; color:#ffffff; cursor:pointer; padding-right:28px; border:1px solid var(--color-border-2);" onchange="updateCalendarDisplay()">
            <option value="date-asc" style="background:#0f1628; color:#ffffff;">Sort by: Date (Earliest)</option>
            <option value="date-desc" style="background:#0f1628; color:#ffffff;">Sort by: Date (Latest)</option>
            <option value="title-asc" style="background:#0f1628; color:#ffffff;">Sort by: Title (A-Z)</option>
          </select>
        </div>
      </div>

      <!-- Active Filter / Group Indicator Badge -->
      <div id="cal-filter-indicator" style="margin-bottom: var(--gap-md); font-size: 13px; color: var(--color-primary); display: none;"></div>

      <!-- Calendar Container -->
      <div class="calendar-wrap" style="background:#fff; color:#111; border-radius:var(--radius-xl); overflow:hidden; border: 1px solid var(--color-border);">
        <div class="calendar-header" style="background:#fff; color:#111; border-bottom:1px solid #eee;">
          <button class="cal-nav-btn" style="background:#f1f5f9; color:#111; border:1px solid #cbd5e1;" onclick="prevMonth()">←</button>
          <h2 id="cal-month-title" style="color:#111; font-family:var(--font-heading); font-size:24px; font-weight:800;">
            ${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}
          </h2>
          <button class="cal-nav-btn" style="background:#f1f5f9; color:#111; border:1px solid #cbd5e1;" onclick="nextMonth()">→</button>
        </div>

        <div class="calendar-grid" style="background:#fff;">
          <div class="cal-day-header" style="color:#64748b; font-weight:800;">SUM</div>
          <div class="cal-day-header" style="color:#64748b; font-weight:800;">MON</div>
          <div class="cal-day-header" style="color:#64748b; font-weight:800;">TUE</div>
          <div class="cal-day-header" style="color:#64748b; font-weight:800;">WED</div>
          <div class="cal-day-header" style="color:#64748b; font-weight:800;">THU</div>
          <div class="cal-day-header" style="color:#64748b; font-weight:800;">FRI</div>
          <div class="cal-day-header" style="color:#64748b; font-weight:800;">SAT</div>
        </div>

        <div class="calendar-grid" id="cal-cells-grid" style="background:#fff;">
          <!-- Calendar cells filled by JS -->
        </div>
      </div>
      <div style="height:60px;"></div>
    </div>
  </div>`;

  let allTrips = [];

  window.prevMonth = () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    loadCalendarData();
  };

  window.nextMonth = () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    loadCalendarData();
  };

  window.updateCalendarDisplay = () => {
    const q = (document.getElementById('cal-search')?.value || '').toLowerCase();
    const filterVal = document.getElementById('cal-filter')?.value || 'all';
    const groupVal  = document.getElementById('cal-group-by')?.value || 'none';
    const sortVal   = document.getElementById('cal-sort')?.value || 'date-asc';

    let filtered = allTrips.filter(t => {
      const matchQ = !q || t.title.toLowerCase().includes(q) || t.place.toLowerCase().includes(q) || (t.country || '').toLowerCase().includes(q);
      const matchF = filterVal === 'all' || t.status === filterVal;
      return matchQ && matchF;
    });

    // Sorting
    filtered.sort((a, b) => {
      if (sortVal === 'date-asc') return new Date(a.startDate) - new Date(b.startDate);
      if (sortVal === 'date-desc') return new Date(b.startDate) - new Date(a.startDate);
      if (sortVal === 'title-asc') return a.title.localeCompare(b.title);
      return 0;
    });

    // Update Indicator text
    const ind = document.getElementById('cal-filter-indicator');
    if (ind) {
      if (filterVal !== 'all' || groupVal !== 'none' || q) {
        ind.style.display = 'block';
        ind.textContent = `🔍 Filtering active: Showing ${filtered.length} trip(s) | Grouping: ${groupVal} | Sorting: ${sortVal}`;
      } else {
        ind.style.display = 'none';
      }
    }

    renderCalendarGrid(filtered, groupVal);
  };

  function renderCalendarGrid(trips, groupMode = 'none') {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const cellsGrid = document.getElementById('cal-cells-grid');
    if (!cellsGrid) return;

    const firstDayIndex = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();

    let html = '';

    // Previous month padding days
    for (let i = firstDayIndex - 1; i >= 0; i--) {
      html += `<div class="cal-cell" style="background:#f8fafc; border-color:#e2e8f0;"><span class="cal-date other-month" style="color:#94a3b8;">${prevMonthDays - i}</span></div>`;
    }

    const today = new Date();
    // Current month days
    for (let day = 1; day <= totalDays; day++) {
      const dateObj = new Date(year, month, day);
      const isToday = today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;

      // Check if any trips fall on this day
      const dayTrips = trips.filter(t => {
        const start = new Date(t.startDate);
        const end = new Date(t.endDate);
        start.setHours(0,0,0,0);
        end.setHours(23,59,59,999);
        return dateObj >= start && dateObj <= end;
      });

      html += `
      <div class="cal-cell" style="background:#fff; border-color:#e2e8f0;">
        <span class="cal-date ${isToday ? 'today' : ''}" style="color:${isToday?'#fff':'#0f172a'}; font-weight:700;">${day}</span>
        ${dayTrips.map(t => {
          let badgeLabel = t.title.toUpperCase();
          if (groupMode === 'status') badgeLabel = `[${t.status.toUpperCase()}] ${t.title}`;
          if (groupMode === 'country') badgeLabel = `[${t.country || 'GLOBAL'}] ${t.title}`;
          return `
            <div class="cal-event" style="background:var(--grad-primary); color:#0a0e1a; font-weight:800; font-size:11px; padding:4px 6px; border-radius:4px; margin-top:3px; cursor:pointer;"
                 title="${t.title} (${t.place})" onclick="navigate('#/itinerary-view?id=${t._id}')">
              ${badgeLabel}
            </div>
          `;
        }).join('')}
      </div>`;
    }

    // Next month padding days to complete grid
    const totalCellsFilled = firstDayIndex + totalDays;
    const nextDays = totalCellsFilled % 7 === 0 ? 0 : 7 - (totalCellsFilled % 7);
    for (let i = 1; i <= nextDays; i++) {
      html += `<div class="cal-cell" style="background:#f8fafc; border-color:#e2e8f0;"><span class="cal-date other-month" style="color:#94a3b8;">${i}</span></div>`;
    }

    cellsGrid.innerHTML = html;
  }

  async function loadCalendarData() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    document.getElementById('cal-month-title').textContent = `${monthNames[month]} ${year}`;

    const cellsGrid = document.getElementById('cal-cells-grid');
    cellsGrid.innerHTML = `<div style="grid-column:1/-1;padding:40px;text-align:center;color:#0f172a;"><div class="loader-globe" style="font-size:32px;">🌍</div></div>`;

    try {
      const res = await api.getCalendar({ month: month + 1, year });
      allTrips = res.trips || [];
      window.updateCalendarDisplay();
    } catch (e) {
      cellsGrid.innerHTML = `<div style="grid-column:1/-1;padding:20px;text-align:center;color:var(--color-accent)">Failed to load calendar</div>`;
    }
  }

  loadCalendarData();
  if (window.lucide) lucide.createIcons();
}
