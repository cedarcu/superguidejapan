/**
 * Super Guide Japan — form backend.
 *
 * Receives submissions from the website's own forms, appends them to a
 * Google Sheet, emails you a notification, and sends the visitor an
 * auto-reply in their own language.
 *
 * Setup is in this folder's README.md. Short version:
 *   1. sheets.new  →  Extensions  →  Apps Script
 *   2. Paste this file over Code.gs
 *   3. Edit CONFIG below
 *   4. Run setup() once and grant permissions
 *   5. Deploy  →  New deployment  →  Web app
 *        Execute as: Me
 *        Who has access: Anyone
 *   6. Copy the /exec URL into forms.endpoint in js/config.js
 */

/* ====================== CONFIG — EDIT THIS ====================== */
var CONFIG = {
  // Where you want to be notified of new enquiries.
  notifyEmail: 'superguidejapan@gmail.com',

  // The name and reply-to address the visitor sees on the auto-reply.
  fromName: 'Super Guide Japan',
  replyTo: 'superguidejapan@gmail.com',

  // How you want to hear about new submissions.
  //
  //   'instant' — an email per submission. Costs 2 emails per lead.
  //   'digest'  — one summary email a day. Costs 1 email per lead, so it
  //               roughly doubles how many you can take on a free Gmail
  //               account. Requires the daily trigger (see README).
  //   'off'     — no notification; watch the spreadsheet yourself.
  //
  // A free gmail.com account can send 100 emails a day. Workspace allows
  // 1,500. Rows are always written to the sheet regardless of the quota,
  // so a lead is never lost even if email sending fails.
  notifyMode: 'instant',

  // Only accept posts from your own site. Leave [] to accept anything
  // (useful while testing from a local server).
  allowedOrigins: [
    'https://superguidejapan.com',
    'https://www.superguidejapan.com'
  ],

  // Send the visitor an auto-reply. Set false to only record + notify.
  autoReply: true,

  // Tab names inside the spreadsheet.
  sheets: {
    consultation: 'Consultations',
    newsletter: 'Newsletter',
    errors: 'Errors'
  }
};
/* ================================================================ */


var COLUMNS = {
  consultation: ['Timestamp', 'Name', 'Email', 'Phone', 'Visa status',
                 'Service', 'Message', 'Language', 'Page', 'Status', 'Notes'],
  newsletter:   ['Timestamp', 'Email', 'Language', 'Page', 'Status']
};


/* ---------------------------------------------------------------
 * Entry points
 * ------------------------------------------------------------- */

function doGet() {
  // Health check — open the /exec URL in a browser to confirm it is live.
  return json({ ok: true, service: 'Super Guide Japan forms', time: new Date().toISOString() });
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return json({ ok: false, error: 'empty_request' });
    }

    var data = JSON.parse(e.postData.contents);

    // Honeypot — bots fill hidden fields. Return success so they stop retrying.
    if (data._gotcha) return json({ ok: true });

    if (!originAllowed(data.origin)) {
      return json({ ok: false, error: 'origin_not_allowed' });
    }

    var kind = data.form === 'newsletter' ? 'newsletter' : 'consultation';

    var email = String(data.email || '').trim();
    if (!isEmail(email)) return json({ ok: false, error: 'invalid_email' });

    if (kind === 'consultation' && !String(data.message || '').trim()) {
      return json({ ok: false, error: 'missing_message' });
    }

    // Serialise appends so two submissions never land on the same row.
    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      if (isDuplicate(kind, email)) {
        return json({ ok: true, duplicate: true });
      }
      record(kind, data, email);
    } finally {
      lock.releaseLock();
    }

    // The row is already saved. From here nothing is allowed to throw:
    // a quota error must not tell the visitor their message failed, or
    // they will submit again and you will answer the same lead twice.
    if (CONFIG.notifyMode === 'instant') {
      safely('notifyOwner', function () { notifyOwner(kind, data, email); });
    }
    if (CONFIG.autoReply) {
      safely('sendAutoReply', function () { sendAutoReply(kind, data, email); });
    }

    return json({ ok: true });

  } catch (err) {
    logError(err, e);
    return json({ ok: false, error: 'server_error' });
  }
}


/* ---------------------------------------------------------------
 * Storage
 * ------------------------------------------------------------- */

function record(kind, data, email) {
  var sheet = sheetFor(kind);
  var now = new Date();

  var row = kind === 'newsletter'
    ? [now, email, data.lang || '', data.page || '', 'New']
    : [now, data.name || '', email, data.phone || '', data.visa_status || '',
       data.service || '', data.message || '', data.lang || '', data.page || '',
       'New', ''];

  sheet.appendRow(row);
}

