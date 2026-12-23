// Use the usable stage (excluding navigation) for both layout and the ASCII field.
window.homeLayout = function(width, height, dockHeight) {
  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
  const ease = value => {
    const t = clamp(value, 0, 1);
    return t*t*(3-2*t);
  };
  const compact = 1-ease((width-480)/540);
  const gap = clamp(height*.09, 48, 70);
  const title = Math.min(194, height*.32-103, 194-compact*88);
  const clearance = 85+39*ease((height-680)/210);
  const start = Math.round(Math.max(56+gap, Math.min(title+gap, height-dockHeight-173)));
  const previewScale = .94-.22*ease((width-520)/1060);
  const previewHeight = clamp(width*previewScale*.31, 156, 330);
  const wallStart = Math.min(height, Math.max(height-previewHeight, start+dockHeight+clearance));
  return {start, heading: Math.round(start-gap), previewScale, wallStart};
};
