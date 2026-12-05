-- Huddle project directory. Run this in Supabase SQL Editor before creating projects.
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  event_slug text not null,
  name text not null check (char_length(name) between 1 and 80),
  owner_name text not null check (char_length(owner_name) between 1 and 80),
  description text not null check (char_length(description) between 1 and 500),
  deadline text not null,
  team_size smallint not null check (team_size between 2 and 12),
  member_count smallint not null default 1 check (member_count between 1 and 12),
  roles jsonb not null default '[]'::jsonb check (jsonb_typeof(roles) = 'array'),
  skills text[] not null default '{}',
  tone text not null default 'sage',
  stamp text not null default '✦',
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.projects enable row level security;
grant select, insert, update, delete on table public.projects to authenticated;

drop policy if exists "Signed-in users can view projects" on public.projects;
create policy "Signed-in users can view projects"
  on public.projects for select
  to authenticated
  using (true);

drop policy if exists "Users can create their own projects" on public.projects;
create policy "Users can create their own projects"
  on public.projects for insert
  to authenticated
  with check ((select auth.uid()) = created_by);

drop policy if exists "Owners can update their projects" on public.projects;
create policy "Owners can update their projects"
  on public.projects for update
  to authenticated
  using ((select auth.uid()) = created_by)
  with check ((select auth.uid()) = created_by);

drop policy if exists "Owners can delete their projects" on public.projects;
create policy "Owners can delete their projects"
  on public.projects for delete
  to authenticated
  using ((select auth.uid()) = created_by);

create index if not exists projects_event_created_idx
  on public.projects (event_slug, created_at desc);

create table if not exists public.user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  bio text not null default '',
  role text not null default '',
  skills text[] not null default '{}',
  availability text not null default '',
  experience text not null default '',
  interests text[] not null default '{}',
  portfolio_url text not null default '',
  updated_at timestamptz not null default now()
);

alter table public.user_profiles enable row level security;
grant select, insert, update on table public.user_profiles to authenticated;

drop policy if exists "Users can create their own profile" on public.user_profiles;
create policy "Users can create their own profile"
  on public.user_profiles for insert
  to authenticated
  with check (id = (select auth.uid()));

drop policy if exists "Users can update their own profile" on public.user_profiles;
create policy "Users can update their own profile"
  on public.user_profiles for update
  to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create table if not exists public.event_memberships (
  user_id uuid not null references auth.users(id) on delete cascade,
  event_slug text not null,
  status text not null default 'Just browsing'
    check (status in ('Just browsing', 'Looking for a team', 'On a team')),
  joined_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, event_slug)
);

alter table public.event_memberships enable row level security;
grant select, insert, update on table public.event_memberships to authenticated;

drop policy if exists "Signed-in users can read event statuses" on public.event_memberships;
create policy "Signed-in users can read event statuses"
  on public.event_memberships for select
  to authenticated
  using (true);

drop policy if exists "Users can join events as themselves" on public.event_memberships;
create policy "Users can join events as themselves"
  on public.event_memberships for insert
  to authenticated
  with check (user_id = (select auth.uid()));

drop policy if exists "Users can update their own event status" on public.event_memberships;
create policy "Users can update their own event status"
  on public.event_memberships for update
  to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create index if not exists event_memberships_event_user_idx
  on public.event_memberships (event_slug, user_id);

drop policy if exists "Users can read profiles in shared events" on public.user_profiles;
create policy "Users can read profiles in shared events"
  on public.user_profiles for select
  to authenticated
  using (
    id = (select auth.uid())
    or exists (
      select 1
      from public.event_memberships target_membership
      join public.event_memberships viewer_membership
        on viewer_membership.event_slug = target_membership.event_slug
      where target_membership.user_id = user_profiles.id
        and viewer_membership.user_id = (select auth.uid())
    )
  );

create table if not exists public.project_requests (
  id uuid primary key default gen_random_uuid(),
  project_id text not null,
  event_slug text not null,
  project_name text not null,
  applicant_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  request_status text not null check (request_status in ('pending', 'waitlisted')),
  created_at timestamptz not null default now(),
  unique (project_id, applicant_id)
);

alter table public.project_requests enable row level security;
grant select, insert, update on table public.project_requests to authenticated;

drop policy if exists "Applicants and project owners can read requests" on public.project_requests;
create policy "Applicants and project owners can read requests"
  on public.project_requests for select
  to authenticated
  using (
    applicant_id = (select auth.uid())
    or exists (
      select 1 from public.projects project
      where project.id::text = project_requests.project_id
        and project.created_by = (select auth.uid())
    )
  );

drop policy if exists "Users can submit their own project requests" on public.project_requests;
create policy "Users can submit their own project requests"
  on public.project_requests for insert
  to authenticated
  with check (applicant_id = (select auth.uid()));

drop policy if exists "Users can update their own project requests" on public.project_requests;
create policy "Users can update their own project requests"
  on public.project_requests for update
  to authenticated
  using (applicant_id = (select auth.uid()))
  with check (applicant_id = (select auth.uid()));

create index if not exists project_requests_applicant_created_idx
  on public.project_requests (applicant_id, created_at desc);

create table if not exists public.team_invites (
  id uuid primary key default gen_random_uuid(),
  event_slug text not null,
  invitee_id text not null,
  invitee_name text not null,
  inviter_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  invite_status text not null default 'pending' check (invite_status in ('pending', 'accepted', 'declined')),
  created_at timestamptz not null default now(),
  unique (event_slug, invitee_id, inviter_id)
);

alter table public.team_invites enable row level security;
grant select, insert, update on table public.team_invites to authenticated;

drop policy if exists "Inviters can read their invitations" on public.team_invites;
create policy "Inviters can read their invitations"
  on public.team_invites for select
  to authenticated
  using (inviter_id = (select auth.uid()));

drop policy if exists "Users can create their own invitations" on public.team_invites;
create policy "Users can create their own invitations"
  on public.team_invites for insert
  to authenticated
  with check (inviter_id = (select auth.uid()));

drop policy if exists "Inviters can update their invitations" on public.team_invites;
create policy "Inviters can update their invitations"
  on public.team_invites for update
  to authenticated
  using (inviter_id = (select auth.uid()))
  with check (inviter_id = (select auth.uid()));

create index if not exists team_invites_inviter_created_idx
  on public.team_invites (inviter_id, created_at desc);
