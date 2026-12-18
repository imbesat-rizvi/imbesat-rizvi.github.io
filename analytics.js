/* Google Analytics 4, same property and settings as the previous site.
   Skipped on local copies so previews are not counted. */
(function () {
  var GA_ID = 'G-H5R79XJ8CF';
  if (!/(^|\.)imbesat-rizvi\.github\.io$/.test(location.hostname)) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('set', { cookie_flags: 'SameSite=None;Secure' });
  gtag('config', GA_ID);
})();
