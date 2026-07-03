-- IT 부캐 찾기 MBTI 테스트: 결과 저장 테이블
-- Supabase SQL Editor에서 실행하세요.

create extension if not exists "pgcrypto";

create table if not exists public.mbti_results (
  id uuid primary key default gen_random_uuid(),
  mbti_type text not null check (mbti_type ~ '^[EI][SN][TF][JP]$'),
  answers jsonb not null,
  created_at timestamptz not null default now()
);

create index if not exists mbti_results_created_at_idx
  on public.mbti_results (created_at desc);

alter table public.mbti_results enable row level security;

-- 익명 사용자가 결과를 저장(insert)할 수 있도록 허용
drop policy if exists "Allow public insert" on public.mbti_results;
create policy "Allow public insert"
  on public.mbti_results
  for insert
  to anon
  with check (true);

-- 익명 사용자가 참여자 수 카운팅을 위해 읽기(select)를 허용
drop policy if exists "Allow public read" on public.mbti_results;
create policy "Allow public read"
  on public.mbti_results
  for select
  to anon
  using (true);
