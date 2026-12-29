// i18n logic for Super Guide Japan

const translations = {
  en: {
    // Navigation
    "nav-transport": "Transport",
    "nav-connectivity": "Connectivity",
    "nav-itineraries": "Itineraries",
    "nav-living": "Living in Japan",
    "nav-start": "Start Here",
    "nav-get-help": "Get Help",

    // Hero
    "hero-updated": "Updated for 2026 Travelers & Expats",
    "hero-title": "Explore Japan with Confidence",
    "hero-desc": "Everything you need to navigate Japan seamlessly: bullet train booking, digital IC cards, best eSIMs, and verified local itineraries.",

    // Hero Quick Essentials
    "quick-rakuten-sub": "Guide & Bonus",
    "quick-esim-sub": "Instant Connection",
    "quick-wise-sub": "Banking & Transfers",
    "quick-klook-sub": "Tickets & Tours",

    // CTA
    "cta-services": "Visa & Translation Services",
    "cta-manners": "Japan Manners Checklist",
    "cta-rakuten": "Get Rakuten Card",

    // Hub A: Living, Ethics & Finance
    "hub-a-title": "Living, Ethics & Finance",
    "hub-a-desc": "Japan Manners & Rules, Rakuten Cards & Points, Visas, Housing, Banking, Rirekisho & Translations",

    // Hub B: Professional Services
    "hub-b-title": "Professional Services & Consultation",
    "hub-b-desc": "Fixed-price Visa Review, Certified Translation, City Hall Support & Rirekisho Writing",
    "hub-b-cta": "Request a Free Quote →",
    "hub-b-lang-note": "Support available in English, 日本語, नेपाली and हिन्दी",

    // Hub C: Travel Guides
    "hub-c-title": "Explore Japan: Top 10 Travel Guides",
    "hub-c-desc": "Iconic Spots, Budget Hotels & Onsen, Food, Theme Parks, Shopping",

    // Hub D: Culture
    "hub-d-title": "Japanese Culture & Anime",
    "hub-d-desc": "Top 10 Anime Movies, Documentaries, and Legendary Artists",

    // Added: services, newsletter, nav
    "nav-learn": "Learn",
    "nav-earn": "Earn",
    "learn-title": "Learn Japanese & Work Smarter",
    "learn-desc": "The tools that actually move you from “I can read hiragana” to passing JLPT and holding a meeting — plus the AI tools worth paying for when Japanese is not your first language.",
    "earn-title": "Earn Points & Cashback in Japan",
    "earn-desc": "Japan runs on points. Done properly, poi-katsu is worth ¥100,000–300,000 a year for an ordinary household — and most of it is money you were going to spend anyway.",
    "nav-shop": "Shop",
    "shop-title": "Shop Authentic Japan",
    "shop-desc": "Hina dolls from Iwatsuki, shincha from Chiran, kintsugi, kimono, washi and knives — where to buy the real thing, how to tell it from a copy, and how to get it shipped to you.",
    "cta-travel": "Book Tours & Tickets",
    "nav-travel": "Travel",
    "travel-title": "Book Your Japan Trip",
    "travel-desc": "We compare the booking platforms that actually work well in Japan, and point you at the right one for each part of your trip. Prices are the same as going direct.",
    "nav-services": "Services",
    "nav-guides": "Guides",
    "nav-pricing": "Pricing",
    "news-title": "Get the free Japan Arrival Checklist",
    "news-desc": "The 30 things to sort out in your first two weeks — visa, bank, SIM, city hall, rubbish rules. One email, no spam.",
    "news-placeholder": "your@email.com",
    "news-button": "Send me the checklist",

    // Services Page
    "svc-title": "Professional Services & Consultation",
    "svc-desc": "Expert help for foreigners navigating Japan's administrative, legal and professional systems. Transparent fixed prices — no hourly surprises.",
    "svc-trust-1": "EN / 日本語 / नेपाली / हिन्दी",
    "svc-trust-2": "Fixed upfront prices",
    "svc-trust-3": "Reply within 1 business day",
    "svc-trust-4": "Written quote before you pay",
    "svc-book": "Book this service",
    "svc-from": "From",
    "svc-per-page": "Per page, from",
    "svc-request-btn": "Request",
    "svc-1-title": "Visa Documentation & Review",
    "svc-1-desc": "Full document check and application preparation for Student, SSW (特定技能) and Work visas. We review every form against the current immigration checklist before you submit.",
    "svc-2-title": "Certified Translation",
    "svc-2-desc": "Certified translation of legal documents, tax forms, birth and marriage certificates and academic transcripts — Nepali or English into Japanese, and back.",
    "svc-3-title": "Residence Card & City Hall Support",
    "svc-3-desc": "Zairyu Card (在留カード) renewals and updates, address changes, National Health Insurance and pension registration. Accompaniment available in the Tokyo area.",
    "svc-4-title": "Rirekisho & Job Application Pack",
    "svc-4-desc": "A properly formatted Rirekisho (履歴書) and Shokumu Keirekisho (職務経歴書) written in natural business Japanese — the format Japanese recruiters actually expect.",
    "svc-retainer-badge": "Most popular",
    "svc-5-title": "Settle-In Support — monthly retainer",
    "svc-5-desc": "Your own bilingual contact for everything Japan throws at you: contracts, landlord disputes, tax notices, hospital visits, unreadable letters from the ward office. Cancel any month.",
    "svc-retainer-btn": "Start now",
    "svc-retainer-book": "or book a free 15-min intro call",
    "svc-how-title": "How it works",
    "svc-step-1-title": "1. Send your request",
    "svc-step-1-desc": "Pick a service below and share your visa type, deadline and question in English, Japanese, Nepali or Hindi.",
    "svc-step-2-title": "2. Confirm your written quote",
    "svc-step-2-desc": "We reply within one business day with the exact fixed price, checklist of documents and delivery date.",
    "svc-step-3-title": "3. Get it completed on time",
    "svc-step-3-desc": "No work starts and no fee is charged until you approve the quote. Support continues until handover.",

    // Consultation Form
    "form-title": "Request a Consultation",
    "form-sub": "We reply within one business day. No charge until you approve a written quote.",
    "form-name": "Full name",
    "form-email": "Email address",
    "form-phone": "Phone / WhatsApp",
    "form-visa": "Current visa status",
    "form-visa-ph": "e.g. Student, SSW, Work, Tourist",
    "form-service": "Service needed",
    "form-message": "How can we help?",
    "form-message-ph": "Briefly describe your situation, language preference and deadline.",
    "form-submit": "Submit Request",

    // Services FAQ
    "svc-faq-title": "Frequently Asked Questions",
    "svc-faq-1-q": "How fast do you reply to enquiries?",
    "svc-faq-1-a": "We reply within one business day by email (and WhatsApp or LINE if configured). Urgent translation or city hall requests should mention the deadline in the message.",
    "svc-faq-2-q": "Which languages do you support?",
    "svc-faq-2-a": "We support English, Japanese (日本語), Nepali (नेपाली) and Hindi (हिन्दी). You can message us in the language you are most comfortable with.",
    "svc-faq-3-q": "Do I have to pay before receiving a quote?",
    "svc-faq-3-a": "No. You always receive a written fixed-price quote and turnaround timeline first. Work begins only after you approve it.",
    "svc-faq-4-q": "Do you help outside Tokyo?",
    "svc-faq-4-a": "Yes. Visa document review, certified translations, Rirekisho writing and monthly Settle-In Support are handled remotely anywhere in Japan and overseas. In-person city hall accompaniment is available in the Tokyo area.",
    "svc-faq-5-q": "Are you licensed immigration lawyers (行政書士)?",
    "svc-faq-5-a": "No. We provide document preparation, translation, Rirekisho writing and administrative support. When a case requires legal representation or a licensed gyoseishoshi, we tell you clearly and refer you to one.",

    // Share Bar
    "share-title": "Share this guide",
    "share-copy": "Copy link",
    "share-copied": "Copied!",

    // Interactive Finder & Floating UI
    "search-guides-ph": "Search guides (visa, Rakuten, Kyoto, housing, Rirekisho...)",
    "filter-all": "All Guides",
    "filter-living": "Living & Visas",
    "filter-travel": "Travel",
    "filter-culture": "Culture & Anime",
    "float-help": "Need Help?",

    // Footer
    "footer-rights": "© 2026 superguidejapan.com. All rights reserved.",
    "footer-disclaimer": "Independent guide. Not affiliated with JR Group or Japan National Tourism Organization."
  },
  ja: {
    // Navigation
    "nav-transport": "交通機関",
    "nav-connectivity": "通信",
    "nav-itineraries": "旅行プラン",
    "nav-living": "日本での生活",
    "nav-start": "ここから始める",
    "nav-get-help": "相談する",

    // Hero
    "hero-updated": "2026年の旅行者と駐在員向けに更新",
    "hero-title": "自信を持って日本を探索",
    "hero-desc": "新幹線の予約、デジタルICカード、最高のeSIM、検証済みの現地の旅行プランなど、日本をスムーズに移動するために必要なすべてを提供します。",

    // Hero Quick Essentials
    "quick-rakuten-sub": "ガイド＆特典",
    "quick-esim-sub": "即時開通",
    "quick-wise-sub": "銀行＆送金",
    "quick-klook-sub": "チケット＆ツアー",

    // CTA
    "cta-services": "ビザおよび翻訳サービス",
    "cta-manners": "日本のマナーチェックリスト",
    "cta-rakuten": "楽天カードを申し込む",

    // Hub A: Living, Ethics & Finance
    "hub-a-title": "生活・倫理・金融",
    "hub-a-desc": "日本のマナーとルール、楽天カードとポイント、ビザ、住宅、銀行、履歴書・翻訳",

    // Hub B: Professional Services
    "hub-b-title": "専門サービス＆相談",
    "hub-b-desc": "明朗な固定料金のビザ書類確認、証明翻訳、市役所サポート、履歴書作成",
    "hub-b-cta": "無料見積もりを依頼する →",
    "hub-b-lang-note": "英語・日本語・ネパール語・ヒンディー語に対応",

    // Hub C: Travel Guides
    "hub-c-title": "日本を探索：トップ10旅行ガイド",
    "hub-c-desc": "象徴的なスポット、格安ホテルと温泉、食事、テーマパーク、ショッピング",

    // Hub D: Culture
    "hub-d-title": "日本の文化とアニメ",
    "hub-d-desc": "トップ10アニメ映画、ドキュメンタリー、伝説のアーティスト",

    // Added: services, newsletter, nav
    "nav-learn": "学ぶ",
    "nav-earn": "稼ぐ",
    "learn-title": "日本語を学び、賢く働く",
    "learn-desc": "「ひらがなが読める」段階からJLPT合格、そして会議で話せるレベルへ。日本語が母語でない人にこそ価値のあるAIツールもあわせて紹介します。",
    "earn-title": "日本でポイント・キャッシュバックを貯める",
    "earn-desc": "日本はポイント社会です。ポイ活を正しく行えば、一般的な家庭で年間10万〜30万円相当になります。しかもその大半は、もともと使う予定だったお金から生まれるものです。",
    "nav-shop": "ショップ",
    "shop-title": "本物の日本を買う",
    "shop-desc": "岩槻の雛人形、知覧の新茶、金継ぎ、着物、和紙、包丁 — 本物をどこで買うか、偽物との見分け方、そして海外への発送方法をご紹介します。",
    "cta-travel": "ツアー・チケットを予約",
    "nav-travel": "旅行予約",
    "travel-title": "日本旅行を予約する",
    "travel-desc": "日本で実際に使いやすい予約サイトを比較し、旅程の各場面に最適なサービスをご案内します。料金は公式サイトから直接予約する場合と同じです。",
    "nav-services": "サービス",
    "nav-guides": "ガイド",
    "nav-pricing": "料金",
    "news-title": "無料の「日本到着チェックリスト」を入手",
    "news-desc": "最初の2週間で片付けるべき30項目 — ビザ、銀行、SIM、市役所、ゴミ出しルール。メール1通のみ、スパムなし。",
    "news-placeholder": "your@email.com",
    "news-button": "チェックリストを送る",

    // Services Page
    "svc-title": "専門サービス＆相談",
    "svc-desc": "日本の行政・法務・就職の手続きに悩む外国人のための専門サポート。明朗な固定料金で、追加請求はありません。",
    "svc-trust-1": "英語・日本語・ネパール語・ヒンディー語",
    "svc-trust-2": "事前提示の固定料金",
    "svc-trust-3": "1営業日以内に返信",
    "svc-trust-4": "お支払い前に書面で見積提示",
    "svc-book": "このサービスを予約",
    "svc-from": "料金目安",
    "svc-per-page": "1ページあたり",
    "svc-request-btn": "相談・依頼",
    "svc-1-title": "ビザ書類確認・作成サポート",
    "svc-1-desc": "留学・特定技能・就労ビザの必要書類チェックと申請準備。提出前に最新の入管チェックリストに沿って全項目を確認します。",
    "svc-2-title": "証明付き翻訳（ネパール語・英語⇔日本語）",
    "svc-2-desc": "法律書類、納税証明、出生・婚姻証明書、成績証明書などの翻訳証明書付き翻訳に対応します。",
    "svc-3-title": "在留カード・市役所サポート",
    "svc-3-desc": "在留カードの更新・変更、住民登録、国民健康保険、年金手続きをサポート。東京エリアは同行も可能です。",
    "svc-4-title": "履歴書・職務経歴書パック",
    "svc-4-desc": "日本の採用担当者が読みやすい自然なビジネス日本語で、履歴書・職務経歴書を作成します。",
    "svc-retainer-badge": "人気No.1",
    "svc-5-title": "生活立ち上げサポート（月額）",
    "svc-5-desc": "賃貸契約、大家とのやり取り、税金の通知、病院、役所から届く書類など、日本での困りごとにバイリンガルが継続対応。いつでも解約可能です。",
    "svc-retainer-btn": "今すぐ始める",
    "svc-retainer-book": "または15分の無料相談を予約",
    "svc-how-title": "ご利用の流れ",
    "svc-step-1-title": "1. お問い合わせ送信",
    "svc-step-1-desc": "下のフォームから、在留資格・希望期限・ご相談内容を英語・日本語・ネパール語・ヒンディー語でお送りください。",
    "svc-step-2-title": "2. 書面見積もりの確認",
    "svc-step-2-desc": "1営業日以内に、確定料金・必要書類リスト・納期をご案内します。",
    "svc-step-3-title": "3. 納品までサポート",
    "svc-step-3-desc": "お見積もりにご同意いただくまで作業・請求は一切発生しません。",

    // Consultation Form
    "form-title": "相談を申し込む",
    "form-sub": "1営業日以内に返信します。書面見積もりにご同意いただくまで料金は発生しません。",
    "form-name": "お名前",
    "form-email": "メールアドレス",
    "form-phone": "電話 / WhatsApp",
    "form-visa": "現在の在留資格",
    "form-visa-ph": "例：留学、特定技能、就労、観光",
    "form-service": "ご希望のサービス",
    "form-message": "ご相談内容",
    "form-message-ph": "状況、希望言語、期限などを簡単にご記入ください。",
    "form-submit": "送信する",

    // Services FAQ
    "svc-faq-title": "よくある質問",
    "svc-faq-1-q": "返信までどれくらいかかりますか？",
    "svc-faq-1-a": "通常1営業日以内にメール（設定済みの場合はWhatsAppやLINEも可）で返信します。お急ぎの場合は期限をご記入ください。",
    "svc-faq-2-q": "どの言語に対応していますか？",
    "svc-faq-2-a": "英語・日本語・ネパール語・ヒンディー語に対応しています。話しやすい言語でお送りください。",
    "svc-faq-3-q": "見積もり前に支払いが必要ですか？",
    "svc-faq-3-a": "いいえ。必ず事前に固定料金の書面見積もりと納期をご提示し、ご同意いただいてから作業を開始します。",
    "svc-faq-4-q": "東京以外でも依頼できますか？",
    "svc-faq-4-a": "はい。ビザ書類確認、翻訳、履歴書作成、月額サポートは日本全国・海外からオンラインで対応可能です。市役所同行は東京エリアで対応します。",
    "svc-faq-5-q": "行政書士・弁護士ですか？",
    "svc-faq-5-a": "いいえ。当サイトは書類作成補助・翻訳・事務手続き支援を行います。法的代理や行政書士資格が必要な案件は、その旨をお伝えし専門家をご紹介します。",

    // Share Bar
    "share-title": "このガイドを共有",
    "share-copy": "リンクをコピー",
    "share-copied": "コピーしました！",

    // Interactive Finder & Floating UI
    "search-guides-ph": "ガイドを検索（ビザ、楽天、京都、住居、履歴書...）",
    "filter-all": "すべて",
    "filter-living": "生活・ビザ",
    "filter-travel": "旅行",
    "filter-culture": "文化・アニメ",
    "float-help": "無料相談",

    // Footer
    "footer-rights": "© 2026 superguidejapan.com. 無断複写・転載を禁じます。",
    "footer-disclaimer": "独立したガイド。JRグループや日本政府観光局とは提携していません。"
  },
  ne: {
    // Navigation
    "nav-transport": "यातायात",
    "nav-connectivity": "कनेक्टिभिटी",
    "nav-itineraries": "यात्रा योजनाहरू",
    "nav-living": "जापानमा बसोबास",
    "nav-start": "यहाँबाट सुरु गर्नुहोस्",
    "nav-get-help": "सहयोग लिनुहोस्",

    // Hero
    "hero-updated": "२०२६ यात्रु र प्रवासीहरूका लागि अद्यावधिक गरिएको",
    "hero-title": "आत्मविश्वासका साथ जापान अन्वेषण गर्नुहोस्",
    "hero-desc": "जापानमा सहजै यात्रा गर्न आवश्यक सबै कुरा: बुलेट ट्रेन बुकिंग, डिजिटल आईसी कार्ड, उत्कृष्ट ई-सिम र प्रमाणित स्थानीय यात्रा योजनाहरू।",

    // Hero Quick Essentials
    "quick-rakuten-sub": "गाइड र बोनस",
    "quick-esim-sub": "तुरुन्त कनेक्सन",
    "quick-wise-sub": "बैंक र रेमिट्यान्स",
    "quick-klook-sub": "टिकट र टुर",

    // CTA
    "cta-services": "भिसा र अनुवाद सेवाहरू",
    "cta-manners": "जापान शिष्टाचार चेकलिस्ट",
    "cta-rakuten": "राकुटेन कार्ड लिनुहोस्",

    // Hub A: Living, Ethics & Finance
    "hub-a-title": "बसोबास, नैतिकता र वित्त",
    "hub-a-desc": "जापान शिष्टाचार, राकुटेन कार्ड, भिसा, आवास, बैंकिङ, रिरेकिसो र अनुवाद",

    // Hub B: Professional Services
    "hub-b-title": "व्यावसायिक सेवाहरू र परामर्श",
    "hub-b-desc": "निश्चित मूल्यमा भिसा जाँच, प्रमाणित अनुवाद, सिटी हल सहयोग र रिरेकिसो लेखन",
    "hub-b-cta": "निःशुल्क कोटेशन माग्नुहोस् →",
    "hub-b-lang-note": "अंग्रेजी, 日本語, नेपाली र हिन्दीमा सहयोग उपलब्ध",

    // Hub C: Travel Guides
    "hub-c-title": "जापान अन्वेषण: शीर्ष 10 यात्रा गाइडहरू",
    "hub-c-desc": "प्रसिद्ध ठाउँहरू, बजेट होटल र ओन्सेन, खाना, थीम पार्क, किनमेल",

    // Hub D: Culture
    "hub-d-title": "जापानी संस्कृति र एनिमे",
    "hub-d-desc": "शीर्ष 10 एनिमे चलचित्र, वृत्तचित्र र दिग्गज कलाकारहरू",

    // Added: services, newsletter, nav
    "nav-learn": "सिक्नुहोस्",
    "nav-earn": "कमाउनुहोस्",
    "learn-title": "जापानी सिक्नुहोस्, चलाखीसँग काम गर्नुहोस्",
    "learn-desc": "“हिरागाना पढ्न सक्छु” भन्ने अवस्थाबाट JLPT पास गर्ने र बैठकमा बोल्न सक्ने स्तरसम्म पुर्‍याउने साधनहरू — साथै जापानी मातृभाषा नभएकाहरूका लागि उपयोगी AI उपकरणहरू।",
    "earn-title": "जापानमा पोइन्ट र क्यासब्याक कमाउनुहोस्",
    "earn-desc": "जापान पोइन्टमा चल्छ। सही तरिकाले पोइ-कात्सु गर्दा सामान्य परिवारका लागि वार्षिक १ लाखदेखि ३ लाख येनसम्म हुन्छ — र त्यसको धेरैजसो तपाईंले जसरी पनि खर्च गर्ने पैसाबाटै आउँछ।",
    "nav-shop": "पसल",
    "shop-title": "प्रामाणिक जापानी सामान किन्नुहोस्",
    "shop-desc": "इवात्सुकीका हिना पुतली, चिरानको शिन्चा, किन्त्सुगी, किमोनो, वाशी र चक्कु — साँचो सामान कहाँ किन्ने, नक्कलीबाट कसरी छुट्याउने, र आफ्नो देशसम्म कसरी पठाउने।",
    "cta-travel": "टुर र टिकट बुक गर्नुहोस्",
    "nav-travel": "यात्रा बुकिङ",
    "travel-title": "आफ्नो जापान यात्रा बुक गर्नुहोस्",
    "travel-desc": "जापानमा साँच्चै राम्रोसँग काम गर्ने बुकिङ प्लेटफर्महरू हामी तुलना गर्छौं, र तपाईंको यात्राको हरेक भागका लागि सही विकल्प सुझाउँछौं। मूल्य सिधै बुक गर्दा जत्तिकै हो।",
    "nav-services": "सेवाहरू",
    "nav-guides": "गाइडहरू",
    "nav-pricing": "मूल्य",
    "news-title": "निःशुल्क जापान आगमन चेकलिस्ट प्राप्त गर्नुहोस्",
    "news-desc": "पहिलो दुई हप्तामा मिलाउनुपर्ने ३० कुरा — भिसा, बैंक, सिम, सिटी हल, फोहोर नियम। एउटै इमेल, स्प्याम छैन।",
    "news-placeholder": "your@email.com",
    "news-button": "मलाई चेकलिस्ट पठाउनुहोस्",

    // Services Page
    "svc-title": "व्यावसायिक सेवाहरू र परामर्श",
    "svc-desc": "जापानको प्रशासनिक, कानुनी र व्यावसायिक प्रणाली बुझ्न विदेशीहरूका लागि विशेषज्ञ सहयोग। पारदर्शी निश्चित मूल्य — लुकेको शुल्क छैन।",
    "svc-trust-1": "EN / 日本語 / नेपाली / हिन्दी",
    "svc-trust-2": "पहिल्यै तय निश्चित मूल्य",
    "svc-trust-3": "१ कार्यदिनभित्र जवाफ",
    "svc-trust-4": "भुक्तानीअघि लिखित कोटेशन",
    "svc-book": "यो सेवा बुक गर्नुहोस्",
    "svc-from": "बाट",
    "svc-per-page": "प्रति पेज, बाट",
    "svc-request-btn": "अनुरोध",
    "svc-1-title": "भिसा कागजात जाँच र तयारी",
    "svc-1-desc": "विद्यार्थी, SSW (特定技能) र वर्किङ भिसाका लागि पूर्ण कागजात जाँच तथा आवेदन तयारी। बुझाउनुअघि इमिग्रेसन चेकलिस्ट अनुसार हरेक फारम जाँच गरिन्छ।",
    "svc-2-title": "प्रमाणित अनुवाद (नेपाली/अंग्रेजी ⇔ जापानी)",
    "svc-2-desc": "कानुनी कागजात, कर फारम, जन्म/विवाह दर्ता र शैक्षिक प्रमाणपत्रहरूको इमिग्रेसन तथा सिटी हलमा मान्य हुने प्रमाणित अनुवाद।",
    "svc-3-title": "जाइरयु कार्ड र सिटी हल सहयोग",
    "svc-3-desc": "जाइरयु कार्ड (在留カード) नवीकरण, ठेगाना परिवर्तन, राष्ट्रिय स्वास्थ्य बीमा र पेन्सन दर्ता सहयोग। टोकियो क्षेत्रमा सँगै जाने सेवा पनि उपलब्ध।",
    "svc-4-title": "रिरेकिसो र जागिर आवेदन प्याक",
    "svc-4-desc": "जापानी रोजगारदाताले अपेक्षा गर्ने सही फर्म्याट र स्वाभाविक जापानी भाषामा रिरेकिसो (履歴書) र शोकुमु केइरेकिसो (職務経歴書) लेखन।",
    "svc-retainer-badge": "सबैभन्दा लोकप्रिय",
    "svc-5-title": "सेटल-इन सपोर्ट — मासिक प्याकेज",
    "svc-5-desc": "भाडा सम्झौता, घरबेटीसँगको समस्या, करका चिठी, अस्पताल वा वार्ड अफिसका बुझ्न गाह्रो कागजपत्रका लागि तपाईंको द्विभाषी सहयोगी। जुनसुकै महिना रद्द गर्न मिल्छ।",
    "svc-retainer-btn": "अहिले सुरु गर्नुहोस्",
    "svc-retainer-book": "वा १५ मिनेटको निःशुल्क कल बुक गर्नुहोस्",
    "svc-how-title": "यसले कसरी काम गर्छ?",
    "svc-step-1-title": "१. आफ्नो अनुरोध पठाउनुहोस्",
    "svc-step-1-desc": "तल सेवा छान्नुहोस् र अंग्रेजी, जापानी, नेपाली वा हिन्दीमा आफ्नो भिसा स्थिति, समयसीमा र प्रश्न लेख्नुहोस्।",
    "svc-step-2-title": "२. लिखित कोटेशन पुष्टि गर्नुहोस्",
    "svc-step-2-desc": "हामी १ कार्यदिनभित्र निश्चित मूल्य, आवश्यक कागजात सूची र तयार हुने मिति पठाउँछौं।",
    "svc-step-3-title": "३. समयमै काम सम्पन्न पाउनुहोस्",
    "svc-step-3-desc": "तपाईंले कोटेशन स्वीकार नगरेसम्म कुनै काम सुरु हुँदैन र कुनै शुल्क लाग्दैन।",

    // Consultation Form
    "form-title": "परामर्शको लागि अनुरोध",
    "form-sub": "हामी १ कार्यदिनभित्र जवाफ दिन्छौं। लिखित कोटेशन स्वीकार नगरेसम्म कुनै शुल्क लाग्दैन।",
    "form-name": "पूरा नाम",
    "form-email": "इमेल ठेगाना",
    "form-phone": "फोन / WhatsApp",
    "form-visa": "हालको भिसा स्थिति",
    "form-visa-ph": "जस्तै: Student, SSW, Work, Tourist",
    "form-service": "आवश्यक सेवा",
    "form-message": "हामी कसरी सहयोग गर्न सक्छौं?",
    "form-message-ph": "आफ्नो स्थिति, चाहेको भाषा र समयसीमा छोटकरीमा लेख्नुहोस्।",
    "form-submit": "अनुरोध पठाउनुहोस्",

    // Services FAQ
    "svc-faq-title": "बारम्बार सोधिने प्रश्नहरू",
    "svc-faq-1-q": "तपाईंहरू कति छिटो जवाफ दिनुहुन्छ?",
    "svc-faq-1-a": "हामी १ कार्यदिनभित्र इमेल (वा सेटअप भएमा WhatsApp / LINE) मार्फत जवाफ दिन्छौं। जरुरी अनुवाद वा सिटी हल काम भए समयसीमा सन्देशमा उल्लेख गर्नुहोस्।",
    "svc-faq-2-q": "कुन-कुन भाषामा सहयोग पाइन्छ?",
    "svc-faq-2-a": "अंग्रेजी, जापानी (日本語), नेपाली र हिन्दीमा सहयोग उपलब्ध छ। तपाईंलाई सजिलो लाग्ने भाषामा लेख्न सक्नुहुन्छ।",
    "svc-faq-3-q": "कोटेशन पाउनुअघि नै पैसा तिर्नुपर्छ?",
    "svc-faq-3-a": "पर्दैन। पहिले लिखित निश्चित मूल्य र समयसीमा पठाइन्छ। तपाईंले मन्जुर गरेपछि मात्र काम सुरु हुन्छ।",
    "svc-faq-4-q": "टोकियो बाहिरबाट पनि सेवा लिन मिल्छ?",
    "svc-faq-4-a": "मिल्छ। भिसा कागजात जाँच, प्रमाणित अनुवाद, रिरेकिसो लेखन र मासिक सपोर्ट जापानभरि र विदेशबाट अनलाइनमार्फत हुन्छ। प्रत्यक्ष सिटी हल सहयोग टोकियो क्षेत्रमा उपलब्ध छ।",
    "svc-faq-5-q": "के तपाईंहरू लाइसेन्सप्राप्त इमिग्रेसन वकिल (行政書士) हो?",
    "svc-faq-5-a": "होइन। हामी कागजात तयारी, अनुवाद, रिरेकिसो र प्रशासनिक सहयोग दिन्छौं। कानुनी प्रतिनिधित्व वा लाइसेन्सप्राप्त ग्योसेइशोशी चाहिने केस भए स्पष्ट जानकारी दिई रिफर गर्छौं।",

    // Share Bar
    "share-title": "यो गाइड सेयर गर्नुहोस्",
    "share-copy": "लिङ्क कपी गर्नुहोस्",
    "share-copied": "कपी भयो!",

    // Interactive Finder & Floating UI
    "search-guides-ph": "गाइड खोज्नुहोस् (भिसा, राकुटेन, क्योटो, आवास, रिरेकिसो...)",
    "filter-all": "सबै गाइड",
    "filter-living": "बसोबास र भिसा",
    "filter-travel": "यात्रा",
    "filter-culture": "संस्कृति र एनिमे",
    "float-help": "सहयोग चाहियो?",

    // Footer
    "footer-rights": "© 2026 superguidejapan.com. सबै अधिकार सुरक्षित।",
    "footer-disclaimer": "स्वतन्त्र गाइड। JR समूह वा जापान राष्ट्रिय पर्यटन संगठनसँग सम्बद्ध छैन।"
  },
  hi: {
    // Navigation
    "nav-transport": "परिवहन",
    "nav-connectivity": "कनेक्टिविटी",
    "nav-itineraries": "यात्रा कार्यक्रम",
    "nav-living": "जापान में रहन-सहन",
    "nav-start": "यहाँ से शुरू करें",
    "nav-get-help": "सहायता लें",

    // Hero
    "hero-updated": "2026 यात्रियों और प्रवासियों के लिए अपडेट किया गया",
    "hero-title": "आत्मविश्वास के साथ जापान का अन्वेषण करें",
    "hero-desc": "जापान में आसानी से नेविगेट करने के लिए आपको जो कुछ भी चाहिए: बुलेट ट्रेन बुकिंग, डिजिटल आईसी कार्ड, सर्वश्रेष्ठ ई-सिम और सत्यापित स्थानीय यात्रा कार्यक्रम।",

    // Hero Quick Essentials
    "quick-rakuten-sub": "गाइड और बोनस",
    "quick-esim-sub": "तुरंत कनेक्शन",
    "quick-wise-sub": "बैंकिंग और ट्रांसफ़र",
    "quick-klook-sub": "टिकट और टूर",

    // CTA
    "cta-services": "वीज़ा और अनुवाद सेवाएँ",
    "cta-manners": "जापान शिष्टाचार चेकलिस्ट",
    "cta-rakuten": "राकुटेन कार्ड प्राप्त करें",

    // Hub A: Living, Ethics & Finance
    "hub-a-title": "रहन-सहन, नैतिकता और वित्त",
    "hub-a-desc": "जापान शिष्टाचार, राकुटेन कार्ड, वीज़ा, आवास, बैंकिंग, रिरेकिशो और अनुवाद",

    // Hub B: Professional Services
    "hub-b-title": "पेशेवर सेवाएँ और परामर्श",
    "hub-b-desc": "निश्चित मूल्य पर वीज़ा समीक्षा, प्रमाणित अनुवाद, सिटी हॉल सहायता और रिरेकिशो लेखन",
    "hub-b-cta": "मुफ़्त कोटेशन माँगें →",
    "hub-b-lang-note": "अंग्रेज़ी, 日本語, नेपाली और हिन्दी में सहायता उपलब्ध",

    // Hub C: Travel Guides
    "hub-c-title": "जापान का अन्वेषण करें: शीर्ष 10 यात्रा गाइड",
    "hub-c-desc": "प्रतिष्ठित स्थान, बजट होटल और ओनसेन, भोजन, थीम पार्क, खरीदारी",

    // Hub D: Culture
    "hub-d-title": "जापानी संस्कृति और एनीमे",
    "hub-d-desc": "शीर्ष 10 एनीमे फिल्में, वृत्तचित्र, और महान कलाकार",

    // Added: services, newsletter, nav
    "nav-learn": "सीखें",
    "nav-earn": "कमाएँ",
    "learn-title": "जापानी सीखें, समझदारी से काम करें",
    "learn-desc": "“मैं हिरागाना पढ़ लेता हूँ” से JLPT पास करने और मीटिंग में बात करने तक पहुँचाने वाले साधन — साथ ही वे AI टूल जो तब काम आते हैं जब जापानी आपकी पहली भाषा नहीं है।",
    "earn-title": "जापान में पॉइंट और कैशबैक कमाएँ",
    "earn-desc": "जापान पॉइंट पर चलता है। सही ढंग से किया जाए तो पोइ-कात्सु एक सामान्य परिवार के लिए सालाना ¥1,00,000–3,00,000 का होता है — और इसका ज़्यादातर हिस्सा उसी पैसे से आता है जो आप वैसे भी खर्च करने वाले थे।",
    "nav-shop": "शॉप",
    "shop-title": "असली जापानी सामान खरीदें",
    "shop-desc": "इवात्सुकी की हिना गुड़ियाँ, चिरान की शिंचा, किंत्सुगी, किमोनो, वाशी और चाकू — असली सामान कहाँ से खरीदें, नक़ल को कैसे पहचानें, और उसे अपने देश कैसे मँगवाएँ।",
    "cta-travel": "टूर और टिकट बुक करें",
    "nav-travel": "यात्रा बुकिंग",
    "travel-title": "अपनी जापान यात्रा बुक करें",
    "travel-desc": "हम उन बुकिंग प्लेटफ़ॉर्म की तुलना करते हैं जो जापान में वाकई अच्छे से काम करते हैं, और आपकी यात्रा के हर हिस्से के लिए सही विकल्प बताते हैं। क़ीमत सीधे बुक करने जितनी ही रहती है।",
    "nav-services": "सेवाएँ",
    "nav-guides": "गाइड",
    "nav-pricing": "मूल्य",
    "news-title": "मुफ़्त जापान अराइवल चेकलिस्ट पाएँ",
    "news-desc": "पहले दो हफ़्तों में निपटाने वाली 30 चीज़ें — वीज़ा, बैंक, सिम, सिटी हॉल, कचरा नियम। एक ईमेल, कोई स्पैम नहीं।",
    "news-placeholder": "your@email.com",
    "news-button": "मुझे चेकलिस्ट भेजें",

    // Services Page
    "svc-title": "पेशेवर सेवाएँ और परामर्श",
    "svc-desc": "जापान की प्रशासनिक, कानूनी और पेशेवर प्रणालियों को समझने में विदेशियों के लिए विशेषज्ञ सहायता। पारदर्शी निश्चित मूल्य — कोई छिपा शुल्क नहीं।",
    "svc-trust-1": "EN / 日本語 / नेपाली / हिन्दी",
    "svc-trust-2": "पहले से तय निश्चित मूल्य",
    "svc-trust-3": "1 कार्यदिवस में जवाब",
    "svc-trust-4": "भुगतान से पहले लिखित कोटेशन",
    "svc-book": "यह सेवा बुक करें",
    "svc-from": "से",
    "svc-per-page": "प्रति पेज, से",
    "svc-request-btn": "अनुरोध करें",
    "svc-1-title": "वीज़ा दस्तावेज़ जाँच और तैयारी",
    "svc-1-desc": "स्टूडेंट, SSW (特定技能) और वर्क वीज़ा के लिए पूर्ण दस्तावेज़ जाँच और आवेदन तैयारी। जमा करने से पहले वर्तमान इमिग्रेशन चेकलिस्ट के अनुसार हर फ़ॉर्म की समीक्षा।",
    "svc-2-title": "प्रमाणित अनुवाद (नेपाली/अंग्रेज़ी ⇔ जापानी)",
    "svc-2-desc": "कानूनी दस्तावेज़, टैक्स फ़ॉर्म, जन्म/विवाह प्रमाणपत्र और शैक्षणिक ट्रांसक्रिप्ट का इमिग्रेशन और सिटी हॉल के लिए मान्य प्रमाणित अनुवाद।",
    "svc-3-title": "रेज़िडेंस कार्ड और सिटी हॉल सहायता",
    "svc-3-desc": "ज़ायरयू कार्ड (在留カード) नवीनीकरण, पता परिवर्तन, राष्ट्रीय स्वास्थ्य बीमा और पेंशन पंजीकरण। टोक्यो क्षेत्र में साथ जाने की सुविधा उपलब्ध।",
    "svc-4-title": "रिरेकिशो और जॉब एप्लिकेशन पैक",
    "svc-4-desc": "स्वाभाविक बिज़नेस जापानी भाषा में सही फ़ॉर्मेट के साथ तैयार रिरेकिशो (履歴書) और शोकुमु केइरेकिशो (職務経歴書)।",
    "svc-retainer-badge": "सबसे लोकप्रिय",
    "svc-5-title": "सेटल-इन सपोर्ट — मासिक पैकेज",
    "svc-5-desc": "किराया अनुबंध, मकान मालिक के मुद्दे, टैक्स नोटिस, अस्पताल या वार्ड ऑफ़िस के कठिन पत्रों के लिए आपका द्विभाषी संपर्क। कभी भी रद्द करें।",
    "svc-retainer-btn": "अभी शुरू करें",
    "svc-retainer-book": "या 15 मिनट की मुफ़्त कॉल बुक करें",
    "svc-how-title": "यह कैसे काम करता है",
    "svc-step-1-title": "1. अपना अनुरोध भेजें",
    "svc-step-1-desc": "नीचे सेवा चुनें और अंग्रेज़ी, जापानी, नेपाली या हिन्दी में अपनी वीज़ा स्थिति, समयसीमा और प्रश्न बताएँ।",
    "svc-step-2-title": "2. लिखित कोटेशन की पुष्टि करें",
    "svc-step-2-desc": "हम 1 कार्यदिवस में सटीक निश्चित मूल्य, आवश्यक दस्तावेज़ सूची और डिलीवरी तारीख भेजेंगे।",
    "svc-step-3-title": "3. समय पर पूरा काम पाएँ",
    "svc-step-3-desc": "जब तक आप कोटेशन को मंज़ूरी नहीं देते, कोई काम शुरू नहीं होता और कोई शुल्क नहीं लिया जाता।",

    // Consultation Form
    "form-title": "परामर्श का अनुरोध",
    "form-sub": "हम 1 कार्यदिवस में जवाब देते हैं। लिखित कोटेशन की मंज़ूरी से पहले कोई शुल्क नहीं।",
    "form-name": "पूरा नाम",
    "form-email": "ईमेल पता",
    "form-phone": "फ़ोन / WhatsApp",
    "form-visa": "वर्तमान वीज़ा स्थिति",
    "form-visa-ph": "उदा.: Student, SSW, Work, Tourist",
    "form-service": "आवश्यक सेवा",
    "form-message": "हम कैसे मदद कर सकते हैं?",
    "form-message-ph": "अपनी स्थिति, पसंदीदा भाषा और समयसीमा संक्षेप में लिखें।",
    "form-submit": "अनुरोध भेजें",

    // Services FAQ
    "svc-faq-title": "अक्सर पूछे जाने वाले प्रश्न",
    "svc-faq-1-q": "आप कितनी जल्दी जवाब देते हैं?",
    "svc-faq-1-a": "हम 1 कार्यदिवस में ईमेल (या कॉन्फ़िगर होने पर WhatsApp/LINE) से जवाब देते हैं। तत्काल अनुरोध के लिए समयसीमा अवश्य लिखें।",
    "svc-faq-2-q": "किन भाषाओं में सहायता मिलती है?",
    "svc-faq-2-a": "अंग्रेज़ी, जापानी (日本語), नेपाली और हिन्दी में सहायता उपलब्ध है। आप अपनी पसंदीदा भाषा में लिख सकते हैं।",
    "svc-faq-3-q": "क्या कोटेशन से पहले भुगतान करना होता है?",
    "svc-faq-3-a": "नहीं। आपको हमेशा पहले निश्चित मूल्य का लिखित कोटेशन और समयसीमा मिलती है। आपकी मंज़ूरी के बाद ही काम शुरू होता है।",
    "svc-faq-4-q": "क्या आप टोक्यो के बाहर भी मदद करते हैं?",
    "svc-faq-4-a": "हाँ। वीज़ा दस्तावेज़ समीक्षा, अनुवाद, रिरेकिशो लेखन और मासिक सपोर्ट पूरे जापान और विदेश से ऑनलाइन उपलब्ध हैं। सिटी हॉल में प्रत्यक्ष सहायता टोक्यो क्षेत्र में उपलब्ध है।",
    "svc-faq-5-q": "क्या आप लाइसेंसधारी इमिग्रेशन वकील (行政書士) हैं?",
    "svc-faq-5-a": "नहीं। हम दस्तावेज़ तैयारी, अनुवाद, रिरेकिशो लेखन और प्रशासनिक सहायता प्रदान करते हैं। कानूनी प्रतिनिधित्व या ग्योसेइशोशी की ज़रूरत होने पर हम साफ़ बताकर विशेषज्ञ से जोड़ते हैं।",

    // Share Bar
    "share-title": "इस गाइड को शेयर करें",
    "share-copy": "लिंक कॉपी करें",
    "share-copied": "कॉपी हो गया!",

    // Interactive Finder & Floating UI
    "search-guides-ph": "गाइड खोजें (वीज़ा, राकुटेन, क्योटो, आवास, रिरेकिशो...)",
    "filter-all": "सभी गाइड",
    "filter-living": "रहन-सहन और वीज़ा",
    "filter-travel": "यात्रा",
    "filter-culture": "संस्कृति और एनीमे",
    "float-help": "सहायता चाहिए?",

    // Footer
    "footer-rights": "© 2026 superguidejapan.com. सर्वाधिकार सुरक्षित।",
    "footer-disclaimer": "स्वतंत्र गाइड। जेआर ग्रुप या जापान राष्ट्रीय पर्यटन संगठन से संबद्ध नहीं।"
  }
};

