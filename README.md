# Kanmani's Day 💖 — setup guide

A cheerful task app for Karen. The pages are hosted on Vercel (free), and every task is saved in a Google Sheet you own.
Everything below happens in a web browser — no IDE, no terminal. It takes about 15 minutes.

```
Phone app (Vercel)  →  /api/sheet (Vercel function)  →  Google Apps Script  →  Google Sheet
```

---

## Step 1 — Create the Google Sheet + backend (5 min)

1. Go to **sheets.google.com** → create a blank sheet → name it `Kanmani's Day`.
2. Menu **Extensions → Apps Script**.
3. Delete everything in `Code.gs`, then paste in the whole of `google-apps-script/Code.gs` from this folder. Click 💾 **Save**.
4. In the toolbar's function dropdown pick **setup** → click **▶ Run**.
   Google asks for permission: **Review permissions → your account → Advanced → Go to project (unsafe) → Allow**.
   (It says "unsafe" only because you wrote the script yourself.) A pink **Tasks** tab now appears in your sheet.
5. Click **Deploy → New deployment** → ⚙️ gear → **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
   → **Deploy** → copy the **Web app URL** (it ends in `/exec`). Keep it handy.

> Quick check: open that URL in a browser tab. You should see `{"ok":true,"message":"Kanmani's Day backend is alive 💖"}`.

## Step 2 — Put the code on GitHub (3 min)

1. On **github.com**, click **+ → New repository** → name it `kanmani-day` → choose **Private** → **Create repository**.
2. On the empty repo page, click **"uploading an existing file"**.
3. Unzip this package on your computer, open the `kanmani-app` folder, select **everything inside it** (index.html, api, icons, sw.js, …) and drag it onto the page.
   ⚠️ Drag the *contents*, not the `kanmani-app` folder itself — `index.html` must sit at the top level of the repo.
4. Click **Commit changes**.

## Step 3 — Deploy on Vercel (5 min)

1. Go to **vercel.com** → sign up / log in **with GitHub** (Hobby = free).
2. **Add New… → Project** → **Import** your `kanmani-day` repo.
3. Framework Preset: **Other**. Leave the build settings empty.
4. Open **Environment Variables** and add:
   | Name | Value |
   |---|---|
   | `APPS_SCRIPT_URL` | the `/exec` URL from Step 1 |
   | `APP_PIN` | a secret code only she knows, such as your anniversary `1402` (optional, but recommended) |
5. Click **Deploy**. You'll get a link like `https://kanmani-day.vercel.app` 🎉

> If you add or change environment variables later: **Deployments → ⋯ → Redeploy** so they take effect.

## Step 4 — Put it on her home screen

- **iPhone (Safari):** open the link → **Share** → **Add to Home Screen** → Add.
- **Android (Chrome):** open the link → tap the **Install** banner in the app, or ⋮ → **Add to Home screen / Install app**.

It opens full-screen with its own heart icon. If her phone is offline, changes are kept on the phone and sync automatically when it reconnects.

---

## What she gets

- **Today** — today's tasks, plus anything unfinished from yesterday and earlier ("Still waiting from before"), and a progress ring.
- **Subtasks** — tap a task to open it and add steps. Ticking every step completes the task automatically, and ticking the task completes all its steps.
- **Plan** — a week strip for adding tasks to any day, past or future.
- **⋯ menu** — edit, change the day, move to today or tomorrow, or delete.
- **Recap** — weekly and monthly "love reports". They pop up by themselves on Saturday, Sunday or Monday for the week, and on the last day or first two days of a month for the month.

## Making changes later

Edit a file right on GitHub (open the file → ✏️ pencil → Commit). Vercel redeploys automatically within a minute.
- Sweet messages: in `index.html`, look for `LOVE_LINES` and `DONE_LINES` near the top of the `<script>`.
- If you change files and her phone still shows the old version, change `kanmani-v1` to `kanmani-v2` in `sw.js`.
- If you change `Code.gs` in Apps Script: **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**. Doing it this way keeps the same URL.

## Troubleshooting

| What you see | Fix |
|---|---|
| ⚠️ sync problem → "APPS_SCRIPT_URL is not set" | Add the env var in Vercel, then Redeploy |
| ⚠️ "Google sent back something unexpected" | Apps Script access must be **Anyone** (not "Anyone with Google account") |
| Asks for the code again and again | The code typed doesn't match `APP_PIN` in Vercel |
| 🧪 demo chip on the live site | The `api` folder didn't get uploaded to GitHub |

The sheet's `Tasks` tab is the real data. You can look at it any time, but avoid editing the `id` column.
