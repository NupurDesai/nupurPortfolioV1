// PASTE YOUR LINKS BETWEEN THE QUOTES
const LINKS = [
  ['📌', 'Pinterest', ''],
  ['🛍️', 'SuperProfile shop', ''],
  ['🐙', 'GitHub', 'https://github.com/NupurDesai'],
  ['💼', 'LinkedIn', ''],
];

const section = document.querySelector('#contact');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.head.append(Object.assign(document.createElement('style'), { textContent: `
.mailbox{grid-column:1/-1;width:100%;text-align:center;margin:16px 0}
.envelope{font-size:4rem;background:none;border:0;cursor:pointer}
.pops{display:flex;flex-wrap:wrap;justify-content:center;gap:16px}
.pops a{display:grid;gap:6px;justify-items:center;width:140px;padding:18px 8px;background:#f5efe2;color:#14100e;border:3px dashed #ff7a59;border-radius:14px;font:800 .85rem Manrope;text-decoration:none;transition:rotate .2s,scale .2s}
.pops a b{font-size:2.2rem}
.pops a:hover,.pops a:focus-visible{rotate:-6deg;scale:1.1}
` }));

const box = Object.assign(document.createElement('div'), { className: 'mailbox', innerHTML: '<button type="button" class="envelope" aria-label="Shake out my links again">💌</button><div class="pops"></div>' });
for (const [icon, name, url] of LINKS) {
  const a = document.createElement('a');
  a.innerHTML = `<b>${icon}</b>${url ? name : name + ' (add link)'}`;
  if (url) Object.assign(a, { href: url, target: '_blank', rel: 'noreferrer' });
  box.lastChild.append(a);
}
section.append(box);

const envelope = box.firstChild, cards = [...box.lastChild.children];
function pop() {
  if (calm) return;
  envelope.animate([{ rotate: '0deg' }, { rotate: '-18deg' }, { rotate: '18deg' }, { rotate: '0deg', scale: 1.3 }, { scale: 1 }], 600);
  const from = envelope.getBoundingClientRect();
  cards.forEach((c, i) => {
    const to = c.getBoundingClientRect();
    c.animate([
      { translate: `${from.x - to.x}px ${from.y - to.y}px`, scale: .1, rotate: '-360deg', opacity: 0 },
      { translate: '0 -30px', scale: 1.15, rotate: '8deg', opacity: 1, offset: .7 },
      { translate: '0 0', scale: 1, rotate: '0deg' },
    ], { duration: 900, delay: 350 + i * 180, easing: 'ease-out', fill: 'backwards' });
  });
}
envelope.onclick = pop;
new IntersectionObserver(([e]) => e.isIntersecting && pop(), { threshold: .35 }).observe(box);
