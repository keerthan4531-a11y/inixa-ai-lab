-- INIXA LABS portal -> Supabase (PostgreSQL) schema for likes & feedback.
-- Run this once in: Supabase Dashboard -> SQL Editor -> New query -> Run.
--
-- Both tables are private: Row Level Security is ON and there are no public
-- policies. Only the server (SUPABASE_SERVICE_ROLE_KEY) can read or write.

-- ---------------------------------------------------------------------------
-- 1. LIKES: one row per (product, browser). A toggle inserts / deletes a row.
-- ---------------------------------------------------------------------------
create table if not exists public.product_likes (
  product_id text        not null check (product_id ~ '^[a-z0-9-]{1,64}$'),
  liker_id   text        not null check (liker_id ~ '^[0-9a-f]{64}$'), -- sha256(salt + visitorId)
  created_at timestamptz not null default now(),
  primary key (product_id, liker_id)
);

create index if not exists product_likes_product_idx
  on public.product_likes (product_id);

-- ---------------------------------------------------------------------------
-- 2. FEEDBACK: private submissions (visible only in Supabase / server side).
--    rating is optional only for general contact dispatches.
-- ---------------------------------------------------------------------------
create table if not exists public.product_feedback (
  id         uuid primary key default gen_random_uuid(),
  product_id text        not null check (product_id ~ '^[a-z0-9-]{1,64}$'),
  rating     int         check (rating between 1 and 5),
  category   text        not null default 'general'
             check (category in ('bug', 'feature', 'general')),
  message    text        not null
             check (char_length(message) between 5 and 2000),
  name       text        check (name is null or char_length(name) <= 80),
  email      text        check (email is null or char_length(email) <= 120),
  status     text        not null default 'new'
             check (status in ('new', 'read', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists product_feedback_product_idx
  on public.product_feedback (product_id, created_at desc);

create index if not exists product_feedback_created_idx
  on public.product_feedback (created_at desc);

-- ---------------------------------------------------------------------------
-- 3. Lock both tables down. RLS + explicit revokes keep anon/authenticated out.
-- ---------------------------------------------------------------------------
alter table public.product_likes    enable row level security;
alter table public.product_feedback enable row level security;

revoke all on table public.product_likes    from anon, authenticated;
revoke all on table public.product_feedback from anon, authenticated;

grant select, insert, update, delete on table public.product_likes    to service_role;
grant select, insert, update, delete on table public.product_feedback to service_role;

-- ---------------------------------------------------------------------------
-- 4. Aggregate like counts helper, callable only by the server (service_role).
--    SECURITY DEFINER + fixed search_path keeps it safe and RLS-independent.
-- ---------------------------------------------------------------------------
create or replace function public.get_like_counts()
returns table (product_id text, likes bigint)
language sql
stable
security definer
set search_path = public
as $$
  select product_id, count(*)::bigint as likes
  from public.product_likes
  group by product_id;
$$;

revoke all on function public.get_like_counts() from public, anon, authenticated;
grant execute on function public.get_like_counts() to service_role;
