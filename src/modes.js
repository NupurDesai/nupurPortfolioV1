// Mood switcher: each mode changes colours and what floats in the air
const MODES = [
  // name, icon, background 1, background 2, accent, particle
  ['Midnight', '🌌', '#0d1015', '#12171e', '#ff7a59', ''],
  ['Monsoon', '🌧️', '#08201f', '#0d2b29', '#5ee6c5', '╱'],
  ['Campfire', '🔥', '#1c0f0b', '#2a1610', '#ffb02e', '•'],
  ['Synthwave', '🕹️', '#170b2e', '#221043', '#ff4fd8', '✦'],
  ['Blueprint', '📐', '#0a2a5e', '#0e3470', '#8fe3ff', '+'],
];
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.head.append(Object.assign(document.createElement('style'), { textContent: `
html[data-mode] body,html[data-mode] header{background:var(--m1)}
html[data-mode]{--accent:var(--ma);--sun:var(--ma);--hot:var(--ma)}
html[data-mode] main>section.sec,html[data-mode] main>section.lab,html[data-mode] main>section.contact,html[data-mode] main>section.hero{background:var(--m1);color:#f3f4f6;transition:background .6s}
html[data-mode] main>section.sec:nth-of-type(odd){background:var(--m2)}
.modes{position:fixed;left:12px;bottom:12px;z-index:28;padding:10px 16px;border-radius:30px;border:2px solid var(--ma);background:var(--m1);color:#fff;font:800 .85rem Manrope;cursor:pointer}
.weather{position:fixed;inset:0;pointer-events:none;z-index:14;overflow:hidden}
.weather i{position:absolute;top:-5%;font-style:normal;color:var(--ma);opacity:.45;animation:fall linear infinite}
html[data-mode="Campfire"] .weather i{animation-direction:reverse}
@keyframes fall{to{transform:translate(-30px,110vh)}}
` }));
const button = Object.assign(document.createElement('button'), { type: 'button', className: 'modes' });
const weather = Object.assign(document.createElement('div'), { className: 'weather' });
weather.setAttribute('aria-hidden', 'true');
document.body.append(weather, button);

let n = 0;
try { n = Math.max(0, MODES.findIndex(m => m[0] === localStorage.getItem('mode'))); } catch {}
function apply() {
  const [name, icon, m1, m2, accent, bit] = MODES[n];
  root.dataset.mode = name;
  Object.entries({ '--m1': m1, '--m2': m2, '--ma': accent }).forEach(([k, v]) => root.style.setProperty(k, v));
  button.textContent = `${icon} ${name} · switch`;
  weather.replaceChildren();
  if (bit && !calm) for (let i = 0; i < 35; i++) {
    const p = Object.assign(document.createElement('i'), { textContent: bit });
    const s = name === 'Monsoon' ? 1 + Math.random() : 6 + Math.random() * 8;
    p.style.cssText = `left:${Math.random() * 100}%;animation-duration:${s}s;animation-delay:-${Math.random() * s}s`;
    weather.append(p);
  }
  try { localStorage.setItem('mode', name); } catch {}
}
button.onclick = () => { n = (n + 1) % MODES.length; apply(); };
apply();
