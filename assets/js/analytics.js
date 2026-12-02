// Google Analytics 4 for proudphysio.com (property "Proud Physio & Wellness", stream G-6FML077SQR).
// Loaded from every page's <head>; the CSP in .htaccess allows googletagmanager.com and google-analytics.com.
//
// Consent (DPDP Act 2023): Google Consent Mode starts with every storage type "denied", so no analytics
// cookies are set until the visitor taps "Accept" on the banner. The choice is remembered in localStorage
// ("pp_consent" = "granted" | "denied") and can be changed from any element with [data-consent-open]
// (the privacy page has one).
//
// Besides page views (and GA's enhanced measurement), it reports the actions that bring patients in:
//   phone_click, whatsapp_click, email_click, book_click, and job_application (sent by the careers form).
(function () {
  var ID = 'G-6FML077SQR';
  var KEY = 'pp_consent';

  function stored() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function remember(v) {
    try { window.localStorage.setItem(KEY, v); } catch (e) {}
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  var choice = stored();
  gtag('consent', 'default', {
    analytics_storage: choice === 'granted' ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500
  });
  gtag('js', new Date());
  gtag('config', ID);

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);

  // ---- Consent banner ----
  var banner = null;
  function closeBanner() {
    if (banner && banner.parentNode) banner.parentNode.removeChild(banner);
    banner = null;
  }
  function decide(v) {
    remember(v);
    gtag('consent', 'update', { analytics_storage: v });
    closeBanner();
  }
  function openBanner() {
    if (banner || !document.body) return;
    banner = document.createElement('div');
    banner.className = 'pp-consent';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie choice');
    banner.innerHTML =
      '<p>We use Google Analytics cookies to see which pages help patients, only if you agree. ' +
      '<a href="/privacy/#cookies">Privacy notice</a></p>' +
      '<div class="pp-c-btns"><button type="button" class="pp-c-yes">Accept</button>' +
      '<button type="button" class="pp-c-no">Decline</button></div>';
    banner.querySelector('.pp-c-yes').addEventListener('click', function () { decide('granted'); });
    banner.querySelector('.pp-c-no').addEventListener('click', function () { decide('denied'); });
    document.body.appendChild(banner);
  }
  function start() {
    if (choice !== 'granted' && choice !== 'denied') openBanner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  // ---- Events ----
  function where(a) {
    var sec = a.closest('header, footer, section, aside, main, nav, .pp-quick');
    return (sec && (sec.id || sec.className || sec.tagName) || 'page').toString().split(' ')[0].toLowerCase();
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-consent-open]');
    if (t) { e.preventDefault(); closeBanner(); openBanner(); return; }
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var name = null;
    if (/^tel:/i.test(href)) name = 'phone_click';
    else if (/wa\.me|whatsapp\.com/i.test(href)) name = 'whatsapp_click';
    else if (/^mailto:/i.test(href)) name = 'email_click';
    else if (/#visit$/.test(href) || /^book/i.test((a.textContent || '').trim())) name = 'book_click';
    if (name) gtag('event', name, { link_url: href, link_text: (a.textContent || '').trim().slice(0, 60), link_location: where(a) });
  }, true);
})();
