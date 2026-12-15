import { initAnalytics } from './analytics';

(window as unknown as { __mbkReady: boolean }).__mbkReady = true;
initAnalytics();

// ---- Reveal on scroll ----
const reveal = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (document.documentElement.classList.contains('k-motion') && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  reveal.forEach((el) => io.observe(el));
} else {
  reveal.forEach((el) => el.classList.add('is-in'));
}

// ---- Header: solid after scroll, hides on scroll down ----
const header = document.querySelector<HTMLElement>('[data-k-header]');
const toggle = document.querySelector<HTMLButtonElement>('[data-k-toggle]');
const menu = document.querySelector<HTMLElement>('[data-k-menu]');
let lastY = window.scrollY;
const onScroll = () => {
  const y = window.scrollY;
  header?.classList.toggle('is-scrolled', y > 24);
  const menuOpen = toggle?.getAttribute('aria-expanded') === 'true';
  header?.classList.toggle('is-hidden', !menuOpen && y > 400 && y > lastY);
  lastY = y;
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---- Mobile menu ----
const setMenu = (open: boolean) => {
  if (!toggle || !menu) return;
  toggle.setAttribute('aria-expanded', String(open));
  menu.hidden = !open;
  document.body.style.overflow = open ? 'hidden' : '';
  header?.classList.toggle('is-scrolled', open || window.scrollY > 24);
};
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu?.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
