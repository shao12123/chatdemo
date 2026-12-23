// Use the usable stage (excluding navigation) for both layout and the ASCII field.
window.homeLayout = function(width, height, dockHeight) {
  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
  const ease = value => {
    const t = clamp(value, 0, 1);
    return t*t*(3-2*t);
  };
  // Keep the editor anchored to the viewport when the sidebar moves above it.
  const viewportHeight = window.innerHeight;
  const stageTop = Math.max(0, viewportHeight-height);
  const gap = clamp(viewportHeight*.09, 48, 70);
  const title = clamp(viewportHeight*.32-103, 56, 194) - stageTop;
  const heading = Math.max(8, title);
  const start = Math.round(heading + gap);
  const previewScale = .94-.22*ease((width-520)/1060);
  // Horizontal resizing changes card scale only. Keep the resting row in
  // viewport coordinates even when the sidebar moves to the top.
  const compact = 1-ease((width-1080)/150)*ease((height-720)/90);
  const headingSpace = 48;
  const previewHeight = clamp(viewportHeight*.38-135, 80, 330);
  const wallStart = Math.max(height-previewHeight, start+dockHeight+headingSpace+8);
  return {start, heading: Math.round(heading), previewScale, wallStart, headingSpace, compact};
};
