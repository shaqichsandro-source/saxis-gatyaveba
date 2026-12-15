const state = {
  user: null,
  posts: [],
  stories: [],
  users: [],
  trends: [],
  notifications: [],
  view: 'home', // 'home' | 'notifications' | 'bookmarks'
  filter: 'all', // 'all' | 'following' | 'thought' | 'picture' | 'video'
  searchQuery: '',
  composerType: 'thought',
  composerMediaUrl: '',
  authMode: 'login',
  storyCreateType: 'thought',
  storyBgStyle: 'linear-gradient(135deg, #1da1f2, #5865f2)',
  storyViewerIndex: 0,
  storyTimer: null,
  nitroDraft: null,
};

const BADGE_SVGS = {
  gem: '<svg class="nitro-badge-svg" viewBox="0 0 24 24" title="Nitro Gem"><path d="M12 2L4 9l8 13 8-13-8-7zm0 3.2L16.8 9 12 17.5 7.2 9 12 5.2z"/></svg>',
  verified: '<svg class="nitro-badge-svg" viewBox="0 0 24 24" title="Verified"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>',
  bird: '<svg class="nitro-badge-svg" viewBox="0 0 24 24" title="Classic Bird"><path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.37 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.14 12.14 0 0 1 3.1 4.79a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.58 8.58 0 0 1 2 19.04 12.1 12.1 0 0 0 8.56 21c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.7 8.7 0 0 0 22.46 6z"/></svg>',
  crown: '<svg class="nitro-badge-svg" viewBox="0 0 24 24" title="Crown"><path d="M3 18h18v2H3v-2zm0-2l2-9 4.5 4L12 5l2.5 6L19 7l2 9H3z"/></svg>',
  flame: '<svg class="nitro-badge-svg" viewBox="0 0 24 24" title="Streak"><path d="M13.5 2s.5 4-2 6.5C9.5 10.5 8 12.5 8 15a4 4 0 0 0 8 0c0-3-1.5-5-2.5-6.5C13 7 13.5 2 13.5 2z"/></svg>',
  none: '',
};

const ICON_REPLY = '<svg class="svg-icon" viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>';
const ICON_REPOST = '<svg class="svg-icon" viewBox="0 0 24 24"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/></svg>';
const ICON_HEART = '<svg class="svg-icon" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
const ICON_BOOKMARK = '<svg class="svg-icon" viewBox="0 0 24 24"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/></svg>';

const DECORATIONS = [
  { id: 'none', label: 'None' },
  { id: 'neon-pulse', label: 'Neon Pulse' },
  { id: 'sakura', label: 'Sakura Pink' },
  { id: 'cyber-grid', label: 'Cyber Mint' },
  { id: 'golden-crown', label: 'Golden Glow' },
  { id: 'starlight', label: 'Starlight Violet' },
  { id: 'retro-pixel', label: 'Retro Square' },
  { id: 'rainbow-ring', label: 'Prism Spin' },
];

const BADGES = [
  { id: 'gem', label: 'Nitro Gem' },
  { id: 'verified', label: 'Verified Check' },
  { id: 'bird', label: 'Classic Bird' },
  { id: 'crown', label: 'Crown' },
  { id: 'flame', label: 'Flame' },
  { id: 'none', label: 'No Badge' },
];

const NAME_STYLES = [
  { id: 'default', label: 'Classic' },
  { id: 'gradient', label: 'Nitro Gradient' },
  { id: 'neon', label: 'Cyber Neon' },
  { id: 'retro', label: 'Retro Mono' },
  { id: 'gold', label: 'Golden Glow' },
];

const PROFILE_EFFECTS = [
  { id: 'none', label: 'None' },
  { id: 'sparkles', label: 'Twinkle Stars' },
  { id: 'sakura', label: 'Sakura Drift' },
  { id: 'confetti', label: 'Confetti' },
  { id: 'aurora', label: 'Aurora Wave' },
  { id: 'matrix', label: 'Matrix Lines' },
];

const APP_THEMES = [
  { id: 'classic', label: 'Classic 2013' },
  { id: 'dim', label: 'Twitter Dim' },
  { id: 'lights-out', label: 'Lights Out' },
  { id: 'retro-aqua', label: 'Retro Aqua' },
  { id: 'midnight', label: 'Midnight Nitro' },
];

const STORY_GRADIENTS = [
  'linear-gradient(135deg, #1da1f2, #5865f2)',
  'linear-gradient(135deg, #eb459e, #feb47b)',
  'linear-gradient(135deg, #11998e, #38ef7d)',
  'linear-gradient(135deg, #f7971e, #ffd200)',
  'linear-gradient(135deg, #654ea3, #eaafc8)',
  'linear-gradient(135deg, #0f2027, #2c5364)',
];

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatTime(iso) {
  const diff = Math.max(1, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diff < 60) return `${diff}s`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
  return new Date(iso).toLocaleDateString();
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 2800);
}

