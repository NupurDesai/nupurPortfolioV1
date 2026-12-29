// Design gallery: several cards visible, arrows, counter and a gentle auto-slide
const start = () => {
  const pile = document.querySelector('#pile');
  const cards = [...pile.children];
  if (!cards.length) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelector('#designs p:not(.kicker)').textContent = `${cards.length} designs, made by me in Canva. Slide to browse, click to enlarge.`;

  cards.forEach(card => {
    card.style.rotate = '';
    card.onclick = () => {
      const big = document.querySelector('#zoom img');
      big.src = card.querySelector('img').src;
      big.alt = card.querySelector('img').alt;
      document.querySelector('#zoom').showModal();
    };
  });

  const bar = Object.assign(document.createElement('div'), { className: 'slide-bar', innerHTML: '<button type="button" aria-label="Previous designs">←</button><span></span><button type="button" aria-label="Next designs">→</button>' });
  pile.after(bar);
  const [prev, count, next] = bar.children;
  const step = () => cards[0].offsetWidth + 18;
  const atEnd = () => pile.scrollLeft + pile.clientWidth >= pile.scrollWidth - 5;
  const move = d => {
    const left = d > 0 && atEnd() ? 0 : d < 0 && pile.scrollLeft < 5 ? pile.scrollWidth : pile.scrollLeft + d * step();
    pile.scrollTo({ left, behavior: calm ? 'auto' : 'smooth' });
  };
  const update = () => {
    const first = Math.round(pile.scrollLeft / step()) + 1;
    const last = Math.min(cards.length, first + Math.max(1, Math.round(pile.clientWidth / step())) - 1);
    count.textContent = `${first}–${atEnd() ? cards.length : last} of ${cards.length}`;
  };
  prev.onclick = () => move(-1);
  next.onclick = () => move(1);
  pile.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();

  // Slides by itself while on screen, and stops once the visitor takes over
  let visible = false, touched = false;
  new IntersectionObserver(([e]) => visible = e.isIntersecting, { threshold: .4 }).observe(pile);
  ['pointerdown', 'wheel', 'focusin'].forEach(t => [pile, bar].forEach(x => x.addEventListener(t, () => touched = true, { passive: true })));
  if (!calm) setInterval(() => { if (visible && !touched && !pile.matches(':hover')) move(1); }, 2800);

  document.head.append(Object.assign(document.createElement('style'), { textContent: `
#designs p:not(.kicker){text-align:center}
#designs #pile{display:flex;gap:18px;place-items:stretch;min-height:0;overflow-x:auto;scroll-snap-type:x mandatory;padding:14px 2px 20px;scrollbar-width:none}
#designs #pile button{flex:0 0 min(250px,72%);width:auto;translate:none;scroll-snap-align:start;padding:10px;border-radius:14px;box-shadow:0 10px 22px #0007;cursor:zoom-in;transition:translate .3s}
#designs #pile button:hover{translate:0 -8px}
#designs #pile img{width:100%;height:310px;object-fit:contain;border-radius:8px}
.slide-bar{display:flex;justify-content:center;align-items:center;gap:18px;font:800 .9rem Manrope}
.slide-bar button{width:48px;height:48px;border:0;border-radius:50%;background:var(--ma,#ff7a59);color:#101014;font-size:1.3rem;cursor:pointer}
` }));
};
// Wait for main.js to add the pictures first
setTimeout(start);
