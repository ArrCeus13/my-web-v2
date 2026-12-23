create table if not exists public.portfolio_messages (
 id bigint generated always as identity primary key,
 created_at timestamptz not null default now(),
 name text not null check (char_length(name) between 2 and 80),
 email text not null check (char_length(email) <= 254),
 message text not null check (char_length(message) between 10 and 2000)
);
alter table public.portfolio_messages enable row level security;
revoke all on public.portfolio_messages from anon, authenticated;
grant insert, select on public.portfolio_messages to service_role;
-- No public RLS policies. Only the server's service role may write/read.
