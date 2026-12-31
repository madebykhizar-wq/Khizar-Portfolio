import { initAnalytics, track } from './analytics';
import { initMotion, initSmoothScroll, initCopyEmail, initImageFade } from './motion';
import { initMusic } from './music';

(window as unknown as { __mbkReady: boolean }).__mbkReady = true;
initAnalytics();
initSmoothScroll();
initImageFade();
initMotion();
initCopyEmail((email) => track('copy_email', { event_category: 'Lead Engagement', event_label: email }));
initMusic();
