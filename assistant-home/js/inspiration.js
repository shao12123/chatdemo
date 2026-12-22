(() => {
  const home = document.querySelector('.home');
  const stage = home.querySelector('.home-stage');
  const dock = stage.querySelector('.home-composer-mount');
  const shell = dock.querySelector('.home-composer');
  const wall = stage.querySelector('.wall');
  const panel = shell.querySelector('.home-panel');
  let overlapping = false;
  const back = stage.querySelector('.home-return');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const templates = window.KreaWall.initWall(stage, window.inspirationTemplates);

  function ease(value) {
    const t = Math.min(1, Math.max(0, value));
    return t * t * (3 - 2 * t);
  }

  // Ease out of the flat homepage preview as soon as scrolling starts.
  // Once engaged, the lens stays fixed while the wall moves through it.
  function projectWall(rise, width, height, wallY, previewScale) {
    const unfold = Math.min(1, rise / .48);
    const engage = reduce.matches ? rise : unfold * (2 - unfold);
    const scale = previewScale + (1 - previewScale) * engage;
    // At the centre the projected scale is scale - waist. Keep this
    // equal to the resting card scale throughout the scroll.
    const waist = scale - previewScale;
    wall.style.transform = scale === 1 ? 'none' : `scale(${scale})`;
    const top = templates?.project(scale, wallY, width, height, waist, engage) ?? scale;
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
    const bottom = Math.max(0, h - shellHeight - 18);
    const start = Math.min(width < 720 ? 176 : 264, Math.max(80, h - dock.offsetHeight - 173));
    const previewScale = .94 - .22 * ease((width - 520) / 1060);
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
    // Give the wall immediate upward velocity and match native scrolling
    // at the end. The lens follows the same displacement in both directions.
    const wallY = wallStart*(1-p) + range*t*(1-t)*(t-.4*(1-t));
    stage.style.setProperty('--wall-y', wallY + 'px');
    // The first card row is anchored to the wall's top edge.
    const meetsInput = wallY <= dockY + inputBottom;
    if (meetsInput !== overlapping) {
      overlapping = meetsInput;
      home.dispatchEvent(new CustomEvent('cards-over-input', {detail: overlapping}));
    }
    // The 36px heading sits 12px above the wall. Fade only inside the top shade.
    const headingY = wallY - 48;
    stage.style.setProperty('--section-opacity', Math.min(1, Math.max(0, headingY / 64)));
    const topShade = Math.max(0, 1 - wallY / 112);
    stage.style.setProperty('--top-shade', topShade);
    stage.style.setProperty('--shade-height', Math.max(0, shellHeight - 6) + 'px');
    // Native page scrolling owns the gesture until the wall fills the viewport.
    if (!atEnd && wall.classList.contains('expanded')) templates?.exit();
    wall.classList.toggle('expanded', atEnd);
    projectWall(1 - wallY / wallStart, width, h, wallY, previewScale);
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
    if (e.shiftKey || !e.deltaY) return;
    const dy = e.deltaY * unit;
    const range = home.scrollHeight - home.clientHeight;
    if (!range) return;
    const remaining = Math.max(0, range - home.scrollTop);
    if (!wall.classList.contains('expanded')) {
      if (dy <= remaining) return;
      home.scrollTop = range;
      position();
    }
    e.preventDefault();
    // Once the incoming rows have passed, pass the rest of this gesture
    // through to the page, including the remainder of a fast trackpad fling.
    const overflow = templates.scrollByPixels(dy < 0 ? dy : Math.max(0,dy-remaining));
    if (overflow < 0) home.scrollTop += overflow;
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
