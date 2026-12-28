import './magic.css';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (tag, cls, html = '') => Object.assign(document.createElement(tag), { className: cls, innerHTML: html });
const hero = document.querySelector('.hero');

// 1. Boot screen: the portfolio answers a request
if (!still) {
  const boot = el('div', 'boot', '<pre><span>$ curl nupur.dev</span>\n<span>waking the services…</span>\n<span>climbing the last ridge…</span>\n<span>200 OK ✨</span></pre>');
  document.body.append(boot);
  const done = () => { boot.classList.add('open'); setTimeout(() => boot.remove(), 900); };
  boot.onclick = done; setTimeout(done, 1600);
}

// 2. Props floating around the hero
['☕', '🧭'].forEach((p, i) => {
  const s = el('span', 'prop', p); s.setAttribute('aria-hidden', 'true');
  s.style.cssText = `left:${i % 2 ? 76 + (i * 7) % 18 : 4 + (i * 5) % 17}%;top:${14 + (i * 23) % 68}%;animation-delay:-${i * .7}s`;
  hero.append(s);
});

// 3. Playable system: send a payment, break the gateway, watch idempotency
const lab = el('section', 'lab', `<h2>Break my system</h2><p>A toy simulation of the failures PayTrace explores. Send a payment, then knock the gateway over.</p>
<ol><li>📱<b>Client</b></li><li>🚪<b>Gateway</b></li><li>⚙️<b>Service</b></li><li>📬<b>Queue</b></li><li>🗄️<b>Database</b></li></ol>
<div><button data-a="send">Send payment</button><button data-a="again">Send the same one again</button><button data-a="break" aria-pressed="false">Break the gateway</button></div>
<output aria-live="polite">All services are waiting.</output>`);
document.querySelector('.work').after(lab);
const nodes = [...lab.querySelectorAll('li')], log = lab.querySelector('output');
const wait = ms => new Promise(r => setTimeout(r, still ? 0 : ms));
let down = false, busy = false, id = 0;
const say = t => log.textContent = t;
async function send(repeat) {
  if (busy) return; busy = true;
  if (!repeat || !id) id++;
  const duplicate = repeat && nodes[4].dataset.saved == id;
  nodes.forEach(n => n.classList.remove('on', 'fail'));
  for (let i = 0; i < nodes.length; i++) {
    nodes[i].classList.add('on'); say(`Payment #${id} reached the ${nodes[i].textContent.slice(2).trim().toLowerCase()}.`); await wait(380);
    if (i === 1 && down) {
      nodes[1].classList.add('fail');
      for (let t = 1; t <= 3; t++) { say(`Gateway timed out. Retry ${t} of 3…`); await wait(600 * t); }
      say(`Payment #${id} is parked safely. Fix the gateway, then send the same one again.`); busy = false; return;
    }
    if (i === 2 && duplicate) { say(`Idempotency key #${id} already seen. No double charge. 🛡️`); busy = false; return; }
  }
  nodes[4].dataset.saved = id; say(`Payment #${id} saved exactly once. ✨`); burst(innerWidth / 2, nodes[4].getBoundingClientRect().top, 40); busy = false;
}
lab.onclick = e => {
  const a = e.target.dataset.a; if (!a) return;
  if (a !== 'break') return send(a === 'again');
  down = !down; e.target.setAttribute('aria-pressed', down); e.target.textContent = down ? 'Fix the gateway' : 'Break the gateway';
  nodes[1].classList.toggle('fail', down); say(down ? 'The gateway is down. Try a payment.' : 'Gateway is healthy again.');
};

// 4. Trek meter: scrolling climbs the hill, the summit throws confetti
const trek = el('div', 'trek', '<span>🚩</span><i>🥾</i>'); trek.setAttribute('aria-hidden', 'true'); document.body.append(trek);
let summited = false;
addEventListener('scroll', () => {
  const p = Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
  trek.style.setProperty('--p', p);
  if (p > .98 && !summited) { summited = true; burst(innerWidth / 2, innerHeight / 3, 90); const t = el('div', 'toast', 'Summit reached 🏔️ Say hello!'); document.body.append(t); setTimeout(() => t.remove(), 3000); }
}, { passive: true });

// 5. Sparks, cursor dust and tilting posters
function burst(x, y, n, spread = 160) {
  if (still) return;
  for (let i = 0; i < n; i++) {
    const s = el('i', 'spark', Math.random() < .5 ? '✦' : '●');
    s.style.cssText = `left:${x}px;top:${y}px;color:hsl(${Math.random() * 360} 90% 65%)`;
    document.body.append(s);
    s.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${(Math.random() - .5) * spread * 2}px,${(Math.random() - .3) * spread}px) rotate(200deg)`, opacity: 0 }], { duration: 700 + Math.random() * 600, easing: 'ease-out' }).onfinish = () => s.remove();
  }
}
