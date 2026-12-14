(function () {
  // ===== Business details: change here if the number ever changes =====
  var WA_NUMBER = '96567615855';  // WhatsApp, digits only with 965
  var COPY_NUMBER = '67615855';   // what the "copy number" button copies
  // ====================================================================

  function $(id) { return document.getElementById(id); }
  function waUrl(msg) {
    return 'https://wa.me/' + WA_NUMBER + (msg ? '?text=' + encodeURIComponent(msg) : '');
  }
  function track(type, where) {
    try { (window.dataLayer = window.dataLayer || []).push({ event: type + '_click', cta_location: where }); } catch (e) {}
    try { if (typeof window.fbq === 'function') window.fbq('track', 'Contact', { method: type, location: where }); } catch (e) {}
  }

  // Every WhatsApp button gets its own pre-typed message (data-msg)
  var waLinks = document.querySelectorAll('a[data-msg]');
  for (var i = 0; i < waLinks.length; i++) waLinks[i].href = waUrl(waLinks[i].getAttribute('data-msg'));

  // Phone menu
  var menuBtn = $('menu-btn'), mnav = $('mnav');
  if (menuBtn && mnav) {
    menuBtn.addEventListener('click', function () {
      var open = mnav.hidden;
      mnav.hidden = !open;
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mnav.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a')) { mnav.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); }
    });
  }

  // Area picker (home page) → WhatsApp message with the chosen area
  var area = $('area'), areaBtn = $('area-btn');
  if (area && areaBtn) {
    area.addEventListener('change', function () {
      var msg = area.value ? 'مرحبا، أنا من منطقة ' + area.value + ' وأبي أحجز فني مكيفات.' : 'مرحبا، أبي أحجز فني مكيفات.';
      areaBtn.setAttribute('data-msg', msg);
      areaBtn.href = waUrl(msg);
    });
  }

  // Booking form (contact page) → opens WhatsApp with the request written out
  var form = $('book-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('f-name').value.trim(), place = $('f-area').value, service = $('f-service').value, details = $('f-details').value.trim();
      var lines = ['مرحبا، أبي أحجز فني.'];
      if (name) lines.push('الاسم: ' + name);
      if (place) lines.push('المنطقة: ' + place);
      if (service) lines.push('الخدمة: ' + service);
      if (details) lines.push('المشكلة: ' + details);
      var url = waUrl(lines.join('\n'));
      track('whatsapp', 'contact_form');
      var w = window.open(url, '_blank');
      if (w) { try { w.opener = null; } catch (err) {} } else { window.location.href = url; }
    });
  }

  // Floating widgets
  var touch = false;
  try { touch = window.matchMedia('(pointer: coarse)').matches; } catch (e) {}
  var callFab = $('call-fab'), callPanel = $('call-panel');
  var waFab = $('wa-fab'), waPanel = $('wa-panel');
  var teaser = $('wa-teaser'), unread = $('wa-unread');
  var teaserDone = false;

  function setCall(open) {
    if (!callPanel) return;
    callPanel.hidden = !open;
    if (!touch && callFab) callFab.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function setWa(open) {
    if (!waPanel) return;
    waPanel.hidden = !open;
    if (waFab) waFab.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { teaserDone = true; if (teaser) teaser.hidden = true; if (unread) unread.hidden = true; }
  }

  // On phones the call button dials straight away; on desktop it opens the number card
  if (callFab && !touch) {
    callFab.setAttribute('aria-expanded', 'false');
    callFab.setAttribute('aria-controls', 'call-panel');
    callFab.addEventListener('click', function (e) {
      e.preventDefault();
      var open = callPanel.hidden;
      setCall(open);
      if (open) setWa(false);
    });
  }
  if ($('call-close')) $('call-close').addEventListener('click', function () { setCall(false); callFab.focus(); });
  if (waFab) waFab.addEventListener('click', function () {
    var open = waPanel.hidden;
    setWa(open);
    if (open) setCall(false);
  });
  if ($('wa-close')) $('wa-close').addEventListener('click', function () { setWa(false); waFab.focus(); });
  if ($('tz-close')) $('tz-close').addEventListener('click', function () { teaserDone = true; teaser.hidden = true; });
  if (teaser) setTimeout(function () { if (!teaserDone && waPanel && waPanel.hidden) teaser.hidden = false; }, 3500);

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (callPanel && !callPanel.hidden) { setCall(false); callFab.focus(); }
    if (waPanel && !waPanel.hidden) { setWa(false); waFab.focus(); }
    if (mnav && !mnav.hidden) { mnav.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.focus(); }
  });

  // Copy number
  var copyBtn = $('copy-btn'), copyTxt = $('copy-txt'), copyTimer;
  function copied() {
    copyTxt.textContent = 'تم نسخ الرقم';
    clearTimeout(copyTimer);
    copyTimer = setTimeout(function () { copyTxt.textContent = 'نسخ الرقم'; }, 2200);
  }
  function fallbackCopy() {
    var t = document.createElement('textarea');
    t.value = COPY_NUMBER; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    try { if (document.execCommand('copy')) copied(); } catch (e) {}
    document.body.removeChild(t);
  }
  if (copyBtn) copyBtn.addEventListener('click', function () {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(COPY_NUMBER).then(copied, fallbackCopy);
    else fallbackCopy();
  });

  // Ads tracking: every call / WhatsApp click → dataLayer (GTM) + Meta Pixel "Contact"
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="tel:"], a[href*="wa.me/"]') : null;
    if (!a) return;
    if (a === callFab && !touch) return; // desktop: opens the number card, not a call
    var type = a.getAttribute('href').indexOf('tel:') === 0 ? 'call' : 'whatsapp';
    track(type, a.getAttribute('data-loc') || '');
  }, true);
})();
