-- Quem pode usar o painel. A linha só é criada pelo servidor (npm run admin:criar).
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- Sem políticas: a chave pública não lê nem altera esta tabela.
alter table public.admins enable row level security;
revoke all on table public.admins from public, anon, authenticated;
grant select, insert, delete on table public.admins to service_role;

-- Usada pelo app e pelas políticas das próximas tabelas. É "security definer" para
-- consultar admins sem expor a lista; responde só sobre quem está perguntando.
create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated, service_role;
