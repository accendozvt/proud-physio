// Google Analytics 4 for proudphysio.com (property "Proud Physio & Wellness", stream G-6FML077SQR).
// Loaded from every page's <head>; the CSP in .htaccess allows googletagmanager.com and google-analytics.com.
// Besides page views (and GA's enhanced measurement), it reports the actions that bring patients in:
//   phone_click, whatsapp_click, email_click, book_click, and job_application (sent by the careers form).
(function () {
  var ID = 'G-6FML077SQR';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', ID);

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);

  function where(a) {
    var sec = a.closest('header, footer, section, aside, main, nav');
    return (sec && (sec.id || sec.className || sec.tagName) || 'page').toString().split(' ')[0].toLowerCase();
  }

  document.addEventListener('click', function (e) {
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
