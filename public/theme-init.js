(() => {
  try {
    const stored = window.localStorage.getItem('raykester-theme');
    if (stored === 'light' || stored === 'dark') {
      document.documentElement.setAttribute('data-theme', stored);
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) {
        meta.setAttribute('content', stored);
      }
    }
  } catch {
    // Storage access may be blocked; fall back cleanly to system color-scheme.
  }
})();
