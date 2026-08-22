import { api } from '../api.js';

const QUICK_TAGS = ['India', 'International', 'Heritage', 'Beach', 'Mountain', 'Adventure', 'Goa', 'Jaipur', 'Paris', 'Tokyo', 'Bali', 'Rishikesh', 'Maldives'];

export async function renderSearch(container) {
  const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
  const initQ = params.get('q') || '';

  container.innerHTML = buildNavbar('search') + `
  <div class="page">
    <div class="container" style="padding-top:var(--gap-xl);">
      <h1 style="font-size:28px;margin-bottom:var(--gap-xl);">🔍 Explore 50+ Destinations & Activities</h1>

      <!-- Search Bar -->
      <div class="search-bar-wrap" style="margin-bottom:var(--gap-md);">
        <div class="search-input-wrap" style="flex:1;">
          <i data-lucide="search" class="search-icon" width="16" height="16"></i>
          <input class="search-input" id="main-search" type="text"
            placeholder="Search for a city, country, activity, or region..."
            value="${initQ}" />
        </div>
        <button class="btn btn-primary" id="search-btn">
          <i data-lucide="search" width="16" height="16"></i> Search
        </button>
      </div>

      <!-- Quick Filter Tags -->
      <div style="display:flex;flex-wrap:wrap;gap:var(--gap-sm);margin-bottom:var(--gap-xl);" id="quick-tags">
        ${QUICK_TAGS.map(t => `
          <button class="badge badge-upcoming" style="cursor:pointer;padding:6px 14px;font-size:12px;"
            onclick="document.getElementById('main-search').value='${t}';runSearch()">${t}</button>`).join('')}
      </div>

      <!-- Search Results Area -->
      <div id="results-section" style="display:none;">
        <div class="section-header">
          <h2>📍 Destination Results</h2>
          <span id="dest-count" style="color:var(--color-text-3);font-size:14px;"></span>
        </div>
        <div class="trips-grid" id="dest-results-list" style="margin-bottom:var(--gap-xl);"></div>

        <div class="section-header">
          <h2>💬 Related Experiences</h2>
          <span id="posts-count" style="color:var(--color-text-3);font-size:14px;"></span>
        </div>
        <div id="posts-results-list"></div>
      </div>

      <!-- Default Popular Destinations Catalog -->
      <div id="popular-section">
        <div class="section-header">
          <h2>🇮🇳 Top India Destinations</h2>
        </div>
        <div class="trips-grid" id="india-catalog-grid" style="margin-bottom:var(--gap-xl);">
          ${[1,2,3,4].map(()=>`<div class="skeleton skeleton-img"></div>`).join('')}
        </div>

        <div class="section-header">
          <h2>✈️ Top International Destinations</h2>
        </div>
        <div class="trips-grid" id="intl-catalog-grid">
          ${[1,2,3,4].map(()=>`<div class="skeleton skeleton-img"></div>`).join('')}
        </div>
      </div>
      <div style="height:60px;"></div>
    </div>
  </div>`;

  function destCardHTML(dest) {
    return `
    <div class="trip-card hover-lift stagger-item" onclick="navigate('#/home')">
      <div class="trip-card-img" style="background: url('${dest.coverImage}') center/cover no-repeat; height: 160px; position: relative;">
        <span class="badge" style="position: absolute; top: 10px; left: 10px; background: rgba(0,0,0,0.6); color: var(--color-primary); backdrop-filter: blur(4px);">
          #${dest.ranking} Rank
        </span>
        <span class="badge" style="position: absolute; top: 10px; right: 10px; background: rgba(0,0,0,0.6); color: var(--color-gold); backdrop-filter: blur(4px);">
          ⭐ ${dest.rating}
        </span>
      </div>
      <div class="trip-card-body">
        <div class="trip-card-title">${dest.name}</div>
        <div class="trip-card-meta">
          <i data-lucide="map-pin" width="12" height="12"></i> ${dest.country} (${dest.region})
        </div>
        <div style="font-size: 12px; color: var(--color-text-2); margin-top: 8px; line-height: 1.4;">
          ${dest.description.substring(0, 85)}...
        </div>
      </div>
      <div class="trip-card-footer">
        <span class="badge badge-upcoming">${dest.category}</span>
        <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();navigate('#/trips/new?place=${encodeURIComponent(dest.name)}&country=${encodeURIComponent(dest.country)}')">
          Plan Trip
        </button>
      </div>
    </div>`;
  }

  function postCardHTML(post, idx) {
    const user = post.user || {};
    const initial = user.firstName ? user.firstName[0].toUpperCase() : '?';
    return `
    <div class="card card-hover-primary stagger-item" style="margin-bottom:var(--gap-md);display:flex;gap:var(--gap-md);align-items:flex-start;">
      <div class="post-avatar" style="background:hsl(${idx*47},70%,50%);">${initial}</div>
      <div style="flex:1;">
        <div style="font-weight:700;font-size:15px;margin-bottom:4px;">${post.title}</div>
        <div style="font-size:12px;color:var(--color-primary);margin-bottom:6px;">
          ${post.place ? `📍 ${post.place}` : ''} ${post.activity ? `• 🎯 ${post.activity}` : ''}
        </div>
        <p style="font-size:13px;color:var(--color-text-2);line-height:1.5;">${post.content?.substring(0,150)}${post.content?.length>150?'...':''}</p>
      </div>
    </div>`;
  }

  window.runSearch = async () => {
    const q = document.getElementById('main-search')?.value?.trim();
    if (!q) {
      document.getElementById('popular-section').style.display = 'block';
      document.getElementById('results-section').style.display = 'none';
      return;
    }

    document.getElementById('popular-section').style.display = 'none';
    document.getElementById('results-section').style.display = 'block';
    
    document.getElementById('dest-results-list').innerHTML = `<div class="skeleton skeleton-img"></div>`.repeat(4);
    document.getElementById('posts-results-list').innerHTML = `<div class="skeleton skeleton-img" style="height:80px;margin-bottom:12px;"></div>`.repeat(2);

    try {
      // 1. Search destinations
      const destRes = await api.getDestinations({ search: q, limit: 20 });
      const dests = destRes.destinations || [];
      document.getElementById('dest-count').textContent = `${dests.length} found`;
      document.getElementById('dest-results-list').innerHTML = dests.length
        ? dests.map(d => destCardHTML(d)).join('')
        : `<div class="empty-state" style="grid-column:1/-1;"><div class="empty-icon">📍</div><h3>No destinations matched "${q}"</h3></div>`;

      // 2. Search posts
      const postRes = await api.getPosts({ search: q });
      const posts = postRes.posts || [];
      document.getElementById('posts-count').textContent = `${posts.length} found`;
      document.getElementById('posts-results-list').innerHTML = posts.length
        ? posts.map((p, i) => postCardHTML(p, i)).join('')
        : `<div class="empty-state"><div class="empty-icon">💬</div><h3>No community posts matched "${q}"</h3></div>`;
    } catch (e) {
      document.getElementById('dest-results-list').innerHTML = `<div class="empty-state"><h3>Search failed</h3><p>${e.message}</p></div>`;
    }

    if (window.lucide) lucide.createIcons();
  };

  // Initial load default catalog
  try {
    const indiaRes = await api.getDestinations({ region: 'India', limit: 8 });
    const intlRes  = await api.getDestinations({ region: 'International', limit: 8 });

    document.getElementById('india-catalog-grid').innerHTML = indiaRes.destinations.map(d => destCardHTML(d)).join('');
    document.getElementById('intl-catalog-grid').innerHTML = intlRes.destinations.map(d => destCardHTML(d)).join('');
  } catch (e) {
    console.error(e);
  }

  document.getElementById('search-btn').addEventListener('click', runSearch);
  document.getElementById('main-search').addEventListener('keydown', (e) => { if (e.key === 'Enter') runSearch(); });

  if (initQ) runSearch();
  if (window.lucide) lucide.createIcons();
}
