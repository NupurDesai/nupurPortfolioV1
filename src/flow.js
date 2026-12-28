import './flow.css';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
// A hook for every section, and a teaser leading to the next one
const hooks = { about: 'Two minutes to know me', work: 'The bugs I chose to chase', kit: 'Tap to see what I carry', shell: 'There is a secret command in here', jobs: 'How an intern reached APS Automation', scrap: 'What I do when the laptop shuts', designs: 'You would not guess a backend developer made these', events: 'Where I go to learn', moments: 'The shots that fit nowhere else' };
const lab = document.querySelector('.lab');
if (lab) { lab.id = 'lab'; hooks.lab = 'Go on, try to charge someone twice'; }
const sections = [...document.querySelectorAll('main > section')].filter(s => hooks[s.id]);
sections.forEach((s, i) => {
  s.querySelector('h2').before(Object.assign(document.createElement('p'), { className: 'kicker', textContent: `${String(i + 1).padStart(2, '0')} / ${hooks[s.id]}` }));
  const next = sections[i + 1]?.id || 'contact';
  s.append(Object.assign(document.createElement('a'), { className: 'next', href: '#' + next, textContent: `${hooks[next] || 'Send me a postcard'} ↓` }));
});

// Rotating hook on the opening screen
const lines = ['I broke a payment system on purpose ⚡', 'Try my secret terminal command 🤫', 'See where my last trail went 🏔️'];
const targets = ['#lab', '#shell', '#scrap'];
const hook = Object.assign(document.createElement('a'), { className: 'hook', href: targets[0], textContent: lines[0] });
document.querySelector('.hero').append(hook);
let n = 0;
if (!calm) setInterval(() => {
  if (hook.matches(':hover, :focus')) return;
  n = (n + 1) % lines.length; hook.textContent = lines[n]; hook.href = targets[n];
  hook.animate([{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }], 400);
}, 3500);

// Content rises in as you reach it; a bar shows how far you are
if (!calm) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('shown'); io.unobserve(e.target); } }), { threshold: .1 });
  document.querySelectorAll('.passport, .case, .kit, .shell, .book, #pile, #badges, #mosaic').forEach(x => { x.classList.add('rise'); io.observe(x); });
}
const bar = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'progress' }));
addEventListener('scroll', () => bar.style.scale = `${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)} 1`, { passive: true });
