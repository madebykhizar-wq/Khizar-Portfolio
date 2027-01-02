/**
 * Consent-aware GA4. Behaviour preserved from the previous site:
 * - same measurement ID, storage key and cookie name, so existing
 *   visitors keep their choice
 * - nothing from Google loads until the visitor accepts
 * - event names: generate_lead, contact_whatsapp_click,
 *   contact_email_click, copy_email, portfolio_behance_click
 */
const GA_ID = 'G-Z4F0DLWNJM';
const STORAGE_KEY = 'mbk-cookie-consent-v1';
const COOKIE = 'mbk_cookie_consent';

type Choice = 'accepted' | 'rejected' | null;

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    analyticsLoaded?: boolean;
    trackAnalyticsEvent?: (name: string, params?: Record<string, unknown>) => void;
    [key: `ga-disable-${string}`]: boolean;
  }
}

function readChoice(): Choice {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === 'accepted' || v === 'rejected') return v;
  } catch {}
  const m = document.cookie.match(new RegExp('(?:^|;\\s*)' + COOKIE + '=([^;]+)'));
  return m && (m[1] === 'accepted' || m[1] === 'rejected') ? (m[1] as Choice) : null;
}

function saveChoice(choice: Exclude<Choice, null>) {
  try { localStorage.setItem(STORAGE_KEY, choice); } catch {}
  document.cookie = `${COOKIE}=${choice};path=/;max-age=${365 * 24 * 3600};SameSite=Lax`;
}

function loadAnalytics() {
  window[`ga-disable-${GA_ID}`] = false;
  if (window.analyticsLoaded) {
    window.gtag?.('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  window.analyticsLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

export function track(name: string, params: Record<string, unknown> = {}) {
  try {
    if (typeof window.gtag === 'function' && window.analyticsLoaded) {
      window.gtag('event', name, { page_location: location.href, page_title: document.title, ...params });
    }
  } catch {}
}

export function initAnalytics() {
  window.trackAnalyticsEvent = track;
  const banner = document.querySelector<HTMLElement>('[data-consent]');
  const show = (focus = false) => {
    if (!banner) return;
    banner.hidden = false;
    if (focus) banner.querySelector<HTMLElement>('[data-consent-accept]')?.focus({ preventScroll: true });
  };
  const hide = () => banner && (banner.hidden = true);

  const choice = readChoice();
  if (choice === 'accepted') loadAnalytics();
  else if (choice === null) {
    // After the opening animation and the first scroll, so the card never covers
    // the first screen. Nothing is measured before a choice is made.
    const ask = () => {
      if (scrollY < innerHeight * 0.35 && document.documentElement.scrollHeight > innerHeight * 1.4) return;
      removeEventListener('scroll', ask);
      if (readChoice() === null) show();
    };
    const later = () => setTimeout(() => { addEventListener('scroll', ask, { passive: true }); ask(); }, 900);
    if (document.documentElement.classList.contains('pl-on')) addEventListener('mbk:intro-done', later, { once: true });
    else later();
  }

  banner?.querySelector('[data-consent-accept]')?.addEventListener('click', () => {
    saveChoice('accepted');
    hide();
    loadAnalytics();
  });
  banner?.querySelector('[data-consent-reject]')?.addEventListener('click', () => {
    saveChoice('rejected');
    window[`ga-disable-${GA_ID}`] = true;
    window.gtag?.('consent', 'update', { analytics_storage: 'denied' });
    hide();
  });

  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    if (t.closest('[data-cookie-settings]')) {
      e.preventDefault();
      show(true);
      return;
    }
    const a = t.closest<HTMLAnchorElement>('a[href]');
    if (a) {
      const href = a.getAttribute('href') || '';
      if (/wa\.me|wa\.link|whatsapp\.com/.test(href)) {
        track('contact_whatsapp_click', { event_category: 'Lead Engagement', event_label: 'WhatsApp' });
      } else if (href.startsWith('mailto:')) {
        track('contact_email_click', { event_category: 'Lead Engagement', event_label: href });
      } else if (href.includes('behance.net')) {
        track('portfolio_behance_click', { event_category: 'Portfolio Engagement', event_label: href });
      } else if (a.dataset.cta) {
        track('cta_click', { event_category: 'CTA', event_label: a.dataset.cta });
      }
    }
  });
}
