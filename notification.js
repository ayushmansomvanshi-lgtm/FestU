
/* Moonlit in-app notifications
  Load after supabase.js. Uses the existing Supabase client.
*/
(() => {
  'use strict';

  if (typeof supabaseClient === 'undefined') {
    console.error(
      'Moonlit Notifications: supabaseClient was not found. Load this file after supabase.js.'
    );
    return;
  }

  const supabase = supabaseClient;
  const productionUrl = 'https://moonlit-sigma.vercel.app/';
  const isAppleMobile = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isInstalledApp = window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  let currentUser = null;
  let items = [];
  let channel = null;
  let isOpen = false;

  const escapeHTML = value =>
    String(value ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[ch]);

  const styles = `
    #moonlit-notification-root {
      position: relative;
      flex: none;
      width: 44px;
      height: 44px;
      font-family: var(--sans, Manrope, system-ui, sans-serif);
      color: var(--ink, #24312b);
    }

    #moonlit-notification-root[hidden] {
      display: none;
    }

    #moonlit-notification-root.standalone {
      position: fixed;
      top: calc(env(safe-area-inset-top) + 18px);
      right: max(16px, calc((100vw - 520px) / 2 + 20px));
      z-index: 10000;
    }

    #moonlit-notification-bell {
      position: relative;
      width: 44px;
      height: 44px;
      padding: 0;
      flex: none;
      display: grid;
      place-items: center;
      border-radius: 50%;
      background: var(--card2, rgba(255,255,255,.9));
      border: 1px solid var(--line, rgba(0,0,0,.1));
      box-shadow: 0 8px 28px -14px var(--shade, rgba(0,0,0,.3));
      cursor: pointer;
      color: inherit;
    }

    #moonlit-notification-bell:focus-visible {
      outline: 2px solid var(--ac, #6b9b80);
      outline-offset: 3px;
    }

    #moonlit-notification-bell svg {
      width: 21px;
      height: 21px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.7;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    #moonlit-notification-count {
      position: absolute;
      right: -3px;
      top: -7px;
      min-width: 18px;
      height: 18px;
      padding: 0 5px;
      border-radius: 99px;
      background: #c86f78;
      color: white;
      font-size: 10px;
      font-weight: 700;
      display: grid;
      place-items: center;
      border: 2px solid var(--bg, #fff);
    }

    #moonlit-notification-count[hidden] {
      display: none;
    }

    #moonlit-notification-panel {
      position: absolute;
      right: 0;
      top: calc(100% + 10px);
      z-index: 10000;
      width: min(360px, calc(100vw - 32px));
      max-height: min(520px, calc(100vh - 100px));
      overflow: hidden;
      border: 1px solid var(--line, rgba(0,0,0,.1));
      border-radius: 22px;
      background: var(--sheet, rgba(250,250,250,.97));
      box-shadow: 0 20px 60px -24px var(--shade, rgba(0,0,0,.35));
      backdrop-filter: blur(24px);
      display: flex;
      flex-direction: column;
    }

    #moonlit-notification-panel[hidden] {
      display: none;
    }

    .mln-head {
      padding: 17px 18px 13px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      border-bottom: 1px solid var(--line, rgba(0,0,0,.08));
    }

    .mln-head strong {
      flex: 1 1 100%;
      font-family: var(--serif, Georgia, serif);
      font-size: 21px;
      font-weight: 400;
    }

    .mln-actions {
      display: flex;
      width: 100%;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 6px 10px;
      align-items: center;
    }

    .mln-actions button {
      font: 600 11px var(--sans, system-ui);
      min-height: 32px;
      flex: 0 0 auto;
      padding: 5px 2px;
      color: var(--ink2, currentColor);
      cursor: pointer;
      white-space: nowrap;
      background: none;
      border: 0;
    }

    .mln-alert-help {
      padding: 0 18px 12px;
      color: var(--ink2, currentColor);
      font: 11px/1.45 var(--sans, system-ui);
    }

    #mln-close {
      width: 32px;
      height: 32px;
      padding: 0;
      display: grid;
      place-items: center;
      font-size: 15px;
    }

    #moonlit-notification-list {
      overflow: auto;
      padding: 7px 12px 12px;
    }

    .mln-item {
      width: 100%;
      display: flex;
      gap: 11px;
      text-align: left;
      padding: 13px 9px;
      border: 0;
      border-bottom: 1px solid var(--line, rgba(0,0,0,.06));
      background: transparent;
      color: inherit;
      cursor: pointer;
      border-radius: 12px;
    }

    .mln-item.unread {
      background: color-mix(in srgb, var(--ac, #6b9b80) 8%, transparent);
    }

    .mln-dot {
      width: 7px;
      height: 7px;
      flex: none;
      border-radius: 50%;
      background: var(--ac, #6b9b80);
      margin-top: 7px;
    }

    .mln-item:not(.unread) .mln-dot {
      background: transparent;
      border: 1px solid var(--ink3, rgba(0,0,0,.25));
    }

    .mln-copy {
      min-width: 0;
      flex: 1;
    }

    .mln-copy strong {
      display: block;
      font-size: 13px;
      font-weight: 700;
      margin-bottom: 4px;
    }

    .mln-copy p {
      font-size: 12px;
      line-height: 1.5;
      color: var(--ink2, currentColor);
      overflow-wrap: anywhere;
    }

    .mln-time {
      font-size: 10px;
      color: var(--ink3, currentColor);
      white-space: nowrap;
      margin-top: 2px;
    }

    .mln-empty {
      padding: 34px 12px;
      text-align: center;
      color: var(--ink2, currentColor);
      font-size: 13px;
      line-height: 1.6;
    }

    @media (max-width: 520px) {
      #moonlit-notification-root.standalone {
        right: 16px;
      }

      #moonlit-notification-panel {
        position: fixed;
        top: calc(env(safe-area-inset-top) + 66px);
        right: 12px;
        left: 12px;
        width: auto;
        max-height: 70vh;
      }
    }
  `;

  function addUI() {
    if (document.getElementById('moonlit-notification-root')) return;

    const style = document.createElement('style');
    style.id = 'moonlit-notification-styles';
    style.textContent = styles;
    document.head.appendChild(style);

    const root = document.createElement('div');
    root.id = 'moonlit-notification-root';
    root.hidden = true;

    root.innerHTML = `
      <button
        id="moonlit-notification-bell"
        type="button"
        aria-label="Open notifications"
        aria-expanded="false"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>
        </svg>
        <span id="moonlit-notification-count" hidden>0</span>
      </button>

      <section
        id="moonlit-notification-panel"
        hidden
        aria-label="Notifications"
      >
        <header class="mln-head">
          <strong>Your notifications</strong>
          <div class="mln-actions">
            <button type="button" id="mln-enable-alerts">Enable system alerts</button>
            <button type="button" id="mln-read-all">Mark all read</button>
            <button type="button" id="mln-close" aria-label="Close">✕</button>
          </div>
        </header>
        <p class="mln-alert-help" id="mln-alert-help" role="status"></p>

        <div id="moonlit-notification-list">
          <div class="mln-empty">
            Your quiet corner is all clear.
          </div>
        </div>
      </section>
    `;

    const headerActions = document.querySelector('#app .cap');
    if (headerActions) {
      headerActions.appendChild(root);
    } else {
      root.classList.add('standalone');
      document.body.appendChild(root);
    }

    root.querySelector('#moonlit-notification-bell')
      .addEventListener('click', async () => {
        isOpen = !isOpen;

        root.querySelector('#moonlit-notification-panel').hidden = !isOpen;

        root.querySelector('#moonlit-notification-bell')
          .setAttribute('aria-expanded', String(isOpen));

        if (isOpen) await refresh();
      });

    root.querySelector('#mln-close')
      .addEventListener('click', closePanel);

    root.querySelector('#mln-read-all')
      .addEventListener('click', markAllNotificationsRead);

    root.querySelector('#mln-enable-alerts')
      .addEventListener('click', enableSystemNotifications);

    root.querySelector('#moonlit-notification-list')
      .addEventListener('click', async event => {
        const row = event.target.closest('[data-notification-id]');

        if (row) {
          await markNotificationRead(row.dataset.notificationId);
        }
      });

    document.addEventListener('click', event => {
      if (
        isOpen &&
        !event.target.closest('#moonlit-notification-root')
      ) {
        closePanel();
      }
    });

    updateSystemAlertButton();
  }

  function updateSystemAlertButton() {
    const button = document.getElementById('mln-enable-alerts');
    const help = document.getElementById('mln-alert-help');
    if (!button) return;

    if (isAppleMobile && !isInstalledApp) {
      button.textContent = 'Add Moonlit to Home Screen';
      button.disabled = true;
      if (help) help.textContent = 'On iPhone and iPad, install this site from Safari using Share → Add to Home Screen, then open Moonlit from its new icon to enable system alerts.';
    } else if (isAppleMobile) {
      button.textContent = 'iPhone alerts need setup';
      button.disabled = true;
      if (help) help.textContent = 'iPhone/iPad system alerts require an installed web app, a service worker, and Web Push support. Moonlit does not have its Push server configured yet; in-app notifications still work.';
    } else if (!('Notification' in window)) {
      button.textContent = 'Open in a supported browser';
      button.disabled = true;
      if (help) help.textContent = 'This browser or embedded web view does not expose system alerts. Open Moonlit in Safari, Chrome, or another supported browser; in-app notifications still work here.';
    } else if (!window.isSecureContext) {
      button.textContent = 'Open secure website';
      button.disabled = false;
      if (help) help.textContent = 'Browsers only allow system alerts on HTTPS. Open Moonlit’s secure Vercel site to enable them.';
    } else if (Notification.permission === 'granted') {
      button.textContent = 'System alerts on';
      button.disabled = true;
      if (help) help.textContent = 'System alerts are allowed for this website.';
    } else if (Notification.permission === 'denied') {
      button.textContent = 'Alerts blocked in browser';
      button.disabled = true;
      if (help) help.textContent = 'Allow Notifications for moonlit-sigma.vercel.app in your browser’s site settings, then reload Moonlit. Also check that device notifications are enabled.';
    } else {
      button.textContent = 'Enable system alerts';
      button.disabled = false;
      if (help) help.textContent = 'Choose this to let Moonlit show reminders outside the page.';
    }
  }

  async function enableSystemNotifications() {
    const button = document.getElementById('mln-enable-alerts');
    if (!('Notification' in window)) {
      updateSystemAlertButton();
      return false;
    }
    if (!window.isSecureContext) {
      window.location.assign(productionUrl);
      return false;
    }

    try {
      const permission = Notification.permission === 'default'
        ? await Notification.requestPermission()
        : Notification.permission;
      updateSystemAlertButton();

      if (permission !== 'granted') return false;

      new Notification('Moonlit system alerts are on', {
        body: 'Gentle reminders can now appear as browser notifications.'
      });
      if (button) button.textContent = 'System alerts on';
      return true;
    } catch (error) {
      console.error('Could not enable system notifications:', error);
      updateSystemAlertButton();
      return false;
    }
  }

  function closePanel() {
    isOpen = false;

    const panel = document.getElementById('moonlit-notification-panel');
    const bell = document.getElementById('moonlit-notification-bell');

    if (panel) panel.hidden = true;

    if (bell) {
      bell.setAttribute('aria-expanded', 'false');
    }
  }

  function timeAgo(dateValue) {
    const seconds = Math.max(
      0,
      Math.floor((Date.now() - new Date(dateValue).getTime()) / 1000)
    );

    if (seconds < 60) return 'Just now';

    if (seconds < 3600) {
      return `${Math.floor(seconds / 60)}m ago`;
    }

    if (seconds < 86400) {
      return `${Math.floor(seconds / 3600)}h ago`;
    }

    if (seconds < 604800) {
      return `${Math.floor(seconds / 86400)}d ago`;
    }

    return new Date(dateValue).toLocaleDateString();
  }

  function render() {
    const list = document.getElementById('moonlit-notification-list');
    const count = document.getElementById('moonlit-notification-count');

    if (!list || !count) return;

    const unread = items.filter(item => !item.is_read).length;

    count.textContent = unread > 99 ? '99+' : String(unread);
    count.hidden = unread === 0;

    list.innerHTML = items.length
      ? items.map(item => `
          <button
            type="button"
            class="mln-item ${item.is_read ? '' : 'unread'}"
            data-notification-id="${escapeHTML(item.id)}"
          >
            <span class="mln-dot"></span>

            <span class="mln-copy">
              <strong>${escapeHTML(item.title)}</strong>
              <p>${escapeHTML(item.message)}</p>
            </span>

            <span class="mln-time">
              ${escapeHTML(timeAgo(item.created_at))}
            </span>
          </button>
        `).join('')
      : `
          <div class="mln-empty">
            No notifications yet.<br>
            When something lovely happens, it will appear here.
          </div>
        `;
  }

  async function getUser() {
    const { data, error } = await supabase.auth.getUser();

    if (error) throw error;

    currentUser = data.user;

    return currentUser;
  }

  async function getNotifications({ unreadOnly = false, limit = 50 } = {}) {
    const authUser = currentUser || await getUser();

    if (!authUser) return [];

    const safeLimit = Math.max(1, Math.min(Number(limit) || 50, 100));
    let query = supabase
      .from('notifications')
      .select('*')
      .eq('user_id', authUser.id)
      .order('created_at', { ascending: false })
      .limit(safeLimit);

    if (unreadOnly) query = query.eq('is_read', false);

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  }

  async function refresh() {
    try {
      items = await getNotifications();
      render();
      return items;
    } catch (error) {
      console.error('Moonlit notifications load failed:', error);

      const list = document.getElementById('moonlit-notification-list');

      if (list) {
        list.innerHTML = `
          <div class="mln-empty">
            Could not load notifications.
            Please refresh and try again.
          </div>
        `;
      }
      return [];
    }
  }

  async function createNotification({
    title,
    message,
    type = 'general',
    metadata = {}
  }) {
    const authUser = currentUser || await getUser();

    if (!authUser) {
      throw new Error('Please sign in to create a notification.');
    }

    if (!title || !message) {
      throw new Error('A notification title and message are required.');
    }

    const allowedTypes = [
      'general',
      'reminder',
      'daily_reminder',
      'dream',
      'task',
      'project',
      'system'
    ];

    const safeType = allowedTypes.includes(type) ? type : 'general';

    const { data, error } = await supabase
      .from('notifications')
      .insert({
        user_id: authUser.id,
        title: String(title).slice(0, 160),
        message: String(message).slice(0, 1000),
        type: safeType,
        metadata: metadata && typeof metadata === 'object'
          ? metadata
          : {}
      })
      .select()
      .single();

    if (error) throw error;

    items = [
      data,
      ...items.filter(item => item.id !== data.id)
    ].slice(0, 50);

    render();

    return data;
  }

  async function markNotificationRead(id) {
    const authUser = currentUser || await getUser();
    if (!authUser) throw new Error('Please sign in first.');

    const { data, error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', id)
      .eq('user_id', authUser.id)
      .select()
      .maybeSingle();

    if (error) throw error;

    items = items.map(item =>
      item.id === id
        ? { ...item, is_read: true }
        : item
    );

    render();
    return data;
  }

  async function markAllNotificationsRead() {
    const authUser = currentUser || await getUser();
    if (!authUser) throw new Error('Please sign in first.');

    const { data, error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('user_id', authUser.id)
      .eq('is_read', false)
      .select();

    if (error) throw error;

    items = items.map(item => ({
      ...item,
      is_read: true
    }));

    render();
    return data || [];
  }

  async function deleteNotification(id) {
    const authUser = currentUser || await getUser();
    if (!authUser) throw new Error('Please sign in first.');

    const { error } = await supabase
      .from('notifications')
      .delete()
      .eq('id', id)
      .eq('user_id', authUser.id);

    if (error) throw error;

    items = items.filter(item => item.id !== id);

    render();
  }

  function subscribe() {
    if (!currentUser) return;

    if (channel) {
      supabase.removeChannel(channel);
    }

    channel = supabase
      .channel(`moonlit-notifications-${currentUser.id}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'notifications',
          filter: `user_id=eq.${currentUser.id}`
        },
        () => refresh()
      )
      .subscribe();
  }

  async function init() {
    addUI();

    supabase.auth.onAuthStateChange((_event, session) => {
      currentUser = session?.user || null;
      const root = document.getElementById('moonlit-notification-root');
      if (root) root.hidden = !currentUser;

      items = [];
      render();

      if (currentUser) {
        // Defer Supabase calls until after the auth callback releases its lock.
        setTimeout(async () => {
          await refresh();
          subscribe();
        }, 0);
      } else {
        if (channel) supabase.removeChannel(channel);
        channel = null;
        closePanel();
      }
    });
  }

  window.MoonlitNotifications = {
    init,
    refresh,
    getNotifications,
    createNotification,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    enableSystemNotifications
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }

})();
