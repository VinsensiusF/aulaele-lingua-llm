-- Run once in the Supabase SQL editor.
create table if not exists public.progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  unit_id text not null,
  section text not null,
  score int not null check (score between 0 and 100),
  updated_at timestamptz not null default now(),
  primary key (user_id, unit_id, section)
);

alter table public.progress enable row level security;

-- Each learner can only see and change their own rows.
create policy "own progress: read" on public.progress for select using (auth.uid() = user_id);
create policy "own progress: insert" on public.progress for insert with check (auth.uid() = user_id);
create policy "own progress: update" on public.progress for update using (auth.uid() = user_id);
