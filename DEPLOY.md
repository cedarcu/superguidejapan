# Deploying

Two independent pieces: the **website** (GitHub → Cloudflare Pages) and the
**form backend** (Google Apps Script). Neither depends on the other.

## 1. Website

`main` is ready to push — 6 commits ahead of `origin/main`, working tree clean.
Cloudflare Pages builds from the repo, so pushing is the deploy.

```bash
git push origin main
```

If that asks for a username and password, GitHub no longer accepts passwords.
Set up credentials once with either:

```bash
brew install gh && gh auth login
```

...or an SSH key:

```bash
ssh-keygen -t ed25519 -C "superguidejapan" && cat ~/.ssh/id_ed25519.pub
```

Add the printed key at <https://github.com/settings/keys>, then switch the remote:

```bash
git remote set-url origin git@github.com:cedarcu/superguidejapan.git
```

Watch the build at the
[Cloudflare dashboard](https://dash.cloudflare.com/285ec61e682de46f1433d82af498c1e5/superguidejapan.com).
It is a static site with no build step, so the build should only be a file copy.

**After it goes live**, check:

- <https://superguidejapan.com/travel.html> and `/shop.html` load
- <https://superguidejapan.com/sitemap.xml> returns XML
- Submit <https://superguidejapan.com/services.html> once, end to end
- Then submit the sitemap in [Google Search Console](https://search.google.com/search-console)

## 2. Form backend (Apps Script)

**Check which Google account clasp is using first.** Right now it is
`cedarcu@gmail.com`, not `superguidejapan@gmail.com`. Deploying as-is would put
the script and the spreadsheet on the wrong account and send every auto-reply
from the wrong address.

```bash
clasp show-authorized-user          # confirm who you are
clasp logout && clasp login         # sign in as superguidejapan@gmail.com
```

`clasp login` opens a browser — sign in as **superguidejapan@gmail.com** and
approve. You also need the Apps Script API switched on once, at
<https://script.google.com/home/usersettings>.

Then, from the repo root:

```bash
cd google-apps-script
clasp create-script --title "Super Guide Japan forms" --type sheets
clasp push -f
clasp create-deployment --description "v1"
clasp list-deployments               # copy the deployment id
```

The Web app URL is:
`https://script.google.com/macros/s/<DEPLOYMENT_ID>/exec`

Open it in a browser — it should return `{"ok":true,...}`. Paste it into
`forms.endpoint` in [`js/config.js`](js/config.js), then commit and push.

`--type sheets` creates a new spreadsheet with the script bound to it. Open it
with `clasp open-container`, then run `setup()` once from the editor to create
the tabs and grant permissions.

The manifest ([`google-apps-script/appsscript.json`](google-apps-script/appsscript.json))
already pins the Web app to *execute as the deploying user*, *accessible to
anyone anonymous*, so you should not need to set those in the UI.

Doing it by hand instead is fine and takes about the same time —
see [`google-apps-script/README.md`](google-apps-script/README.md).

### After changing Code.gs

```bash
node google-apps-script/test/run.js   # 33 assertions, no Google account needed
cd google-apps-script && clasp push -f
clasp update-deployment <DEPLOYMENT_ID>   # keeps the same URL
```

A `clasp push` alone does **not** update the live Web app. You must redeploy.
