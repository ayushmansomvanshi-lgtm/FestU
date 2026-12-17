-- Moonlit per-user app state. Run this in the Supabase SQL Editor.
create table if not exists public.user_app_data (
  user_id uuid primary key references auth.users (id) on delete cascade,
  app_data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_app_data enable row level security;

grant select, insert, update on table public.user_app_data to authenticated;

drop policy if exists "moonlit_select_own_data" on public.user_app_data;
create policy "moonlit_select_own_data"
  on public.user_app_data
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "moonlit_insert_own_data" on public.user_app_data;
create policy "moonlit_insert_own_data"
  on public.user_app_data
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "moonlit_update_own_data" on public.user_app_data;
create policy "moonlit_update_own_data"
  on public.user_app_data
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- In-app notifications
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  message text not null,
  type text not null default 'general',
  metadata jsonb not null default '{}'::jsonb,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- These columns are also used by the app if notifications was created earlier.
alter table public.notifications
  add column if not exists metadata jsonb not null default '{}'::jsonb,
  add column if not exists is_read boolean not null default false;

alter table public.notifications enable row level security;
grant usage on schema public to authenticated;
revoke all on table public.notifications from anon;
grant select, insert, update, delete on table public.notifications to authenticated;

drop policy if exists "moonlit_notifications_select_own" on public.notifications;
create policy "moonlit_notifications_select_own"
  on public.notifications
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "moonlit_notifications_insert_own" on public.notifications;
create policy "moonlit_notifications_insert_own"
  on public.notifications
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "moonlit_notifications_update_own" on public.notifications;
create policy "moonlit_notifications_update_own"
  on public.notifications
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "moonlit_notifications_delete_own" on public.notifications;
create policy "moonlit_notifications_delete_own"
  on public.notifications
  for delete
  to authenticated
  using (auth.uid() = user_id);

-- Refresh PostgREST's schema cache after creating the table and policies.
notify pgrst, 'reload schema';