function sheetFor(kind) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var name = CONFIG.sheets[kind];
  var sheet = ss.getSheetByName(name);

  if (!sheet) {
    sheet = ss.insertSheet(name);
    var headers = COLUMNS[kind];
    sheet.getRange(1, 1, 1, headers.length).setValues([headers])
         .setFontWeight('bold').setBackground('#f1f5f9');
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).createFilter();
  }
  return sheet;
}

/**
 * Guards against a visitor double-clicking submit. Looks only at the last
 * 20 rows so the check stays fast as the sheet grows.
 */
function isDuplicate(kind, email) {
  var sheet = sheetFor(kind);
  var last = sheet.getLastRow();
  if (last < 2) return false;

  var start = Math.max(2, last - 19);
  var emailCol = kind === 'newsletter' ? 2 : 3;
  var rows = sheet.getRange(start, 1, last - start + 1, emailCol).getValues();
  var cutoff = Date.now() - 2 * 60 * 1000;   // 2 minutes

  for (var i = 0; i < rows.length; i++) {
    var ts = rows[i][0];
    var rowEmail = String(rows[i][emailCol - 1] || '').toLowerCase();
    if (rowEmail === email.toLowerCase() && ts instanceof Date && ts.getTime() > cutoff) {
      return true;
    }
  }
  return false;
}


/* ---------------------------------------------------------------
 * Email
 * ------------------------------------------------------------- */

function notifyOwner(kind, data, email) {
  if (!CONFIG.notifyEmail) return;

  // Protect the visitor-facing auto-replies when the daily quota runs low.
  if (quotaLeft() <= QUOTA_RESERVE) {
    logError(new Error('notifyOwner skipped: daily email quota nearly exhausted ('
      + quotaLeft() + ' left). The lead is in the sheet.'), null);
    return;
  }

  var subject = kind === 'newsletter'
    ? 'New newsletter signup'
    : 'New consultation request: ' + (data.service || 'General');

  var lines = [];
  Object.keys(data).forEach(function (k) {
    if (k === '_gotcha' || k === 'form' || k === 'origin') return;
    if (data[k]) lines.push('<tr><td style="padding:6px 14px 6px 0;color:#64748b;vertical-align:top">'
      + escapeHtml(k) + '</td><td style="padding:6px 0">' + escapeHtml(String(data[k])) + '</td></tr>');
  });

  var html =
    '<div style="font-family:system-ui,-apple-system,sans-serif;max-width:640px">'
    + '<h2 style="margin:0 0 4px">' + escapeHtml(subject) + '</h2>'
    + '<p style="color:#64748b;margin:0 0 18px">Reply directly to this email to answer the sender.</p>'
    + '<table style="border-collapse:collapse;font-size:14px">' + lines.join('') + '</table>'
    + '<p style="margin-top:24px"><a href="' + SpreadsheetApp.getActiveSpreadsheet().getUrl()
    + '" style="color:#dc2626">Open the spreadsheet →</a></p></div>';

  MailApp.sendEmail({
    to: CONFIG.notifyEmail,
    subject: subject,
    htmlBody: html,
    name: CONFIG.fromName,
    replyTo: email               // hitting Reply answers the visitor
  });
}

function sendAutoReply(kind, data, email) {
  var lang = ['en', 'ja', 'ne', 'hi'].indexOf(data.lang) === -1 ? 'en' : data.lang;
  var t = REPLIES[lang][kind];
  var name = String(data.name || '').trim();

  var greeting = name ? t.hiName.replace('{name}', escapeHtml(name)) : t.hi;

  var html =
    '<div style="font-family:system-ui,-apple-system,sans-serif;max-width:560px;'
    + 'color:#0f172a;line-height:1.65">'
    + '<p style="font-size:20px;font-weight:700;color:#dc2626;margin:0 0 20px">'
    + 'SuperGuide<span style="color:#0f172a">Japan</span></p>'
    + '<p>' + greeting + '</p>'
    + t.body
    + '<p style="margin-top:28px;padding-top:18px;border-top:1px solid #e2e8f0;'
    + 'color:#64748b;font-size:13px">' + t.signoff + '<br>'
    + '<a href="https://superguidejapan.com" style="color:#dc2626">superguidejapan.com</a></p>'
    + '</div>';

  MailApp.sendEmail({
    to: email,
    subject: t.subject,
    htmlBody: html,
    name: CONFIG.fromName,
    replyTo: CONFIG.replyTo
  });
}


/* ---------------------------------------------------------------
 * Auto-reply copy, in the language the visitor was reading.
 * ------------------------------------------------------------- */

