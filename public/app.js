import { daysUntil, stipendSplit, isEligible } from '/lib/gsoc.js';

const $ = (id) => document.getElementById(id);
const money = (n) => '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 });

// ---- Countdown ----
$('days').textContent = Math.max(0, daysUntil(new Date(2027, 2, 15)));

// ---- Stipend calculator ----
function renderStipend() {
  const total = Number($('total').value) || 0;
  const { midterm, final } = stipendSplit(total);
  $('amt-mid').textContent = money(midterm);
  $('amt-fin').textContent = money(final);
  $('bar-mid').style.width = total ? (midterm / total) * 100 + '%' : '0%';
  $('bar-fin').style.width = total ? (final / total) * 100 + '%' : '0%';
}
$('total').addEventListener('input', renderStipend);
renderStipend();

// ---- Eligibility ----
function renderVerdict() {
  const ok = isEligible(Number($('age').value), Number($('years').value));
  const el = $('verdict');
  el.textContent = ok ? 'You can join GSoC.' : 'Not eligible yet.';
  el.className = 'verdict ' + (ok ? 'yes' : 'no');
}
$('age').addEventListener('input', renderVerdict);
$('years').addEventListener('input', renderVerdict);
renderVerdict();

// ---- The wall (from the back end) ----
const COLORS = {
  javascript: '#f4e15a', typescript: '#58a6ff', python: '#6bd6d0', java: '#ff5934',
  go: '#6bd6d0', rust: '#ff9a62', c: '#8b949e', 'c++': '#c8a2ff', kotlin: '#c8a2ff', swift: '#ff9a62',
};
const initials = (name) =>
  name.replace(/\(.*?\)/g, '').split(/[\s_-]+/)
    .map((w) => (w.match(/\p{L}/u) || [''])[0].toUpperCase())
    .filter(Boolean).slice(0, 2).join('');

async function renderWall() {
  const res = await fetch('/api/participants');
  const { participants, errors } = await res.json();
  $('count').textContent = participants.length;
  $('empty').hidden = participants.length > 0;

  const box = $('errors');
  box.hidden = errors.length === 0;
  box.replaceChildren(...errors.map((e) => {
    const p = document.createElement('p');
    p.innerHTML = 'Could not read <code></code>: <span></span>';
    p.querySelector('code').textContent = e.file;
    p.querySelector('span').textContent = e.message;
    return p;
  }));

  $('wall').replaceChildren(...participants.map((p, i) => {
    const card = document.createElement('div');
    card.className = 'person';
    card.style.animationDelay = i * 60 + 'ms';
    const av = document.createElement('div');
    av.className = 'avatar';
    av.textContent = initials(p.name);
    av.style.background = COLORS[p.language.toLowerCase()] || '#0dff50';
    const info = document.createElement('div');
    const h = document.createElement('h3'); h.textContent = p.name;
    const c = document.createElement('p'); c.textContent = p.country || 'Somewhere on Earth';
    const l = document.createElement('p'); l.className = 'lang'; l.textContent = p.language || 'any language';
    info.append(h, c, l);
    card.append(av, info);
    return card;
  }));
}
renderWall();
