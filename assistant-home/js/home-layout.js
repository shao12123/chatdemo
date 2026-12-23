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
  const clearance = 85+39*ease((height-680)/210);
  const start = Math.round(heading + gap);
  const previewScale = .94-.22*ease((width-520)/1060);
  const previewHeight = clamp(width*previewScale*.31, 156, 330);
  const wallStart = Math.max(height-previewHeight, start+dockHeight+clearance);
  return {start, heading: Math.round(heading), previewScale, wallStart};
};
