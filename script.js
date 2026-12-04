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

const heroVideo = document.getElementById('hero-video');
if (heroVideo) {
  const playlist = ['assets/video/promo-1.mp4', 'assets/video/promo-2.mp4'];
  let current = 0;
  heroVideo.addEventListener('ended', () => {
    current = (current + 1) % playlist.length;
    heroVideo.src = playlist[current];
    heroVideo.play();
  });
}
