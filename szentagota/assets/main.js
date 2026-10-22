/* Süti-sáv (Consent Mode v2), mobilmenü, mérési események a dataLayer-be.
   Események: click_phone, click_email, click_route, click_app, és bármi data-esemeny="..." attribútummal. */
(function () {
  'use strict';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function applyConsent(value) {
    var s = value === 'accepted' ? 'granted' : 'denied';
    gtag('consent', 'update', { ad_storage: s, ad_user_data: s, ad_personalization: s, analytics_storage: s });
    window.dataLayer.push({ event: 'consent_update', consent: value });
  }

  var bar = document.getElementById('cookie');
  var saved = null;
  try { saved = localStorage.getItem('cookie_consent'); } catch (e) {}
  if (bar && !saved) bar.hidden = false;
  if (bar) {
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-consent]');
      if (!b) return;
      var v = b.getAttribute('data-consent');
      try { localStorage.setItem('cookie_consent', v); } catch (err) {}
      applyConsent(v);
      bar.hidden = true;
    });
  }

  // Süti-beállítások újranyitása (pl. láblécben: <button data-cookie-settings>)
  document.addEventListener('click', function (e) {
    if (bar && e.target.closest('[data-cookie-settings]')) bar.hidden = false;
  });

  // Mobilon a vízszintesen görgethető főmenüben az aktuális oldal látszódjon
  var cur = document.querySelector('.fomenu a[aria-current="page"]');
  var sav = cur && cur.closest('.fomenu-inner');
  if (sav && sav.scrollWidth > sav.clientWidth) sav.scrollLeft = cur.offsetLeft - 16;

  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('fomenu');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a, button');
    if (!a) return;
    var ev = a.getAttribute('data-esemeny');
    var href = a.getAttribute('href') || '';
    if (!ev) {
      if (href.indexOf('tel:') === 0) ev = 'click_phone';
      else if (href.indexOf('mailto:') === 0) ev = 'click_email';
      else if (/google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps/.test(href)) ev = 'click_route';
      else if (/apps\.apple\.com|play\.google\.com/.test(href)) ev = 'click_app';
    }
    if (ev) window.dataLayer.push({ event: ev, link_url: href, link_text: (a.textContent || '').trim().slice(0, 80) });
  });
})();
