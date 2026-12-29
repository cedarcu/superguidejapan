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
    email: 'superguidejapan@gmail.com',      // shown publicly in the footer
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
    // RECOMMENDED: one Google Apps Script Web App handles both forms,
    // writes every submission to a Google Sheet, emails you, and sends the
    // visitor an auto-reply in their own language.
    // Setup: google-apps-script/README.md  (about 10 minutes, free).
    endpoint: 'https://script.google.com/macros/s/AKfycby-N8dfc7lxrI6A-GKKbYqQNnRK20rp9J1N5zDV6L_9R9pWv52pOdwyKwUrTM8MldxwqQ/exec',

    // Optional per-form overrides. Only used when `endpoint` above is empty.
    consultation: '',   // e.g. a Formspree endpoint
    newsletter: ''
  },

  /* ------------------------------------------------------------------
   * 3. ANALYTICS — needed to know which guide actually makes money.
   * Set either one (or both). Empty = no script loaded, no cookies.
   * ---------------------------------------------------------------- */
  analytics: {
    ga4: 'G-NFWMGZ1FYY',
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
    },

    /* --- Tours, activities & travel booking (see travel.html) ------- */
    his: {
      label: 'HIS Visit Japan',
      url: '',          // TODO: hisvisitjapan.com affiliate / partner link
      payout: 'Japan-based agency with its own inbound tours. Best margins on multi-day packages.'
    },
    tripcom: {
      label: 'Trip.com',
      url: '',          // TODO: Trip.com affiliate link
      payout: '~2–4% hotels, ~1–2% flights. The only partner here that also sells Shinkansen seats.'
    },
    viator: {
      label: 'Viator',
      url: '',          // TODO: Viator / TripAdvisor partner link
      payout: '~8% of tour value — the highest rate of any activity partner.'
    },
    getyourguide: {
      label: 'GetYourGuide',
      url: '',          // TODO
      payout: '~8% of booking. Strong English-language guided tours.'
    },
    veltra: {
      label: 'Veltra',
      url: '',          // TODO
      payout: '~3–6%. Japan-based, best coverage of rural and niche experiences.'
    },
    rakutentravel: {
      label: 'Rakuten Travel',
      url: '',          // TODO
      payout: '~2–4% of stay. Best inventory for traditional ryokan.'
    },
    airporttransfer: {
      label: 'Airport transfer',
      url: '',          // TODO: Klook / KKday airport transfer deep link
      payout: 'High intent, books early. Deep-link straight to the Japan transfer page.'
    },
    luggage: {
      label: 'Luggage delivery',
      url: '',          // TODO: Klook / Yamato takuhaibin partner link
      payout: 'Low value per order but very high conversion from arrival guides.'
    },
    insurance: {
      label: 'Travel insurance',
      url: '',          // TODO: SafetyWing / World Nomads / HeyMondo link
      payout: '~10–20% of premium, and it recurs monthly on nomad policies.'
    },

    /* --- Marketplaces & proxy buying services (see shop.html) -------
     * These carry almost everything. Fill these four first: they make
     * every product category on the shop page clickable at once. */
    rakutenichiba: {
      label: 'Rakuten Ichiba',
      url: '',          // TODO: Rakuten Affiliate (Rakuten Ichiba) link
      payout: '~2–4% of order. The widest authentic-Japanese-goods catalogue anywhere.'
    },
    amazonjp: {
      label: 'Amazon Japan',
      url: '',          // TODO: Amazon Associates JP tracking link
      payout: '~2–8% by category. Fastest international shipping of the marketplaces.'
    },
    zenmarket: {
      label: 'ZenMarket',
      url: '',          // TODO
      payout: 'Per-order fee share. Needed for shops that refuse overseas cards.'
    },
    buyee: {
      label: 'Buyee',
      url: '',          // TODO
      payout: 'Per-order commission. The default proxy for Yahoo! Auctions and Mercari.'
    },
    etsy: {
      label: 'Etsy',
      url: '',          // TODO
      payout: '~4% of order. Best for kintsugi kits and vintage kimono from small sellers.'
    },

    /* --- Product categories ----------------------------------------
     * Point each at a category or search page on whichever marketplace
     * you prefer, or at a specialist retailer's own affiliate programme. */
    hinadoll: {
      label: 'Hina dolls (Iwatsuki)',
      url: '',          // TODO: Iwatsuki doll maker or Rakuten category link
      payout: 'Very high order value (¥30,000–300,000+). Strictly seasonal: Jan–Feb.'
    },
    kimekomi: {
      label: 'Kimekomi & kokeshi dolls',
      url: '',          // TODO
      payout: 'Sells year-round, unlike Hina dolls. Good gift-season traffic.'
    },
    shincha: {
      label: 'Shincha & matcha (Chiran, Kagoshima)',
      url: '',          // TODO: Chiran-cha producer or Rakuten tea category
      payout: 'Low order value but genuinely repeat-purchase — the best LTV on this page.'
    },
    teaware: {
      label: 'Teaware',
      url: '',          // TODO
      payout: 'Natural attach-on to any tea order.'
    },
    kintsugi: {
      label: 'Kintsugi kits & restored ware',
      url: '',          // TODO: Etsy / Rakuten kintsugi kit link
      payout: 'Strong impulse category, and the craft has broad appeal beyond Japan buyers.'
    },
    katana: {
      label: 'Katana, iaito & budo equipment',
      url: '',          // TODO: Tozando / Seido or similar budo retailer
      payout: 'High order value. Read the legal note on shop.html before promoting.'
    },
    kimono: {
      label: 'Kimono & yukata',
      url: '',          // TODO
      payout: 'Vintage converts better than new — lower price, no sizing anxiety.'
    },
    washi: {
      label: 'Washi paper & stationery',
      url: '',          // TODO
      payout: 'Small orders, but stationery buyers come back often.'
    },
    chiikawa: {
      label: 'Chiikawa & character goods',
      url: '',          // TODO: Amazon JP / Tokyo Otaku Mode / proxy search link
      payout: 'Highest search volume of any category here. Young audience, small baskets.'
    },
    japanbrands: {
      label: 'Rare Japanese brands',
      url: '',          // TODO
      payout: 'Knives, denim, pens, skincare. High intent, high order value.'
    },
    knives: {
      label: 'Japanese kitchen knives',
      url: '',          // TODO: Seki / Sakai knife retailer
      payout: '¥15,000–80,000 typical. One of the best-converting gift categories.'
    },

    /* --- AI tools & online courses (see learn.html) ------------------ */
    claudeai: {
      label: 'Claude',
      url: '',          // TODO: Anthropic referral / affiliate link if available
      payout: 'Check current programme availability before promoting.'
    },
    chatgpt: {
      label: 'ChatGPT',
      url: '',          // TODO
      payout: 'No public affiliate programme at time of writing — link plain if so.'
    },
    perplexity: {
      label: 'Perplexity',
      url: '',          // TODO
      payout: 'Referral credit per signup.'
    },
    notionai: {
      label: 'Notion',
      url: '',          // TODO
      payout: '~$10 per paid signup, plus recurring on some plans.'
    },
    deepl: {
      label: 'DeepL',
      url: '',          // TODO
      payout: 'Recurring on Pro subscriptions. Strong fit for the Japan audience.'
    },
    grammarly: {
      label: 'Grammarly',
      url: '',          // TODO
      payout: '~$20 per paid conversion.'
    },
    coursera: {
      label: 'Coursera',
      url: '',          // TODO
      payout: '10–45% of course or subscription value.'
    },
    udemy: {
      label: 'Udemy',
      url: '',          // TODO
      payout: '~10–15%. Frequent sales convert well.'
    },

    /* --- Japanese language learning (see learn.html) ----------------- */
    wanikani: {
      label: 'WaniKani',
      url: '',          // TODO
      payout: 'Subscription. Lifetime plan is a large one-off order value.'
    },
    bunpro: {
      label: 'Bunpro',
      url: '',          // TODO
      payout: 'Recurring subscription.'
    },
    italki: {
      label: 'italki',
      url: '',          // TODO
      payout: '~$10 per student who books a first lesson. Reliable converter.'
    },
    preply: {
      label: 'Preply',
      url: '',          // TODO
      payout: 'Up to ~$100 per acquired student — highest payout on the Learn page.'
    },
    japanesepod: {
      label: 'JapanesePod101',
      url: '',          // TODO: Innovative Language affiliate
      payout: '~30–50% of subscription. Long-running programme.'
    },
    gogonihon: {
      label: 'Go! Go! Nihon',
      url: '',          // TODO: language school placement partner link
      payout: 'Per enrolled student — the highest value here, and it feeds your visa services.'
    },
    jlptbooks: {
      label: 'JLPT textbooks',
      url: '',          // TODO: Amazon JP / Rakuten textbook category
      payout: 'Small but very steady, and it peaks twice a year before the exams.'
    },

    /* --- Points, cashback & side income (see earn.html) -------------- */
    hapitas: {
      label: 'Hapitas',
      url: '',          // TODO: point site referral link
      payout: 'Referral share of what your referees earn — compounds over time.'
    },
    moppy: {
      label: 'Moppy',
      url: '',          // TODO
      payout: 'Referral bonus plus a share of referee earnings.'
    },
    chobirich: {
      label: 'Chobirich',
      url: '',          // TODO
      payout: 'Referral bonus.'
    },
    mercard: {
      label: 'Mercard (Mercari Card)',
      url: '',          // TODO: Mercari / Mercard referral
      payout: 'Per approved card. Popular with the resale and second-hand audience.'
    },
    paypaycard: {
      label: 'PayPay Card',
      url: '',          // TODO
      payout: 'Per approved card. Pairs with PayPay QR payments.'
    },
    eposcard: {
      label: 'Epos Card',
      url: '',          // TODO
      payout: 'Per approved card. Known for being approachable for new residents.'
    },
    simnorikae: {
      label: 'SIM switching (MNP) deals',
      url: '',          // TODO: comparison or carrier campaign link
      payout: 'Carrier MNP campaigns pay well and the audience switches yearly.'
    },
    rakutenmobile: {
      label: 'Rakuten Mobile',
      url: '',          // TODO
      payout: 'Per line activated, often several thousand points.'
    },
    mvno: {
      label: 'Budget MVNOs (IIJmio, mineo)',
      url: '',          // TODO
      payout: 'Per line. Lower payout than the majors but easier approval.'
    },
    furusatosites: {
      label: 'Furusato nozei',
      url: '',          // TODO: Rakuten Furusato / Satofull / Furunavi
      payout: 'Percentage of a large basket. Peaks hard every December.'
    },
    rakutensec: {
      label: 'Rakuten Securities',
      url: '',          // TODO
      payout: 'Per funded account. See the disclaimer on earn.html.'
    },
    sbisec: {
      label: 'SBI Securities',
      url: '',          // TODO
      payout: 'Per funded account. See the disclaimer on earn.html.'
    },
    ubereats: {
      label: 'Uber Eats courier',
      url: '',          // TODO: courier referral link
      payout: 'Per activated courier. Check the visa note before promoting.'
    },
    crowdworks: {
      label: 'CrowdWorks',
      url: '',          // TODO
      payout: 'Per registered worker.'
    },
    macromill: {
      label: 'Macromill surveys',
      url: '',          // TODO
      payout: 'Per registered panellist.'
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
