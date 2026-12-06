document.querySelectorAll('[data-player]').forEach((player, index) => {
  const card = player.querySelector('.embed-card');
  const track = player.querySelector('a');
  const embed = new URL(track.href);
  embed.pathname = '/embed' + embed.pathname;
  embed.searchParams.set('theme', '0');

  const frame = document.createElement('iframe');
  frame.src = embed.href;
  frame.loading = index === 0 ? 'eager' : 'lazy';
  frame.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
  frame.title = `${track.textContent} by Alveric on Spotify`;
  frame.allowFullscreen = true;
  frame.className = 'motion-safe:opacity-0 motion-safe:transition-opacity motion-safe:duration-700';

  frame.addEventListener('load', () => {
    frame.classList.remove('motion-safe:opacity-0');
  }, { once: true });

  card.replaceChildren(frame);
});
