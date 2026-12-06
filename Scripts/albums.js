function mountPlayer(player, loading = 'lazy') {
  const card = player.querySelector('.embed-card');
  if (card.firstElementChild) return;
  const track = player.querySelector('a');
  const embed = new URL(track.href);
  embed.pathname = '/embed' + embed.pathname;
  embed.searchParams.set('theme', '0');

  const frame = document.createElement('iframe');
  frame.src = embed.href;
  frame.loading = loading;
  frame.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
  frame.title = `${track.textContent} by Alveric on Spotify`;
  frame.allowFullscreen = true;
  frame.className = 'motion-safe:opacity-0 motion-safe:transition-opacity motion-safe:duration-700';

  frame.addEventListener('load', () => {
    frame.classList.remove('motion-safe:opacity-0');
  }, { once: true });

  card.replaceChildren(frame);
}

mountPlayer(document.querySelector('[aria-labelledby="featured-title"] [data-player]'), 'eager');

const picker = document.querySelector('.track-picker');
const tracks = [...document.querySelectorAll('#album-1 [data-player]')];
const compact = matchMedia('(width < 1280px)');
let selectedTrack = tracks[0];

const buttons = tracks.map(track => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = track.querySelector('a').textContent;
  button.setAttribute('aria-controls', track.id);
  button.addEventListener('click', () => {
    selectedTrack = track;
    updateTracks();
  });
  picker.append(button);
  return button;
});

function updateTracks() {
  picker.hidden = !compact.matches;
  tracks.forEach((track, index) => {
    const selected = track === selectedTrack;
    buttons[index].setAttribute('aria-pressed', String(selected));
    track.hidden = compact.matches && !selected;
    if (track.hidden) track.querySelector('.embed-card').replaceChildren();
    else mountPlayer(track);
  });
}

compact.addEventListener('change', updateTracks);
updateTracks();
