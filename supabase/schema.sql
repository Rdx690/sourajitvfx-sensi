-- SOURAJITVFX SENSI community reviews and votes.
-- Run in the Supabase SQL Editor after creating the project.
create extension if not exists pgcrypto;

create table if not exists public.sensi_reviews (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references auth.users(id) on delete cascade,
  author_name text not null default 'Guest' check (char_length(author_name) between 1 and 24),
  device_name text not null check (char_length(device_name) between 1 and 120),
  game text not null check (game in ('freefire', 'bgmi', 'codm', 'universal')),
  style text not null check (style in ('balanced', 'rush', 'precision')),
  rating smallint not null check (rating between 1 and 5),
  note text not null default '' check (char_length(note) <= 280),
  settings jsonb not null check (jsonb_typeof(settings) = 'object' and pg_column_size(settings) <= 4096),
  upvotes integer not null default 0 check (upvotes >= 0),
  created_at timestamptz not null default now()
);

create index if not exists sensi_reviews_feed_idx
  on public.sensi_reviews (upvotes desc, created_at desc);
create index if not exists sensi_reviews_game_idx
  on public.sensi_reviews (game, created_at desc);

create table if not exists public.sensi_votes (
  id uuid primary key default gen_random_uuid(),
  review_id uuid not null references public.sensi_reviews(id) on delete cascade,
  voter_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint sensi_votes_one_per_user unique (review_id, voter_id)
);

alter table public.sensi_reviews enable row level security;
alter table public.sensi_votes enable row level security;

revoke all privileges on table public.sensi_reviews from anon, authenticated;
revoke all privileges on table public.sensi_votes from anon, authenticated;
grant select on public.sensi_reviews to anon, authenticated;
grant insert (author_id, author_name, device_name, game, style, rating, note, settings)
  on table public.sensi_reviews to authenticated;
grant insert (review_id, voter_id) on table public.sensi_votes to authenticated;

drop policy if exists "Sensi reviews are public" on public.sensi_reviews;
create policy "Sensi reviews are public"
  on public.sensi_reviews for select to anon, authenticated using (true);

drop policy if exists "Guests can post as themselves" on public.sensi_reviews;
create policy "Guests can post as themselves"
  on public.sensi_reviews for insert to authenticated
  with check (author_id = (select auth.uid()));

-- Reviews are immutable after publication. There are intentionally no update/delete policies.
drop policy if exists "Guests can upvote as themselves" on public.sensi_votes;
create policy "Guests can upvote as themselves"
  on public.sensi_votes for insert to authenticated
  with check (
    voter_id = (select auth.uid())
    and exists (
      select 1 from public.sensi_reviews r
      where r.id = review_id and r.author_id <> (select auth.uid())
    )
  );

create or replace function public.sensi_increment_review_upvotes()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.sensi_reviews
    set upvotes = upvotes + 1
    where id = new.review_id;
  return new;
end;
$$;

revoke all on function public.sensi_increment_review_upvotes() from public, anon, authenticated;
drop trigger if exists sensi_vote_increments_review on public.sensi_votes;
create trigger sensi_vote_increments_review
  after insert on public.sensi_votes
  for each row execute function public.sensi_increment_review_upvotes();
