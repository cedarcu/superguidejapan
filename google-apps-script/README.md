# Form backend: Google Sheets + auto-reply

Submissions from the site's consultation and newsletter forms land in a Google
Sheet, you get an email, and the visitor gets an auto-reply in the language they
were reading the site in.

Free, no server, about 10 minutes to set up.

## Why not embed a Google Form?

You asked for Google Forms, and this gets you the same three things — responses
in Sheets, no backend, no cost — without the two problems an embedded form has:

- **An embedded Google Form is an iframe.** It ignores your fonts and colours,
  cannot be translated by the site's language switcher, and cannot pre-select the
  service a visitor clicked on the pricing page.
- **Google Forms cannot auto-reply on its own.** The "response receipt" option
  only sends a copy of the raw answers, and only if the visitor ticks a box. Any
  real auto-reply needs Apps Script anyway — which is what this is.

So the site keeps its own styled, four-language form, and Apps Script does the
Sheets-and-email part. If you would still rather have a literal Google Form, see
the last section.

## Setup

**1. Create the spreadsheet**

Go to [sheets.new](https://sheets.new) and name it something like
`Super Guide Japan — enquiries`.

**2. Open Apps Script**

In the spreadsheet: **Extensions → Apps Script**. Delete whatever is in
`Code.gs` and paste in the contents of [`Code.gs`](Code.gs) from this folder.

**3. Edit the CONFIG block** at the top of the script:

```js
notifyEmail: 'you@yourdomain.com',   // where new enquiries are emailed
fromName:    'Super Guide Japan',    // name on the auto-reply
replyTo:     'you@yourdomain.com',   // where visitor replies go
```

Leave `allowedOrigins` as-is for production. To test from `localhost`, set it to
`[]` temporarily.

**4. Run `setup()` once**

Pick `setup` from the function dropdown and press **Run**. Google will ask you to
authorise the script — it needs permission to write to the sheet and to send
email as you. Because the script is unpublished, you will see a
"Google hasn't verified this app" warning: click **Advanced → Go to
(project name)**. This is expected for your own scripts.

Two tabs appear in the spreadsheet: `Consultations` and `Newsletter`.

**5. Deploy as a Web app**

**Deploy → New deployment → ⚙ → Web app**, then:

| Setting | Value |
|---|---|
| Execute as | **Me** |
| Who has access | **Anyone** |

"Anyone" means anyone can POST to the URL — necessary, since your visitors are
not logged into Google. It does not give anyone access to the spreadsheet.

Copy the **Web app URL**. It ends in `/exec`.

**6. Paste the URL into the site**

In [`../js/config.js`](../js/config.js):

```js
forms: {
  endpoint: 'https://script.google.com/macros/s/AKfy.../exec',
}
```

Done. Submit the form on `services.html` to confirm: a row appears in the sheet,
you get an email, and the address you used gets the auto-reply.

## Checking it works

- Open the `/exec` URL in a browser. It should return
  `{"ok":true,"service":"Super Guide Japan forms",...}`.
- In the Apps Script editor, run `sendTestEmails()` to send yourself one of each
  email, and `sendTestRows()` to write a fake row to each sheet.
- Failed submissions are logged to an `Errors` tab with the payload, so nothing
  fails silently.

## What you get in the Sheet

| Consultations | Newsletter |
|---|---|
| Timestamp, Name, Email, Phone, Visa status, Service, Message, Language, Page, Status, Notes | Timestamp, Email, Language, Page, Status |

`Status` and `Notes` are yours to edit — use `Status` as a simple pipeline
(New → Quoted → Won → Lost) and filter on it. The header row is frozen with a
filter already applied.

`Language` tells you which market each lead came from, and `Page` tells you which
guide produced it. Both are worth watching: they say where to write next.

## Gotchas

- **Email quota.** Consumer Gmail allows 100 recipients/day, Google Workspace
  1,500. Each submission sends two emails (you + the visitor), so a consumer
  account tops out around 50 submissions a day.
- **Redeploy after editing.** Changes to the script do not go live until you
  **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**. Keeping
  the same deployment keeps the same URL.
- **Auto-replies can land in spam** early on, because they are sent by Apps
  Script rather than your mail server. If this matters, set up
  [SPF and DKIM](https://support.google.com/a/answer/174124) on your domain.
- **The honeypot handles most bots.** If spam still gets through, add reCAPTCHA
  or switch `allowedOrigins` to your domain only.

## If you really want a literal Google Form

Create the form, then **Responses → Link to Sheets**. To keep the site's own
styling you can POST to the form's `formResponse` endpoint using the `entry.NNN`
field IDs from the form's HTML — but responses then arrive with no auto-reply,
so you would still add Apps Script for that. The only genuinely simpler option is
to embed the form's iframe on a page of its own and accept the styling loss.
