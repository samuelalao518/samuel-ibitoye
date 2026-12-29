// Typing effect for the name
const nameEl = document.getElementById('name');
const fullName = nameEl.textContent;

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let i = 0;
  nameEl.textContent = '';
  const timer = setInterval(() => {
    nameEl.textContent = fullName.slice(0, ++i);
    if (i === fullName.length) clearInterval(timer);
  }, 80);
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
