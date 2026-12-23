(() => {
  const legacyRoutes = new Map([
    ['start', 'map'], ['tricks', 'stall'], ['drop', 'stall'],
    ['trick-map', 'map'], ['challenges', 'map'], ['both', 'stall'],
    ['pop', 'pickup'], ['together', 'circle'], ['pass', 'circle'], ['serve', 'circle'],
  ]);

  function followLegacyRoute() {
    const target = legacyRoutes.get(location.hash.slice(1));
    if (target) document.getElementById(target).scrollIntoView();
  }

  window.addEventListener('hashchange', followLegacyRoute);
  window.addEventListener('load', followLegacyRoute, { once: true });
})();