async function api(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

async function uploadFile(file) {
  const res = await fetch('/api/upload', {
    method: 'POST',
    headers: {
      'Content-Type': file.type || 'application/octet-stream',
      'X-Filename': file.name,
    },
    body: file,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Upload failed');
  return data.url;
}

function renderAvatar(user, size = 'md') {
  const decor = user?.avatar_decoration && user.avatar_decoration !== 'none' ? `decor-${user.avatar_decoration}` : '';
  const initials = esc((user?.display_name || user?.username || '?').slice(0, 2).toUpperCase());
  const bg = esc(user?.theme_primary || '#1da1f2');
  if (user?.avatar_url) {
    return `<div class="avatar-wrap avatar-${size} ${decor}"><img class="avatar-img" src="${esc(user.avatar_url)}" alt="${esc(user.username)}" /></div>`;
  }
  return `<div class="avatar-wrap avatar-${size} ${decor}"><div class="avatar-img" style="background:${bg}">${initials}</div></div>`;
}

function renderBadge(badgeKey) {
  return BADGE_SVGS[badgeKey] || '';
}

function formatCaption(text) {
  const safe = esc(text);
  return safe
    .replace(/#([a-zA-Z0-9_]+)/g, '<span class="hashtag-link" data-hashtag="#$1">#$1</span>')
    .replace(/@([a-zA-Z0-9_]+)/g, '<span class="mention-link" data-username="$1">@$1</span>');
}

function applyAppTheme(theme) {
  document.documentElement.setAttribute('data-app-theme', theme || 'classic');
}

function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
  if (id === 'storyViewerModal') {
    clearTimeout(state.storyTimer);
  }
}

// ---------- Rendering ----------

function renderTopbarAuth() {
  const area = document.getElementById('topbarAuthArea');
  if (!state.user) {
    area.innerHTML = `<button class="btn-primary btn-sm" id="openAuthBtn">Sign In / Join</button>`;
    document.getElementById('openAuthBtn').onclick = () => openModal('authModal');
    return;
  }
  area.innerHTML = `
    <div class="topbar-user-pill">
      <button class="btn-link" id="topbarProfileBtn" title="View your profile">${renderAvatar(state.user, 'sm')}</button>
      <button class="btn-secondary btn-sm" id="logoutBtn">Log out</button>
    </div>
  `;
  document.getElementById('topbarProfileBtn').onclick = () => openUserProfile(state.user.username);
  document.getElementById('logoutBtn').onclick = async () => {
    await api('/api/auth/logout', { method: 'POST' });
    state.user = null;
    applyAppTheme('classic');
    await refreshAll();
    showToast('Signed out');
  };
}

function renderMetaRow(u) {
  const parts = [];
  if (u.location) parts.push(`<span>${esc(u.location)}</span>`);
  if (u.website) {
    const href = u.website.startsWith('http') ? u.website : `https://${u.website}`;
    parts.push(`<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(u.website)}</a>`);
  }
  return parts.length ? `<div class="profile-meta-row">${parts.join(' · ')}</div>` : '';
}

function buildProfileCardHtml(u, isPreview = false) {
  const primary = esc(u.theme_primary || '#1da1f2');
  const accent = esc(u.theme_accent || '#5865f2');
  const bannerStyle = u.banner_url
    ? `background-image:url('${esc(u.banner_url)}')`
    : `background: linear-gradient(135deg, ${primary}, ${accent})`;
  const effectClass = u.profile_effect && u.profile_effect !== 'none' ? `effect-${u.profile_effect}` : '';
  const nameClass = u.name_style && u.name_style !== 'default' ? `name-style-${u.name_style}` : '';

  return `
    <div class="profile-banner" style="${bannerStyle}">
      <div class="profile-effect-overlay ${effectClass}"></div>
    </div>
    <div class="profile-card-body">
      <div class="profile-avatar-row">
        ${renderAvatar(u, 'lg')}
        ${isPreview ? '<span class="muted-small">Live Preview</span>' : `<button class="btn-secondary btn-sm" id="miniCustomizeBtn">Customize</button>`}
      </div>
      <h2 class="profile-name ${nameClass}" data-open-user="${esc(u.username)}">
        ${esc(u.display_name)} ${renderBadge(u.nitro_badge)}
      </h2>
      <div class="profile-handle">@${esc(u.username)}</div>
      <p class="profile-bio">${esc(u.bio || 'No bio yet.')}</p>
      ${renderMetaRow(u)}
      <div class="profile-stats">
        <div class="stat-item"><span class="stat-label">Posts</span><span class="stat-value" style="color:${primary}">${u.posts_count ?? 0}</span></div>
        <div class="stat-item"><span class="stat-label">Following</span><span class="stat-value" style="color:${primary}">${u.following_count ?? 0}</span></div>
        <div class="stat-item"><span class="stat-label">Followers</span><span class="stat-value" style="color:${primary}">${u.followers_count ?? 0}</span></div>
      </div>
    </div>
  `;
}

function renderMiniProfile() {
  const card = document.getElementById('miniProfileCard');
  const compAvatar = document.getElementById('composerAvatar');
  if (!state.user) {
    card.innerHTML = `
      <div class="profile-banner" style="background: linear-gradient(135deg, #1da1f2, #5865f2);"></div>
      <div class="profile-card-body" style="padding-top: 14px;">
        <h3 style="margin:0 0 6px;">Join Saxis Gatyaveba</h3>
        <p class="profile-bio">Sign in or create an account to post thoughts, stories, pictures, and videos.</p>
        <button class="btn-primary btn-block" id="cardAuthBtn">Sign In / Create Account</button>
      </div>
    `;
    document.getElementById('cardAuthBtn').onclick = () => openModal('authModal');
    compAvatar.innerHTML = renderAvatar({ username: '?', display_name: '?', theme_primary: '#1da1f2' }, 'md');
    return;
  }

  card.innerHTML = buildProfileCardHtml(state.user, false);
  const btn = document.getElementById('miniCustomizeBtn');
  if (btn) btn.onclick = openNitroStudio;
  card.querySelector('[data-open-user]').onclick = () => openUserProfile(state.user.username);
  compAvatar.innerHTML = renderAvatar(state.user, 'md');
}

function renderStories() {
  const strip = document.getElementById('storiesStrip');
  let html = `
    <button class="story-bubble" id="addStoryBubble">
      <div class="story-ring add-ring">+</div>
      <span class="story-bubble-name">Add Story</span>
    </button>
  `;

  state.stories.forEach((s, idx) => {
    const ringClass = s.viewed ? 'story-ring viewed' : 'story-ring';
    html += `
      <button class="story-bubble" data-story-idx="${idx}">
        <div class="${ringClass}">
          ${renderAvatar(s, 'md')}
        </div>
        <span class="story-bubble-name">${esc(s.display_name)}</span>
      </button>
    `;
  });

  strip.innerHTML = html;
  document.getElementById('addStoryBubble').onclick = () => {
    if (!state.user) return openModal('authModal');
    openModal('storyCreateModal');
  };
  strip.querySelectorAll('[data-story-idx]').forEach((btn) => {
    btn.onclick = () => openStoryViewer(Number(btn.dataset.storyIdx));
  });
}

function renderTrends() {
  const list = document.getElementById('trendsList');
  if (!state.trends.length) {
    list.innerHTML = '<li class="muted-small">No hashtags yet. Post with #tags.</li>';
    return;
  }
  list.innerHTML = state.trends
    .map(
      (t) => `
      <li data-trend="${esc(t.tag)}">
        <span class="trend-tag">${esc(t.tag)}</span>
        <span class="trend-count">${t.count} post${t.count === 1 ? '' : 's'}</span>
      </li>
    `
    )
    .join('');
  list.querySelectorAll('li[data-trend]').forEach((li) => {
    li.onclick = () => {
      state.searchQuery = li.dataset.trend;
      document.getElementById('searchInput').value = state.searchQuery;
      loadPosts();
    };
  });
}

function renderWhoToFollow() {
  const container = document.getElementById('whoToFollowList');
  const candidates = state.users.filter((u) => !state.user || u.id !== state.user.id).slice(0, 8);
  if (!candidates.length) {
    container.innerHTML = '<div style="padding:12px;" class="muted-small">No other users registered yet.</div>';
    return;
  }
  container.innerHTML = candidates
    .map(
      (u) => `
      <div class="follow-row">
        <div class="follow-user-left" data-open-user="${esc(u.username)}">
          ${renderAvatar(u, 'sm')}
          <div class="follow-names">
            <strong>${esc(u.display_name)} ${renderBadge(u.nitro_badge)}</strong>
            <span>@${esc(u.username)}</span>
          </div>
        </div>
        <button class="btn-secondary btn-sm follow-toggle-btn" data-uid="${u.id}">
          ${u.is_following ? 'Following' : 'Follow'}
        </button>
      </div>
    `
    )
    .join('');

  container.querySelectorAll('[data-open-user]').forEach((el) => {
    el.onclick = () => openUserProfile(el.dataset.openUser);
  });
  container.querySelectorAll('.follow-toggle-btn').forEach((btn) => {
    btn.onclick = () => toggleFollow(Number(btn.dataset.uid));
  });
}

function renderPosts() {
  const list = document.getElementById('timelineList');
  const chip = document.getElementById('activeSearchChip');
  if (state.searchQuery) {
    chip.textContent = `Search: "${state.searchQuery}" (Clear)`;
    chip.classList.remove('hidden');
  } else {
    chip.classList.add('hidden');
  }

  if (!state.posts.length) {
    list.innerHTML = `<div class="card" style="padding:28px;text-align:center;color:var(--text-secondary);">No posts yet. Create an account and post the first thought, picture, or video.</div>`;
    return;
  }

  list.innerHTML = state.posts
    .map((p) => {
      const nameClass = p.name_style && p.name_style !== 'default' ? `name-style-${p.name_style}` : '';
      const typeLabel = p.type === 'picture' ? 'Picture' : p.type === 'video' ? 'Video' : 'Thought';
      const mediaHtml =
        p.type === 'picture' && p.media_url
          ? `<div class="post-media"><img src="${esc(p.media_url)}" alt="Post picture" data-lightbox="${esc(p.media_url)}" data-caption="${esc(p.caption)}" /></div>`
          : p.type === 'video' && p.media_url
            ? `<div class="post-media"><video src="${esc(p.media_url)}" controls playsinline preload="metadata"></video></div>`
            : '';

      const isOwner = state.user && state.user.id === p.user_id;
      const repliesHtml = (p.replies || [])
        .map(
          (r) => `
          <div class="reply-item">
            ${renderAvatar(r, 'sm')}
            <div>
              <strong>${esc(r.display_name)} ${renderBadge(r.nitro_badge)}</strong>
              <span class="muted-small">@${esc(r.username)} · ${formatTime(r.created_at)}</span>
              <div>${formatCaption(r.content)}</div>
            </div>
          </div>
        `
        )
        .join('');

      return `
        <article class="card post-card" data-post-id="${p.id}">
          <div class="post-avatar" data-open-user="${esc(p.username)}" style="cursor:pointer;">
            ${renderAvatar(p, 'md')}
          </div>
          <div class="post-main">
            <div class="post-header">
              <div class="post-author-info">
                <span class="post-display-name ${nameClass}" data-open-user="${esc(p.username)}">${esc(p.display_name)}</span>
                ${renderBadge(p.nitro_badge)}
                <span class="post-username">@${esc(p.username)}</span>
                <span class="post-time">· ${formatTime(p.created_at)}</span>
                <span class="post-type-pill">${typeLabel}</span>
                ${p.mood ? `<span class="post-mood-pill">${esc(p.mood)}</span>` : ''}
              </div>
              ${isOwner ? `<button class="delete-post-btn" data-delete-post="${p.id}" title="Delete post">Delete</button>` : ''}
            </div>

            ${p.caption ? `<div class="post-caption">${formatCaption(p.caption)}</div>` : ''}
            ${mediaHtml}

            <div class="post-actions">
              <button class="action-btn toggle-replies-btn" data-post="${p.id}">${ICON_REPLY} <span>${(p.replies || []).length}</span></button>
              <button class="action-btn ${p.reposted ? 'reposted' : ''}" data-repost="${p.id}">${ICON_REPOST} <span>${p.repost_count}</span></button>
              <button class="action-btn ${p.liked ? 'liked' : ''}" data-like="${p.id}">${ICON_HEART} <span>${p.like_count}</span></button>
              <button class="action-btn ${p.bookmarked ? 'bookmarked' : ''}" data-bookmark="${p.id}">${ICON_BOOKMARK} <span>${p.bookmarked ? 'Saved' : 'Save'}</span></button>
            </div>

            <div class="replies-drawer hidden" id="replies-${p.id}">
              <div class="replies-list">${repliesHtml || '<div class="muted-small">No replies yet.</div>'}</div>
              <form class="reply-form" data-reply-form="${p.id}">
                <input type="text" placeholder="Write a reply..." maxlength="300" required />
                <button type="submit" class="btn-primary btn-sm">Reply</button>
              </form>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  list.querySelectorAll('[data-open-user]').forEach((el) => {
    el.onclick = () => openUserProfile(el.dataset.openUser);
  });
  list.querySelectorAll('[data-hashtag]').forEach((el) => {
    el.onclick = () => {
      state.searchQuery = el.dataset.hashtag;
      document.getElementById('searchInput').value = state.searchQuery;
      loadPosts();
    };
  });
  list.querySelectorAll('[data-username]').forEach((el) => {
    el.onclick = () => openUserProfile(el.dataset.username);
  });
  list.querySelectorAll('[data-lightbox]').forEach((img) => {
    img.onclick = () => {
      document.getElementById('lightboxImg').src = img.dataset.lightbox;
      document.getElementById('lightboxCaption').textContent = img.dataset.caption || '';
      openModal('lightboxModal');
    };
  });
  list.querySelectorAll('.toggle-replies-btn').forEach((btn) => {
    btn.onclick = () => {
      document.getElementById(`replies-${btn.dataset.post}`).classList.toggle('hidden');
    };
  });
  list.querySelectorAll('[data-like]').forEach((btn) => {
    btn.onclick = async () => {
      if (!state.user) return openModal('authModal');
      try {
        await api(`/api/posts/${btn.dataset.like}/like`, { method: 'POST' });
        await loadPosts();
      } catch (e) { showToast(e.message); }
    };
  });
  list.querySelectorAll('[data-repost]').forEach((btn) => {
    btn.onclick = async () => {
      if (!state.user) return openModal('authModal');
      try {
        await api(`/api/posts/${btn.dataset.repost}/repost`, { method: 'POST' });
        await loadPosts();
      } catch (e) { showToast(e.message); }
    };
  });
  list.querySelectorAll('[data-bookmark]').forEach((btn) => {
    btn.onclick = async () => {
      if (!state.user) return openModal('authModal');
      try {
        const res = await api(`/api/posts/${btn.dataset.bookmark}/bookmark`, { method: 'POST' });
        showToast(res.bookmarked ? 'Saved to Bookmarks' : 'Removed from Bookmarks');
        await loadPosts();
      } catch (e) { showToast(e.message); }
    };
  });
  list.querySelectorAll('[data-delete-post]').forEach((btn) => {
    btn.onclick = async () => {
      try {
        await api(`/api/posts/${btn.dataset.deletePost}`, { method: 'DELETE' });
        showToast('Post deleted');
        await refreshAll();
      } catch (e) { showToast(e.message); }
    };
  });
  list.querySelectorAll('[data-reply-form]').forEach((form) => {
    form.onsubmit = async (e) => {
      e.preventDefault();
      if (!state.user) return openModal('authModal');
      const input = form.querySelector('input');
      const content = input.value.trim();
      if (!content) return;
      try {
        await api(`/api/posts/${form.dataset.replyForm}/replies`, {
          method: 'POST',
          body: JSON.stringify({ content }),
        });
        await loadPosts();
        document.getElementById(`replies-${form.dataset.replyForm}`)?.classList.remove('hidden');
      } catch (err) { showToast(err.message); }
    };
  });
}

function renderNotifications() {
  const badge = document.getElementById('notifBadge');
  const unread = state.notifications.filter((n) => !n.is_read).length;
  if (unread > 0) {
    badge.textContent = unread;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }

  const list = document.getElementById('notificationsList');
  if (!state.notifications.length) {
    list.innerHTML = '<div style="padding:20px;text-align:center;" class="muted-small">No notifications yet.</div>';
    return;
  }
  const verbMap = {
    like: 'liked your post',
    repost: 'reposted your post',
    reply: 'replied to your post',
    follow: 'started following you',
  };
  list.innerHTML = state.notifications
    .map(
      (n) => `
      <div class="notif-row ${n.is_read ? '' : 'unread'}" data-open-user="${esc(n.actor_username)}" style="cursor:pointer;">
        <span><strong>${esc(n.actor_display_name)}</strong> (@${esc(n.actor_username)}) ${verbMap[n.type] || n.type}</span>
        <span class="muted-small">${formatTime(n.created_at)}</span>
      </div>
    `
    )
    .join('');

  list.querySelectorAll('[data-open-user]').forEach((row) => {
    row.onclick = () => openUserProfile(row.dataset.openUser);
  });
}

// ---------- Data Loading ----------

async function loadMe() {
  const data = await api('/api/auth/me');
  state.user = data.user;
  applyAppTheme(state.user?.app_theme || 'classic');
  renderTopbarAuth();
  renderMiniProfile();
}

async function loadPosts() {
  const filter = state.view === 'bookmarks' ? 'bookmarks' : state.filter;
  const params = new URLSearchParams();
  params.set('filter', filter);
  if (state.searchQuery) params.set('q', state.searchQuery);
  const data = await api(`/api/posts?${params.toString()}`);
  state.posts = data.posts;
  renderPosts();
}

async function loadStories() {
  const data = await api('/api/stories');
  state.stories = data.stories;
  renderStories();
}

async function loadUsers() {
  const data = await api('/api/users');
  state.users = data.users;
  renderWhoToFollow();
}

async function loadTrends() {
  const data = await api('/api/trends');
  state.trends = data.trends;
  renderTrends();
}

async function loadNotifications() {
  const data = await api('/api/notifications');
  state.notifications = data.notifications;
  renderNotifications();
}

async function refreshAll() {
  await loadMe();
  await Promise.all([loadPosts(), loadStories(), loadUsers(), loadTrends(), loadNotifications()]);
}

async function toggleFollow(userId) {
  if (!state.user) return openModal('authModal');
  try {
    await api(`/api/users/${userId}/follow`, { method: 'POST' });
    await Promise.all([loadUsers(), loadMe(), loadPosts()]);
  } catch (e) { showToast(e.message); }
}

// ---------- Story Viewer ----------

function openStoryViewer(index) {
  if (!state.stories.length) return;
  state.storyViewerIndex = (index + state.stories.length) % state.stories.length;
  const s = state.stories[state.storyViewerIndex];
  const box = document.getElementById('storyViewerBox');
  const isOwner = state.user && state.user.id === s.user_id;

  let bodyHtml = '';
  if (s.media_type === 'picture' && s.media_url) {
    bodyHtml = `<img src="${esc(s.media_url)}" alt="Story" />`;
  } else if (s.media_type === 'video' && s.media_url) {
    bodyHtml = `<video src="${esc(s.media_url)}" controls autoplay playsinline></video>`;
  } else {
    bodyHtml = `<div class="story-thought-text">${esc(s.caption)}</div>`;
  }

  box.style.background = s.bg_style || 'linear-gradient(135deg, #1da1f2, #5865f2)';
  box.innerHTML = `
    <div class="story-progress-bar"><div class="story-progress-fill"></div></div>
    <div class="story-viewer-header">
      <div style="display:flex;align-items:center;gap:8px;">
        ${renderAvatar(s, 'sm')}
        <div>
          <strong>${esc(s.display_name)}</strong>
          <div style="font-size:11px;opacity:0.85;">@${esc(s.username)} · ${formatTime(s.created_at)} · Views: ${s.views_count + (s.viewed ? 0 : 1)}</div>
        </div>
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
        ${isOwner ? `<button class="btn-secondary btn-sm" id="deleteStoryBtn" style="color:#fff;border-color:#fff;">Delete</button>` : ''}
        <button class="modal-close" style="position:static;" id="closeStoryBtn">x</button>
      </div>
    </div>
    <button class="story-nav-btn story-nav-prev" id="prevStoryBtn">&lt;</button>
    <div class="story-viewer-body">${bodyHtml}</div>
    <button class="story-nav-btn story-nav-next" id="nextStoryBtn">&gt;</button>
    ${s.media_type !== 'thought' && s.caption ? `<div class="story-viewer-caption">${esc(s.caption)}</div>` : '<div style="height:14px;"></div>'}
  `;

  openModal('storyViewerModal');
  api(`/api/stories/${s.id}/view`, { method: 'POST' }).then(() => { s.viewed = true; renderStories(); }).catch(() => {});

  document.getElementById('closeStoryBtn').onclick = () => closeModal('storyViewerModal');
  document.getElementById('prevStoryBtn').onclick = () => openStoryViewer(state.storyViewerIndex - 1);
  document.getElementById('nextStoryBtn').onclick = () => openStoryViewer(state.storyViewerIndex + 1);
  const delBtn = document.getElementById('deleteStoryBtn');
  if (delBtn) {
    delBtn.onclick = async () => {
      await api(`/api/stories/${s.id}`, { method: 'DELETE' });
      closeModal('storyViewerModal');
      await loadStories();
      showToast('Story deleted');
    };
  }

  clearTimeout(state.storyTimer);
  if (s.media_type !== 'video') {
    state.storyTimer = setTimeout(() => {
      if (state.storyViewerIndex + 1 < state.stories.length) {
        openStoryViewer(state.storyViewerIndex + 1);
      } else {
        closeModal('storyViewerModal');
      }
    }, 6000);
  }
}

// ---------- Nitro Studio ----------

function renderOptionGrid(containerId, items, currentValue, onSelect) {
  const el = document.getElementById(containerId);
  el.innerHTML = items
    .map((item) => `<button type="button" class="option-chip ${item.id === currentValue ? 'selected' : ''}" data-val="${item.id}">${esc(item.label)}</button>`)
    .join('');
  el.querySelectorAll('.option-chip').forEach((btn) => {
    btn.onclick = () => {
      onSelect(btn.dataset.val);
      renderOptionGrid(containerId, items, btn.dataset.val, onSelect);
      updateNitroPreview();
    };
  });
}

function updateNitroPreview() {
  if (!state.nitroDraft) return;
  document.getElementById('nitroLivePreview').innerHTML = buildProfileCardHtml(state.nitroDraft, true);
  applyAppTheme(state.nitroDraft.app_theme);
}

function openNitroStudio() {
  if (!state.user) return openModal('authModal');
  state.nitroDraft = { ...state.user };

  document.getElementById('editDisplayName').value = state.nitroDraft.display_name || '';
  document.getElementById('editLocation').value = state.nitroDraft.location || '';
  document.getElementById('editWebsite').value = state.nitroDraft.website || '';
  document.getElementById('editBio').value = state.nitroDraft.bio || '';
  document.getElementById('themePrimaryInput').value = state.nitroDraft.theme_primary || '#1da1f2';
  document.getElementById('themeAccentInput').value = state.nitroDraft.theme_accent || '#5865f2';

  renderOptionGrid('decorationOptions', DECORATIONS, state.nitroDraft.avatar_decoration, (v) => { state.nitroDraft.avatar_decoration = v; });
  renderOptionGrid('badgeOptions', BADGES, state.nitroDraft.nitro_badge, (v) => { state.nitroDraft.nitro_badge = v; });
  renderOptionGrid('nameStyleOptions', NAME_STYLES, state.nitroDraft.name_style, (v) => { state.nitroDraft.name_style = v; });
  renderOptionGrid('effectOptions', PROFILE_EFFECTS, state.nitroDraft.profile_effect, (v) => { state.nitroDraft.profile_effect = v; });
  renderOptionGrid('appThemeOptions', APP_THEMES, state.nitroDraft.app_theme, (v) => { state.nitroDraft.app_theme = v; });

  updateNitroPreview();
  openModal('nitroModal');
}

// ---------- User Profile Modal ----------

async function openUserProfile(username) {
  try {
    const [{ user }, { posts }] = await Promise.all([
      api(`/api/users/${encodeURIComponent(username)}`),
      api(`/api/posts?username=${encodeURIComponent(username)}`),
    ]);

    const isMe = state.user && state.user.id === user.id;
    const primary = esc(user.theme_primary || '#1da1f2');
    const accent = esc(user.theme_accent || '#5865f2');
    const bannerStyle = user.banner_url
      ? `background-image:url('${esc(user.banner_url)}')`
      : `background: linear-gradient(135deg, ${primary}, ${accent})`;
    const effectClass = user.profile_effect && user.profile_effect !== 'none' ? `effect-${user.profile_effect}` : '';
    const nameClass = user.name_style && user.name_style !== 'default' ? `name-style-${user.name_style}` : '';

    const container = document.getElementById('userProfileContent');
    container.innerHTML = `
      <div class="card" style="margin-bottom:14px;">
        <div class="profile-banner big-banner" style="${bannerStyle}">
          <div class="profile-effect-overlay ${effectClass}"></div>
        </div>
        <div class="profile-card-body">
          <div class="profile-avatar-row">
            ${renderAvatar(user, 'lg')}
            ${isMe
              ? `<button class="btn-nitro-save btn-sm" id="modalOpenNitroBtn">Edit Nitro Look</button>`
              : `<button class="btn-primary btn-sm" id="modalFollowBtn">${user.is_following ? 'Following' : 'Follow'}</button>`}
          </div>
          <h2 class="profile-name ${nameClass}">${esc(user.display_name)} ${renderBadge(user.nitro_badge)}</h2>
          <div class="profile-handle">@${esc(user.username)}</div>
          <p class="profile-bio">${esc(user.bio || 'No bio yet.')}</p>
          ${renderMetaRow(user)}
          <div class="profile-stats">
            <div class="stat-item"><span class="stat-label">Posts</span><span class="stat-value" style="color:${primary}">${user.posts_count}</span></div>
            <div class="stat-item"><span class="stat-label">Following</span><span class="stat-value" style="color:${primary}">${user.following_count}</span></div>
            <div class="stat-item"><span class="stat-label">Followers</span><span class="stat-value" style="color:${primary}">${user.followers_count}</span></div>
          </div>
        </div>
      </div>
      <h4 style="margin:0 0 8px;">Posts (${posts.length})</h4>
      <div id="modalUserPosts">
        ${posts.length ? posts.map((p) => `
          <div class="card" style="padding:10px 12px;">
            <div class="muted-small" style="margin-bottom:4px;">${p.type.toUpperCase()} · ${formatTime(p.created_at)}</div>
            <div>${formatCaption(p.caption)}</div>
            ${p.type === 'picture' && p.media_url ? `<div class="post-media"><img src="${esc(p.media_url)}" /></div>` : ''}
            ${p.type === 'video' && p.media_url ? `<div class="post-media"><video src="${esc(p.media_url)}" controls playsinline></video></div>` : ''}
          </div>
        `).join('') : '<div class="muted-small">No posts yet.</div>'}
      </div>
    `;

    openModal('userProfileModal');
    const modalNitro = document.getElementById('modalOpenNitroBtn');
    if (modalNitro) {
      modalNitro.onclick = () => {
        closeModal('userProfileModal');
        openNitroStudio();
      };
    }
    const modalFollow = document.getElementById('modalFollowBtn');
    if (modalFollow) {
      modalFollow.onclick = async () => {
        await toggleFollow(user.id);
        openUserProfile(user.username);
      };
    }
  } catch (e) {
    showToast(e.message);
  }
}

// ---------- Event Wiring ----------

function setupEventListeners() {
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.onclick = () => closeModal(btn.dataset.close);
  });
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.onclick = (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    };
  });

  document.querySelectorAll('.nav-btn[data-view]').forEach((btn) => {
    btn.onclick = async () => {
      document.querySelectorAll('.nav-btn[data-view]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.view = btn.dataset.view;

      const notifPanel = document.getElementById('notificationsPanel');
      const composer = document.getElementById('composerCard');
      const filters = document.getElementById('feedFilters');
      const timeline = document.getElementById('timelineList');

      if (state.view === 'notifications') {
        notifPanel.classList.remove('hidden');
        composer.classList.add('hidden');
        filters.classList.add('hidden');
        timeline.classList.add('hidden');
        await loadNotifications();
      } else {
        notifPanel.classList.add('hidden');
        timeline.classList.remove('hidden');
        composer.classList.toggle('hidden', state.view === 'bookmarks');
        filters.classList.toggle('hidden', state.view === 'bookmarks');
        await loadPosts();
      }
    };
  });

  document.getElementById('brandHome').onclick = () => document.getElementById('navHome').click();
  document.getElementById('openNitroBtn').onclick = openNitroStudio;
  document.getElementById('openNitroBtn2').onclick = openNitroStudio;
  document.getElementById('refreshUsersBtn').onclick = loadUsers;

  document.getElementById('markReadBtn').onclick = async () => {
    if (!state.user) return;
    await api('/api/notifications/read', { method: 'POST' });
    await loadNotifications();
  };

  let searchTimer;
  document.getElementById('searchInput').oninput = (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.searchQuery = e.target.value.trim();
      loadPosts();
    }, 220);
  };

  document.getElementById('activeSearchChip').onclick = () => {
    state.searchQuery = '';
    document.getElementById('searchInput').value = '';
    loadPosts();
  };

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.filter = btn.dataset.filter;
      loadPosts();
    };
  });

  document.querySelectorAll('.comp-tab[data-type]').forEach((tab) => {
    tab.onclick = () => {
      document.querySelectorAll('.comp-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      state.composerType = tab.dataset.type;
      state.composerMediaUrl = '';
      document.getElementById('mediaUrlInput').value = '';
      document.getElementById('mediaPreview').innerHTML = '';
      document.getElementById('mediaPreview').classList.add('hidden');

      const box = document.getElementById('mediaUploadBox');
      const fileInput = document.getElementById('mediaFileInput');
      const submitBtn = document.getElementById('postSubmitBtn');
      const caption = document.getElementById('postCaption');

      if (state.composerType === 'thought') {
        box.classList.add('hidden');
        submitBtn.textContent = 'Post Thought';
        caption.placeholder = "What's happening on Saxis Gatyaveba? Share a thought...";
      } else if (state.composerType === 'picture') {
        box.classList.remove('hidden');
        fileInput.accept = 'image/*';
        submitBtn.textContent = 'Post Picture';
        caption.placeholder = 'Write a caption for your picture...';
      } else {
        box.classList.remove('hidden');
        fileInput.accept = 'video/*';
        submitBtn.textContent = 'Post Video';
        caption.placeholder = 'Write a caption for your video...';
      }
    };
  });

  document.getElementById('openStoryCreatorTab').onclick = () => {
    if (!state.user) return openModal('authModal');
    openModal('storyCreateModal');
  };

  const captionEl = document.getElementById('postCaption');
  captionEl.oninput = () => {
    document.getElementById('charCounter').textContent = 600 - captionEl.value.length;
  };

  document.getElementById('mediaFileInput').onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!state.user) return openModal('authModal');
    try {
      showToast('Uploading media...');
      const url = await uploadFile(file);
      state.composerMediaUrl = url;
      document.getElementById('mediaUrlInput').value = url;
      const preview = document.getElementById('mediaPreview');
      preview.classList.remove('hidden');
      preview.innerHTML = state.composerType === 'video'
        ? `<video src="${esc(url)}" controls></video>`
        : `<img src="${esc(url)}" alt="Preview" />`;
      showToast('Media ready');
    } catch (err) {
      showToast(err.message);
    }
  };

  document.getElementById('mediaUrlInput').oninput = (e) => {
    state.composerMediaUrl = e.target.value.trim();
  };

  document.getElementById('composerForm').onsubmit = async (e) => {
    e.preventDefault();
    if (!state.user) return openModal('authModal');
    const caption = captionEl.value.trim();
    const mood = document.getElementById('moodSelect').value;
    try {
      await api('/api/posts', {
        method: 'POST',
        body: JSON.stringify({
          type: state.composerType,
          caption,
          media_url: state.composerMediaUrl,
          mood,
        }),
      });
      captionEl.value = '';
      captionEl.dispatchEvent(new Event('input'));
      document.getElementById('moodSelect').value = '';
      state.composerMediaUrl = '';
      document.getElementById('mediaUrlInput').value = '';
      document.getElementById('mediaPreview').classList.add('hidden');
      showToast('Posted to timeline');
      await Promise.all([loadPosts(), loadTrends(), loadMe()]);
    } catch (err) {
      showToast(err.message);
    }
  };

  document.querySelectorAll('.auth-tab').forEach((tab) => {
    tab.onclick = () => {
      document.querySelectorAll('.auth-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      state.authMode = tab.dataset.authTab;
      document.getElementById('authDisplayNameGroup').classList.toggle('hidden', state.authMode === 'login');
      document.getElementById('authSubmitBtn').textContent = state.authMode === 'login' ? 'Sign In' : 'Create Account';
      document.getElementById('authError').classList.add('hidden');
    };
  });

  document.getElementById('authForm').onsubmit = async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('authError');
    errEl.classList.add('hidden');
    const username = document.getElementById('authUsername').value.trim();
    const password = document.getElementById('authPassword').value;
    const display_name = document.getElementById('authDisplayName').value.trim();
    try {
      const endpoint = state.authMode === 'login' ? '/api/auth/login' : '/api/auth/register';
      await api(endpoint, {
        method: 'POST',
        body: JSON.stringify({ username, password, display_name }),
      });
      closeModal('authModal');
      await refreshAll();
      showToast('Signed in');
    } catch (err) {
      errEl.textContent = err.message;
      errEl.classList.remove('hidden');
    }
  };

  document.querySelectorAll('.nitro-tab').forEach((tab) => {
    tab.onclick = () => {
      document.querySelectorAll('.nitro-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.nitroTab;
      document.getElementById('nitroPanelDecor').classList.toggle('hidden', target !== 'decor');
      document.getElementById('nitroPanelThemes').classList.toggle('hidden', target !== 'themes');
      document.getElementById('nitroPanelProfile').classList.toggle('hidden', target !== 'profile');
    };
  });

  document.getElementById('themePrimaryInput').oninput = (e) => {
    if (state.nitroDraft) { state.nitroDraft.theme_primary = e.target.value; updateNitroPreview(); }
  };
  document.getElementById('themeAccentInput').oninput = (e) => {
    if (state.nitroDraft) { state.nitroDraft.theme_accent = e.target.value; updateNitroPreview(); }
  };
  document.getElementById('editDisplayName').oninput = (e) => {
    if (state.nitroDraft) { state.nitroDraft.display_name = e.target.value; updateNitroPreview(); }
  };
  document.getElementById('editLocation').oninput = (e) => {
    if (state.nitroDraft) { state.nitroDraft.location = e.target.value; updateNitroPreview(); }
  };
  document.getElementById('editWebsite').oninput = (e) => {
    if (state.nitroDraft) { state.nitroDraft.website = e.target.value; updateNitroPreview(); }
  };
  document.getElementById('editBio').oninput = (e) => {
    if (state.nitroDraft) { state.nitroDraft.bio = e.target.value; updateNitroPreview(); }
  };

  document.getElementById('editAvatarFile').onchange = async (e) => {
    const file = e.target.files[0];
    if (!file || !state.nitroDraft) return;
    const url = await uploadFile(file);
    state.nitroDraft.avatar_url = url;
    updateNitroPreview();
  };

  document.getElementById('editBannerFile').onchange = async (e) => {
    const file = e.target.files[0];
    if (!file || !state.nitroDraft) return;
    const url = await uploadFile(file);
    state.nitroDraft.banner_url = url;
    updateNitroPreview();
  };

  document.getElementById('nitroForm').onsubmit = async (e) => {
    e.preventDefault();
    if (!state.nitroDraft) return;
    try {
      state.nitroDraft.display_name = document.getElementById('editDisplayName').value.trim();
      state.nitroDraft.location = document.getElementById('editLocation').value.trim();
      state.nitroDraft.website = document.getElementById('editWebsite').value.trim();
      state.nitroDraft.bio = document.getElementById('editBio').value.trim();

      await api('/api/users/me/customize', {
        method: 'PATCH',
        body: JSON.stringify(state.nitroDraft),
      });
      closeModal('nitroModal');
      await refreshAll();
      showToast('Nitro look saved');
    } catch (err) {
      showToast(err.message);
    }
  };

  const swatches = document.getElementById('storyGradients');
  swatches.innerHTML = STORY_GRADIENTS
    .map((g, idx) => `<div class="grad-swatch ${idx === 0 ? 'selected' : ''}" style="background:${g}" data-grad="${g}"></div>`)
    .join('');
  swatches.querySelectorAll('.grad-swatch').forEach((sw) => {
    sw.onclick = () => {
      swatches.querySelectorAll('.grad-swatch').forEach((x) => x.classList.remove('selected'));
      sw.classList.add('selected');
      state.storyBgStyle = sw.dataset.grad;
    };
  });

  document.querySelectorAll('.story-type-btn').forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll('.story-type-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.storyCreateType = btn.dataset.storyType;
      const mediaGroup = document.getElementById('storyMediaGroup');
      const fileEl = document.getElementById('storyMediaFile');
      if (state.storyCreateType === 'thought') {
        mediaGroup.classList.add('hidden');
      } else {
        mediaGroup.classList.remove('hidden');
        fileEl.accept = state.storyCreateType === 'picture' ? 'image/*' : 'video/*';
      }
    };
  });

  document.getElementById('storyCreateForm').onsubmit = async (e) => {
    e.preventDefault();
    if (!state.user) return openModal('authModal');
    const caption = document.getElementById('storyCaptionInput').value.trim();
    const fileEl = document.getElementById('storyMediaFile');
    let mediaUrl = '';
    try {
      if (state.storyCreateType !== 'thought' && fileEl.files[0]) {
        showToast('Uploading story media...');
        mediaUrl = await uploadFile(fileEl.files[0]);
      }
      await api('/api/stories', {
        method: 'POST',
        body: JSON.stringify({
          media_type: state.storyCreateType,
          media_url: mediaUrl,
          caption,
          bg_style: state.storyBgStyle,
        }),
      });
      document.getElementById('storyCaptionInput').value = '';
      fileEl.value = '';
      closeModal('storyCreateModal');
      await loadStories();
      showToast('Story published');
    } catch (err) {
      showToast(err.message);
    }
  };
}

setupEventListeners();
refreshAll();
