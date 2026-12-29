# HalalTutors setup

1. **Supabase**: create a project (choose the Canada region). Open SQL Editor, paste `schema.sql`, run it.
2. **Gmail**: make a new Gmail account for the site, turn on 2-Step Verification, create an app password.
3. **GitHub**: create a private repository and upload these files, keeping the folders.
4. **Vercel**: import the repository. Add these Environment Variables:

| Name | Value |
|---|---|
| SUPABASE_URL | Project URL from Supabase |
| SUPABASE_SECRET_KEY | Secret (or service_role) key. Never share it |
| GMAIL_USER | the site's Gmail address |
| GMAIL_APP_PASSWORD | the app password |
| ADMIN_EMAIL | where you want applications |
| APPROVE_SECRET | a long random string you make up |
| SITE_URL | your Vercel address, e.g. https://halaltutors.vercel.app (no slash at the end) |

5. Deploy (redeploy if you changed variables afterwards).
6. Test: apply as a tutor, approve from your inbox, then send a trial request using a second email.

Before launch: check each tutor's ID, references and police vulnerable sector check, and publish a fuller privacy policy.
To remove a tutor, delete the row in Supabase's Table Editor.