var REPLIES = {
  en: {
    consultation: {
      subject: 'We received your request — Super Guide Japan',
      hi: 'Hello,', hiName: 'Hello {name},',
      body: '<p>Thank you for getting in touch. We have your request and will reply '
          + 'within one business day.</p>'
          + '<p>If your matter is urgent, just reply to this email and it will reach us directly.</p>'
          + '<p><strong>What happens next:</strong> we review what you have sent, then come back '
          + 'with a written quote and the documents we need from you. There is no charge until '
          + 'you approve that quote.</p>',
      signoff: 'Super Guide Japan'
    },
    newsletter: {
      subject: 'Your Japan Arrival Checklist',
      hi: 'Hello,', hiName: 'Hello {name},',
      body: '<p>Thanks for subscribing. Your Japan Arrival Checklist covers the 30 things worth '
          + 'sorting out in your first two weeks — residence card, bank account, SIM, city hall '
          + 'registration and the rubbish rules nobody explains.</p>'
          + '<p><a href="https://superguidejapan.com/guides/sim-banking-setup.html" '
          + 'style="color:#dc2626;font-weight:600">Start with SIM &amp; banking setup →</a></p>'
          + '<p>We send one email at a time, and you can unsubscribe whenever you like.</p>',
      signoff: 'Super Guide Japan'
    }
  },
  ja: {
    consultation: {
      subject: 'お問い合わせを受け付けました — Super Guide Japan',
      hi: 'お問い合わせありがとうございます。', hiName: '{name} 様',
      body: '<p>お問い合わせを承りました。1営業日以内にご返信いたします。</p>'
          + '<p>お急ぎの場合は、このメールにそのままご返信ください。</p>'
          + '<p><strong>今後の流れ：</strong>内容を確認のうえ、お見積りと必要書類をご案内いたします。'
          + 'お見積りにご同意いただくまで費用は一切かかりません。</p>',
      signoff: 'Super Guide Japan'
    },
    newsletter: {
      subject: '「日本到着チェックリスト」をお届けします',
      hi: 'ご登録ありがとうございます。', hiName: '{name} 様',
      body: '<p>ご登録ありがとうございます。「日本到着チェックリスト」では、最初の2週間で'
          + '済ませておきたい30項目 — 在留カード、銀行口座、SIM、市役所での手続き、'
          + 'ゴミ出しのルールまでをまとめています。</p>'
          + '<p><a href="https://superguidejapan.com/guides/sim-banking-setup.html" '
          + 'style="color:#dc2626;font-weight:600">まずはSIMと銀行の手続きから →</a></p>'
          + '<p>配信は1通ずつ、配信停止はいつでも可能です。</p>',
      signoff: 'Super Guide Japan'
    }
  },
  ne: {
    consultation: {
      subject: 'तपाईंको अनुरोध प्राप्त भयो — Super Guide Japan',
      hi: 'नमस्ते,', hiName: 'नमस्ते {name},',
      body: '<p>सम्पर्क गर्नुभएकोमा धन्यवाद। तपाईंको अनुरोध हामीले प्राप्त गरेका छौं र '
          + 'एक कार्य दिनभित्र जवाफ दिनेछौं।</p>'
          + '<p>जरुरी भएमा यही इमेलमा सिधै जवाफ पठाउनुहोस्।</p>'
          + '<p><strong>अब के हुन्छ:</strong> हामी तपाईंले पठाउनुभएको विवरण हेरेर लिखित कोटेसन र '
          + 'आवश्यक कागजातको सूची पठाउँछौं। कोटेसन स्वीकृत नगरेसम्म कुनै शुल्क लाग्दैन।</p>',
      signoff: 'Super Guide Japan'
    },
    newsletter: {
      subject: 'तपाईंको जापान आगमन चेकलिस्ट',
      hi: 'नमस्ते,', hiName: 'नमस्ते {name},',
      body: '<p>सदस्यता लिनुभएकोमा धन्यवाद। जापान आगमन चेकलिस्टमा पहिलो दुई हप्तामा '
          + 'मिलाउनुपर्ने ३० कुरा छन् — निवास कार्ड, बैंक खाता, सिम, सिटी हलमा दर्ता र '
          + 'फोहोर व्यवस्थापनका नियम।</p>'
          + '<p><a href="https://superguidejapan.com/guides/sim-banking-setup.html" '
          + 'style="color:#dc2626;font-weight:600">सिम र बैंकिङबाट सुरु गर्नुहोस् →</a></p>'
          + '<p>हामी एक पटकमा एउटा मात्र इमेल पठाउँछौं, र जुनसुकै बेला अनसब्स्क्राइब गर्न सक्नुहुन्छ।</p>',
      signoff: 'Super Guide Japan'
    }
  },
  hi: {
    consultation: {
      subject: 'आपका अनुरोध मिल गया — Super Guide Japan',
      hi: 'नमस्ते,', hiName: 'नमस्ते {name},',
      body: '<p>संपर्क करने के लिए धन्यवाद। आपका अनुरोध हमें मिल गया है और हम एक कार्य दिवस '
          + 'के भीतर उत्तर देंगे।</p>'
          + '<p>यदि मामला तत्काल है, तो इसी ईमेल का उत्तर दें — वह सीधे हम तक पहुँचेगा।</p>'
          + '<p><strong>आगे क्या होगा:</strong> हम आपकी जानकारी देखकर लिखित कोटेशन और ज़रूरी '
          + 'दस्तावेज़ों की सूची भेजेंगे। कोटेशन स्वीकार करने तक कोई शुल्क नहीं लगता।</p>',
      signoff: 'Super Guide Japan'
    },
    newsletter: {
      subject: 'आपकी जापान अराइवल चेकलिस्ट',
      hi: 'नमस्ते,', hiName: 'नमस्ते {name},',
      body: '<p>सदस्यता लेने के लिए धन्यवाद। जापान अराइवल चेकलिस्ट में पहले दो हफ़्तों में '
          + 'निपटाने वाली 30 चीज़ें हैं — रेज़िडेंस कार्ड, बैंक खाता, सिम, सिटी हॉल पंजीकरण '
          + 'और कचरे के नियम।</p>'
          + '<p><a href="https://superguidejapan.com/guides/sim-banking-setup.html" '
          + 'style="color:#dc2626;font-weight:600">सिम और बैंकिंग से शुरू करें →</a></p>'
          + '<p>हम एक बार में एक ही ईमेल भेजते हैं, और आप कभी भी अनसब्सक्राइब कर सकते हैं।</p>',
      signoff: 'Super Guide Japan'
    }
  }
};


