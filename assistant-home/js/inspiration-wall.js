(() => {
  const PREVIEW_COLUMNS = 4;
  const COLUMN_COUNT = PREVIEW_COLUMNS * 2;
  const ROW_COUNT = 16;

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function wrapCentered(value, period) {
    if (period <= 0) return value;
    let v = ((value % period) + period) % period;
    if (v >= period / 2) v -= period;
    return v;
  }

  function buildLayout(wallWidth) {
    const tileW = wallWidth * .23;
    const tileH = tileW * 9 / 16;
    const gap = Math.min(wallWidth * .02, Math.max(10, Math.round(tileW * 14 / 251)));
    const step = tileW + gap;
    const pitch = tileH + gap;
    const previewWidth = PREVIEW_COLUMNS * step - gap;
    const positions = [];

    // Stagger whole rows by half a column. Every slot keeps the same 16:9 size.
    for (let row = 0; row < ROW_COUNT; row++) {
      const r = row - ROW_COUNT / 2;
      const left = -previewWidth / 2 - (row % 2) * step / 2;
      for (let col = 0; col < COLUMN_COUNT; col++) {
        positions.push({
          itemIndex: row * PREVIEW_COLUMNS + Math.floor(row / 2) + col,
          x: left + col * step,
          stagger: row % 2,
          y: r * pitch - tileH / 2,
        });
      }
    }
    return { positions, tileW, tileH, previewWidth, step, pitch,
      periodX: COLUMN_COUNT * step, periodY: ROW_COUNT * pitch };
  }

  function createTile(item, layout) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tile";
    btn.setAttribute("aria-label", `${item.eyebrow} ${item.title}`);
    btn._layout = layout;

    btn.innerHTML = `
      <span class="card">
        <span class="face">
          <img src="${item.cover}" alt="" loading="lazy" decoding="async" />
          <span class="caption">
            <span class="eyebrow">${item.eyebrow}</span>
            <span class="title"></span>
          </span>
        </span>
        <span class="rim" aria-hidden="true"></span>
      </span>
    `;

    btn.querySelector(".title").textContent = item.title;
    return btn;
  }

  // Cache the aligned card faces at their natural size. Bend horizontal
  // scanlines together so gutters, artwork and rounded edges share one curve.
  function createRoller(wall, lens) {
    const source = document.createElement('canvas');
    const view = document.createElement('canvas');
    view.className = 'wall-roll';
    view.setAttribute('aria-hidden', 'true');
    const src = source.getContext('2d');
    const ctx = view.getContext('2d');
    wall.prepend(view);
    let dirty = true, active = false, boxes = [], projection;

    function cache(width, height, ratio) {
      source.width = view.width = Math.round(width * ratio);
      source.height = view.height = Math.round(height * ratio);
      src.setTransform(ratio, 0, 0, ratio, width * ratio / 2, 0);
      boxes = Array.from(lens.querySelectorAll('.tile:not([hidden])'));
      for (const tile of boxes) {
        const {x, y, width:w, height:h} = tile._box;
        const img = tile.querySelector('img');
        if (!img.naturalWidth) continue;
        const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
        const iw = img.naturalWidth * scale, ih = img.naturalHeight * scale;
        src.save();
        src.beginPath();
        src.roundRect(x, y, w, h, Math.min(w,h) * .12);
        src.clip();
        src.drawImage(img, x + (w-iw)/2, y + (h-ih)/2, iw, ih);
        src.strokeStyle = 'rgba(255,255,255,.22)';
        src.stroke();
        src.restore();
      }
      dirty = false;
    }

    function project(top, k, visible, width, height) {
      // The live DOM takes over at either end and throughout free panning.
      const bend = k * visible;
      if (bend < .002 || !src || !ctx) {
        if (active) {
          wall.classList.remove('rolling');
          view.width = source.width = 0;
          dirty = true;
          active = false;
        }
        return;
      }
      projection = [top,k,visible,width,height];
      const ratio = Math.min(2, devicePixelRatio);
      if (dirty || source.width !== Math.round(width*ratio) || source.height !== Math.round(height*ratio)) {
        cache(width,height,ratio);
      }
      const depth = Math.min(height, visible / (top + bend));
      function scaleAt(y) {
        const z = clamp(top*y / ((1-k*y)*visible), 0, 1);
        // A cylindrical arc tangent to the far edge, opening towards the viewer.
        const arc = (1 - Math.sqrt(1 - .96*z*z)) / .8;
        return (top + bend*arc) / (top + bend*z);
      }
      ctx.clearRect(0,0,view.width,view.height);
      const lines = Math.min(view.height, Math.ceil(depth*ratio)+1);
      for (let i=0; i<lines; i++) {
        const w = view.width * scaleAt((i+.5)/ratio);
        ctx.drawImage(source, 0,i,view.width,1, (view.width-w)/2,i,w,1);
      }
      // Scale the original buttons about the wall centre for hover and focus.
      for (const tile of boxes) {
        const box = tile._box;
        tile.style.setProperty('--roll-scale', scaleAt(Math.min(depth, box.y+box.height/2)));
      }
      wall.classList.add('rolling');
      active = true;
    }
    let pending = 0;
    lens.addEventListener('load', () => {
      dirty = true;
      if (active && !pending) pending = requestAnimationFrame(() => {
        pending = 0;
        if (active && dirty) project(...projection);
      });
    }, true);
    return {project, invalidate(){ dirty = true; }};
  }

  function initWall(root, items) {
    const wall = root.querySelector(".wall");
    const lens = root.querySelector(".lens");
    if (!wall || !lens || !items.length) return;

    let layout = buildLayout(wall.clientWidth || 1092);

    const frag = document.createDocumentFragment();
    const tiles = [];

    layout.positions.forEach(pos => {
      const tile = createTile(items[pos.itemIndex % items.length], pos);
      tiles.push(tile);
      frag.appendChild(tile);
    });
    lens.appendChild(frag);
    wall.style.setProperty("--w", `${layout.tileW}px`);
    // Keep row zero at the top throughout the entrance. Wrap outside the viewport.
    let wrapCenter, wallHeight;
    function alignRow() {
      wallHeight = wall.clientHeight;
      wrapCenter = (wallHeight - layout.tileH) / 2;
      const gutter = (wall.clientWidth - layout.previewWidth) / 2;
      wall.parentElement.style.setProperty("--template-gutter", gutter + "px");
      wall.style.setProperty("--row-height", layout.tileH + "px");
    }
    alignRow();

    let camX = 0;
    let camY = 0;
    let panWeight = 1;
    let vx = 0;
    let vy = 0;
    let dragging = false;
    let moved = false;
    let lastX = 0;
    let lastY = 0;
    let lastT = 0;
    let raf = 0;

    // Keep the first row with a visible pixel, even when it is less than
    // half exposed. Use the same one-pixel cutoff as placeTiles.
    function previewOffset() {
      const { step, pitch, tileH } = layout;
      const row = Math.floor((camY + tileH - 1) / pitch);
      const stagger = row % 2 ? .5 : 0;
      const column = Math.round(camX / step - stagger);
      return { x: (column + stagger) * step, y: row * pitch, stagger };
    }

    const roller = createRoller(wall, lens);
    const placeTiles = () => {
      roller.invalidate();
      wall.dispatchEvent(new Event("wall-pan"));
      const { periodX, periodY, tileW, tileH, previewWidth } = layout;
      const edge = previewWidth / 2;
      const snap = previewOffset();
      const offsetX = snap.x + (camX - snap.x) * panWeight;
      const offsetY = snap.y + (camY - snap.y) * panWeight;
      for (const tile of tiles) {
        const { x: bx, y: by } = tile._layout;
        // Align every preview row to the snapped first row. Only restore
        // the half-column stagger as the free-panning wall takes over.
        const align = (tile._layout.stagger / 2 - snap.stagger) * layout.step * (1 - panWeight);
        const x = wrapCentered(bx + offsetX + align + tileW / 2, periodX) - tileW / 2;
        const y = wrapCentered(by + offsetY - wrapCenter, periodY) + wrapCenter;
        // Each incoming card grows into the exposed part of its slot. Keep
        // the outer gutter fixed and the gap to its neighbour constant.
        const left = Math.max(-edge, x), top = Math.max(-tileH / 2, y);
        const spanX = Math.min(edge, x + tileW) - left;
        const spanY = Math.min(wallHeight - tileH / 2, y + tileH) - top;
        const hidden = spanX < 1 || spanY < 1;
        if (tile.hidden !== hidden) tile.hidden = hidden;
        if (hidden) continue;
        let width = Math.min(spanX, spanY * 2.35);
        let height = Math.min(spanY, spanX);
        let px = left + (spanX - width) / 2;
        let clip = "";
        if (panWeight > 0 && panWeight < 1 && y <= -tileH / 2 + .01) {
          // Slide the outgoing edge card behind the gutter at its original
          // size. The other edge fills the newly available fourth slot.
          const shift = offsetX - camX;
          const exitsLeft = shift < 0 && x < -edge;
          const exitsRight = shift > 0 && x + tileW > edge;
          if (exitsLeft || exitsRight) {
            const startSpan = spanX + Math.abs(shift);
            const startHeight = Math.min(tileH, spanY + camY - offsetY);
            width = Math.min(startSpan, startHeight * 2.35);
            height = Math.min(startHeight, startSpan);
            px = (exitsLeft ? -edge : edge - startSpan) + (startSpan - width) / 2 + shift;
            clip = 'inset(0px ' + Math.max(0, px + width - edge) + 'px 0px ' + Math.max(0, -edge - px) + 'px)';
          }
        }
        tile.style.clipPath = clip;
        const py = top + (spanY - height) / 2;
        tile._box = {x:px, y:py + tileH/2, width, height};
        tile.style.width = width.toFixed(2) + "px";
        tile.style.height = height.toFixed(2) + "px";
        // An absolute radius stays circular while an edge tile grows.
        tile.style.setProperty("--tile-radius", (Math.min(width, height) * .12).toFixed(2) + "px");
        tile.classList.toggle("partial", width < tileW - 1 || height < tileH - 1);
        tile.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0)`;
      }
    };

    const stopInertia = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const inertia = () => {
      vx *= 0.92;
      vy *= 0.92;
      if (Math.abs(vx) < 0.05 && Math.abs(vy) < 0.05) {
        raf = 0;
        return;
      }
      camX += vx;
      camY += vy;
      placeTiles();
      raf = requestAnimationFrame(inertia);
    };

    const onPointerDown = (e) => {
      if (!wall.classList.contains("expanded")) return;
      if (e.button !== 0 && e.pointerType === "mouse") return;
      stopInertia();
      dragging = true;
      moved = false;
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = performance.now();
      vx = 0;
      vy = 0;
      wall.classList.add("dragging");
      wall.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      if (!dragging) return;
      const now = performance.now();
      const dt = Math.max(now - lastT, 8);
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.hypot(dx, dy) > 2) moved = true;
      camX += dx;
      camY += dy;
      vx = clamp((dx / dt) * 16, -48, 48);
      vy = clamp((dy / dt) * 16, -48, 48);
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = now;
      placeTiles();
    };

    const onPointerUp = (e) => {
      if (!dragging) return;
      dragging = false;
      wall.classList.remove("dragging");
      if (e.type === "pointercancel") vx = vy = 0;
      try {
        wall.releasePointerCapture?.(e.pointerId);
      } catch (_) {
        /* ignore */
      }
      if (moved && (Math.abs(vx) > 0.4 || Math.abs(vy) > 0.4)) {
        raf = requestAnimationFrame(inertia);
      } else {
        vx = 0;
        vy = 0;
      }
    };

    wall.addEventListener("pointerdown", onPointerDown);
    wall.addEventListener("pointermove", onPointerMove);
    wall.addEventListener("pointerup", onPointerUp);
    wall.addEventListener("pointercancel", onPointerUp);
    wall.addEventListener("lostpointercapture", () => {
      dragging = false;
      wall.classList.remove("dragging");
    });

    wall.addEventListener(
      "click",
      (e) => {
        if (moved) {
          e.preventDefault();
          e.stopPropagation();
          moved = false;
        }
      },
      true
    );

    function pan(dx, dy) {
      stopInertia();
      camX -= dx;
      camY -= dy;
      placeTiles();
    }

    placeTiles();

    const relayout = () => {
      const previous = layout;
      layout = buildLayout(wall.clientWidth || layout.tileW / 0.23);
      camX *= layout.step / previous.step;
      camY *= layout.pitch / previous.pitch;
      alignRow();
      tiles.forEach((tile, index) => {
        const pos = layout.positions[index];
        if (!pos) return;
        tile._layout = pos;
      });
      wall.style.setProperty("--w", `${layout.tileW}px`);
      placeTiles();
    };

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(relayout);
      observer.observe(wall);
    }

    function sync(topShade) {
      // Align the visible top row while the top edge is still shaded.
      // No partial row should remain under the revealed section heading.
      const weight = topShade * topShade * (3 - 2 * topShade);
      if (weight === panWeight) return;
      panWeight = weight;
      if (weight < 1) {
        stopInertia();
        dragging = moved = false;
        wall.classList.remove("dragging");
        vx = vy = 0;
      }
      if (weight === 0) {
        const snap = previewOffset();
        camX = wrapCentered(snap.x, layout.periodX);
        camY = wrapCentered(snap.y, layout.periodY);
      }
      placeTiles();
    }
    return { sync, pan, project: roller.project };
  }

  window.KreaWall = { initWall };
})();
