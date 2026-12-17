# FestU

## Supabase setup

The app stores per-user journal data in `public.user_app_data` and in-app notices in `public.notifications`. In the Supabase dashboard for the **same project configured in `supabase.js`**, open **SQL Editor**, paste the entire contents of [supabase-schema.sql](supabase-schema.sql), and run it. The script grants the authenticated role the required access, enables per-user row-level security policies, and asks PostgREST to refresh its schema cache.

## Supabase email confirmation redirect

In Supabase **Authentication → URL Configuration**, set **Site URL** to `https://moonlit-sigma.vercel.app` and add `https://moonlit-sigma.vercel.app/**` to **Redirect URLs**. Sign-up now explicitly sends confirmation links back to this production URL, including when registration starts from localhost. Redeploy the app after the code change and request a fresh confirmation email; emails already sent still contain their previous redirect target.

Run the **entire file** in SQL Editor, not just the first 36 selected lines: the notifications grants and RLS policies are later in the file. Verify access with `select has_table_privilege('authenticated', 'public.notifications', 'select');`; it should return `true`. Also verify both tables with `select to_regclass('public.user_app_data'), to_regclass('public.notifications');`; neither result should be `null`. Then wait a few seconds, reload Moonlit, and sign in again.

Quiet-day reminders are checked at 9:00 AM and 6:00 PM local time and are sent only if the user has not entered anything that day. To receive them as system notifications, serve Moonlit over HTTPS (or localhost), open the notification bell, choose **Enable system alerts**, then allow notifications in the browser prompt. This works while the site is open or in a background tab. Delivering reminders while the site is fully closed requires Web Push subscriptions and a server-side scheduler; browser permission alone cannot do that.
