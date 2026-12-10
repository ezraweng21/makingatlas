// GitHub Pages serves a complete document for every Atlas route.
// Let the browser follow those links before Vinext tries to use its router.
document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
  if (!link || link.origin !== location.origin) return;
  if (link.pathname === '/makingatlas' || link.pathname.startsWith('/makingatlas/')) {
    event.stopPropagation();
  }
}, { capture: true });
