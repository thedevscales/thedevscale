# Contact form → Google Sheet

Every contact form submission is added as a new row to the enquiries sheet
(`1BwBzi33pHGdz9fXom9rHpzJm93XipZ6_GOftBy7lpYE`) in a tab called **Enquiries**.
The website never holds a Google password or key: it posts each enquiry to a small
Apps Script web app that runs under **thedevscales@gmail.com**.

Email notifications through Resend keep working as before. If the sheet is set up,
an enquiry still counts as received even when email is not configured.

## One-time setup (about 5 minutes)

1. Sign in to Google as **thedevscales@gmail.com** and open the enquiries sheet.
2. Go to **Extensions → Apps Script**. Delete any starter code and paste the
   contents of `Code.gs` from this folder. Save.
3. Make a long random secret (for example 40+ random letters and numbers).
   In Apps Script open **Project Settings (gear) → Script properties → Add script property**:
   - Property: `SHARED_SECRET`
   - Value: your secret
4. Click **Deploy → New deployment → Select type: Web app**:
   - Description: `Contact form`
   - Execute as: **Me (thedevscales@gmail.com)**
   - Who has access: **Anyone**
     Click **Deploy**, approve the permissions, and copy the **Web app URL** (ends in `/exec`).
5. In Vercel → Project → **Settings → Environment Variables**, add for Production
   (and Preview if you want previews to write too):
   - `GOOGLE_SHEETS_WEBHOOK_URL` = the Web app URL
   - `GOOGLE_SHEETS_WEBHOOK_SECRET` = the same secret as step 3
6. Redeploy the site, submit a test enquiry, and check the **Enquiries** tab.

"Anyone" access is needed so the website can reach the script; requests without the
correct secret are rejected and nothing is written.

## Updating the script later

After editing `Code.gs`, use **Deploy → Manage deployments → Edit (pencil) → Version: New version**
so the same URL keeps working. Creating a brand-new deployment gives a new URL, which
would then need updating in Vercel.

## Privacy

The sheet holds names, emails and project details. Keep sharing restricted to your
team (Share → General access: **Restricted**), not "Anyone with the link".