/* ---------------------------------------------------------------
 * Helpers
 * ------------------------------------------------------------- */

/**
 * Runs fn, swallowing and logging any failure. Used for email sending,
 * which must never break a submission that is already recorded.
 */
function safely(label, fn) {
  try {
    fn();
  } catch (err) {
    logError(new Error(label + ': ' + (err && err.message || err)), null);
  }
}

/**
 * Free Gmail allows 100 emails a day, Workspace 1,500. Below the reserve
 * we stop sending owner notifications — the sheet already has the lead —
 * and keep the remaining quota for visitor auto-replies, which are the
 * ones someone is actually waiting on.
 */
var QUOTA_RESERVE = 10;

function quotaLeft() {
  try {
    return MailApp.getRemainingDailyQuota();
  } catch (err) {
    return 0;
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function isEmail(s) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) && s.length < 255;
}

function originAllowed(origin) {
  if (!CONFIG.allowedOrigins.length) return true;
  if (!origin) return true;              // older browsers may omit it
  return CONFIG.allowedOrigins.indexOf(origin) !== -1;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function logError(err, e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(CONFIG.sheets.errors);
    if (!sheet) {
      sheet = ss.insertSheet(CONFIG.sheets.errors);
      sheet.getRange(1, 1, 1, 3).setValues([['Timestamp', 'Error', 'Payload']])
           .setFontWeight('bold');
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([new Date(), String(err && err.stack || err),
                     e && e.postData ? String(e.postData.contents).slice(0, 2000) : '']);
  } catch (ignored) {
    console.error(err);
  }
}


/* ---------------------------------------------------------------
 * Daily digest
 *
 * One summary email a day instead of one per submission. Halves the
 * email cost per lead, which matters on a free gmail.com account.
 *
 * To use: set CONFIG.notifyMode to 'digest', then in the Apps Script
 * editor go to Triggers (the clock icon) and add:
 *     function: sendDailyDigest
 *     event source: Time-driven
 *     type: Day timer, at whatever hour suits you.
 * ------------------------------------------------------------- */

function sendDailyDigest() {
  var since = new Date(Date.now() - 24 * 60 * 60 * 1000);
  var consultations = rowsSince('consultation', since);
  var subscribers = rowsSince('newsletter', since);

  if (!consultations.length && !subscribers.length) return;   // stay quiet

  var html = '<div style="font-family:system-ui,-apple-system,sans-serif;max-width:680px">'
    + '<h2 style="margin:0 0 4px">Super Guide Japan — last 24 hours</h2>'
    + '<p style="color:#64748b;margin:0 0 20px">'
    + consultations.length + ' consultation request(s), '
    + subscribers.length + ' newsletter signup(s).</p>';

  if (consultations.length) {
    html += '<h3 style="margin:22px 0 8px">Consultation requests</h3>';
    consultations.forEach(function (r) {
      // Columns: Timestamp, Name, Email, Phone, Visa, Service, Message, Lang, Page
      html += '<div style="border:1px solid #e2e8f0;border-radius:10px;padding:14px;'
        + 'margin-bottom:10px;font-size:14px">'
        + '<strong>' + escapeHtml(r[1] || '(no name)') + '</strong> &lt;'
        + '<a href="mailto:' + encodeURI(String(r[2])) + '">' + escapeHtml(String(r[2])) + '</a>&gt;'
        + '<div style="color:#64748b;margin:4px 0">' + escapeHtml(String(r[5] || ''))
        + ' · ' + escapeHtml(String(r[4] || 'visa not given'))
        + ' · ' + escapeHtml(String(r[7] || 'en')) + '</div>'
        + '<div style="margin-top:6px">' + escapeHtml(String(r[6] || '')).slice(0, 400) + '</div>'
        + '</div>';
    });
  }

  if (subscribers.length) {
    html += '<h3 style="margin:22px 0 8px">New subscribers</h3><ul style="font-size:14px">';
    subscribers.forEach(function (r) {
      html += '<li>' + escapeHtml(String(r[1])) + ' <span style="color:#64748b">('
        + escapeHtml(String(r[2] || 'en')) + ')</span></li>';
    });
    html += '</ul>';
  }

  html += '<p style="margin-top:24px"><a href="' + SpreadsheetApp.getActiveSpreadsheet().getUrl()
    + '" style="color:#dc2626">Open the spreadsheet →</a></p></div>';

  safely('sendDailyDigest', function () {
    MailApp.sendEmail({
      to: CONFIG.notifyEmail,
      subject: 'Super Guide Japan: ' + consultations.length + ' request(s), '
               + subscribers.length + ' signup(s)',
      htmlBody: html,
      name: CONFIG.fromName
    });
  });
}

function rowsSince(kind, since) {
  var sheet = sheetFor(kind);
  var last = sheet.getLastRow();
  if (last < 2) return [];

  var width = COLUMNS[kind].length;
  var values = sheet.getRange(2, 1, last - 1, width).getValues();
  return values.filter(function (r) {
    return r[0] instanceof Date && r[0] >= since;
  });
}


/* ---------------------------------------------------------------
 * Run these manually from the Apps Script editor.
 * ------------------------------------------------------------- */

/** Run once after pasting this file. Creates the tabs and asks for permissions. */
function setup() {
  sheetFor('consultation');
  sheetFor('newsletter');
  SpreadsheetApp.getActiveSpreadsheet().toast('Sheets ready. Now deploy as a Web app.');
}

/** Sends yourself one of each email so you can check how they look. */
function sendTestEmails() {
  var sample = {
    form: 'consultation', name: 'Test Person', email: CONFIG.notifyEmail,
    phone: '+81-90-0000-0000', visa_status: 'Student',
    service: 'Visa Documentation & Review',
    message: 'This is a test submission.', lang: 'en', page: '/services.html'
  };
  notifyOwner('consultation', sample, CONFIG.notifyEmail);
  sendAutoReply('consultation', sample, CONFIG.notifyEmail);
  sendAutoReply('newsletter', { lang: 'en' }, CONFIG.notifyEmail);
  SpreadsheetApp.getActiveSpreadsheet().toast('Three test emails sent to ' + CONFIG.notifyEmail);
}

/** Prints how many emails you can still send today. */
function checkEmailQuota() {
  var left = MailApp.getRemainingDailyQuota();
  var msg = left + ' emails left today. At 2 per submission that is about '
    + Math.floor(left / 2) + ' more enquiries in \'instant\' mode, or '
    + left + ' in \'digest\' mode.';
  SpreadsheetApp.getActiveSpreadsheet().toast(msg, 'Email quota', 15);
  console.log(msg);
  return left;
}

/** Writes one fake row to each sheet so you can confirm the columns. */
function sendTestRows() {
  record('consultation', {
    name: 'Test Person', phone: '090-0000-0000', visa_status: 'Student',
    service: 'Certified Translation', message: 'Test row — safe to delete.',
    lang: 'en', page: '/services.html'
  }, 'test@example.com');
  record('newsletter', { lang: 'ja', page: '/' }, 'test@example.com');
  SpreadsheetApp.getActiveSpreadsheet().toast('Test rows written.');
}
