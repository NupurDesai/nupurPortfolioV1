// PASTE YOUR LINKS BETWEEN THE QUOTES
const LINKS = [
  ['📌', 'Pinterest', 'https://pin.it/7hwcd00jL'],
  ['🛍️', 'Shop my designs', 'https://superprofile.bio/doodleberii'],
  ['🐙', 'GitHub', 'https://github.com/NupurDesai'],
  ['💼', 'LinkedIn', 'https://www.linkedin.com/in/nupur-desai70'],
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

// ---- Contact page layout ----
const hello = section.querySelector('h2').parentElement;
const form = section.querySelector('#form');
hello.classList.add('hello');
hello.querySelector('h2').textContent = 'Let’s talk';
hello.querySelector('h2').after(Object.assign(document.createElement('p'), { className: 'lead', textContent: 'A backend puzzle, a trek tip or just a hello. My mailbox is open.' }));
hello.append(box);
const seal = section.querySelector('.seal');
if (seal) form.append(seal);
new IntersectionObserver(([e]) => document.body.classList.toggle('at-contact', e.isIntersecting), { threshold: .3 }).observe(section);

document.head.append(Object.assign(document.createElement('style'), { textContent: `
body.at-contact .cube{opacity:0}
main > section#contact{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;min-height:100svh;padding:90px max(6vw,calc(50vw - 520px)) 80px}
#contact .hello h2{text-align:left;margin:0;font-size:clamp(3rem,7vw,5.5rem);line-height:1;color:var(--ma,#ff7a59)}
#contact .lead{font:600 1.6rem var(--hand);margin:12px 0 22px;color:#eef0f3}
#contact .email{display:inline-block;padding:12px 26px;border-radius:30px;background:var(--ma,#ff7a59);color:#101014;text-decoration:none}
#contact .mailbox{text-align:left;margin-top:28px}
#contact .envelope{font-size:2.6rem;padding:0;margin-bottom:12px}
#contact .pops{display:grid;grid-template-columns:1fr 1fr;gap:12px;justify-content:start}
#contact .pops a{width:auto;display:flex;align-items:center;gap:12px;padding:14px;background:#ffffff0d;color:#f4f5f7;border:1px solid #ffffff26;border-radius:14px}
#contact .pops a b{font-size:1.6rem}
#contact .pops a:hover{border-color:var(--ma,#ff7a59);rotate:-2deg;scale:1.03}
main > section#contact form#form{position:relative;width:100%;margin:0;rotate:0deg;display:grid;gap:18px;padding:100px 32px 28px;background:var(--m2,#161b22);color:#f4f5f7;border:1px solid #ffffff22;border-radius:22px;box-shadow:0 24px 60px #0008}
#contact form::before{content:'';position:absolute;inset:0 0 auto;height:8px;border-radius:22px 22px 0 0;background:repeating-linear-gradient(135deg,var(--ma,#ff7a59) 0 16px,transparent 16px 26px,#f4f5f7 26px 42px,transparent 42px 52px)}
#contact form::after{content:'A postcard to Nupur';position:absolute;left:32px;top:40px;font:600 1.8rem var(--hand)}
#contact .stamp{display:none}
#contact label{color:#cfd3da;font-weight:600}
#contact input,#contact textarea{width:100%;margin-top:6px;padding:12px 14px;background:#ffffff0d;color:#fff;border:1px solid #ffffff26;border-radius:10px}
#contact input:focus,#contact textarea:focus{outline:2px solid var(--ma,#ff7a59)}
#contact .trap{display:none}
#contact form .button{background:var(--ma,#ff7a59);color:#101014;padding:14px}
main > section#contact form#form svg.seal{position:absolute;top:18px;right:22px;left:auto;width:76px;height:76px;margin:0}
@media(max-width:800px){main > section#contact{grid-template-columns:1fr;min-height:0}#contact form::after{font-size:1.4rem}}
` }));

// ---- Readable signature in place of the round stamp ----
seal?.remove();
form.append(Object.assign(document.createElement('div'), { className: 'sign', innerHTML: '<small>Designed by</small><span>Nupur Desai</span><svg viewBox="0 0 200 20" aria-hidden="true"><path d="M4 14C50 4 90 18 130 9s48-2 66-6"/></svg>' }));
document.head.append(Object.assign(document.createElement('style'), { textContent: `
#contact .sign{justify-self:end;display:grid;justify-items:end;rotate:-3deg;margin:-12px 0 -8px}
#contact .sign small{font:600 .6rem Manrope;letter-spacing:.16em;text-transform:uppercase;color:#cfd3da}
#contact .sign span{font:600 2rem/1 var(--hand);color:var(--ma,#ff7a59)}
#contact .sign svg{width:135px;height:13px;fill:none;stroke:var(--ma,#ff7a59);stroke-width:2.5;stroke-linecap:round}
` }));