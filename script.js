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
    font: ['modern', 'classic', 'mono']
  };
  const defaults = { theme: 'dark', accent: 'lime', size: 'normal', shape: 'square', density: 'comfortable', font: 'modern' };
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
  const cover = document.querySelector('.video-cover');
  const fullscreenButton = document.getElementById('fullscreen-button');
  const fullscreenMessage = document.getElementById('fullscreen-message');
  fullscreenButton.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement === cover) await document.exitFullscreen();
      else if (cover.requestFullscreen) await cover.requestFullscreen();
      else throw new Error('Fullscreen unavailable');
      fullscreenMessage.textContent = '';
    } catch (_) {
      fullscreenMessage.textContent = 'Full screen is not available in this browser.';
    }
  });
  document.addEventListener('fullscreenchange', () => {
    const active = document.fullscreenElement === cover;
    fullscreenButton.setAttribute('aria-pressed', String(active));
    fullscreenButton.textContent = active ? '⛶  Exit full screen' : '⛶  Full screen';
  });
  apply();
})();
