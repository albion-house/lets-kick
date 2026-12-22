(() => {
  "use strict";
  const pages = Array.from(document.querySelectorAll("[data-page]"));
  const aliases = {start: "map", tricks: "stall", together: "circle", challenges: "map"};
  let first = true;
  function route() {
    const slug = location.hash.slice(1);
    if (slug === "main") return;
    const candidate = aliases[slug] || slug;
    const selected = pages.some(p => p.dataset.page === candidate) ? candidate : "map";
    for (const page of pages) page.hidden = page.dataset.page !== selected;
    window.scrollTo({top: 0, behavior: "instant"});
    if (!first) document.getElementById("main").focus({preventScroll: true});
    first = false;
  }
  window.addEventListener("hashchange", route);
  route();
})();
