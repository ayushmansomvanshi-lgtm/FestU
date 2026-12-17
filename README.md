# FestU

## Supabase setup

The app stores per-user journal data in `public.user_app_data` and in-app notices in `public.notifications`. In the Supabase dashboard for the **same project configured in `supabase.js`**, open **SQL Editor**, paste the entire contents of [supabase-schema.sql](supabase-schema.sql), and run it. The script grants the authenticated role the required access, enables per-user row-level security policies, and asks PostgREST to refresh its schema cache.

## Supabase email confirmation redirect

In Supabase **Authentication → URL Configuration**, set **Site URL** to `https://moonlit-sigma.vercel.app` and add `https://moonlit-sigma.vercel.app/**` to **Redirect URLs**. Sign-up now explicitly sends confirmation links back to this production URL, including when registration starts from localhost. Redeploy the app after the code change and request a fresh confirmation email; emails already sent still contain their previous redirect target.

## Supabase email delivery

The redirect only controls where a delivered confirmation link returns; it does not configure email delivery. Supabase's default SMTP is for testing: it only sends to pre-authorized organization team addresses and is limited to 2 emails per hour. For normal users, configure a custom SMTP provider in Supabase **Authentication → SMTP Settings**, verify the sender domain (SPF/DKIM), then request a fresh confirmation email. Keep SMTP credentials in the Supabase dashboard, never in frontend files. See [Supabase custom SMTP setup](https://supabase.com/docs/guides/auth/auth-smtp).

Run the **entire file** in SQL Editor, not just the first 36 selected lines: the notifications grants and RLS policies are later in the file. Verify access with `select has_table_privilege('authenticated', 'public.notifications', 'select');`; it should return `true`. Also verify both tables with `select to_regclass('public.user_app_data'), to_regclass('public.notifications');`; neither result should be `null`. Then wait a few seconds, reload Moonlit, and sign in again.

Quiet-day reminders are checked at 9:00 AM and 6:00 PM local time and are sent only if the user has not entered anything that day. To receive them as system notifications, serve Moonlit over HTTPS (or localhost), open the notification bell, choose **Enable system alerts**, then allow notifications in the browser prompt. This works while the site is open or in a background tab. Delivering reminders while the site is fully closed requires Web Push subscriptions and a server-side scheduler; browser permission alone cannot do that.
