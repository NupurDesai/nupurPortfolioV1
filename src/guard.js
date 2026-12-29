// Discourages casual saving of pictures: no right-click save, drag or long-press
for (const type of ['contextmenu', 'dragstart']) {
  document.addEventListener(type, e => { if (e.target.closest('img, .flip, #zoom')) e.preventDefault(); });
}
document.head.append(Object.assign(document.createElement('style'), { textContent: 'img{-webkit-user-drag:none;-webkit-touch-callout:none;user-select:none}' }));
