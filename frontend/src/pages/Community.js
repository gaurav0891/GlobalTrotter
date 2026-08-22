import { api } from '../api.js';

export async function renderCommunity(container) {
  container.innerHTML = buildNavbar('community') + `
  <div class="page">
    <div class="container" style="padding-top:var(--gap-xl);max-width:900px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--gap-xl);">
        <div>
          <h1 style="font-size:28px;">🌐 Community Feed</h1>
          <p style="color:var(--color-text-2);font-size:14px;margin-top:4px;">Share experiences and discover travel stories from around the globe.</p>
        </div>
        <button class="btn btn-primary" onclick="openNewPostModal()">
          <i data-lucide="plus-circle" width="16" height="16"></i> Share Experience
        </button>
      </div>

      <div class="search-bar-wrap">
        <div class="search-input-wrap">
          <i data-lucide="search" class="search-icon" width="16" height="16"></i>
          <input class="search-input" id="community-search" type="text" placeholder="Search posts by place, activity, or keywords..." oninput="filterPosts()" />
        </div>
        <button class="btn btn-ghost" onclick="filterPosts()">Filter</button>
      </div>

      <div id="posts-list">
        <div class="skeleton skeleton-img" style="height:120px;margin-bottom:16px;"></div>
        <div class="skeleton skeleton-img" style="height:120px;margin-bottom:16px;"></div>
      </div>
      <div style="height:60px;"></div>
    </div>
  </div>

  <!-- Create Post Modal -->
  <div id="create-post-modal" class="modal-overlay" style="display:none;">
    <div class="modal">
      <div class="modal-header">
        <h2 class="modal-title">✍️ Create Post</h2>
        <button class="modal-close" onclick="document.getElementById('create-post-modal').style.display='none'">✕</button>
      </div>
      <form id="create-post-form">
        <div class="form-group">
          <label class="form-label">Post Title</label>
          <input id="cp-title" class="form-input" type="text" placeholder="e.g. Unforgettable Sunset in Santorini" required />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Place / Destination</label>
            <input id="cp-place" class="form-input" type="text" placeholder="e.g. Santorini, Greece" />
          </div>
          <div class="form-group">
            <label class="form-label">Activity</label>
            <input id="cp-activity" class="form-input" type="text" placeholder="e.g. Sunset Cruise" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Content / Story</label>
          <textarea id="cp-content" class="form-textarea" placeholder="Describe your experience..." required style="min-height:120px;"></textarea>
        </div>
        <div id="cp-error" class="form-error" style="display:none;margin-bottom:12px;"></div>
        <button type="submit" id="cp-btn" class="btn btn-primary btn-full">Publish Post</button>
      </form>
    </div>
  </div>`;

  let allPosts = [];

  function postHTML(post, idx) {
    const user = post.user || {};
    const initial = user.firstName ? user.firstName[0].toUpperCase() : '?';
    const isLiked = post.likes?.includes(window._gt?.store?.getUser()?.id || window._gt?.store?.getUser()?._id);

    return `
    <div class="post-card stagger-item" style="margin-bottom:var(--gap-md);">
      <div class="post-avatar" style="background:hsl(${idx * 55}, 65%, 45%);">
        ${user.profilePhoto ? `<img src="${user.profilePhoto}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;"/>` : initial}
      </div>
      <div class="post-body">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <div class="post-author">${user.firstName || 'Traveler'} ${user.lastName || ''} <span style="font-weight:400;color:var(--color-text-3);font-size:12px;">@${user.username || 'user'}</span></div>
          <div style="font-size:11px;color:var(--color-text-3);">${new Date(post.createdAt).toLocaleDateString()}</div>
        </div>
        ${post.place || post.activity ? `<div class="post-place">📍 ${post.place || ''} ${post.activity ? `• 🎯 ${post.activity}` : ''}</div>` : ''}
        <div class="post-title">${post.title}</div>
        <div class="post-content">${post.content}</div>

        <div class="post-actions">
          <button class="post-action-btn ${isLiked ? 'liked' : ''}" onclick="toggleLikePost('${post._id}')">
            <i data-lucide="heart" width="14" height="14" fill="${isLiked ? 'currentColor' : 'none'}"></i>
            <span>${post.likes?.length || 0}</span> Likes
          </button>
          <button class="post-action-btn" onclick="toggleComments('${post._id}')">
            <i data-lucide="message-circle" width="14" height="14"></i>
            <span>${post.comments?.length || 0}</span> Comments
          </button>
        </div>

        <div id="comments-section-${post._id}" style="display:none;margin-top:var(--gap-md);border-top:1px solid var(--color-border);padding-top:var(--gap-md);">
          <div id="comments-list-${post._id}" style="margin-bottom:var(--gap-sm);">
            ${post.comments?.map(c => `
              <div style="font-size:13px;padding:4px 0;color:var(--color-text-2);">
                <strong style="color:var(--color-text);">${c.user?.firstName || 'User'}:</strong> ${c.text}
              </div>
            `).join('') || ''}
          </div>
          <div style="display:flex;gap:var(--gap-sm);">
            <input class="form-input" id="comment-input-${post._id}" type="text" placeholder="Write a comment..." style="padding:6px 12px;font-size:13px;" />
            <button class="btn btn-primary btn-sm" onclick="addCommentPost('${post._id}')">Send</button>
          </div>
        </div>
      </div>
    </div>`;
  }

  function renderPostsList(posts) {
    const list = document.getElementById('posts-list');
    if (!posts.length) {
      list.innerHTML = `<div class="empty-state"><div class="empty-icon">💬</div><h3>No community posts yet</h3><p>Be the first to share an experience!</p></div>`;
      return;
    }
    list.innerHTML = posts.map((p, i) => postHTML(p, i)).join('');
    if (window.lucide) lucide.createIcons();
  }

  window.filterPosts = () => {
    const q = (document.getElementById('community-search')?.value || '').toLowerCase();
    const filtered = allPosts.filter(p =>
      (!q || p.title.toLowerCase().includes(q) || p.content.toLowerCase().includes(q) || (p.place && p.place.toLowerCase().includes(q)))
    );
    renderPostsList(filtered);
  };

  window.openNewPostModal = () => {
    document.getElementById('create-post-modal').style.display = 'flex';
  };

  window.toggleLikePost = async (id) => {
    try {
      const res = await api.likePost(id);
      const post = allPosts.find(p => p._id === id);
      if (post) {
        const userId = window._gt?.store?.getUser()?.id || window._gt?.store?.getUser()?._id;
        if (res.liked) {
          if (!post.likes.includes(userId)) post.likes.push(userId);
        } else {
          post.likes = post.likes.filter(l => l !== userId);
        }
        renderPostsList(allPosts);
      }
    } catch (e) { showToast(e.message, 'error'); }
  };

  window.toggleComments = (id) => {
    const el = document.getElementById(`comments-section-${id}`);
    if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
  };

  window.addCommentPost = async (id) => {
    const input = document.getElementById(`comment-input-${id}`);
    const text = input?.value?.trim();
    if (!text) return;
    try {
      const res = await api.addComment(id, { text });
      const post = allPosts.find(p => p._id === id);
      if (post) {
        post.comments = res.comments;
        renderPostsList(allPosts);
        document.getElementById(`comments-section-${id}`).style.display = 'block';
      }
      input.value = '';
    } catch (e) { showToast(e.message, 'error'); }
  };

  document.getElementById('create-post-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('cp-btn');
    const err = document.getElementById('cp-error');
    btn.disabled = true;
    err.style.display = 'none';
    try {
      const res = await api.createPost({
        title: document.getElementById('cp-title').value.trim(),
        place: document.getElementById('cp-place').value.trim(),
        activity: document.getElementById('cp-activity').value.trim(),
        content: document.getElementById('cp-content').value.trim(),
      });
      allPosts.unshift(res.post);
      renderPostsList(allPosts);
      document.getElementById('create-post-modal').style.display = 'none';
      showToast('Post published! 🎉', 'success');
      document.getElementById('create-post-form').reset();
    } catch (e) {
      err.textContent = e.message;
      err.style.display = 'block';
    } finally {
      btn.disabled = false;
    }
  });

  try {
    const res = await api.getPosts();
    allPosts = res.posts || [];
    renderPostsList(allPosts);
  } catch (e) {
    document.getElementById('posts-list').innerHTML = `<div class="empty-state"><h3>Failed to load feed</h3></div>`;
  }

  if (window.lucide) lucide.createIcons();
}
