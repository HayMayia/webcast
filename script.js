(() => {
  const root = document.documentElement;
  const panel = document.getElementById('settings-panel');
  const trigger = document.getElementById('settings-trigger');
  const defaults = { theme: 'dark', accent: 'lime' };
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('webcast-preferences') || '{}') || {}; } catch (_) {}
  let theme = ['dark', 'light', 'system'].includes(saved.theme) ? saved.theme : defaults.theme;
  let accent = ['lime', 'blue', 'pink', 'orange', 'purple'].includes(saved.accent) ? saved.accent : defaults.accent;
  const media = matchMedia('(prefers-color-scheme: light)');
  function apply() {
    root.dataset.theme = theme === 'system' ? (media.matches ? 'light' : 'dark') : theme;
    root.dataset.accent = accent;
    document.querySelectorAll('[data-set-theme]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.setTheme === theme)));
    document.querySelectorAll('[data-set-accent]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.setAccent === accent)));
    try { localStorage.setItem('webcast-preferences', JSON.stringify({ theme, accent })); } catch (_) {}
  }
  function toggle(open) { panel.hidden = !open; trigger.setAttribute('aria-expanded', String(open)); if (open) document.getElementById('close-settings').focus(); else trigger.focus(); }
  trigger.addEventListener('click', () => toggle(panel.hidden));
  document.getElementById('close-settings').addEventListener('click', () => toggle(false));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !panel.hidden) toggle(false); });
  document.querySelectorAll('[data-set-theme]').forEach(button => button.addEventListener('click', () => { theme = button.dataset.setTheme; apply(); }));
  document.querySelectorAll('[data-set-accent]').forEach(button => button.addEventListener('click', () => { accent = button.dataset.setAccent; apply(); }));
  document.getElementById('reset-settings').addEventListener('click', () => { theme = defaults.theme; accent = defaults.accent; apply(); });
  media.addEventListener('change', apply);
  const config = window.WEBCAST_CONFIG;
  if (config && /^[a-zA-Z0-9_-]{11}$/.test(config.youtubeVideoId)) {
    document.getElementById('play-video').addEventListener('click', event => {
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${config.youtubeVideoId}?rel=0&autoplay=1`;
      iframe.title = `Webcast video: ${config.videoTitle}`;
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      event.currentTarget.replaceWith(iframe);
    });
    document.getElementById('youtube-link').href = `https://www.youtube.com/watch?v=${config.youtubeVideoId}`;
    const title = document.querySelector('.video-bottom strong');
    title.textContent = config.videoTitle;
    if (config.isPlaceholder) { const note = document.createElement('span'); note.textContent = ' — placeholder video'; title.append(note); }
  }
  apply();
})();
