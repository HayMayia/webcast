(() => {
  const root = document.documentElement;
  const panel = document.getElementById('settings-panel');
  const trigger = document.getElementById('settings-trigger');
  const choices = {
    theme: ['dark', 'light', 'system'],
    accent: ['lime', 'blue', 'pink', 'orange', 'purple', 'teal', 'red', 'yellow', 'mint', 'lavender'],
    size: ['small', 'normal', 'large'],
    shape: ['square', 'rounded'],
    density: ['comfortable', 'compact'],
    font: ['modern', 'classic', 'mono'],
    player: ['standard', 'wide'],
    fit: ['cover', 'contain']
  };
  const defaults = { theme: 'dark', accent: 'lime', size: 'normal', shape: 'square', density: 'comfortable', font: 'modern', player: 'standard', fit: 'cover' };
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('webcast-preferences') || '{}') || {}; } catch (_) {}
  const preferences = { ...defaults };
  for (const key of Object.keys(choices)) if (choices[key].includes(saved[key])) preferences[key] = saved[key];
  const media = matchMedia('(prefers-color-scheme: light)');
  function apply() {
    for (const key of Object.keys(choices)) {
      root.dataset[key] = key === 'theme' && preferences.theme === 'system' ? (media.matches ? 'light' : 'dark') : preferences[key];
      document.querySelectorAll(`[data-set-${key}]`).forEach(button => button.setAttribute('aria-pressed', String(button.dataset[`set${key[0].toUpperCase()}${key.slice(1)}`] === preferences[key])));
    }
    try { localStorage.setItem('webcast-preferences', JSON.stringify(preferences)); } catch (_) {}
  }
  function toggle(open) { panel.hidden = !open; trigger.setAttribute('aria-expanded', String(open)); if (open) document.getElementById('close-settings').focus(); else trigger.focus(); }
  trigger.addEventListener('click', () => toggle(panel.hidden));
  document.getElementById('close-settings').addEventListener('click', () => toggle(false));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !panel.hidden) toggle(false); });
  for (const key of Object.keys(choices)) {
    document.querySelectorAll(`[data-set-${key}]`).forEach(button => button.addEventListener('click', () => { preferences[key] = button.getAttribute(`data-set-${key}`); apply(); }));
  }
  document.getElementById('reset-settings').addEventListener('click', () => { Object.assign(preferences, defaults); apply(); });
  media.addEventListener('change', apply);
  const config = window.WEBCAST_CONFIG || {};
  const cover = document.querySelector('.video-cover');
  const frame = document.getElementById('broadcast-frame');
  const playButton = document.getElementById('play-video');
  if (config.title) {
    document.title = config.title;
    if (config.title !== 'A very loong webcast') document.getElementById('headline').textContent = config.title + '.';
  }
  if (config.status) {
    document.querySelector('.header-note').lastChild.textContent = ` BROADCAST STATUS: ${config.status.toUpperCase()}`;
    document.querySelector('.status-badge').lastChild.textContent = ` ${config.status.toUpperCase()}`;
  }
  if (config.description) document.querySelector('.info-content p').textContent = config.description;
  const image = cover.querySelector('img');
  if (config.coverImage) image.src = config.coverImage;
  if (config.coverAlt) image.alt = config.coverAlt;
  const directUrl = typeof config.videoUrl === 'string' ? config.videoUrl.trim() : '';
  const placeholderId = typeof config.youtubeVideoId === 'string' && /^[\w-]{11}$/.test(config.youtubeVideoId) ? config.youtubeVideoId : '';
  if (directUrl || placeholderId) {
    playButton.disabled = false;
    document.getElementById('broadcast-label').textContent = 'Ready to play';
    playButton.addEventListener('click', async () => {
      const video = document.createElement(directUrl ? 'video' : 'iframe');
      video.className = 'broadcast-video';
      if (directUrl) {
        video.src = directUrl;
        video.controls = true;
        video.playsInline = true;
        video.setAttribute('aria-label', 'Webcast video');
      } else {
        video.src = `https://www.youtube-nocookie.com/embed/${placeholderId}?autoplay=1&rel=0`;
        video.title = 'Placeholder video';
        video.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        video.allowFullscreen = true;
      }
      cover.hidden = true;
      frame.prepend(video);
      if (directUrl) { try { await video.play(); } catch (_) { video.focus(); } }
    }, { once: true });
  } else {
    playButton.title = 'The broadcast is not available yet';
  }
  const fullscreenButton = document.getElementById('fullscreen-button');
  const fullscreenMessage = document.getElementById('fullscreen-message');
  frame.append(fullscreenButton, fullscreenMessage);
  fullscreenButton.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement === frame) await document.exitFullscreen();
      else if (frame.requestFullscreen) await frame.requestFullscreen();
      else throw new Error('Fullscreen unavailable');
      fullscreenMessage.textContent = '';
    } catch (_) {
      fullscreenMessage.textContent = 'Full screen is not available in this browser.';
    }
  });
  document.addEventListener('fullscreenchange', () => {
    const active = document.fullscreenElement === frame;
    fullscreenButton.setAttribute('aria-pressed', String(active));
    fullscreenButton.textContent = active ? '⛶  Exit full screen' : '⛶  Full screen';
  });
  apply();
})();
