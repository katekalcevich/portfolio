// "View larger" buttons open the image in a dialog. This is the only script on the site.
const dialog = document.querySelector('dialog.lightbox');
if (dialog) {
  const img = dialog.querySelector('img');
  const caption = dialog.querySelector('#lb-caption');
  document.querySelectorAll('[data-lightbox]').forEach((button) => {
    button.addEventListener('click', () => {
      img.src = button.dataset.lightbox;
      img.alt = button.dataset.alt || '';
      caption.textContent = button.dataset.caption || '';
      dialog.classList.toggle('is-tall', button.dataset.tall === '1');
      dialog.scrollTop = 0;
      dialog.showModal();
    });
  });
  dialog.querySelector('[data-lb-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
}

// On the homepage, pointing at (or tabbing to) a project in the list lights up its door on the building, and the other way round.
document.querySelectorAll('[data-door]').forEach((el) => {
  const n = el.dataset.door;
  const light = (on) => document.querySelectorAll(`[data-door="${n}"]`).forEach((x) => x.classList.toggle('is-active', on));
  el.addEventListener('mouseenter', () => light(true));
  el.addEventListener('mouseleave', () => light(false));
  el.addEventListener('focusin', () => light(true));
  el.addEventListener('focusout', () => light(false));
});

// Homepage building video: plays once and rests on its last frame. People who prefer reduced motion
// see the still first frame and the video does not play.
const video = document.getElementById('building-video');
if (video && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  video.play().catch(() => {});
}

// Contact email is assembled in the browser so the address never appears in the page source.
document.querySelectorAll('.email-link[data-e]').forEach((el) => {
  try {
    const addr = atob(el.dataset.e.split('').reverse().join(''));
    const a = document.createElement('a');
    a.href = 'mailto:' + addr;
    a.textContent = addr;
    el.replaceWith(a);
  } catch (e) { /* leave the readable fallback text */ }
});
