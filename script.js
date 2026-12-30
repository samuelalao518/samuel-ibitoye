// Typing effect for the bio, after the last link button has faded in
const bioEl = document.getElementById('bio');
const bio = bioEl.textContent;

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  bioEl.textContent = '';
  const lastButton = document.querySelector('nav a:last-child');

  const type = () => {
    let i = 0;
    const timer = setInterval(() => {
      bioEl.textContent = bio.slice(0, ++i);
      if (i === bio.length) clearInterval(timer);
    }, 60);
  };

  // Wait until the styles have loaded, or there is no animation to wait for yet
  const start = () => Promise.all(lastButton.getAnimations().map(a => a.finished)).then(type, type);
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
}

// Share button: opens the share menu, or copies the link
document.getElementById('share').addEventListener('click', async () => {
  const status = document.getElementById('status');
  try {
    if (navigator.share) {
      await navigator.share({ title: document.title, url: location.href });
    } else {
      await navigator.clipboard.writeText(location.href);
      status.textContent = 'Link copied';
    }
  } catch (error) {
    if (error.name !== 'AbortError') status.textContent = 'Copy the link from your address bar';
  }
});
