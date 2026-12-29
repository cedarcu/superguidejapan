/*
 * Super Guide Japan — site runtime.
 * Depends on js/config.js being loaded first.
 *
 * Responsibilities:
 *   1. Resolve affiliate placeholder anchors (#klook, #rakuten, ...) to real URLs
 *      (with graceful fallback to internal links via data-fallback-href)
 *   2. Load analytics (only if configured) and track conversions
 *   3. Wire the consultation + newsletter forms to a real endpoint
 *   4. Hydrate contact details, hiding channels that are not set up yet
 *   5. Render ad slots only when AdSense is actually enabled
 *   6. Preselect ?service= on services.html & inject guide share bars
 */
(function () {
  'use strict';

  var CFG = window.SGJ_CONFIG || {};
  var AFF = CFG.affiliates || {};

  var SERVICE_SLUGS = {
    visa: 'Visa Documentation & Review',
    translation: 'Certified Translation',
    'city-hall': 'Residence Card & City Hall Support',
    rirekisho: 'Rirekisho & Job Application Pack',
    retainer: 'Settle-In Support (monthly retainer)'
  };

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
   * If the key has no URL yet:
   *   - With `data-fallback-href`, route to that real internal guide/hub
   *     so hero/quick-action cards stay alive and useful.
   *   - Otherwise downgrade to plain text so visitors never hit a dead anchor.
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
        var fallback = a.getAttribute('data-fallback-href');
        if (fallback) {
          a.href = fallback;
          a.removeAttribute('data-aff-pending');
          a.addEventListener('click', function () {
            track('affiliate_fallback_click', {
              partner: key,
              target: fallback,
              page: location.pathname
            });
          });
          return;
        }

        // Not monetised yet. Remove the link semantics so nothing looks
        // clickable, but keep whatever was inside it.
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
   * Service deep-linking on services.html (?service=visa etc.)
   * ------------------------------------------------------------- */
  function preselectServiceFromQuery() {
    var select = document.getElementById('f-service');
    if (!select) return;

    var raw = new URLSearchParams(location.search).get('service');
    if (!raw) return;

    var normalized = raw.trim().toLowerCase();
    var target = SERVICE_SLUGS[normalized] || raw.trim();

    for (var i = 0; i < select.options.length; i++) {
      if (select.options[i].text.trim().toLowerCase() === target.toLowerCase()) {
        select.selectedIndex = i;
        track('service_deeplink', { service: select.options[i].text.trim() });
        break;
      }
    }
  }

  /* ---------------------------------------------------------------
   * Track clicks on internal CTAs routing visitors to services.html
   * ------------------------------------------------------------- */
  function wireServiceCtaTracking() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href]');
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (href.indexOf('services.html') !== -1 || /^\/services(\?|#|$)/.test(href)) {
        track('cta_to_services', {
          from: location.pathname,
          href: href
        });
      }
    });
  }

  /* ---------------------------------------------------------------
   * Lightweight social share strip for guide pages.
   * Preserves ?lang= when the active language is not English.
   * ------------------------------------------------------------- */
  function injectGuideShareBar() {
    if (location.pathname.indexOf('/guides/') === -1) return;
    if (document.querySelector('[data-share-bar]')) return;

    var main = document.querySelector('main');
    if (!main) return;

    var readNext = main.querySelector('nav[class*="border-t"]');

    function getShareUrl() {
      var lang = document.documentElement.lang || 'en';
      var base = (CFG.site && CFG.site.origin ? CFG.site.origin : location.origin) +
        location.pathname.replace(/\.html$/, '');
      if (lang && lang !== 'en') return base + '?lang=' + encodeURIComponent(lang);
      return base;
    }

    function t(key, fallback) {
      return typeof window.sgjTranslate === 'function'
        ? (window.sgjTranslate(key) || fallback)
        : fallback;
    }

    var wrap = document.createElement('div');
    wrap.setAttribute('data-share-bar', '');
    wrap.className = 'not-prose my-8 p-4 bg-white border border-slate-200 rounded-2xl flex flex-wrap items-center justify-between gap-3';

    var label = document.createElement('span');
    label.className = 'text-sm font-semibold text-slate-700';
    label.setAttribute('data-i18n', 'share-title');
    label.textContent = t('share-title', 'Share this guide');

    var btnGroup = document.createElement('div');
    btnGroup.className = 'flex flex-wrap gap-2 text-xs font-semibold';

    function makeShareLink(channel, text, cls, urlBuilder) {
      var a = document.createElement('a');
      a.href = '#';
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'px-3 py-2 rounded-lg transition ' + cls;
      a.textContent = text;
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var shareUrl = getShareUrl();
        var title = document.title;
        var dest = urlBuilder(shareUrl, title);
        track('guide_share', { channel: channel, page: location.pathname });
        window.open(dest, '_blank', 'noopener,noreferrer');
      });
      return a;
    }

    btnGroup.appendChild(makeShareLink(
      'whatsapp',
      'WhatsApp',
      'bg-green-600 text-white hover:bg-green-700',
      function (u, title) { return 'https://wa.me/?text=' + encodeURIComponent(title + ' — ' + u); }
    ));

    btnGroup.appendChild(makeShareLink(
      'facebook',
      'Facebook',
      'bg-blue-600 text-white hover:bg-blue-700',
      function (u) { return 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(u); }
    ));

    btnGroup.appendChild(makeShareLink(
      'x',
      'X / Twitter',
      'bg-slate-900 text-white hover:bg-slate-800',
      function (u, title) { return 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(title) + '&url=' + encodeURIComponent(u); }
    ));

    var copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'px-3 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 transition';
    copyBtn.setAttribute('data-i18n', 'share-copy');
    copyBtn.textContent = t('share-copy', 'Copy link');
    copyBtn.addEventListener('click', function () {
      var shareUrl = getShareUrl();
      track('guide_share', { channel: 'copy_link', page: location.pathname });
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () {
          copyBtn.textContent = t('share-copied', 'Copied!');
          setTimeout(function () { copyBtn.textContent = t('share-copy', 'Copy link'); }, 2000);
        }).catch(function () { /* ignore */ });
      }
    });
    btnGroup.appendChild(copyBtn);

    wrap.appendChild(label);
    wrap.appendChild(btnGroup);

    if (readNext) {
      main.insertBefore(wrap, readNext);
    } else {
      main.appendChild(wrap);
    }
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

  /* ---------------------------------------------------------------
   * Modern UI & Motion Layer:
   *   - Reading progress bar + scrolled header shadow
   *   - Scroll reveal (progressive enhancement with safety fallback)
   *   - Active nav highlighting
   *   - Floating Back-to-Top + Quick-Help button
   * ------------------------------------------------------------- */
  function initModernChrome() {
    if (!document.querySelector('.sgj-progress')) {
      var bar = document.createElement('div');
      bar.className = 'sgj-progress';
      bar.setAttribute('aria-hidden', 'true');
      document.body.appendChild(bar);
    }

    var header = document.querySelector('header.sticky');
    var floatStack = null;
    var isServicesPage = /\/services(\.html)?(\?|#|$)/.test(location.pathname);

    if (!document.querySelector('.sgj-float-stack')) {
      floatStack = document.createElement('div');
      floatStack.className = 'sgj-float-stack';

      if (!isServicesPage) {
        var inGuides = location.pathname.indexOf('/guides/') !== -1;
        var help = document.createElement('a');
        help.className = 'sgj-float-help';
        help.href = (inGuides ? '../' : '') + 'services.html#request';
        help.innerHTML = '<span>💬</span> ';
        var txt = document.createElement('span');
        txt.setAttribute('data-i18n', 'float-help');
        txt.textContent = (typeof window.sgjTranslate === 'function' ? window.sgjTranslate('float-help') : '') || 'Need Help?';
        help.appendChild(txt);
        floatStack.appendChild(help);
      }

      var topBtn = document.createElement('button');
      topBtn.type = 'button';
      topBtn.className = 'sgj-top-btn';
      topBtn.setAttribute('aria-label', 'Back to top');
      topBtn.textContent = '↑';
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      floatStack.appendChild(topBtn);
      document.body.appendChild(floatStack);
    } else {
      floatStack = document.querySelector('.sgj-float-stack');
    }

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var y = window.scrollY || document.documentElement.scrollTop || 0;
        var docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        var ratio = Math.min(1, Math.max(0, y / docH));
        document.documentElement.style.setProperty('--sgj-scroll', ratio.toFixed(4));
        if (header) header.classList.toggle('is-scrolled', y > 12);
        if (floatStack) floatStack.classList.toggle('is-visible', y > 420);
        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Active nav highlighter
    var path = location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
    document.querySelectorAll('header nav a[href]').forEach(function (a) {
      var raw = (a.getAttribute('href') || '').split('#')[0].split('?')[0];
      if (!raw || raw === 'index.html' || raw === '../index.html') return;
      var norm = '/' + raw.replace(/^(\.\.\/)+/, '').replace(/\.html$/, '').replace(/^\//, '');
      if (path === norm) a.classList.add('is-active');
    });
  }

  function initScrollReveal() {
    var items = document.querySelectorAll('.sgj-reveal');
    if (!items.length) return;

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    document.documentElement.classList.add('sgj-anim');

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    items.forEach(function (el) { io.observe(el); });

    // Safety net so nothing can ever stay invisible on very short/tall viewports
    setTimeout(function () {
      items.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 200) el.classList.add('is-visible');
      });
    }, 1200);
  }

  /* ---------------------------------------------------------------
   * Interactive 1: Homepage Live Guide Finder
   * ------------------------------------------------------------- */
  function initGuideFinder() {
    var search = document.querySelector('[data-guide-search]');
    var btns = document.querySelectorAll('[data-filter-btn]');
    var cards = document.querySelectorAll('[data-guide-card]');
    var countEl = document.querySelector('[data-guide-count]');
    var emptyEl = document.querySelector('[data-guide-empty]');
    var resetBtn = document.querySelector('[data-guide-reset]');
    if (!cards.length || (!search && !btns.length)) return;

    var activeCat = 'all';

    function applyFilter() {
      var q = search ? search.value.trim().toLowerCase() : '';
      var visible = 0;

      cards.forEach(function (card) {
        var cat = card.getAttribute('data-guide-cat') || '';
        var text = (card.textContent + ' ' + (card.getAttribute('data-guide-tags') || '')).toLowerCase();
        var matchCat = activeCat === 'all' || cat === activeCat;
        var matchQ = !q || text.indexOf(q) !== -1;
        var show = matchCat && matchQ;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });

      // Hide hub sections that have zero matching cards
      document.querySelectorAll('[data-guide-section]').forEach(function (sec) {
        var any = false;
        sec.querySelectorAll('[data-guide-card]').forEach(function (c) {
          if (c.style.display !== 'none') any = true;
        });
        sec.style.display = any ? '' : 'none';
      });

      if (countEl) {
        countEl.textContent = visible + (visible === 1 ? ' guide' : ' guides');
      }
      if (emptyEl) emptyEl.hidden = visible > 0;
    }

    if (search) search.addEventListener('input', applyFilter);

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCat = btn.getAttribute('data-filter-btn') || 'all';
        btns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        applyFilter();
        track('guide_filter', { category: activeCat });
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (search) search.value = '';
        activeCat = 'all';
        btns.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-filter-btn') === 'all'); });
        applyFilter();
      });
    }

    applyFilter();
  }

  /* ---------------------------------------------------------------
   * Interactive 2: Travel Page JR Pass vs Single-Ticket Calculator
   * ------------------------------------------------------------- */
  function initJrCalculator() {
    var root = document.querySelector('[data-jr-calc]');
    if (!root) return;

    var PASS_PRICES = { '7': 50000, '14': 80000, '21': 100000 };
    var days = '7';
    var legBtns = root.querySelectorAll('[data-jr-leg]');
    var dayBtns = root.querySelectorAll('[data-jr-days]');
    var singleEl = root.querySelector('[data-jr-single]');
    var passEl = root.querySelector('[data-jr-pass]');
    var verdictEl = root.querySelector('[data-jr-verdict]');
    var verdictBox = root.querySelector('[data-jr-verdict-box]');
    var barSingle = root.querySelector('[data-jr-bar-single]');
    var barPass = root.querySelector('[data-jr-bar-pass]');

    function yen(n) { return '¥' + Math.round(n).toLocaleString('en-US'); }

    function update() {
      var total = 0;
      legBtns.forEach(function (b) {
        if (b.classList.contains('is-selected')) {
          total += parseInt(b.getAttribute('data-jr-fare') || '0', 10);
        }
      });
      var passCost = PASS_PRICES[days] || 50000;
      var maxVal = Math.max(total, passCost, 1);

      if (singleEl) singleEl.textContent = yen(total);
      if (passEl) passEl.textContent = yen(passCost);
      if (barSingle) barSingle.style.width = Math.max(6, Math.round((total / maxVal) * 100)) + '%';
      if (barPass) barPass.style.width = Math.max(6, Math.round((passCost / maxVal) * 100)) + '%';

      var diff = total - passCost;
      if (!verdictEl || !verdictBox) return;

      if (total === 0) {
        verdictEl.textContent = 'Select your train legs above to compare fares.';
        verdictBox.className = 'mt-5 p-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-sm font-medium';
      } else if (diff > 0) {
        verdictEl.textContent = 'The ' + days + '-day JR Pass pays off — you save roughly ' + yen(diff) + ' (plus flexibility on JR trains).';
        verdictBox.className = 'mt-5 p-4 rounded-xl border border-green-300 bg-green-50 text-green-900 text-sm font-semibold';
      } else {
        verdictEl.textContent = 'Buy individual Shinkansen tickets instead — you save roughly ' + yen(Math.abs(diff)) + ' and can ride faster Nozomi trains.';
        verdictBox.className = 'mt-5 p-4 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 text-sm font-semibold';
      }
    }

    legBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btn.classList.toggle('is-selected');
        update();
      });
    });

    dayBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        days = btn.getAttribute('data-jr-days') || '7';
        dayBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        update();
      });
    });

    update();
  }

  /* ---------------------------------------------------------------
   * Interactive 3: Learn Page JLPT Study-Plan Picker
   * ------------------------------------------------------------- */
  function initJlptPicker() {
    var root = document.querySelector('[data-jlpt-picker]');
    if (!root) return;

    var PLANS = {
      kana: {
        title: 'Zero / Kana → JLPT N5',
        timeline: '4–6 months (1 hr/day)',
        srs: '20 min/day (hiragana/katakana → WaniKani / Anki)',
        grammar: '25 min/day (Genki I or Tae Kim, one lesson at a time)',
        speaking: '15 min/day (shadowing + 1× 30-min tutor/week)',
        tools: 'WaniKani · JapanesePod101 · italki'
      },
      n5: {
        title: 'JLPT N5 → N4',
        timeline: '4–5 months (1–1.5 hrs/day)',
        srs: '25 min/day (WaniKani + core 1,500 vocab)',
        grammar: '30 min/day (Bunpro N4 path in order)',
        speaking: '20 min/day (NHK Easy + 1× tutor session/week)',
        tools: 'WaniKani · Bunpro · Preply'
      },
      n4: {
        title: 'JLPT N4 → N3 (Daily-life comfort)',
        timeline: '6–8 months (1.5 hrs/day)',
        srs: '30 min/day (kanji + sentence mining)',
        grammar: '35 min/day (Bunpro N3 + Tobira / Try! N3)',
        speaking: '25 min/day (1 hr tutor + native podcasts)',
        tools: 'Bunpro · italki · JLPT Textbooks'
      },
      n3: {
        title: 'JLPT N3 → N2 (Workplace ready)',
        timeline: '8–12 months (1.5–2 hrs/day)',
        srs: '30 min/day (work/news vocab + reading speed)',
        grammar: '40 min/day (Shin Kanzen Master N2)',
        speaking: '30 min/day (interview & keigo roleplay with tutor)',
        tools: 'Preply · DeepL · Go! Go! Nihon'
      },
      n2: {
        title: 'JLPT N2+ → Fluent / N1',
        timeline: '9–12+ months (consistent immersion)',
        srs: '20 min/day (domain-specific kanji & idioms)',
        grammar: '30 min/day (native articles, contracts & business Japanese)',
        speaking: '40 min/day (meetings, presentations & native feedback)',
        tools: 'Claude · DeepL · italki'
      }
    };

    var btns = root.querySelectorAll('[data-jlpt-level]');
    function render(key) {
      var p = PLANS[key] || PLANS.n5;
      var set = function (sel, val) {
        var el = root.querySelector(sel);
        if (el) el.textContent = val;
      };
      set('[data-jlpt-title]', p.title);
      set('[data-jlpt-timeline]', p.timeline);
      set('[data-jlpt-srs]', p.srs);
      set('[data-jlpt-grammar]', p.grammar);
      set('[data-jlpt-speaking]', p.speaking);
      set('[data-jlpt-tools]', p.tools);
    }

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lvl = btn.getAttribute('data-jlpt-level') || 'n5';
        btns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        render(lvl);
        track('jlpt_plan_pick', { level: lvl });
      });
    });

    render('n5');
  }

  /* ---------------------------------------------------------------
   * Interactive 4: Earn Page Poi-Katsu & Furusato Nozei Estimator
   * ------------------------------------------------------------- */
  function initEarnCalculator() {
    var root = document.querySelector('[data-earn-calc]');
    if (!root) return;

    var spendIn = root.querySelector('[data-earn-spend]');
    var salaryIn = root.querySelector('[data-earn-salary]');
    var mnpIn = root.querySelector('[data-earn-mnp]');
    var spendOut = root.querySelector('[data-earn-spend-val]');
    var salaryOut = root.querySelector('[data-earn-salary-val]');
    var cardOut = root.querySelector('[data-earn-card-val]');
    var furuOut = root.querySelector('[data-earn-furu-val]');
    var mnpOut = root.querySelector('[data-earn-mnp-val]');
    var totalOut = root.querySelector('[data-earn-total-val]');

    function yen(n) { return '¥' + Math.round(n).toLocaleString('en-US'); }

    // Approximate single-person Furusato Nozei cap table (JPY)
    function furusatoCap(salaryMan) {
      var anchors = [
        [250, 22000], [300, 28000], [400, 42000], [500, 61000],
        [600, 77000], [700, 108000], [800, 129000], [1000, 176000]
      ];
      if (salaryMan <= anchors[0][0]) return anchors[0][1];
      for (var i = 1; i < anchors.length; i++) {
        if (salaryMan <= anchors[i][0]) {
          var a = anchors[i - 1], b = anchors[i];
          var t = (salaryMan - a[0]) / (b[0] - a[0]);
          return a[1] + t * (b[1] - a[1]);
        }
      }
      return anchors[anchors.length - 1][1];
    }

    function update() {
      var spend = parseInt(spendIn ? spendIn.value : '120000', 10);
      var salaryMan = parseInt(salaryIn ? salaryIn.value : '400', 10);
      var mnpBonus = (mnpIn && mnpIn.checked) ? 14000 : 0;

      // Conservative 1.5% blended return on card + occasional bonus days
      var cardPoints = spend * 12 * 0.015;
      // Furusato return goods valued ~30% of cap minus ¥2,000 fee
      var furuReturn = Math.max(0, furusatoCap(salaryMan) * 0.30 - 2000);
      var total = cardPoints + furuReturn + mnpBonus;

      if (spendOut) spendOut.textContent = yen(spend) + '/mo';
      if (salaryOut) salaryOut.textContent = '¥' + (salaryMan / 100).toFixed(1) + 'M/yr';
      if (cardOut) cardOut.textContent = yen(cardPoints);
      if (furuOut) furuOut.textContent = yen(furuReturn);
      if (mnpOut) mnpOut.textContent = yen(mnpBonus);
      if (totalOut) totalOut.textContent = yen(total);
    }

    if (spendIn) spendIn.addEventListener('input', update);
    if (salaryIn) salaryIn.addEventListener('input', update);
    if (mnpIn) mnpIn.addEventListener('change', update);
    update();
  }

  /* --------------------------------------------------------------- */
  loadAnalytics();
  document.addEventListener('DOMContentLoaded', function () {
    resolveAffiliateLinks();
    hydrateContact();
    wireForms();
    renderAds();
    preselectServiceFromQuery();
    wireServiceCtaTracking();
    injectGuideShareBar();
    initModernChrome();
    initScrollReveal();
    initGuideFinder();
    initJrCalculator();
    initJlptPicker();
    initEarnCalculator();
  });
})();
