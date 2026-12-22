(() => {
  const COLUMN_COUNT = 4;
  const ROW_COUNT = 32;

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
    const tileW = wallWidth * .234;
    const tileH = tileW * 9 / 16;
    const gap = Math.min(wallWidth * .016, Math.max(10, Math.round(tileW * 14 / 251)));
    const step = tileW + gap;
    const previewWidth = COLUMN_COUNT * step - gap;
    return {tileW, tileH, gap, step, previewWidth};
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

  // Project and focus the same texture so the cover, mask and caption share
  // one optical surface. The centre samples the original pixels directly.
  function createGlass(canvas) {
    const gl = canvas.getContext('webgl2', {alpha:true, antialias:false, depth:false});
    if (!gl) return null;
    const program = gl.createProgram();
    const vertex = `#version 300 es
      out vec2 uv;
      void main() {
        vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
        gl_Position = vec4(p*2.-1.,0.,1.);
        uv = vec2(p.x,1.-p.y);
      }`;
    const fragment = `#version 300 es
      precision highp float;
      in vec2 uv;
      out vec4 color;
      uniform sampler2D cards;
      uniform vec4 lens; // scale, screen offset, projected gutter, pixels per CSS pixel
      uniform sampler2D pitches;
      uniform vec2 grid; // flat column pitch and cover width, in UV space
      uniform float paper, engage;

      vec4 sampleGlass(vec2 p, vec2 radius, float lod) {
        vec2 a = radius * vec2(.85,.42), b = radius * vec2(-.42,.85);
        return .32*textureLod(cards,p,lod) + .17*(
          textureLod(cards,p+a,lod) + textureLod(cards,p-a,lod) +
          textureLod(cards,p+b,lod) + textureLod(cards,p-b,lod));
      }
      void main() {
        float v = clamp(2.*(lens.y + lens.x*uv.y)-1.,-1.,1.);
        vec4 steps = texelFetch(pitches,ivec2(0,int(uv.y*float(textureSize(pitches,0).y))),0);
        float x = uv.x - .5;
        vec2 p = vec2(-1.,uv.y);
        float scale = 1.;
        for (int i=0; i<4; ++i) {
          float column = float(i)-1.5;
          float w = steps[i]-lens.z;
          float dx = x-column*steps[i];
          if (abs(dx)<=.5*w) {
            scale = w/grid.y;
            p.x = .5+column*grid.x+dx/scale;
            break;
          }
        }
        if (p.x<0.) { color=vec4(0.); return; }
        float edge = engage * smoothstep(.32,1.,abs(v));
        if (edge < .001) {
          color = textureLod(cards,p,0.);
          return;
        }
        vec2 size = vec2(textureSize(cards,0));
        float strength = clamp(size.y/lens.w/850.,.55,1.);
        float blur = edge*edge*5.5*strength*lens.w/lens.x;
        vec2 pixel = 1./(size*vec2(scale,1.));
        float lod = log2(max(1.,blur*1.8));
        vec2 shift = pixel*vec2((uv.x-.5)*1.7,v)*edge*3.9*strength*lens.w/lens.x;
        vec4 r = sampleGlass(p+shift,pixel*blur,lod);
        vec4 g = sampleGlass(p,pixel*blur,lod);
        vec4 b = sampleGlass(p-shift,pixel*blur,lod);
        // Composite each channel over the theme background at the gaps.
        vec3 alpha = vec3(r.a,g.a,b.a);
        float opacity = max(max(r.a,g.a),b.a);
        color = vec4(vec3(r.r,g.g,b.b) + paper*(opacity-alpha), opacity);
      }`;
    for (const [type, code] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader,code);
      gl.compileShader(shader);
      gl.attachShader(program,shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    const lens = gl.getUniformLocation(program,'lens');
    const paper = gl.getUniformLocation(program,'paper');
    const engagement = gl.getUniformLocation(program,'engage');
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
    const grid = gl.getUniformLocation(program,'grid');
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
    gl.uniform1i(gl.getUniformLocation(program,'pitches'),1);
    return (source,upload,scale,offset,ratio,engage,steps,layout,gap,width) => {
      gl.activeTexture(gl.TEXTURE1);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,1,canvas.height,0,gl.RGBA,gl.FLOAT,steps);
      gl.activeTexture(gl.TEXTURE0);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
      gl.uniform2f(grid,layout.step/width,layout.tileW/width);
      if (upload) {
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);
        gl.generateMipmap(gl.TEXTURE_2D);
      }
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.uniform4f(lens,scale,offset,gap/width,ratio);
      gl.uniform1f(engagement,engage);
      gl.uniform1f(paper,document.documentElement.matches('.dark,.theme-dark') ? .025 : .98);
      gl.drawArrays(gl.TRIANGLES,0,3);
    };
  }

  // Each card has a single top and bottom pitch. Linear interpolation keeps
  // its sides straight, including while a column is between snap positions.
  function pitchAt(box, y) {
    const t = clamp((y-box.y)/box.height,0,1);
    return box.topStep + (box.bottomStep-box.topStep)*t;
  }

  // Round the projected trapezoid in screen coordinates. Offsetting the
  // two straight sides by the radius gives each circular arc's centre.
  function cardOutline(box, col, gap, centre) {
    const {topStep, bottomStep, height, y} = box;
    const radius = height * .12;
    const slope = (bottomStep-topStep)/height;
    const side = (index, sign) => {
      const m = index*slope;
      const normal = Math.hypot(1,m);
      const dx = sign*radius/normal;
      const top = centre + index*topStep + sign*gap/2;
      const bottom = centre + index*bottomStep + sign*gap/2;
      const dy = dx*m;
      const x1 = top + radius*(m + sign*normal);
      const x2 = bottom + radius*(-m + sign*normal);
      return {x1, x2, a:[x1-dx,y+radius+dy], b:[x2-dx,y+height-radius+dy]};
    };
    const left = side(col-2,1), right = side(col-1,-1);
    const arc = `A${radius} ${radius} 0 0 1 `;
    return `M${left.x1} ${y} H${right.x1} ${arc}${right.a} L${right.b} ${arc}${right.x2} ${y+height} H${left.x2} ${arc}${left.b} L${left.a} ${arc}${left.x1} ${y}Z`;
  }

  function createRoller(wall, lens) {
    const source = document.createElement('canvas');
    const surface = document.createElement('canvas');
    let glass = createGlass(surface);
    const view = glass ? surface : document.createElement('canvas');
    view.className = 'wall-roll';
    view.setAttribute('aria-hidden', 'true');
    const src = source.getContext('2d');
    const ctx = glass ? null : view.getContext('2d');
    wall.prepend(view);
    let dirty = true, active = false, boxes = [], projection, steps;
    let pointer = null, hovered = null, focused = null;
    function tileAt(x,y) {
      return boxes.find(tile => {
        const b = tile._box;
        if (y<b.y || y>=b.y+b.height) return false;
        return src.isPointInPath(b.outline, x+projection[2]/2, y);
      });
    }

    function pick() {
      if (wall.classList.contains('dragging')) return null;
      if (focused?.matches(':focus-visible')) return focused;
      if (!pointer) return null;
      const {left, top, width} = wall.getBoundingClientRect();
      const scale = projection[0];
      const y = (pointer.y - top) / scale;
      return tileAt((pointer.x-left-width/2)/scale,y);
    }
    function hover(event) {
      pointer = event.type === 'pointerleave' || event.pointerType === 'touch'
        ? null : {x:event.clientX,y:event.clientY};
      if (!active || hovered === pick()) return;
      dirty = true;
      project(...projection);
    }
    wall.addEventListener('pointermove',hover);
    wall.addEventListener('pointerleave',hover);
    function focus(event) {
      focused = event.type === 'focusin' ? event.target.closest('.tile') : null;
      if (active) project(...projection);
    }
    lens.addEventListener('focusin',focus);
    lens.addEventListener('focusout',focus);

    function cache(width, height, ratio) {
      if (source.width !== Math.round(width*ratio) || source.height !== Math.round(height*ratio)) {
        source.width = view.width = Math.round(width * ratio);
        source.height = view.height = Math.round(height * ratio);
      }
      src.resetTransform();
      src.clearRect(0,0,source.width,source.height);
      src.save();
      src.setTransform(ratio, 0, 0, ratio, width * ratio / 2, 0);
      for (const tile of boxes) {
        const {x, y, width:w, height:h} = tile._box;
        const img = tile.querySelector('img');
        if (!img.naturalWidth) continue;
        const scale = Math.max(w / img.naturalWidth, w * 9 / 16 / img.naturalHeight);
        const iw = img.naturalWidth * scale, ih = img.naturalHeight * scale * h / (w * 9 / 16);
        src.save();
        src.beginPath();
        src.rect(x, y, w, h);
        src.clip();
        src.drawImage(img, x + (w-iw)/2, y + (h-ih)/2, iw, ih);
        if (tile === hovered) {
          const shade = src.createLinearGradient(0,y+h*.34,0,y+h);
          shade.addColorStop(0,'transparent');
          shade.addColorStop(1,'rgba(0,0,0,.78)');
          src.fillStyle = shade;
          src.fillRect(x,y,w,h);
          const size = Math.min(h*.16,Math.max(14,w*.049));
          src.fillStyle = 'white';
          src.font = '500 '+size+'px system-ui';
          src.fillText(tile.querySelector('.title').textContent,x+w*.065,y+h*.88,w*.87);
        }
        src.restore();
      }
      src.restore();
      dirty = false;
    }

    function project(scale, wallY, width, height, waist, engage, layout, gap) {
      if (waist < .001 || !src || (!glass && !ctx)) {
        if (active) {
          wall.classList.remove('rolling');
          view.width = source.width = 0;
          dirty = true;
          active = false;
        }
        return;
      }
      projection = [scale,wallY,width,height,waist,engage,layout,gap];
      const ratio = Math.min(2, devicePixelRatio);
      const depth = clamp((height-wallY)/scale,0,height);
      if (dirty) {
        boxes = Array.from(lens.querySelectorAll('.tile:not([hidden])'));
        // Apply one common vector clip after projection, including the
        // hover masks and the non-WebGL fallback.
        const outline = boxes.map(tile => {
          const b = tile._box;
          const path = cardOutline(b,tile._layout.col,gap,width/2);
          b.outline = new Path2D(path);
          return path;
        }).join(' ');
        view.style.clipPath = `path("${outline}")`;
      }
      const lines = Math.round(height*ratio);
      if (!steps || steps.length !== lines*4) steps = new Float32Array(lines*4);
      steps.fill(0);
      for (const tile of boxes) {
        const b = tile._box;
        const first = Math.max(0,Math.ceil(b.y*ratio-.5));
        const end = Math.min(lines,Math.ceil((b.y+b.height)*ratio-.5));
        for (let i=first; i<end; i++) {
          steps[i*4+tile._layout.col] = pitchAt(b,(i+.5)/ratio)/width;
        }
      }
      const target = pick();
      const upload = dirty || target !== hovered || source.width !== Math.round(width*ratio) || source.height !== Math.round(height*ratio);
      if (upload) {
        hovered = target;
        cache(width,height,ratio);
      }
      if (glass) {
        glass(source,upload,scale,wallY/height,ratio,engage,steps,layout,gap,width);
      } else {
        ctx.clearRect(0,0,view.width,view.height);
        for (let i=0; i<Math.min(lines,Math.ceil(depth*ratio)); i++) {
          for (let col=0; col<COLUMN_COUNT; col++) {
            const step=steps[i*4+col]*width;
            if (!step) continue;
            const x=width/2+(col-1.5)*layout.step-layout.tileW/2;
            const left=width/2+(col-2)*step+gap/2;
            ctx.drawImage(source,x*ratio,i,layout.tileW*ratio,1,left*ratio,i,(step-gap)*ratio,1);
          }
        }
      }
      wall.classList.add('rolling');
      active = true;
    }
    if (glass) {
      view.addEventListener('webglcontextlost', e => {
        e.preventDefault();
        glass = null;
        active = false;
        wall.classList.remove('rolling');
      });
      view.addEventListener('webglcontextrestored', () => {
        glass = createGlass(view);
        dirty = true;
        if (projection) project(...projection);
      });
      new MutationObserver(() => {
        if (active) project(...projection);
      }).observe(document.documentElement,{attributeFilter:['class']});
    }
    let pending = 0;
    lens.addEventListener('load', () => {
      dirty = true;
      if (active && !pending) pending = requestAnimationFrame(() => {
        pending = 0;
        if (active && dirty) project(...projection);
      });
    }, true);
    return {project, tileAt, invalidate(){ dirty = true; }};
  }

  function initWall(root, items) {
    const wall = root.querySelector(".wall");
    const lens = root.querySelector(".lens");
    if (!wall || !lens || !items.length) return;

    let layout = buildLayout(wall.clientWidth || 1092);

    const frag = document.createDocumentFragment();
    const tiles = [];

    for (let row=0; row<ROW_COUNT; row++) {
      for (let col=0; col<COLUMN_COUNT; col++) {
        const index = (row + 1) * COLUMN_COUNT + Math.floor(row/2) + col;
        const tile = createTile(items[index % items.length], {row,col});
        tiles.push(tile);
        frag.appendChild(tile);
      }
    }
    lens.appendChild(frag);
    const roller = createRoller(wall, lens);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    // Offsets are in rows so layout changes never break row alignment.
    const offsets = Array(COLUMN_COUNT).fill(0);
    const snaps = new Map();
    let scrollRows = 0, drag = null, frame = 0, projection, pitch, tileHeight;
    let wallHeight, gap, rowStep;

    // During independent dragging, a card can straddle two neighbouring
    // rows. Constrain its straight edge at both ends of each shared span.
    function separateColumns(visible) {
      for (const tile of visible) {
        const col = tile._layout.col;
        if (drag?.col !== col && !snaps.has(col)) continue;
        const outer = col === 0 || col === 3;
        const box = tile._box;
        for (const other of visible) {
          if (other._layout.col !== (col ^ 1)) continue;
          const b = other._box;
          const start = Math.max(0,box.y,b.y);
          const end = Math.min(wallHeight,box.y+tileHeight,b.y+tileHeight);
          if (start >= end) continue;
          for (const y of [start,end]) {
            const delta = pitchAt(b,y)-pitchAt(box,y);
            if (outer ? delta<=0 : delta>=0) continue;
            const t = (y-box.y)/tileHeight;
            const amount = delta/((1-t)**2+t**2);
            box.topStep += amount*(1-t);
            box.bottomStep += amount*t;
          }
        }
      }
    }

    function placeTiles() {
      const {tileW, step, previewWidth} = layout;
      const period = ROW_COUNT * pitch;
      const visible = [];
      for (const tile of tiles) {
        const {row, col} = tile._layout;
        const y = wrapCentered((row + offsets[col] - scrollRows) * pitch - wallHeight/2, period) + wallHeight/2;
        const hidden = y + tileHeight <= .01 || y >= wallHeight;
        if (tile.hidden !== hidden) tile.hidden = hidden;
        if (hidden) continue;
        const x = col * step - previewWidth/2;
        const topStep = rowStep(y), bottomStep = rowStep(y+tileHeight);
        tile._box = {x, y, width:tileW, height:tileHeight, topStep, bottomStep};
        visible.push(tile);
      }
      if (drag || snaps.size) separateColumns(visible);
      for (const tile of visible) {
        const {col} = tile._layout;
        const {topStep,bottomStep,y} = tile._box;
        const middle = (topStep + bottomStep)/2;
        const left = (col-2)*middle + gap/2;
        tile.style.transform = `translate3d(${left}px,${y}px,0) scaleX(${(middle-gap)/tileW})`;
      }
      roller.invalidate();
      wall.dispatchEvent(new Event('wall-pan'));
    }

    function project(scale, wallY, width, height, waist, engage) {
      const centreScale = 1 - waist/scale;
      gap = layout.gap * centreScale;
      tileHeight = layout.tileH * centreScale;
      pitch = tileHeight + gap;
      wallHeight = height;
      projection = [scale,wallY,width,height,waist,engage,layout,gap];

      // Keep a flat zone wide enough for the entire centre card. Only the
      // rows beyond it open out, anchored to the fixed viewport centre.
      const flat = Math.min(.65,Math.max(.34,2*pitch*scale/height));
      rowStep = y => {
        const v = Math.abs(2*(wallY+scale*y)/height - 1);
        const z = clamp((v-flat)/(1-flat),0,1);
        const arc = z*z;
        return layout.step*(centreScale + (1-centreScale)*arc);
      };
      wall.style.setProperty('--row-height',tileHeight+'px');
      wall.style.setProperty('--tile-radius',tileHeight*.12+'px');
      placeTiles();
      roller.project(...projection);
      return scale*(COLUMN_COUNT*rowStep(0)-gap)/layout.previewWidth;
    }

    function draw(now) {
      frame = 0;
      for (const [col, snap] of snaps) {
        const t = clamp((now - snap.start) / 220, 0, 1);
        offsets[col] = snap.end + (snap.from - snap.end) * (1-t)**3;
        if (t === 1) snaps.delete(col);
      }
      placeTiles();
      roller.project(...projection);
      if (snaps.size) schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function finishDrag(event) {
      if (!drag || (event && event.pointerId !== drag.id)) return;
      const {col,id} = drag;
      drag = null;
      wall.classList.remove('dragging');
      if (wall.hasPointerCapture(id)) wall.releasePointerCapture(id);
      const from = offsets[col], end = Math.round(from);
      if (reduced.matches || from === end) offsets[col] = end;
      else snaps.set(col, {from, end, start: performance.now()});
      schedule();
    }

    wall.addEventListener('pointerdown', e => {
      if (!wall.classList.contains('expanded') || drag || !e.isPrimary || e.button !== 0) return;
      // Undo the screen-space bend before choosing the column. Keep the same
      // column even if the pointer crosses a gutter during the drag.
      const box = wall.getBoundingClientRect();
      const tile = roller.tileAt(e.clientX-box.left-box.width/2,e.clientY-box.top);
      if (!tile) return;
      const {col} = tile._layout;
      snaps.delete(col);
      drag = {col, id:e.pointerId, y:e.clientY, from:offsets[col]};
      wall.setPointerCapture(e.pointerId);
      wall.classList.add('dragging');
    });
    wall.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      offsets[drag.col] = drag.from + (e.clientY - drag.y)/pitch;
      schedule();
    });
    for (const type of ['pointerup','pointercancel','lostpointercapture']) {
      wall.addEventListener(type, finishDrag);
    }

    function scrollByPixels(dy) {
      const previous = scrollRows;
      scrollRows = Math.max(0, scrollRows + dy / pitch);
      if (scrollRows !== previous) schedule();
      return dy - (scrollRows - previous) * pitch;
    }

    function exit() {
      if (drag) finishDrag();
      // Keep the current covers on screen when returning from a long scroll.
      // Only the fractional part of a row needs to settle into the preview.
      const start = performance.now();
      snaps.clear();
      offsets.forEach((offset,col) => {
        const from = offset - scrollRows;
        const end = Math.round(from);
        offsets[col] = reduced.matches ? end : from;
        if (!reduced.matches) snaps.set(col, {from, end, start});
      });
      scrollRows = 0;
      schedule();
    }

    function relayout() {
      layout = buildLayout(wall.clientWidth);
      const gutter = (wall.clientWidth - layout.previewWidth)/2;
      wall.parentElement.style.setProperty('--template-gutter', gutter + 'px');
      wall.style.setProperty('--w', layout.tileW + 'px');
      if (projection) project(...projection);
    }
    relayout();
    new ResizeObserver(relayout).observe(wall);
    return {project, scrollByPixels, exit};
  }

  window.KreaWall = { initWall };
})();
