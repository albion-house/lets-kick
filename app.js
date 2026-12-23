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

(() => {
  const reader = document.getElementById('reader');
  if (!reader || typeof reader.showModal !== 'function') return;
  const frame = reader.querySelector('.frame');
  const strip = frame.querySelector('img');
  const poses = reader.querySelector('.poses');
  const cue = reader.querySelector('.cue');
  const title = reader.querySelector('h2');
  const buttons = [];
  let step = 0;
  let directions;
  let start = null;

  function show(n) {
    step = (n + 3) % 3;
    strip.style.transform = 'translateX(' + (-step * 100 / 3) + '%)';
    buttons.forEach((button, index) => button.setAttribute('aria-pressed', String(index === step)));
    cue.textContent = directions[step].textContent;
    strip.alt = title.textContent + ' — ' + buttons[step].textContent;
  }

  for (let n = 0; n < 3; n++) {
    const button = document.createElement('button');
    button.type = 'button';
    button.addEventListener('click', () => show(n));
    buttons.push(button);
    poses.append(button);
  }
  reader.querySelector('.done').addEventListener('click', () => reader.close());
  reader.addEventListener('click', e => {
    if (e.target === reader) {
      const r = reader.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) reader.close();
    }
  });
  reader.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      show(step + (e.key === 'ArrowLeft' ? -1 : 1));
      buttons[step].focus();
    }
  });
  frame.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive: true});
  frame.addEventListener('touchend', e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(35, Math.abs(dy))) show(step + (dx < 0 ? 1 : -1));
    start = null;
  });

  document.querySelectorAll('figure a').forEach(link => {
    const lesson = link.closest('.lesson');
    const labels = lesson.querySelectorAll('figcaption span');
    if (labels.length !== 3) return;
    const img = link.querySelector('img');
    const name = lesson.querySelector('h2').textContent;
    function open(n) {
      title.textContent = name;
      directions = lesson.querySelectorAll('li');
      frame.classList.toggle('square', Number(img.getAttribute('width')) === 3 * Number(img.getAttribute('height')));
      strip.src = link.href;
      reader.querySelector('.whole').href = link.href;
      labels.forEach((label, i) => buttons[i].textContent = label.textContent);
      show(n);
      reader.showModal();
      reader.scrollTop = 0;
    }
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', e => {
      if (e.ctrlKey || e.shiftKey || e.metaKey || e.altKey) return;
      e.preventDefault();
      const r = link.getBoundingClientRect();
      open(e.detail ? Math.max(0, Math.min(2, Math.floor(3 * (e.clientX - r.left) / r.width))) : 0);
    });
    labels.forEach((label, i) => {
      const button = document.createElement('button');
      button.textContent = label.textContent;
      button.setAttribute('aria-label', name + ' — ' + label.textContent);
      button.setAttribute('aria-haspopup', 'dialog');
      button.addEventListener('click', () => open(i));
      label.replaceChildren(button);
    });
  });
})();
