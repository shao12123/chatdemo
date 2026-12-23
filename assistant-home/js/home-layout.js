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
  // Only reserve space for the reflected crest where the first card row
  // would overlap it. Leave the desktop preview and scroll endpoint intact.
  const compact = 1-ease((width-1080)/150)*ease((height-720)/90);
  const previewTop = Math.max(height-previewHeight, start+dockHeight+clearance);
  const editorCenter = start + 41 + 120/2;
  // The heading and community link sit 48px above the card row.
  const headingSpace = 48;
  const crestBottom = Math.min(2*editorCenter, 2*editorCenter-start+104*width/664);
  const reserved = Math.min(height-64, crestBottom+headingSpace+4);
  const wallStart = previewTop + compact*Math.max(0, reserved-previewTop);
  return {start, heading: Math.round(heading), previewScale, wallStart, headingSpace, compact};
};
