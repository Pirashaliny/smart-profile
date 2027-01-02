create table portfolios(
 id uuid primary key references auth.users on delete cascade,
 username text unique not null check (username ~ '^[a-z0-9-]{3,30}$' and username not in ('login','dashboard','reset','admin','settings','register')),
 data jsonb not null default '{}' check (length(data->>'name')>=3 and pg_column_size(data)<50000),
 template text not null default 'card', theme text not null default 'blue',
 published boolean not null default false,
 views bigint not null default 0,
 trial_ends_at timestamptz);
alter table portfolios enable row level security;
create policy "read" on portfolios for select using (published or auth.uid()=id);
create policy "insert own" on portfolios for insert with check (auth.uid()=id);
create policy "update own" on portfolios for update using (auth.uid()=id) with check (auth.uid()=id);
create policy "delete own" on portfolios for delete using (auth.uid()=id);

-- Admin can delete any portfolio (user must have role=admin in user_metadata)
create policy "admin delete any" on portfolios for delete
  using (auth.jwt()->>'role' = 'admin' or (auth.jwt()->'user_metadata'->>'role') = 'admin');
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
 values('media','media',true,5242880,'{image/png,image/jpeg,image/webp}');
create policy "upload own" on storage.objects for insert to authenticated
 with check (bucket_id='media' and (storage.foldername(name))[1]=auth.uid()::text);

-- View counter RPC (bypasses RLS, anon can call)
create or replace function public.increment_views(u text)
returns void language sql security definer set search_path = public as $$
  update portfolios set views = views + 1 where username = u and published = true;
$$;
grant execute on function public.increment_views(text) to anon, authenticated;
