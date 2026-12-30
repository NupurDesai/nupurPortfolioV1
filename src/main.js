import './style.css';
import './magic.js';
import './designs.js';
import './guard.js';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Optional Formspree integration: set your endpoint here before deploying.
const FORMSPREE_URL='https://formspree.io/f/xppqkyeo';
const EMAIL='nupurdesai70@gmail.com'; // put your real email here
$('#form').addEventListener('submit',async e=>{
 e.preventDefault();const form=e.currentTarget,status=$('#status'),button=form.querySelector('button');
 if(!FORMSPREE_URL){const d=new FormData(form);location.href=`mailto:${EMAIL}?body=${encodeURIComponent(d.get('message')+'\n\n'+d.get('name'))}`;status.textContent='Opening your email app. Press send there to post it.';return;}
 button.disabled=true;status.textContent='Sending…';
 try{const response=await fetch(FORMSPREE_URL,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});if(!response.ok)throw new Error('Request failed');form.reset();form.classList.add('sent');setTimeout(()=>form.classList.remove('sent'),1600);status.textContent='Message sent — thank you.';}
 catch{status.textContent='Could not send right now. Please try again or email me directly.';}
 button.disabled=false;
});

// Pictures: each folder has its own section
const files = import.meta.glob('./{photos,postcards,treks,designs,events,others,samples}/*.{jpg,jpeg,png,webp,svg,JPG,JPEG,PNG}', { eager: true, query: '?url', import: 'default' });
const from = folder => Object.keys(files).filter(p => p.startsWith(`./${folder}/`)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).map(p => ({ src: files[p], path: p, name: p.split('/').pop().replace(/\.\w+$/, '').replace(/^\d+[-_ ]*/, '').replace(/[-_]+/g, ' ') }));
const img = x => Object.assign(new Image(), { src: x.src, alt: x.name, loading: 'lazy' });
const make = (tag, ...kids) => { const n = document.createElement(tag); n.append(...kids); return n; };
const zoomable = x => { const b = make('button', img(x)); b.type = 'button'; b.onclick = () => { $('#zoom img').src = x.src; $('#zoom img').alt = x.name; $('#zoom').showModal(); }; return b; };
const samples = from('samples');
const sample = k => samples.filter(x => x.path.includes('/' + k));
const own = from('photos');
$('#portrait').append(img(own.find(x => /\/me\./i.test(x.path)) || sample('me')[0]));

// Trek journal: three pictures a spread
let treks = [...from('treks'), ...from('postcards'), ...own.filter(x => !/\/me\./i.test(x.path))];
if (!treks.length) treks = sample('photo');
let spread = 0;
const spreads = Math.ceil(treks.length / 3);
const show = () => {
  const [first, ...rest] = treks.slice(spread * 3, spread * 3 + 3);
  $('.big').replaceChildren(zoomable(first), make('figcaption', first.name));
  $('#small').replaceChildren(...rest.map(zoomable));
  $('#page').textContent = `Page ${spread + 1} of ${spreads}`;
  $('.book').animate([{ opacity: .2, transform: 'perspective(900px) rotateY(-12deg)' }, { opacity: 1, transform: 'none' }], still ? 0 : 450);
};
$$('.turn button').forEach(b => b.onclick = () => { spread = (spread + Number(b.dataset.d) + spreads) % spreads; show(); });
show();

// Design desk: a pile you tap through
const designs = from('designs');
(designs.length ? designs : sample('card')).forEach((x, i) => {
  const card = make('button', img(x), make('span', x.name));
  card.type = 'button'; card.style.rotate = `${(i * 7) % 15 - 7}deg`;
  card.onclick = () => $('#pile').prepend(card);
  $('#pile').append(card);
});

// Tech events: hanging badges. Everything else: a mosaic
const events = from('events');
(events.length ? events : sample('photo').slice(0, 3)).forEach(x => $('#badges').append(make('figure', zoomable(x), make('figcaption', events.length ? x.name : 'Add your event photos'))));
const others = from('others');
(others.length ? others : sample('card')).forEach(x => $('#mosaic').append(zoomable(x)));

// Drag anything on the desk
let z = 1;
$$('.drag').forEach(d => {
  let sx, sy, x = 0, y = 0;
  d.onpointerdown = e => { if (e.target.closest('a') || e.pointerType === 'touch') return; e.preventDefault(); sx = e.clientX - x; sy = e.clientY - y; d.style.zIndex = ++z; d.setPointerCapture(e.pointerId); };
  d.onpointermove = e => { if (!d.hasPointerCapture(e.pointerId)) return; x = e.clientX - sx; y = e.clientY - sy; d.style.translate = `${x}px ${y}px`; };
});
const lines = '$ whoami\nnupur, backend developer\n$ uptime\nshipping since Aug 2024\n$ status\nready for challenging problems';
let c = still ? lines.length : 0;
const type = () => { $('#typer').textContent = lines.slice(0, c) + '▌'; if (c++ < lines.length) setTimeout(type, 45); };
type();
$$('.run').forEach(b => b.onclick = () => $$('.run').length && [...b.parentElement.querySelectorAll('li')].forEach((li, i) => { li.classList.remove('lit'); setTimeout(() => li.classList.add('lit'), still ? 0 : i * 450); }));
$$('.kit button').forEach(b => b.onclick = () => { $('#kitout').textContent = `${b.lastChild.textContent}: packed for ${b.dataset.g.toLowerCase()}.`; });
const replies = { help: 'about, skills, projects, trek, contact', about: 'I build backends, get systems talking and automate the boring bits.', skills: 'Java, Spring Boot, TIBCO, IBM MQ, Apigee, Python, SQL.', projects: 'PayTrace, health-check automation, TIBCO monitor, RAG assistant.', trek: '🏔️ Intern → Software engineer → APS Automation → next summit.', contact: 'Scroll to the bottom and post me a note.', 'sudo hire nupur': 'Permission granted. 🎉 Now use the contact form.' };
const runCmd = v => { const k = v.trim().toLowerCase(); if (!k) return; const p = document.createElement('p'); p.textContent = `$ ${k}\n${replies[k] || 'Command not found. Try help.'}`; $('#out').append(p); $('#out').scrollTop = 1e6; };
$('#cmd').onkeydown = e => { if (e.key === 'Enter') { runCmd(e.target.value); e.target.value = ''; } };
$$('.chips button').forEach(b => b.onclick = () => runCmd(b.textContent));
const seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: .4 });
$$('.trail li').forEach(l => seen.observe(l));
const links = $$('nav a');
const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && links.forEach(a => a.classList.toggle('here', a.hash === '#' + e.target.id))), { rootMargin: '-45% 0px -50% 0px' });
$$('main section').forEach(s => spy.observe(s));
import './flow.js';
import './story.js';
import './contact.js';
import './modes.js';
