import './story.css';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (tag, cls, html = '') => Object.assign(document.createElement(tag), { className: cls, innerHTML: html });
const main = document.querySelector('main');

// Two sides of the story
document.querySelector('#work').before(el('section', 'sec sides', `<h2>Front of house, back of house</h2><div class="flips">${[
  ['What you click', 'HTML, CSS, JavaScript'], ['What answers', 'Java, Spring Boot, REST, SOAP'], ['What carries it', 'IBM MQ, TIBCO, Apigee, CFT'], ['What remembers', 'SQL, PostgreSQL'], ['What runs at night', 'Python, Linux, Autosys'], ['What I am curious about', 'Retrieval and RAG']
].map(([a, b]) => `<button type="button"><span>${a}<small>flip me</small></span><span>${b}</span></button>`).join('')}</div>`));
document.querySelectorAll('.flips button').forEach(b => b.onclick = () => b.classList.toggle('turned'));

// Chapters, with scraps of code and trail drifting behind each
const story = { home: ['Prologue', '🎒'], about: ['Who is this?', '🪪'], sides: ['Two sides', '🪞'], work: ['The bugs', '🗂️'], lab: ['Break it', '⚡'], kit: ['The backpack', '🧰'], shell: ['Secret door', '💻'], jobs: ['The climb', '🚩'], scrap: ['The treks', '🏔️'], designs: ['The studio', '🎨'], events: ['The crowd', '🎟️'], moments: ['Loose pages', '📸'], contact: ['Your turn', '📮'] };
const scraps = ['GET /story 200', '<div>', 'git commit -m "fix"', 'SELECT * FROM trails', '{ retry: 3 }', 'npm run dev', '✦', '⛰'];
const sections = [...main.querySelectorAll(':scope > section')];
sections.forEach((s, i) => {
  const bg = el('div', 'scraps'); bg.setAttribute('aria-hidden', 'true');
  for (let j = 0; j < 10; j++) {
    const x = el('i', ''); x.textContent = scraps[(i + j) % scraps.length];
    x.style.cssText = `left:${j % 2 ? 84 + j % 4 * 3 : j % 4 * 3}%;top:${(j * 19 + i * 7) % 92}%;animation-delay:-${j}s`;
    bg.append(x);
  }
  s.prepend(bg);
});

// The travelling cube and the torn-page turn between chapters
const cube = el('div', 'cube', '<div>' + '<b></b>'.repeat(6) + '</div>');
const turn = el('div', 'page');
cube.setAttribute('aria-hidden', 'true'); turn.setAttribute('aria-hidden', 'true');
document.body.append(cube, turn);
let now = '', spin = 0;
const enter = s => {
  const [name, prop] = story[s.id] || story[s.classList[1]] || ['Next page', '✦'];
  if (name === now) return;
  const first = !now; now = name; spin++;
  const i = sections.indexOf(s);
  cube.querySelectorAll('b').forEach(f => f.textContent = prop);
  cube.style.left = i % 2 ? 'calc(100% - 86px)' : '18px';
  cube.style.top = `${22 + (i % 3) * 24}%`;
  cube.firstChild.style.transform = `rotateX(${spin * 360 - 18}deg) rotateY(${spin * 450}deg)`;
  if (calm) return;
  [...s.children].filter(x => !x.matches('.scraps, dialog')).forEach((x, j) => x.animate([{ opacity: 0, transform: 'perspective(900px) rotateX(-45deg) translateY(70px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: j * 90, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
  if (first) return;
  announce(prop, name, i);
};
// Chapter card: waits until scrolling settles, unfolds, holds, folds away
let timer, showing;
const announce = (prop, name, i) => {
  clearTimeout(timer); showing?.cancel();
  timer = setTimeout(() => {
    turn.innerHTML = `<small>Chapter ${i}</small>${prop} ${name}`;
    const open = { opacity: 1, transform: 'perspective(600px) rotateX(0deg)' };
    const shut = { opacity: 0, transform: 'perspective(600px) rotateX(-95deg)' };
    showing = turn.animate([shut, { ...open, offset: .18 }, { ...open, offset: .85 }, shut], { duration: 3000, easing: 'ease-in-out' });
  }, 300);
};
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && enter(e.target)), { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => io.observe(s));

// Everything card-like leans towards the pointer
if (!calm) {
  const sel = '.case,.passport,.book,.shell,.flips button,.trail li,#badges figure,#mosaic button,.kit button';
  addEventListener('pointermove', e => {
    const c = e.target.closest?.(sel); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.transform = `perspective(700px) rotateY(${((e.clientX - r.left) / r.width - .5) * 16}deg) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 16}deg) translateZ(12px)`;
  });
  addEventListener('pointerout', e => { const c = e.target.closest?.(sel); if (c && !c.contains(e.relatedTarget)) c.style.transform = ''; });
}

// Keep the "next chapter" button from skipping the two-sides chapter
const sides = document.querySelector('.sides'), prev = document.querySelector('#about .next');
sides.id = 'sides';
if (prev) { prev.href = '#sides'; prev.textContent = 'I work on both sides of the screen ↓'; }
