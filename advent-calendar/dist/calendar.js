const episodes = window.adventEpisodes;
const doors = document.querySelector('#doors');
const schedule = document.querySelector('#schedule');
const progress = document.querySelector('#progress');
const dialog = document.querySelector('#detail');
const content = document.querySelector('#content');
const accents = ['#f5cc89', '#d7adfa', '#9ce4cf', '#f2b1b9'];
const labels = { clip: 'Episode clip', infographic: 'Infographic', takeaway: 'Episode takeaway' };
const podcast = 'https://impactquantum.com/women';
const unlocking = day => Date.UTC(2026, 11, day, 14);
let selected = null;
let previousCount = -1;

function node(tag, value, className) {
  const element = document.createElement(tag);
  if (value) element.textContent = value;
  if (className) element.className = className;
  return element;
}
function link(text, href, className) {
  const anchor = node('a', text, className);
  anchor.href = href;
  return anchor;
}
function video(src, captions) {
  const player = node('video', '', 'feature');
  player.controls = true;
  player.preload = 'metadata';
  player.src = src;
  if (captions) {
    const track = node('track');
    Object.assign(track, { src: captions, kind: 'captions', srclang: 'en', label: 'English' });
    player.append(track);
  }
  return player;
}
function show(episode) {
  const {day, kind} = episode;
  const unlocked = Date.now() >= unlocking(day);
  const meta = node('p', unlocked ? `DECEMBER ${day} · ${labels[kind].toUpperCase()}` : `DECEMBER ${day}`, 'eyebrow');
  const heading = node('h2', unlocked ? episode.headline : `Door ${day} is still closed`);
  heading.id = 'detail-title';
  content.replaceChildren(meta, heading);
  if (!unlocked) {
    content.append(node('p', `Come back December ${day} at 9 a.m. Eastern.`, 'description'));
    return;
  }
  const guest = node('div', '', 'guest');
  const portrait = node('img');
  portrait.src = episode.portrait;
  portrait.alt = '';
  const identity = node('div');
  identity.append(node('strong', episode.name), node('p', `Season 1, Episode ${day}`));
  guest.append(portrait, identity);
  content.append(guest, node('p', episode.summary, 'description'));
  if (episode.video) content.append(video(episode.video));
  else if (episode.clip) content.append(link('Watch the clip on YouTube', episode.clip, 'clip-link'));
  if (episode.image) {
    const infographic = link('', episode.image);
    const image = node('img', '', 'feature');
    image.src = episode.image;
    image.alt = `Open full-size infographic for ${episode.name}`;
    infographic.append(image);
    content.append(infographic);
  }
  content.append(link(episode.episode ? 'Watch the full episode' : 'Explore the podcast', episode.episode || podcast, 'listen'));
  if (day === 24) {
    const bonus = node('section', '', 'bonus');
    bonus.append(node('h3', 'Christmas Eve bonus · Finding Your Place in Quantum'),
      video('media/finding-your-place.mp4', 'media/finding-your-place.vtt'));
    content.append(bonus);
  }
}
const tiles = episodes.map(episode => {
  const button = node('button', '', 'door');
  button.type = 'button';
  button.style.setProperty('--accent', accents[(episode.day - 1) % accents.length]);
  const star = node('span', '✦', 'spark');
  star.setAttribute('aria-hidden', 'true');
  const state = node('span', '', 'door-state');
  button.append(star, node('span', String(episode.day).padStart(2, '0'), 'number'), state);
  button.addEventListener('click', () => {
    selected = episode;
    show(episode);
    dialog.showModal();
  });
  doors.append(button);
  return {button, state};
});
function refresh() {
  const count = episodes.filter(({day}) => Date.now() >= unlocking(day)).length;
  if (count === previousCount) return;
  previousCount = count;
  tiles.forEach(({button, state}, index) => {
    const opened = index < count;
    button.dataset.state = opened ? 'open' : 'closed';
    state.textContent = opened ? 'Open' : 'Locked';
    button.setAttribute('aria-label', `December ${index + 1}, ${state.textContent}`);
  });
  progress.textContent = `${count} of 24 open`;
  schedule.textContent = count === 24 ? 'All 24 doors are open.' :
    `Next door opens December ${count + 1} at 9 a.m. Eastern.`;
  if (selected && selected.day === count) show(selected);
}
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  selected = null;
  content.replaceChildren();
});
refresh();
setInterval(refresh, 1000);
