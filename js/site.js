/*
 * Super Guide Japan — site runtime.
 * Depends on js/config.js being loaded first.
 *
 * Responsibilities:
 *   1. Resolve affiliate placeholder anchors (#klook, #rakuten, ...) to real URLs
 *   2. Load analytics (only if configured) and track affiliate clicks
 *   3. Wire the consultation + newsletter forms to a real endpoint
 *   4. Hydrate contact details, hiding channels that are not set up yet
 *   5. Render ad slots only when AdSense is actually enabled
 */
(function () {
  'use strict';

  var CFG = window.SGJ_CONFIG || {};
  var AFF = CFG.affiliates || {};

  /* ---------------------------------------------------------------
   * Analytics — loaded only when an ID is present, so a fresh clone
   * of this repo makes zero third-party requests.
   * ------------------------------------------------------------- */
  function loadAnalytics() {
    var a = CFG.analytics || {};

    if (a.plausible) {
      var p = document.createElement('script');
      p.defer = true;
      p.setAttribute('data-domain', a.plausible);
      p.src = 'https://plausible.io/js/script.outbound-links.js';
      document.head.appendChild(p);
      window.plausible = window.plausible || function () {
        (window.plausible.q = window.plausible.q || []).push(arguments);
      };
    }

    if (a.ga4) {
      var g = document.createElement('script');
      g.async = true;
      g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(a.ga4);
      document.head.appendChild(g);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', a.ga4);
    }
  }

  // Single funnel for every conversion event on the site.
  function track(event, props) {
    props = props || {};
    if (typeof window.plausible === 'function') {
      window.plausible(event, { props: props });
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', event, props);
    }
  }
  window.sgjTrack = track;

  /* ---------------------------------------------------------------
   * Affiliate links.
   *
   * Before: <a href="#klook">Book Tickets on Klook</a>  -> goes nowhere.
   * After:  <a href="https://real.link" target="_blank"
   *            rel="sponsored nofollow noopener">...</a> + click tracking.
   *
   * If the key has no URL yet the anchor is downgraded to plain text
   * rather than left as a link that visibly does nothing.
   * ------------------------------------------------------------- */
  function resolveAffiliateLinks() {
    var anchors = document.querySelectorAll('a[href^="#"]');

    Array.prototype.forEach.call(anchors, function (a) {
      var key = a.getAttribute('href').slice(1);

      // A real section on this page always wins. Without this, a key that
      // happens to share a name with a section id (#furusato is both an
      // affiliate partner and a heading on earn.html) would have its
      // in-page jump link rewritten or stripped.
      if (document.getElementById(key)) return;

      var entry = AFF[key];
      if (!entry) return;               // a real on-page anchor like #hub-a

      if (!entry.url) {
        // Not monetised yet. Remove the link semantics so nothing looks
        // clickable, but keep whatever was inside it.
        //
        // A card (an anchor wrapping elements) keeps its layout and children,
        // just dimmed. A plain text button would otherwise stay button-shaped
        // while doing nothing, so that collapses to muted text instead.
        var isCard = a.querySelector('div, h2, h3, p, img');
        var replacement = document.createElement(isCard ? 'div' : 'span');

        if (isCard) {
          replacement.className = a.className + ' opacity-60';
          while (a.firstChild) replacement.appendChild(a.firstChild);
        } else {
          replacement.className = 'text-slate-400 text-sm italic';
          replacement.textContent = a.textContent.trim().replace(/\s*→\s*$/, '');
        }

        replacement.setAttribute('data-aff-pending', key);
        a.parentNode.replaceChild(replacement, a);
        return;
      }

      a.href = entry.url;
      a.target = '_blank';
      a.rel = 'sponsored nofollow noopener';
      a.setAttribute('data-aff', key);

      a.addEventListener('click', function () {
        track('affiliate_click', {
          partner: key,
          page: location.pathname
        });
      });
    });

    markDisclosure();
  }

  // FTC / consumer-law requirement: a visible disclosure on any page
  // that carries affiliate links. Injected next to the first one.
  function markDisclosure() {
    var live = document.querySelector('a[data-aff]');
    if (!live) return;
    if (document.querySelector('[data-aff-disclosure]')) return;

    var main = document.querySelector('main');
    if (!main) return;

    var note = document.createElement('p');
    note.setAttribute('data-aff-disclosure', '');
    note.className = 'text-xs text-slate-500 bg-slate-100 border border-slate-200 rounded-lg px-3 py-2 mb-6';
    note.textContent =
      'Disclosure: some links on this page are affiliate links. If you sign up or buy ' +
      'through them we may earn a commission at no extra cost to you. It is what keeps ' +
      'these guides free.';
    main.insertBefore(note, main.firstChild);
  }

  /* ---------------------------------------------------------------
   * Contact details — hide any channel that has not been set up,
   * so the site never ships a "+81-00-0000-0000" placeholder again.
   * ------------------------------------------------------------- */
  function hydrateContact() {
    var c = CFG.contact || {};

    document.querySelectorAll('[data-contact]').forEach(function (el) {
      var kind = el.getAttribute('data-contact');
      var value = c[kind];

      if (!value) { el.hidden = true; return; }

      el.hidden = false;
      if (kind === 'phone') {
        el.href = 'tel:' + value.replace(/[^+\d]/g, '');
        el.textContent = '📞 ' + value;
      } else if (kind === 'whatsapp') {
        el.href = 'https://wa.me/' + value.replace(/\D/g, '');
        el.textContent = '💬 WhatsApp';
      } else if (kind === 'line') {
        el.href = value;
        el.textContent = '💚 LINE';
      } else if (kind === 'email') {
        el.href = 'mailto:' + value;
        el.textContent = '✉️ ' + value;
      } else if (kind === 'booking') {
        el.href = value;
      }
    });

    // The whole hotline bar disappears if no live channel remains.
    var bar = document.querySelector('[data-contact-bar]');
    if (bar && !bar.querySelector('[data-contact]:not([hidden])')) bar.hidden = true;
  }

  /* ---------------------------------------------------------------
   * Forms. Posts JSON to the configured endpoint, shows inline
   * success/error, and fires a conversion event. Without an endpoint
   * the form falls back to a mailto: so leads are still never lost.
   *
   * `forms.endpoint` (a Google Apps Script Web App) handles both forms
   * and takes priority; the per-form keys are a fallback for services
   * like Formspree.
   * ------------------------------------------------------------- */
  function wireForm(form) {
    var kind = form.getAttribute('data-form');            // 'consultation' | 'newsletter'
    var forms = CFG.forms || {};
    var endpoint = forms.endpoint || forms[kind] || '';
    // The consultation form nests its status element; the footer newsletter
    // form keeps it as a sibling so it does not become a flex item and land
    // beside the input. Look in both places or subscribers get no feedback.
    var status = form.querySelector('[data-form-status]')
      || (form.parentElement && form.parentElement.querySelector('[data-form-status]'));
    var submit = form.querySelector('[type="submit"]');

    function say(msg, ok) {
      if (!status) return;
      status.hidden = false;
      status.textContent = msg;
      status.className = 'text-sm mt-3 ' + (ok ? 'text-green-700' : 'text-red-700');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Honeypot: bots fill hidden fields, humans do not.
      if (form.querySelector('[name="_gotcha"]') &&
          form.querySelector('[name="_gotcha"]').value) return;

      var data = Object.fromEntries(new FormData(form).entries());
      delete data._gotcha;

      // Context the backend needs: which form, which language the visitor
      // was reading (so the auto-reply matches), and where they converted.
      data.form = kind;
      data.lang = document.documentElement.lang || 'en';
      data.page = location.pathname;
      data.origin = location.origin;

      if (!endpoint) {
        var to = (CFG.contact || {}).email;
        if (to) {
          var body = Object.keys(data)
            .map(function (k) { return k + ': ' + data[k]; }).join('\n');
          window.location.href = 'mailto:' + to +
            '?subject=' + encodeURIComponent('Website enquiry: ' + kind) +
            '&body=' + encodeURIComponent(body);
          say('Opening your email app to send this enquiry.', true);
        } else {
          say('This form is not connected yet. Please email us directly.', false);
        }
        return;
      }

      submit.disabled = true;
      var original = submit.textContent;
      submit.textContent = 'Sending…';

      // Apps Script does not answer CORS preflight requests, so the body
      // must go as text/plain — which is a "simple request" and skips the
      // preflight entirely. The script JSON.parses it on the other side.
      var isAppsScript = endpoint.indexOf('script.google.com') !== -1;

      fetch(endpoint, {
        method: 'POST',
        headers: isAppsScript
          ? { 'Content-Type': 'text/plain;charset=utf-8' }
          : { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      })
        .then(function (r) {
          if (!r.ok) throw new Error('Request failed: ' + r.status);
          return r.json().catch(function () { return { ok: true }; });
        })
        .then(function (result) {
          if (result && result.ok === false) throw new Error(result.error || 'rejected');
          form.reset();
          say(kind === 'newsletter'
            ? 'Check your inbox — your checklist is on the way.'
            : 'Thank you. We reply to consultation requests within one business day.', true);
          track(kind === 'newsletter' ? 'newsletter_signup' : 'lead_submitted', {
            service: data.service || '',
            page: location.pathname
          });
        })
        .catch(function () {
          say('Something went wrong. Please email us at ' +
              ((CFG.contact || {}).email || 'our contact address') + '.', false);
        })
        .finally(function () {
          submit.disabled = false;
          submit.textContent = original;
        });
    });
  }

  function wireForms() {
    document.querySelectorAll('form[data-form]').forEach(wireForm);
  }

  /* ---------------------------------------------------------------
   * Ad slots — rendered only when AdSense is live, so disabled slots
   * take up no space and cause no cumulative layout shift.
   * ------------------------------------------------------------- */
  function renderAds() {
    var ads = CFG.ads || {};
    var slots = document.querySelectorAll('[data-ad-slot]');
    if (!slots.length) return;

    if (!ads.enabled || !ads.publisherId) {
      slots.forEach(function (s) { s.hidden = true; });
      return;
    }

    var lib = document.createElement('script');
    lib.async = true;
    lib.crossOrigin = 'anonymous';
    lib.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' +
      encodeURIComponent(ads.publisherId);
    document.head.appendChild(lib);

    slots.forEach(function (slot) {
      var ins = document.createElement('ins');
      ins.className = 'adsbygoogle';
      ins.style.display = 'block';
      ins.setAttribute('data-ad-client', ads.publisherId);
      ins.setAttribute('data-ad-slot', (ads.slots || {}).inArticle || '');
      ins.setAttribute('data-ad-format', 'fluid');
      ins.setAttribute('data-full-width-responsive', 'true');
      slot.appendChild(ins);
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    });
  }

  /* --------------------------------------------------------------- */
  loadAnalytics();
  document.addEventListener('DOMContentLoaded', function () {
    resolveAffiliateLinks();
    hydrateContact();
    wireForms();
    renderAds();
  });
})();
