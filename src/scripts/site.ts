import { initAnalytics, track } from './analytics';
import { initMotion, initSmoothScroll, initCopyEmail, initImageFade } from './motion';
import { initMusic } from './music';

(window as unknown as { __mbkReady: boolean }).__mbkReady = true;
// Slow line: what the visitor can already see stays as it is, the rest gets its reveal back.
const html = document.documentElement;
if (html.classList.contains('js-late')) {
  document.querySelectorAll('[data-reveal], [data-rule]').forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) el.classList.add('is-in');
  });
  html.classList.remove('js-late');
}
initAnalytics();
initSmoothScroll();
initImageFade();
initMotion();
initCopyEmail((email) => track('copy_email', { event_category: 'Lead Engagement', event_label: email }));
initMusic();
