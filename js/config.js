/*
 * Super Guide Japan — central site configuration.
 *
 * THIS IS THE ONLY FILE YOU NEED TO EDIT TO START EARNING.
 * Replace every value marked TODO with your real ID / URL / endpoint.
 * Anything left as a TODO degrades gracefully: the link or block is
 * hidden instead of sending visitors to a broken page.
 */
window.SGJ_CONFIG = {

  site: {
    name: 'Super Guide Japan',
    origin: 'https://superguidejapan.com',
    defaultImage: '/assets/og-default.png'
  },

  /* ------------------------------------------------------------------
   * 1. CONTACT  — used by the services page, hotline bar and footer.
   * Leave a value empty ('') and its button disappears automatically.
   * ---------------------------------------------------------------- */
  contact: {
    email: 'hello@superguidejapan.com',      // TODO: real inbox
    phone: '',                                // TODO: e.g. '+81-3-1234-5678'
    whatsapp: '',                             // TODO: digits only, e.g. '819012345678'
    line: '',                                 // TODO: LINE official account URL
    bookingUrl: ''                            // TODO: Calendly / TidyCal URL for paid calls
  },

  /* ------------------------------------------------------------------
   * 2. LEAD CAPTURE — where the consultation form and newsletter POST.
   * Formspree is the fastest zero-backend option (free tier = 50/mo).
   * Sign up at formspree.io, create a form, paste the endpoint here.
   * ---------------------------------------------------------------- */
  forms: {
    consultation: '',   // TODO: 'https://formspree.io/f/xxxxxxxx'
    newsletter: ''      // TODO: Formspree / ConvertKit / Buttondown endpoint
  },

  /* ------------------------------------------------------------------
   * 3. ANALYTICS — needed to know which guide actually makes money.
   * Set either one (or both). Empty = no script loaded, no cookies.
   * ---------------------------------------------------------------- */
  analytics: {
    ga4: '',            // TODO: 'G-XXXXXXXXXX'
    plausible: ''       // TODO: 'superguidejapan.com'  (cookieless, no consent banner needed)
  },

  /* ------------------------------------------------------------------
   * 4. DISPLAY ADS — leave publisherId empty until AdSense approves you.
   * Ad slots stay collapsed (no layout shift) while disabled.
   * ---------------------------------------------------------------- */
  ads: {
    enabled: false,
    publisherId: '',    // TODO: 'ca-pub-0000000000000000'
    slots: { inArticle: '' }
  },

  /* ------------------------------------------------------------------
   * 5. AFFILIATE LINKS — the revenue engine.
   * Every `href="#key"` in the HTML is rewritten at runtime to the URL
   * below, with rel="sponsored nofollow noopener", target="_blank" and
   * a click event sent to analytics.
   *
   * A key with an empty url is NOT rendered as a broken link — it is
   * turned into plain text, so visitors never hit a dead anchor.
   *
   * `payout` is free-text shown nowhere; it is a note to yourself so you
   * can prioritise which programme to apply for first.
   * ---------------------------------------------------------------- */
  affiliates: {
    rakuten: {
      label: 'Rakuten Card',
      url: '',          // TODO: Rakuten Card referral link
      payout: '~¥3,000–8,000 per approved card. Highest EPC on this site.'
    },
    'rakuten-card-referral': {
      label: 'Get the Rakuten Card bonus',
      url: '',          // TODO: same as above, or your personal referral code URL
      payout: 'Referral bonus: 1,000–8,000 points to you and the reader.'
    },
    'rakuten-bank-referral': {
      label: 'Open a Rakuten Bank account',
      url: '',          // TODO
      payout: '~¥1,500–3,000 per funded account.'
    },
    esim: {
      label: 'Japan eSIM',
      url: '',          // TODO: Airalo / Ubigi / Saily partner link
      payout: '10–15% of order. Very high conversion from arrival guides.'
    },
    wise: {
      label: 'Wise',
      url: '',          // TODO: wise.com/invite/... or Impact partner link
      payout: '~£10–50 per first transfer. Strong with the remittance audience.'
    },
    klook: {
      label: 'Klook',
      url: '',          // TODO
      payout: '2–5% of booking. Best on theme park + teamLab pages.'
    },
    kkday: {
      label: 'KKday',
      url: '',          // TODO
      payout: '2–8% of booking.'
    },
    agoda: {
      label: 'Agoda',
      url: '',          // TODO
      payout: '4–7% of stay. Strongest for Japan domestic hotels.'
    },
    booking: {
      label: 'Booking.com',
      url: '',          // TODO
      payout: '4–6% of commission.'
    },
    jrpass: {
      label: 'JR Pass',
      url: '',          // TODO: JRPass.com / Klook rail partner link
      payout: '~3–5% of a ¥50,000 pass — high average order value.'
    }
  },

  /* ------------------------------------------------------------------
   * 6. PAID PRODUCTS — your own margin, no platform cut on consulting.
   * Prices in JPY. Set `url` to a Stripe Payment Link / Gumroad product;
   * if empty the button falls back to the consultation form.
   * ---------------------------------------------------------------- */
  products: {
    checklist: {
      name: 'Japan Arrival Checklist (PDF)',
      price: 0,
      url: ''           // TODO: lead magnet — delivered by the newsletter form
    },
    relocationPack: {
      name: 'Complete Relocation Pack',
      price: 4900,
      url: ''           // TODO: Stripe Payment Link
    }
  }
};
