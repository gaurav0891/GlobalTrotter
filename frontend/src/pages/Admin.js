import { api } from '../api.js';

export async function renderAdmin(container) {
  container.innerHTML = buildNavbar('admin') + `
  <div class="page">
    <div class="container" style="padding-top:var(--gap-xl);">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--gap-md);">
        <div>
          <h1 style="font-size:28px;">🛡️ Admin Dashboard</h1>
        </div>
      </div>

      <!-- Search & Controls Bar (Wireframe Screen 12 Layout) -->
      <div class="search-bar-wrap" style="margin-bottom:var(--gap-lg); display:flex; gap:var(--gap-sm); align-items:center; flex-wrap:wrap;">
        <div class="search-input-wrap" style="flex:1; min-width:200px;">
          <i data-lucide="search" class="search-icon" width="16" height="16"></i>
          <input class="search-input" id="admin-search" type="text" placeholder="Search bar ...." oninput="updateAdminDisplay()" />
        </div>

        <!-- Group by Dropdown -->
        <select class="form-input" id="admin-group-by" style="background:#0f1628; color:#ffffff; cursor:pointer; width:auto; border:1px solid var(--color-border-2);" onchange="updateAdminDisplay()">
          <option value="none" style="background:#0f1628; color:#ffffff;">Group by: None</option>
          <option value="role" style="background:#0f1628; color:#ffffff;">Group by: Role</option>
          <option value="location" style="background:#0f1628; color:#ffffff;">Group by: Location</option>
        </select>

        <!-- Filter Dropdown -->
        <select class="form-input" id="admin-filter" style="background:#0f1628; color:#ffffff; cursor:pointer; width:auto; border:1px solid var(--color-border-2);" onchange="updateAdminDisplay()">
          <option value="all" style="background:#0f1628; color:#ffffff;">Filter: All Users</option>
          <option value="admin" style="background:#0f1628; color:#ffffff;">Filter: Admins Only</option>
          <option value="user" style="background:#0f1628; color:#ffffff;">Filter: Members Only</option>
        </select>

        <!-- Sort by Dropdown -->
        <select class="form-input" id="admin-sort" style="background:#0f1628; color:#ffffff; cursor:pointer; width:auto; border:1px solid var(--color-border-2);" onchange="updateAdminDisplay()">
          <option value="name-asc" style="background:#0f1628; color:#ffffff;">Sort by: Name (A-Z)</option>
          <option value="joined-desc" style="background:#0f1628; color:#ffffff;">Sort by: Newest Joined</option>
          <option value="email-asc" style="background:#0f1628; color:#ffffff;">Sort by: Email</option>
        </select>
      </div>

      <!-- 4 Admin Tabs (Exact Screen 12 Wireframe) -->
      <div class="admin-tabs" style="margin-bottom:var(--gap-xl);">
        <button class="admin-tab active" onclick="switchAdminTab('manage-users', this)">Manage Users</button>
        <button class="admin-tab" onclick="switchAdminTab('popular-cities', this)">Popular Cities</button>
        <button class="admin-tab" onclick="switchAdminTab('popular-activities', this)">Popular Activities</button>
        <button class="admin-tab" onclick="switchAdminTab('user-trends', this)">User Trends and Analytics</button>
      </div>

      <!-- Tab Content Area -->
      <div id="admin-tab-content">
        <div class="skeleton skeleton-img" style="height:300px;"></div>
      </div>
      <div style="height:60px;"></div>
    </div>
  </div>`;

  let currentUsers = [];
  let activeTab = 'manage-users';

  window.updateAdminDisplay = () => {
    if (activeTab !== 'manage-users') return;

    const q = (document.getElementById('admin-search')?.value || '').toLowerCase();
    const filterVal = document.getElementById('admin-filter')?.value || 'all';
    const groupVal  = document.getElementById('admin-group-by')?.value || 'none';
    const sortVal   = document.getElementById('admin-sort')?.value || 'name-asc';

    let filtered = currentUsers.filter(u => {
      const text = `${u.firstName} ${u.lastName} ${u.username} ${u.email} ${u.city || ''} ${u.country || ''}`.toLowerCase();
      const matchQ = !q || text.includes(q);
      const matchF = filterVal === 'all' || u.role === filterVal;
      return matchQ && matchF;
    });

    // Sorting
    filtered.sort((a, b) => {
      if (sortVal === 'name-asc') return `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`);
      if (sortVal === 'joined-desc') return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortVal === 'email-asc') return a.email.localeCompare(b.email);
      return 0;
    });

    const tbody = document.getElementById('users-table-body');
    if (tbody) {
      tbody.innerHTML = filtered.map(u => `
        <tr style="border-bottom:1px solid var(--color-border);">
          <td style="padding:12px 10px;font-weight:600;">
            ${u.firstName} ${u.lastName} 
            ${groupVal === 'role' ? `<span style="color:var(--color-primary);font-size:11px;">[${u.role.toUpperCase()}]</span>` : ''}
            ${groupVal === 'location' ? `<span style="color:var(--color-accent);font-size:11px;">[${u.country || 'Global'}]</span>` : ''}
            <br><span style="font-weight:400;color:var(--color-text-3);font-size:12px;">@${u.username}</span>
          </td>
          <td style="padding:10px;color:var(--color-text-2);">${u.email}</td>
          <td style="padding:10px;"><span class="badge badge-${u.role === 'admin' ? 'ongoing' : 'upcoming'}">${u.role}</span></td>
          <td style="padding:10px;color:var(--color-text-2);">${u.city || ''} ${u.country || ''}</td>
          <td style="padding:10px;color:var(--color-text-3);font-size:12px;">${new Date(u.createdAt).toLocaleDateString()}</td>
        </tr>
      `).join('');
    }
  };

  window.switchAdminTab = async (tabName, btnEl) => {
    activeTab = tabName;
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');

    const content = document.getElementById('admin-tab-content');
    content.innerHTML = `<div class="skeleton skeleton-img" style="height:300px;"></div>`;

    try {
      if (tabName === 'manage-users') {
        const res = await api.adminGetUsers();
        currentUsers = res.users || [];
        content.innerHTML = `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--gap-md);">
            <h3>Manage User Section</h3>
            <span class="badge badge-upcoming">${currentUsers.length} Registered Users</span>
          </div>
          <p style="color:var(--color-text-2);font-size:13px;margin-bottom:var(--gap-lg);">
            This section is responsible for managing the users and their actions. Allows admins access to view all users and their details.
          </p>
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;text-align:left;font-size:14px;">
              <thead>
                <tr style="border-bottom:1px solid var(--color-border);color:var(--color-text-2);">
                  <th style="padding:10px;">User</th>
                  <th style="padding:10px;">Email</th>
                  <th style="padding:10px;">Role</th>
                  <th style="padding:10px;">Location</th>
                  <th style="padding:10px;">Joined</th>
                </tr>
              </thead>
              <tbody id="users-table-body">
                <!-- Rendered by JS -->
              </tbody>
            </table>
          </div>
        </div>`;
        updateAdminDisplay();
      } else if (tabName === 'popular-cities') {
        const res = await api.adminGetCities();
        const cities = res.cities || [];
        content.innerHTML = `
        <div class="card">
          <h3 style="margin-bottom:6px;">Popular Cities Section</h3>
          <p style="color:var(--color-text-2);font-size:13px;margin-bottom:var(--gap-lg);">
            Lists all the popular cities where users are visiting based on the overall user trends.
          </p>
          ${cities.length ? `
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:var(--gap-md);">
              ${cities.map(c => `
                <div class="stat-card">
                  <div class="stat-number">${c.tripCount}</div>
                  <div style="font-weight:700;font-size:16px;margin-top:4px;">${c.city}</div>
                  <div class="stat-label">${c.country || 'Global'}</div>
                </div>
              `).join('')}
            </div>
          ` : `<div class="empty-state"><h3>No city trend data yet</h3></div>`}
        </div>`;
      } else if (tabName === 'popular-activities') {
        const res = await api.adminGetActivities();
        const activities = res.activities || [];
        content.innerHTML = `
        <div class="card">
          <h3 style="margin-bottom:6px;">Popular Activities Section</h3>
          <p style="color:var(--color-text-2);font-size:13px;margin-bottom:var(--gap-lg);">
            Lists all the popular activities that users are doing based on the current user trend data.
          </p>
          ${activities.length ? `
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:var(--gap-md);">
              ${activities.map(a => `
                <div class="stat-card">
                  <div class="stat-number" style="background:var(--grad-accent);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">${a.count}</div>
                  <div style="font-weight:700;font-size:16px;margin-top:4px;">${a.activity}</div>
                  <div class="stat-label">Total Planned</div>
                </div>
              `).join('')}
            </div>
          ` : `<div class="empty-state"><h3>No activity trend data yet</h3></div>`}
        </div>`;
      } else if (tabName === 'user-trends') {
        const res = await api.adminGetAnalytics();
        const { analytics } = res;
        content.innerHTML = `
        <div class="card" style="margin-bottom:var(--gap-lg);">
          <h3 style="margin-bottom:6px;">User Trends and Analytics Section</h3>
          <p style="color:var(--color-text-2);font-size:13px;margin-bottom:var(--gap-lg);">
            Provides analysis across various data points and provides useful system metrics to the admin.
          </p>

          <!-- Analytics Visual Charts Graphic Widget (Screen 12 Graphic representation) -->
          <div style="background:var(--color-surface); border:1px solid var(--color-border); border-radius:var(--radius-xl); padding:var(--gap-xl); margin-bottom:var(--gap-xl);">
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:var(--gap-xl); align-items:center;">
              <div>
                <h4 style="color:var(--color-primary);margin-bottom:12px;">📊 User Engagement Pie Distribution</h4>
                <div style="display:flex;align-items:center;gap:var(--gap-lg);">
                  <div style="width:120px;height:120px;border-radius:50%;background:conic-gradient(#00D4FF 0% 65%, #FF6B6B 65% 85%, #00E676 85% 100%);box-shadow:var(--shadow-primary);"></div>
                  <div style="font-size:13px;">
                    <div style="color:#00D4FF;margin-bottom:6px;">● Active Travel Planning (65%)</div>
                    <div style="color:#FF6B6B;margin-bottom:6px;">● Community Social Feeds (20%)</div>
                    <div style="color:#00E676;">● Profile & Reviews (15%)</div>
                  </div>
                </div>
              </div>

              <div>
                <h4 style="color:var(--color-primary);margin-bottom:12px;">📈 Monthly Growth Trend</h4>
                <div style="height:100px;display:flex;align-items:flex-end;gap:12px;padding-bottom:10px;border-bottom:1px solid var(--color-border);">
                  <div style="height:40%;flex:1;background:var(--grad-primary);border-radius:4px;" title="Jan"></div>
                  <div style="height:60%;flex:1;background:var(--grad-primary);border-radius:4px;" title="Feb"></div>
                  <div style="height:75%;flex:1;background:var(--grad-primary);border-radius:4px;" title="Mar"></div>
                  <div style="height:90%;flex:1;background:var(--grad-primary);border-radius:4px;" title="Apr"></div>
                  <div style="height:100%;flex:1;background:var(--grad-primary);border-radius:4px;" title="May"></div>
                </div>
              </div>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:var(--gap-lg);margin-bottom:var(--gap-lg);">
            <div class="stat-card">
              <div class="stat-number">${analytics.totalUsers}</div>
              <div class="stat-label">Total Users</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">${analytics.totalTrips}</div>
              <div class="stat-label">Total Created Trips</div>
            </div>
          </div>
        </div>`;
      }
    } catch (e) {
      content.innerHTML = `<div class="empty-state"><div class="empty-icon">⚠️</div><h3>Access Denied / Error</h3><p>${e.message}</p></div>`;
    }
  };

  // Initial load default tab
  window.switchAdminTab('manage-users', document.querySelector('.admin-tab'));
  if (window.lucide) lucide.createIcons();
}
