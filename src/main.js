const root = document.documentElement;
const preference = matchMedia('(prefers-color-scheme: dark)');
/** Apply the explicit platform mode, falling back to the OS preference. @returns {void} */
function syncTheme() {
  const mode = root.dataset.theme;
  root.style.colorScheme = mode === 'dark' || mode === 'light' ? mode : preference.matches ? 'dark' : 'light';
}
syncTheme();
preference.addEventListener('change', syncTheme);
new MutationObserver(syncTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
