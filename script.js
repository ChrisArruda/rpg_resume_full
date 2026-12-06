import { data } from './data.js?v=20261206';

const $ = (s) => document.querySelector(s);
const el = (tag, text, cls) => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
};
function link(text, href, cls = 'btn btn--ghost') {
  const a = el('a', text, cls);
  a.href = href;
  return a;
}

for (const tool of data.inventory) $('#inventoryList').append(el('li', tool));
for (const item of data.quests) {
  const card = el('li', '', 'quest');
  card.append(el('h3', item.title), el('p', item.summary, 'quest__meta'));
  if (item.skills.length) card.append(el('p', 'Tools: ' + item.skills.join(', '), 'quest__meta'));
  card.append(link(item.label, item.href));
  $('#questList').append(card);
}
for (const job of data.guilds) {
  const card = el('li', '', 'guild');
  const content = el('div');
  content.append(el('h3', job.name), el('p', job.role, 'guild__role'));
  if (job.dates) content.append(el('p', job.dates, 'guild__role'));
  if (job.detail) content.append(el('p', job.detail));
  card.append(content);
  $('#guildList').append(card);
}
for (const skill of data.skillTree) {
  const item = el('li');
  item.append(el('strong', skill.name), el('span', skill.example));
  $('#skillTree').append(item);
}
for (const badge of data.badges) $('#badgesList').append(el('li', badge, 'badge'));

const copy = $('#copyEmail');
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      $('#copyStatus').textContent = 'Email copied.';
    } catch {
      $('#copyStatus').textContent = 'Could not copy. Use the Contact link instead.';
    }
  });
}

const navLinks = Array.from(document.querySelectorAll('.tab'));
const setCurrent = () => {
  const matching = navLinks.find((a) => a.hash === location.hash);
  for (const a of navLinks) {
    if (a === (matching || navLinks[0])) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  }
};
window.addEventListener('hashchange', setCurrent);
setCurrent();
// Native anchor navigation preserves deep links and browser history.
if (location.hash) {
  const target = document.getElementById(location.hash.slice(1));
  if (target) requestAnimationFrame(() => target.scrollIntoView());
}
document.addEventListener('keydown', (event) => {
  const { key, target } = event;
  if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey ||
      target?.closest?.('input, textarea, select, [contenteditable="true"]')) return;
  const index = navLinks.findIndex((a) => a.hasAttribute('aria-current'));
  let next = ['1','2','3','4','5'].indexOf(key);
  if (next < 0) {
    if (!target?.closest?.('nav[aria-label="Portfolio sections"]')) return;
    if (['ArrowRight', 'j', 'J'].includes(key)) next = (index + 1) % navLinks.length;
    if (['ArrowLeft', 'k', 'K'].includes(key)) next = (index - 1 + navLinks.length) % navLinks.length;
  }
  if (next < 0 || !navLinks[next]) return;
  event.preventDefault();
  navLinks[next].click();
  if (['1','2','3','4','5'].includes(key)) {
    document.getElementById(navLinks[next].hash.slice(1))?.focus({preventScroll: true});
  } else {
    navLinks[next].focus({preventScroll: true});
  }
});

