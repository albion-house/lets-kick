(() => {
  "use strict";
  const pages = Array.from(document.querySelectorAll("[data-page]"));
  const nav = Array.from(document.querySelectorAll("[data-nav]"));
  const buttons = Array.from(document.querySelectorAll("[data-check]"));
  const valid = new Set(buttons.map(b => b.dataset.check));
  const key = "lets-kick-checkmarks-v1";
  const announcer = document.getElementById("announce");
  let saved = [];
  try { const value = JSON.parse(localStorage.getItem(key) || "[]"); if (Array.isArray(value)) saved = value; } catch {}
  const done = new Set(saved.filter(k => valid.has(k)));
  function refresh() {
    buttons.forEach(button => {
      const checked = done.has(button.dataset.check);
      button.setAttribute("aria-pressed", String(checked));
      if (button.classList.contains("btn")) button.textContent = checked ? "✓ Tried!" : "Mark tried";
    });
  }
  function persist() {
    try { localStorage.setItem(key, JSON.stringify([...done])); } catch {}
  }
  let first = true;
  function route() {
    const slug = location.hash.slice(1);
    const selected = pages.some(p => p.dataset.page === slug) ? slug : "start";
    for (const page of pages) page.hidden = page.dataset.page !== selected;
    for (const a of nav) {
      if (a.dataset.nav === selected) a.setAttribute("aria-current","page");
      else a.removeAttribute("aria-current");
    }
    window.scrollTo(0,0);
    if (!first) document.getElementById("main").focus({preventScroll:true});
    first = false;
  }
  buttons.forEach(button => button.addEventListener("click", () => {
    const id = button.dataset.check;
    if (done.has(id)) { done.delete(id); announcer.textContent = "Checkmark removed."; }
    else { done.add(id); announcer.textContent = "Nice! Marked tried."; }
    persist(); refresh();
  }));
  document.getElementById("reset").addEventListener("click", () => {
    done.clear(); persist(); refresh(); announcer.textContent = "All checkmarks cleared.";
  });
  window.addEventListener("hashchange", route);
  route(); refresh();
})();