const RTL_LANGS = [];

function getTranslation(key, lang) {
  const active = lang || document.documentElement.lang || 'en';
  const dict = translations[active] || translations.en;
  return dict[key] !== undefined ? dict[key] : (translations.en[key] || '');
}
window.sgjTranslate = getTranslation;

function changeLanguage(lang) {
  if (!translations[lang]) lang = 'en';
  try { localStorage.setItem('sgj_lang', lang); } catch (e) { /* private mode */ }

  // Tell browsers and search engines which language is actually rendered.
  document.documentElement.lang = lang;
  document.documentElement.dir = RTL_LANGS.indexOf(lang) === -1 ? 'ltr' : 'rtl';

  const select = document.getElementById('lang-select');
  if (select) select.value = lang;

  const dict = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const value = dict[key];
    if (value === undefined) return;

    // textContent, not innerHTML: translations are data, and one stray
    // '<' in a future string should never become markup.
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = value;
    } else {
      el.textContent = value;
    }
  });

  if (typeof window.sgjTrack === 'function') {
    window.sgjTrack('language_change', { lang: lang });
  }
}

function detectLanguage() {
  // Explicit ?lang= wins over saved preference so shared links always open
  // in the intended language (e.g. ?lang=ne for Nepali readers).
  const param = new URLSearchParams(location.search).get('lang');
  if (param && translations[param]) return param;

  let saved = null;
  try { saved = localStorage.getItem('sgj_lang'); } catch (e) { /* ignore */ }
  if (saved && translations[saved]) return saved;

  const browser = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return translations[browser] ? browser : 'en';
}

document.addEventListener('DOMContentLoaded', () => {
  changeLanguage(detectLanguage());

  const select = document.getElementById('lang-select');
  if (select) {
    select.addEventListener('change', (e) => changeLanguage(e.target.value));
  }
});
