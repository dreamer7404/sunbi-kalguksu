document.getElementById('year').textContent = new Date().getFullYear();

const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('.video-thumb').forEach((thumb) => {
  const video = thumb.querySelector('video');
  const playButton = thumb.querySelector('.video-play');
  playButton.addEventListener('click', () => {
    thumb.classList.add('is-playing');
    video.controls = true;
    video.muted = false;
    video.play();
  });
});
