// Keep the wall and the PPT picker on the same set of local templates.
window.inspirationTemplates = Array.from(document.querySelectorAll('#picker .home-card img'), image => ({
  title: image.alt,
  eyebrow: 'PPT 模板',
  cover: image.getAttribute('src')
}));
