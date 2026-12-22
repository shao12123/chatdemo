(() => {
  const home = document.querySelector('.home');
  const stage = home.querySelector('.home-stage');
  const dock = stage.querySelector('.home-composer-mount');
  const shell = dock.querySelector('.home-composer');
  const wall = stage.querySelector('.wall');
  const panel = shell.querySelector('.home-panel');
  const pro = stage.querySelector('.home-pro');
  let overlapping = false;
  const back = stage.querySelector('.home-return');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const templates = window.KreaWall.initWall(stage, window.inspirationTemplates);

  function ease(value) {
    const t = Math.min(1, Math.max(0, value));
    return t * t * (3 - 2 * t);
  }

  // The lower edge of the curved grid reaches full width
  // first. Both widths are functions of scroll position, including on return.
  function projectWall(t, width, height, wallY, previewScale) {
    const spread = ease(t / .48);
    const catchUp = reduce.matches ? spread : ease((t - .26) / .74);
    const top = previewScale + (1 - previewScale) * catchUp;
    const bottom = previewScale + (1 - previewScale) * spread;
    const visible = Math.max(1, height - wallY);
    // For a source point y, screen y = top*y/(1-k*y). Solve for k so
    // that the scale at the viewport bottom is exactly the requested width.
    const k = Math.min((bottom - top) / visible, .88 / height);
    wall.style.transform = top === 1 ? 'none' :
      `matrix3d(${top},0,0,0, 0,${top},0,${-k}, 0,0,1,0, 0,0,0,1)`;
    templates?.project(top, k, visible, width, height);
    // Keep heading typography upright and aligned with the projected corners.
    stage.style.setProperty('--preview-inset', (width * (1 - top) / 2) + 'px');
    stage.style.setProperty('--preview-scale', top);
  }

  let previousRange = 0;
  let progress = 0;
  function position() {
    const h = stage.clientHeight;
    const range = home.scrollHeight - home.clientHeight;
    if (previousRange && range !== previousRange) home.scrollTop = progress * range;
    previousRange = range;
    const atEnd = range > 0 && home.scrollTop >= range - 1;
    const t = atEnd ? 1 : Math.max(0, home.scrollTop / Math.max(1, range));
    progress = t;
    const p = ease(t);
    const width = stage.clientWidth;
    // Measure the compact editor before anchoring the glass and bottom shade.
    stage.style.setProperty('--progress', p);
    const shellHeight = shell.offsetHeight;
    const inputBottom = panel.getBoundingClientRect().bottom - dock.getBoundingClientRect().top;
    const proBottom = pro.offsetTop + pro.offsetHeight;
    const bottom = Math.max(0, h - shellHeight - 18);
    const start = Math.min(width < 720 ? 176 : 264, Math.max(80, h - dock.offsetHeight - 173));
    const previewScale = .92 - .28 * ease((width - 520) / 1060);
    const clearance = 85 + 39 * ease((h - 680) / 210);
    const previewHeight = Math.min(330, Math.max(156, width * previewScale * .31));
    const wallStart = Math.min(h, Math.max(h - previewHeight, start + dock.offsetHeight + clearance));
    stage.classList.toggle('over-templates', p > 0);
    home.parentElement.style.setProperty('--scene-opacity', Math.max(0, 1 - p * 1.35));
    stage.style.setProperty('--shell-height', shellHeight + 'px');
    stage.style.setProperty('--suggest-opacity', Math.max(0, 1 - p * 4));
    stage.classList.toggle('hide-suggestions', p >= .25);
    // Only the editor moves down. Keep its resting center for the background.
    if (t === 0 || !stage.style.getPropertyValue('--scene-center-y')) {
      stage.style.setProperty('--scene-center-y', (start + shellHeight / 2) + 'px');
    }
    stage.style.setProperty('--heading-y', (start - 70) + 'px');
    const dockY = start + (bottom - start) * p;
    stage.style.setProperty('--dock-y', dockY + 'px');
    // Match the wall's ending speed to one pixel per pixel of scroll.
    // Keep the original easing for the composer and background.
    const wallY = wallStart * (1 - p) + range * t * t * (1 - t);
    stage.style.setProperty('--wall-y', wallY + 'px');
    // The first card row is anchored to the wall's top edge.
    const meetsInput = wallY <= dockY + inputBottom;
    if (meetsInput !== overlapping) {
      overlapping = meetsInput;
      home.dispatchEvent(new CustomEvent('cards-over-input', {detail: overlapping}));
    }
    pro.classList.toggle('covered', wallY <= proBottom);
    // The 36px heading sits 12px above the wall. Fade only inside the top shade.
    const headingY = wallY - 48;
    stage.style.setProperty('--section-opacity', Math.min(1, Math.max(0, headingY / 64)));
    const topShade = Math.max(0, 1 - wallY / 112);
    stage.style.setProperty('--top-shade', topShade);
    stage.style.setProperty('--shade-height', Math.max(0, shellHeight - 6) + 'px');
    // Native page scrolling owns the gesture until the wall fills the viewport.
    templates?.sync(topShade);
    projectWall(t, width, h, wallY, previewScale);
    wall.classList.toggle('expanded', atEnd);
    back.hidden = !atEnd;
  }
  // Listen on the scroller so a gesture starting above the cards keeps
  // its target even after the wall has moved underneath the pointer.
  home.addEventListener('wheel', e => {
    if (!templates || e.defaultPrevented || e.ctrlKey || e.metaKey) return;
    // Respect a scrollable editor, but allow an empty composer to pass
    // the same gesture through when it moves underneath the pointer.
    if (e.composedPath().some(node =>
      node.matches?.('textarea, [contenteditable]') &&
      node.scrollHeight > node.clientHeight && node.scrollTop + node.clientHeight < node.scrollHeight
    )) return;
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? home.clientHeight : 1;
    const horizontal = e.shiftKey && !e.deltaX;
    const dx = (horizontal ? e.deltaY : e.deltaX) * unit;
    const dy = horizontal ? 0 : e.deltaY * unit;
    if (-dy > Math.abs(dx)) return;
    const range = home.scrollHeight - home.clientHeight;
    const remaining = Math.max(0, range - home.scrollTop);
    if (remaining > 0 && dy <= remaining) return;
    if (!range) return;
    e.preventDefault();
    if (remaining > 0 || !wall.classList.contains('expanded')) {
      home.scrollTop = range;
      position();
    }
    templates.pan(dx, dy - remaining);
  }, {passive: false});

  function goHome() {
    home.scrollTo({top: 0, behavior: reduce.matches ? 'instant' : 'smooth'});
  }
  back.addEventListener('click', goHome);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !back.hidden && !e.defaultPrevented &&
        !document.querySelector('.home-dialog:not([hidden])') &&
        !e.target.closest('textarea, input, [contenteditable]')) goHome();
  });
  home.addEventListener('scroll', position, {passive: true});
  reduce.addEventListener('change', position);
  const observer = new ResizeObserver(position);
  observer.observe(stage);
  observer.observe(dock);
  position();
})();
