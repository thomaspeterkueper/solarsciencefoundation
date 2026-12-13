-- SSF-Schema im KG-Projekt (Umzug aus Supabase-Projekt eiwudquwkymshqdskjxm, Entscheidung Thomas 13.12.2026)
-- Zusammengeführt aus den 15 Migrationen des Repos solarsciencefoundation (supabase/migrations),
-- Schema public -> ssf. Zusätzlich die Rechte, die Supabase für ein eigenes API-Schema braucht.
create schema if not exists ssf;
set local search_path = ssf, public, extensions;

-- ===== aus 20260627110000_initial_ssf_schema.sql =====
-- KUEPER - Solar Science Foundation (SSF)
-- Path: supabase/migrations/20260627110000_initial_ssf_schema.sql
-- Name: initial SSF database schema
-- Version: 0.1.0
-- Created: 2026-06-27
-- Modified: 2026-06-27 11:00 CEST

-- pgcrypto ist im KG-Projekt bereits vorhanden

create table if not exists ssf.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists ssf.membership_roles (
  id text primary key,
  label text not null,
  public_label text not null,
  description text not null,
  scopes text[] not null default '{}',
  can_grant_game_power boolean not null default false
);

create table if not exists ssf.member_roles (
  user_id uuid not null references ssf.profiles(id) on delete cascade,
  role_id text not null references ssf.membership_roles(id) on delete restrict,
  created_at timestamptz not null default now(),
  primary key (user_id, role_id)
);

create table if not exists ssf.supporter_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references ssf.profiles(id) on delete cascade,
  supporter_type text not null check (supporter_type in ('supporting_member', 'donor', 'patron')),
  started_at timestamptz not null default now(),
  ended_at timestamptz,
  public_credit boolean not null default false
);

create table if not exists ssf.learning_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references ssf.profiles(id) on delete cascade,
  module_id text not null,
  completed_at timestamptz not null default now(),
  score numeric not null check (score >= 0 and score <= 1),
  source text not null default 'ssf',
  unique (user_id, module_id)
);

create table if not exists ssf.exercise_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references ssf.profiles(id) on delete cascade,
  module_id text not null,
  exercise_id text not null,
  selected_option integer not null,
  correct boolean not null,
  attempted_at timestamptz not null default now()
);

create table if not exists ssf.unlocks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references ssf.profiles(id) on delete cascade,
  unlock_id text not null,
  source_module text not null,
  target_system text not null,
  status text not null default 'granted' check (status in ('granted', 'revoked')),
  granted_at timestamptz not null default now(),
  unique (user_id, unlock_id)
);

create table if not exists ssf.achievements (
  id text primary key,
  title text not null,
  description text not null,
  required_modules text[] not null default '{}',
  disclaimer text not null
);

create table if not exists ssf.user_achievements (
  user_id uuid not null references ssf.profiles(id) on delete cascade,
  achievement_id text not null references ssf.achievements(id) on delete cascade,
  completed_at timestamptz not null default now(),
  primary key (user_id, achievement_id)
);

create table if not exists ssf.project_access_audit (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references ssf.profiles(id) on delete set null,
  target_system text not null,
  access_payload jsonb not null,
  checked_at timestamptz not null default now()
);

alter table ssf.profiles enable row level security;
alter table ssf.member_roles enable row level security;
alter table ssf.supporter_records enable row level security;
alter table ssf.learning_progress enable row level security;
alter table ssf.exercise_attempts enable row level security;
alter table ssf.unlocks enable row level security;
alter table ssf.user_achievements enable row level security;
alter table ssf.project_access_audit enable row level security;

alter table ssf.membership_roles enable row level security;
alter table ssf.achievements enable row level security;

create policy "profiles_select_own" on ssf.profiles
  for select using (auth.uid() = id);
create policy "profiles_update_own" on ssf.profiles
  for update using (auth.uid() = id);

create policy "roles_read_public" on ssf.membership_roles
  for select using (true);

create policy "member_roles_select_own" on ssf.member_roles
  for select using (auth.uid() = user_id);

create policy "supporter_records_select_own" on ssf.supporter_records
  for select using (auth.uid() = user_id);

create policy "learning_progress_select_own" on ssf.learning_progress
  for select using (auth.uid() = user_id);
create policy "learning_progress_insert_own" on ssf.learning_progress
  for insert with check (auth.uid() = user_id);
create policy "learning_progress_update_own" on ssf.learning_progress
  for update using (auth.uid() = user_id);

create policy "exercise_attempts_select_own" on ssf.exercise_attempts
  for select using (auth.uid() = user_id);
create policy "exercise_attempts_insert_own" on ssf.exercise_attempts
  for insert with check (auth.uid() = user_id);

create policy "unlocks_select_own" on ssf.unlocks
  for select using (auth.uid() = user_id);
create policy "unlocks_insert_own" on ssf.unlocks
  for insert with check (auth.uid() = user_id);

create policy "achievements_read_public" on ssf.achievements
  for select using (true);

create policy "user_achievements_select_own" on ssf.user_achievements
  for select using (auth.uid() = user_id);
create policy "user_achievements_insert_own" on ssf.user_achievements
  for insert with check (auth.uid() = user_id);

insert into ssf.membership_roles (id, label, public_label, description, scopes, can_grant_game_power)
values
  ('ROLE:SSF:guest', 'Guest', 'Guest', 'Can read public learning content without an account.', array['read_public_content'], false),
  ('ROLE:SSF:free-member', 'Free Member', 'Free member', 'Can store progress and earn learning-based unlocks.', array['read_public_content','store_learning_progress','earn_learning_unlocks'], false),
  ('ROLE:SSF:supporting-member', 'Supporting Member', 'Supporting member', 'Supports SSF financially and may receive recognition or community access.', array['read_public_content','store_learning_progress','earn_learning_unlocks','support_project'], false),
  ('ROLE:SSF:donor', 'Donor', 'Donor', 'Supports the project through donations. Does not buy NOXIA power.', array['support_project'], false),
  ('ROLE:SSF:contributor', 'Contributor', 'Contributor', 'Can submit modules, exercises, corrections or translations for review.', array['read_public_content','store_learning_progress','earn_learning_unlocks','submit_content'], false),
  ('ROLE:SSF:co-author', 'Co-Author', 'Co-author', 'Creates and maintains curated learning material with attribution.', array['read_public_content','store_learning_progress','earn_learning_unlocks','submit_content','review_content'], false),
  ('ROLE:SSF:curator', 'Curator', 'Curator', 'Reviews, maps and prepares learning content for publication.', array['read_public_content','submit_content','review_content','publish_content'], false),
  ('ROLE:SSF:admin', 'Admin', 'Admin', 'Can manage memberships, publication state and system settings.', array['read_public_content','submit_content','review_content','publish_content','manage_membership'], false)
on conflict (id) do update set
  label = excluded.label,
  public_label = excluded.public_label,
  description = excluded.description,
  scopes = excluded.scopes,
  can_grant_game_power = excluded.can_grant_game_power;

insert into ssf.achievements (id, title, description, required_modules, disclaimer)
values
  ('ACH:SSF:mathematics-foundations-1', 'Mathematics Foundations I', 'Complete the first arithmetic path: numbers, addition, multiplication, fractions and percentages.', array['SSF-MAT-0001','SSF-MAT-0002','SSF-MAT-0003','SSF-MAT-0004','SSF-MAT-0005'], 'Learning achievement within the SSF project - not a formal or accredited qualification.'),
  ('ACH:SSF:orbital-entry-1', 'Orbital Entry I', 'Complete the first gravity module and unlock the initial orbital-navigation bridge for partner projects.', array['SSF-PHY-1101'], 'Learning achievement within the SSF project - not a formal or accredited qualification.')
on conflict (id) do update set
  title = excluded.title,
  description = excluded.description,
  required_modules = excluded.required_modules,
  disclaimer = excluded.disclaimer;

-- ===== aus 20260627133000_auth_profile_trigger.sql =====
-- KUEPER - Solar Science Foundation (SSF)
-- Path: supabase/migrations/20260627133000_auth_profile_trigger.sql
-- Name: auth profile trigger and default role
-- Version: 0.1.0
-- Created: 2026-06-27
-- Modified: 2026-06-27 13:40 CEST

create or replace function ssf.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ssf
as $$
begin
  insert into ssf.profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;

  insert into ssf.member_roles (user_id, role_id)
  values (new.id, 'ROLE:SSF:free-member')
  on conflict (user_id, role_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_ssf on auth.users;

create trigger on_auth_user_created_ssf
after insert on auth.users
for each row execute function ssf.handle_new_user();

drop policy if exists "profiles_insert_own" on ssf.profiles;

create policy "profiles_insert_own" on ssf.profiles
  for insert with check (auth.uid() = id);

-- ===== aus 20260627134500_unlocks_update_policy.sql =====
-- KUEPER - Solar Science Foundation (SSF)
-- Path: supabase/migrations/20260627134500_unlocks_update_policy.sql
-- Name: unlock update RLS policy for upserts
-- Version: 0.1.0
-- Created: 2026-06-27
-- Modified: 2026-06-27 13:45 CEST

drop policy if exists "unlocks_update_own" on ssf.unlocks;

create policy "unlocks_update_own" on ssf.unlocks
  for update using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ===== aus 20260824120000_research_watch.sql =====
-- KUEPER - Solar Science Foundation (SSF)
-- Path: supabase/migrations/20260824120000_research_watch.sql
-- Name: SSF Research Watch v0.1 persistence
-- Version: 0.1.0
-- Created: 2026-08-24
-- Modified: 2026-08-24 12:00 CEST
--
-- Evidence/discovery records and bounded TaskCandidates for the watch-and-triage
-- pipeline (docs/RESEARCH-WATCH.md). Service-role only: RLS is enabled and no
-- policies are created, so anon/authenticated roles cannot read or write.

create table if not exists ssf.research_watch_evidences (
  evidence_id text primary key,
  identity_keys text[] not null default '{}',
  title text not null,
  published_at timestamptz,
  identifiers jsonb not null default '{}'::jsonb,
  source_refs jsonb not null default '[]'::jsonb,
  topics text[] not null default '{}',
  claims jsonb not null default '[]'::jsonb,
  evidence_type text not null,
  publication_status text not null default 'unknown',
  review_status text not null default 'unreviewed',
  relevance numeric not null default 0 check (relevance >= 0 and relevance <= 1),
  impact_class text not null check (impact_class in ('NEW','CONFIRMS','REVISES','CONTRADICTS','DEPRECATES','NO_IMPACT','UNCERTAIN')),
  affected_claims text[] not null default '{}',
  affected_topics text[] not null default '{}',
  classification text not null default 'deterministic' check (classification in ('deterministic','semantic_required')),
  confidence numeric not null default 0 check (confidence >= 0 and confidence <= 1),
  cost_policy text not null default 'prefer_off_peak' check (cost_policy in ('immediate','prefer_off_peak','off_peak_only')),
  triage_note text,
  discovered_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists research_watch_evidences_identity_keys_idx
  on ssf.research_watch_evidences using gin (identity_keys);
create index if not exists research_watch_evidences_impact_idx
  on ssf.research_watch_evidences (impact_class);

create table if not exists ssf.research_watch_candidates (
  candidate_id text primary key,
  task_type text not null check (task_type in ('RESEARCH_DISCOVERY','CANON_VALIDATION')),
  evidence_id text not null references ssf.research_watch_evidences(evidence_id) on delete cascade,
  fingerprint text not null,
  status text not null default 'pending' check (status in ('pending','dispatched','done','rejected')),
  cost_policy text not null default 'prefer_off_peak' check (cost_policy in ('immediate','prefer_off_peak','off_peak_only')),
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  dispatched_at timestamptz
);

create unique index if not exists research_watch_candidates_open_fingerprint_idx
  on ssf.research_watch_candidates (fingerprint)
  where status in ('pending','dispatched');

create table if not exists ssf.research_watch_run_state (
  source_id text primary key,
  last_run_at timestamptz not null,
  last_result jsonb not null default '{}'::jsonb
);

alter table ssf.research_watch_evidences enable row level security;
alter table ssf.research_watch_candidates enable row level security;
alter table ssf.research_watch_run_state enable row level security;

-- ===== aus 20260829104500_participation_applications.sql =====
-- SSF participation applications
-- Membership/support/authorship applications are requests, not role grants.

create table if not exists ssf.participation_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references ssf.profiles(id) on delete cascade,
  application_type text not null check (application_type in ('member', 'supporting_member', 'author')),
  motivation text not null check (char_length(trim(motivation)) between 20 and 4000),
  expertise text,
  contribution_interest text,
  status text not null default 'submitted' check (status in ('submitted', 'screening', 'review', 'revision_requested', 'approved', 'rejected', 'withdrawn')),
  submitted_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  decided_at timestamptz,
  decision_note text,
  constraint one_active_participation_application unique (user_id, application_type, status)
);

alter table ssf.participation_applications enable row level security;

create policy "participation_applications_select_own" on ssf.participation_applications
  for select using (auth.uid() = user_id);

create policy "participation_applications_insert_own" on ssf.participation_applications
  for insert with check (auth.uid() = user_id and status = 'submitted');

create policy "participation_applications_withdraw_own" on ssf.participation_applications
  for update using (auth.uid() = user_id)
  with check (auth.uid() = user_id and status = 'withdrawn');

comment on table ssf.participation_applications is
  'Applications for SSF participation roles. Approval does not itself grant a role; role assignment remains a separate controlled action.';

comment on column ssf.participation_applications.application_type is
  'member maps to community membership, supporting_member to financial/organizational support, author to reviewed didactic authorship.';

-- ===== aus 20260829123000_participation_admin_review.sql =====
-- SSF participation application administration
-- Decisions are enforced in PostgreSQL and require ROLE:SSF:admin.

create or replace function ssf.ssf_is_admin()
returns boolean
language sql
stable
security definer
set search_path = ssf
as $$
  select exists (
    select 1
    from ssf.member_roles mr
    where mr.user_id = auth.uid()
      and mr.role_id = 'ROLE:SSF:admin'
  );
$$;

revoke all on function ssf.ssf_is_admin() from public;
grant execute on function ssf.ssf_is_admin() to authenticated;

-- Prevent more than one unresolved application of the same type per user.
-- The original unique constraint includes status and therefore does not prevent
-- a second submission after an application moves from submitted to screening.
create unique index if not exists participation_applications_one_open_type
  on ssf.participation_applications (user_id, application_type)
  where status in ('submitted', 'screening', 'review', 'revision_requested');

create or replace function ssf.ssf_admin_list_participation_applications(
  p_status text default null
)
returns table (
  id uuid,
  user_id uuid,
  display_name text,
  email text,
  application_type text,
  motivation text,
  expertise text,
  contribution_interest text,
  status text,
  submitted_at timestamptz,
  updated_at timestamptz,
  decided_at timestamptz,
  decision_note text
)
language plpgsql
security definer
set search_path = ssf, auth
as $$
begin
  if not ssf.ssf_is_admin() then
    raise exception 'SSF admin role required' using errcode = '42501';
  end if;

  return query
    select
      a.id,
      a.user_id,
      p.display_name,
      u.email::text,
      a.application_type,
      a.motivation,
      a.expertise,
      a.contribution_interest,
      a.status,
      a.submitted_at,
      a.updated_at,
      a.decided_at,
      a.decision_note
    from ssf.participation_applications a
    join ssf.profiles p on p.id = a.user_id
    left join auth.users u on u.id = a.user_id
    where p_status is null or a.status = p_status
    order by
      case a.status
        when 'submitted' then 0
        when 'screening' then 1
        when 'review' then 2
        when 'revision_requested' then 3
        else 4
      end,
      a.submitted_at asc;
end;
$$;

revoke all on function ssf.ssf_admin_list_participation_applications(text) from public;
grant execute on function ssf.ssf_admin_list_participation_applications(text) to authenticated;

create or replace function ssf.ssf_admin_review_participation_application(
  p_application_id uuid,
  p_status text,
  p_note text default null
)
returns ssf.participation_applications
language plpgsql
security definer
set search_path = ssf
as $$
declare
  v_application ssf.participation_applications;
  v_role_id text;
begin
  if not ssf.ssf_is_admin() then
    raise exception 'SSF admin role required' using errcode = '42501';
  end if;

  if p_status not in ('screening', 'review', 'revision_requested', 'approved', 'rejected') then
    raise exception 'Unsupported application status' using errcode = '22023';
  end if;

  if p_status = 'revision_requested' and nullif(trim(coalesce(p_note, '')), '') is null then
    raise exception 'A revision request requires a note' using errcode = '22023';
  end if;

  select * into v_application
  from ssf.participation_applications
  where id = p_application_id
  for update;

  if not found then
    raise exception 'Application not found' using errcode = 'P0002';
  end if;

  if v_application.status in ('approved', 'rejected', 'withdrawn') then
    raise exception 'Application is already closed' using errcode = '22023';
  end if;

  update ssf.participation_applications
  set
    status = p_status,
    decision_note = nullif(trim(coalesce(p_note, '')), ''),
    decided_at = case when p_status in ('approved', 'rejected') then now() else null end,
    updated_at = now()
  where id = p_application_id
  returning * into v_application;

  if p_status = 'approved' then
    v_role_id := case v_application.application_type
      when 'member' then 'ROLE:SSF:free-member'
      when 'supporting_member' then 'ROLE:SSF:supporting-member'
      when 'author' then 'ROLE:SSF:contributor'
      else null
    end;

    if v_role_id is null then
      raise exception 'No technical role mapping for application type' using errcode = '22023';
    end if;

    insert into ssf.member_roles (user_id, role_id)
    values (v_application.user_id, v_role_id)
    on conflict (user_id, role_id) do nothing;

    if v_application.application_type = 'supporting_member'
       and not exists (
         select 1 from ssf.supporter_records sr
         where sr.user_id = v_application.user_id
           and sr.supporter_type = 'supporting_member'
           and sr.ended_at is null
       ) then
      insert into ssf.supporter_records (user_id, supporter_type)
      values (v_application.user_id, 'supporting_member');
    end if;
  end if;

  return v_application;
end;
$$;

revoke all on function ssf.ssf_admin_review_participation_application(uuid, text, text) from public;
grant execute on function ssf.ssf_admin_review_participation_application(uuid, text, text) to authenticated;

comment on function ssf.ssf_admin_review_participation_application(uuid, text, text) is
  'Admin-only application workflow. Approval atomically grants the minimal technical SSF role: member -> free-member, supporting_member -> supporting-member, author -> contributor.';

-- ===== aus 20260829131500_author_contributions.sql =====
-- SSF author contribution workflow
-- Didactic contributions live in SSF. Canonical scientific changes must be requested in KG.

create table if not exists ssf.author_contributions (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references ssf.profiles(id) on delete cascade,
  title text not null check (char_length(trim(title)) between 3 and 180),
  summary text not null check (char_length(trim(summary)) between 20 and 1200),
  body_markdown text not null default '',
  subject_code text,
  target_module_id text,
  source_notes text,
  canonical_change_required boolean not null default false,
  kg_request_ref text,
  status text not null default 'draft' check (status in ('draft','submitted','scientific_review','revision_requested','editorial_review','approved','published','archived','rejected')),
  reviewer_note text,
  editor_note text,
  submitted_at timestamptz,
  reviewed_at timestamptz,
  approved_at timestamptz,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists ssf.author_contribution_events (
  id uuid primary key default gen_random_uuid(),
  contribution_id uuid not null references ssf.author_contributions(id) on delete cascade,
  actor_id uuid references ssf.profiles(id) on delete set null,
  event_type text not null,
  from_status text,
  to_status text,
  note text,
  created_at timestamptz not null default now()
);

alter table ssf.author_contributions enable row level security;
alter table ssf.author_contribution_events enable row level security;

create or replace function ssf.ssf_has_role(p_role text)
returns boolean
language sql
stable
security definer
set search_path = ssf
as $$
  select exists (
    select 1 from ssf.member_roles mr
    where mr.user_id = auth.uid() and mr.role_id = p_role
  );
$$;

revoke all on function ssf.ssf_has_role(text) from public;
grant execute on function ssf.ssf_has_role(text) to authenticated;

create policy "author_contributions_select_own" on ssf.author_contributions
  for select using (
    author_id = auth.uid()
    or ssf.ssf_has_role('ROLE:SSF:curator')
    or ssf.ssf_has_role('ROLE:SSF:admin')
  );

create policy "author_contributions_insert_author" on ssf.author_contributions
  for insert with check (
    author_id = auth.uid()
    and (
      ssf.ssf_has_role('ROLE:SSF:contributor')
      or ssf.ssf_has_role('ROLE:SSF:co-author')
      or ssf.ssf_has_role('ROLE:SSF:curator')
      or ssf.ssf_has_role('ROLE:SSF:admin')
    )
    and status = 'draft'
  );

-- Direct table updates are intentionally narrow. Workflow transitions use RPC functions below.
create policy "author_contributions_update_editable_own" on ssf.author_contributions
  for update using (
    author_id = auth.uid() and status in ('draft','revision_requested')
  )
  with check (
    author_id = auth.uid() and status in ('draft','revision_requested')
  );

create policy "author_contribution_events_select_related" on ssf.author_contribution_events
  for select using (
    exists (
      select 1 from ssf.author_contributions c
      where c.id = contribution_id
        and (
          c.author_id = auth.uid()
          or ssf.ssf_has_role('ROLE:SSF:curator')
          or ssf.ssf_has_role('ROLE:SSF:admin')
        )
    )
  );

create or replace function ssf.ssf_submit_author_contribution(p_contribution_id uuid)
returns ssf.author_contributions
language plpgsql
security definer
set search_path = ssf
as $$
declare
  v_row ssf.author_contributions;
begin
  select * into v_row from ssf.author_contributions
  where id = p_contribution_id and author_id = auth.uid()
  for update;

  if not found then raise exception 'Contribution not found' using errcode = 'P0002'; end if;
  if v_row.status not in ('draft','revision_requested') then
    raise exception 'Contribution cannot be submitted from current status' using errcode = '22023';
  end if;
  if char_length(trim(v_row.body_markdown)) < 80 then
    raise exception 'Contribution body is too short for review' using errcode = '22023';
  end if;
  if v_row.canonical_change_required and nullif(trim(coalesce(v_row.kg_request_ref,'')), '') is null then
    raise exception 'Canonical changes require a KG external-task reference before submission' using errcode = '22023';
  end if;

  update ssf.author_contributions
  set status = 'submitted', submitted_at = now(), updated_at = now()
  where id = p_contribution_id
  returning * into v_row;

  insert into ssf.author_contribution_events(contribution_id, actor_id, event_type, from_status, to_status)
  values (v_row.id, auth.uid(), 'submit', null, 'submitted');
  return v_row;
end;
$$;

revoke all on function ssf.ssf_submit_author_contribution(uuid) from public;
grant execute on function ssf.ssf_submit_author_contribution(uuid) to authenticated;

create or replace function ssf.ssf_editorial_transition_author_contribution(
  p_contribution_id uuid,
  p_status text,
  p_note text default null
)
returns ssf.author_contributions
language plpgsql
security definer
set search_path = ssf
as $$
declare
  v_row ssf.author_contributions;
  v_from text;
begin
  if not (ssf.ssf_has_role('ROLE:SSF:curator') or ssf.ssf_has_role('ROLE:SSF:admin')) then
    raise exception 'SSF curator or admin role required' using errcode = '42501';
  end if;

  if p_status not in ('scientific_review','revision_requested','editorial_review','approved','published','rejected','archived') then
    raise exception 'Unsupported editorial status' using errcode = '22023';
  end if;
  if p_status = 'revision_requested' and nullif(trim(coalesce(p_note,'')), '') is null then
    raise exception 'Revision requests require a note' using errcode = '22023';
  end if;

  select * into v_row from ssf.author_contributions where id = p_contribution_id for update;
  if not found then raise exception 'Contribution not found' using errcode = 'P0002'; end if;
  v_from := v_row.status;

  if v_from in ('archived','rejected') then
    raise exception 'Contribution is closed' using errcode = '22023';
  end if;
  if p_status = 'published' and v_from <> 'approved' then
    raise exception 'Only approved contributions can be published' using errcode = '22023';
  end if;

  update ssf.author_contributions
  set
    status = p_status,
    reviewer_note = case when p_status in ('scientific_review','revision_requested') then nullif(trim(coalesce(p_note,'')), '') else reviewer_note end,
    editor_note = case when p_status in ('editorial_review','approved','published','rejected','archived') then nullif(trim(coalesce(p_note,'')), '') else editor_note end,
    reviewed_at = case when p_status in ('scientific_review','revision_requested','editorial_review') then now() else reviewed_at end,
    approved_at = case when p_status = 'approved' then now() else approved_at end,
    published_at = case when p_status = 'published' then now() else published_at end,
    updated_at = now()
  where id = p_contribution_id
  returning * into v_row;

  insert into ssf.author_contribution_events(contribution_id, actor_id, event_type, from_status, to_status, note)
  values (v_row.id, auth.uid(), 'editorial_transition', v_from, p_status, nullif(trim(coalesce(p_note,'')), ''));
  return v_row;
end;
$$;

revoke all on function ssf.ssf_editorial_transition_author_contribution(uuid, text, text) from public;
grant execute on function ssf.ssf_editorial_transition_author_contribution(uuid, text, text) to authenticated;

comment on table ssf.author_contributions is
  'SSF-owned didactic author contributions. Canonical scientific changes remain KG-owned and require a KG external-task reference.';

-- ===== aus 20260829132500_author_contribution_transition_guard.sql =====
-- Tighten the contribution workflow to the documented editorial state machine.
create or replace function ssf.ssf_editorial_transition_author_contribution(
  p_contribution_id uuid,
  p_status text,
  p_note text default null
)
returns ssf.author_contributions
language plpgsql
security definer
set search_path = ssf
as $$
declare
  v_row ssf.author_contributions;
  v_from text;
  v_allowed boolean := false;
begin
  if not (ssf.ssf_has_role('ROLE:SSF:curator') or ssf.ssf_has_role('ROLE:SSF:admin')) then
    raise exception 'SSF curator or admin role required' using errcode = '42501';
  end if;

  select * into v_row from ssf.author_contributions where id = p_contribution_id for update;
  if not found then raise exception 'Contribution not found' using errcode = 'P0002'; end if;
  v_from := v_row.status;

  v_allowed := case v_from
    when 'submitted' then p_status in ('scientific_review','revision_requested','rejected')
    when 'scientific_review' then p_status in ('revision_requested','editorial_review','rejected')
    when 'revision_requested' then false
    when 'editorial_review' then p_status in ('revision_requested','approved','rejected')
    when 'approved' then p_status in ('published','archived')
    when 'published' then p_status = 'archived'
    else false
  end;

  if not v_allowed then
    raise exception 'Invalid transition from % to %', v_from, p_status using errcode = '22023';
  end if;
  if p_status = 'revision_requested' and nullif(trim(coalesce(p_note,'')), '') is null then
    raise exception 'Revision requests require a note' using errcode = '22023';
  end if;

  update ssf.author_contributions
  set
    status = p_status,
    reviewer_note = case when p_status in ('scientific_review','revision_requested') then nullif(trim(coalesce(p_note,'')), '') else reviewer_note end,
    editor_note = case when p_status in ('editorial_review','approved','published','rejected','archived') then nullif(trim(coalesce(p_note,'')), '') else editor_note end,
    reviewed_at = case when p_status in ('scientific_review','revision_requested','editorial_review') then now() else reviewed_at end,
    approved_at = case when p_status = 'approved' then now() else approved_at end,
    published_at = case when p_status = 'published' then now() else published_at end,
    updated_at = now()
  where id = p_contribution_id
  returning * into v_row;

  insert into ssf.author_contribution_events(contribution_id, actor_id, event_type, from_status, to_status, note)
  values (v_row.id, auth.uid(), 'editorial_transition', v_from, p_status, nullif(trim(coalesce(p_note,'')), ''));
  return v_row;
end;
$$;

revoke all on function ssf.ssf_editorial_transition_author_contribution(uuid, text, text) from public;
grant execute on function ssf.ssf_editorial_transition_author_contribution(uuid, text, text) to authenticated;

-- ===== aus 20260829134500_published_contribution_materialization.sql =====
-- SSF published contribution materialization
-- Published author contributions become immutable module supplements instead of overwriting source modules.

create table if not exists ssf.published_module_contributions (
  id uuid primary key default gen_random_uuid(),
  contribution_id uuid not null references ssf.author_contributions(id) on delete restrict,
  version integer not null,
  module_id text not null,
  title text not null,
  summary text not null,
  body_markdown text not null,
  source_notes text,
  author_id uuid not null references ssf.profiles(id) on delete restrict,
  canonical_change_required boolean not null default false,
  kg_request_ref text,
  published_by uuid references ssf.profiles(id) on delete set null,
  published_at timestamptz not null default now(),
  superseded_at timestamptz,
  unique (contribution_id, version)
);

create unique index if not exists published_module_contributions_one_current
  on ssf.published_module_contributions (contribution_id)
  where superseded_at is null;

create index if not exists published_module_contributions_module_current
  on ssf.published_module_contributions (upper(module_id), published_at desc)
  where superseded_at is null;

alter table ssf.published_module_contributions enable row level security;

create policy "published_module_contributions_read_public"
  on ssf.published_module_contributions
  for select using (superseded_at is null);

create or replace function ssf.ssf_materialize_author_contribution(
  p_contribution_id uuid,
  p_note text default null
)
returns ssf.published_module_contributions
language plpgsql
security definer
set search_path = ssf
as $$
declare
  v_contribution ssf.author_contributions;
  v_publication ssf.published_module_contributions;
  v_version integer;
begin
  if not (ssf.ssf_has_role('ROLE:SSF:curator') or ssf.ssf_has_role('ROLE:SSF:admin')) then
    raise exception 'SSF curator or admin role required' using errcode = '42501';
  end if;

  select * into v_contribution
  from ssf.author_contributions
  where id = p_contribution_id
  for update;

  if not found then
    raise exception 'Contribution not found' using errcode = 'P0002';
  end if;
  if v_contribution.status <> 'approved' then
    raise exception 'Only approved contributions can be materialized' using errcode = '22023';
  end if;
  if nullif(trim(coalesce(v_contribution.target_module_id, '')), '') is null then
    raise exception 'A target module is required for materialization' using errcode = '22023';
  end if;
  if v_contribution.canonical_change_required and nullif(trim(coalesce(v_contribution.kg_request_ref, '')), '') is null then
    raise exception 'Canonical changes require a KG external-task reference' using errcode = '22023';
  end if;

  select coalesce(max(version), 0) + 1 into v_version
  from ssf.published_module_contributions
  where contribution_id = p_contribution_id;

  update ssf.published_module_contributions
  set superseded_at = now()
  where contribution_id = p_contribution_id and superseded_at is null;

  insert into ssf.published_module_contributions (
    contribution_id, version, module_id, title, summary, body_markdown,
    source_notes, author_id, canonical_change_required, kg_request_ref,
    published_by
  ) values (
    v_contribution.id, v_version, upper(trim(v_contribution.target_module_id)),
    v_contribution.title, v_contribution.summary, v_contribution.body_markdown,
    v_contribution.source_notes, v_contribution.author_id,
    v_contribution.canonical_change_required, v_contribution.kg_request_ref,
    auth.uid()
  ) returning * into v_publication;

  update ssf.author_contributions
  set status = 'published', published_at = now(), updated_at = now()
  where id = p_contribution_id;

  insert into ssf.author_contribution_events (
    contribution_id, actor_id, event_type, from_status, to_status, note
  ) values (
    p_contribution_id, auth.uid(), 'materialize', 'approved', 'published',
    nullif(trim(coalesce(p_note, '')), '')
  );

  return v_publication;
end;
$$;

revoke all on function ssf.ssf_materialize_author_contribution(uuid, text) from public;
grant execute on function ssf.ssf_materialize_author_contribution(uuid, text) to authenticated;

comment on table ssf.published_module_contributions is
  'Immutable, versioned SSF publication snapshots attached to an existing module. They supplement but never overwrite KG/KXF module identity or canonical facts.';

-- ===== aus 20260829141000_publication_provenance.sql =====
-- Enrich immutable publication snapshots with human-readable authorship and editorial provenance.

alter table ssf.published_module_contributions
  add column if not exists author_display_name text,
  add column if not exists published_by_display_name text,
  add column if not exists reviewed_by uuid references ssf.profiles(id) on delete set null,
  add column if not exists reviewed_by_display_name text,
  add column if not exists approved_by uuid references ssf.profiles(id) on delete set null,
  add column if not exists approved_by_display_name text,
  add column if not exists reviewer_note_snapshot text,
  add column if not exists editor_note_snapshot text;

-- Backfill names where historical profile records are still available.
update ssf.published_module_contributions p
set author_display_name = coalesce(p.author_display_name, profile.display_name)
from ssf.profiles profile
where profile.id = p.author_id and p.author_display_name is null;

update ssf.published_module_contributions p
set published_by_display_name = coalesce(p.published_by_display_name, profile.display_name)
from ssf.profiles profile
where profile.id = p.published_by and p.published_by_display_name is null;

create or replace function ssf.ssf_materialize_author_contribution(
  p_contribution_id uuid,
  p_note text default null
)
returns ssf.published_module_contributions
language plpgsql
security definer
set search_path = ssf
as $$
declare
  v_contribution ssf.author_contributions;
  v_publication ssf.published_module_contributions;
  v_version integer;
  v_author_name text;
  v_publisher_name text;
  v_reviewer_id uuid;
  v_reviewer_name text;
  v_approver_id uuid;
  v_approver_name text;
begin
  if not (ssf.ssf_has_role('ROLE:SSF:curator') or ssf.ssf_has_role('ROLE:SSF:admin')) then
    raise exception 'SSF curator or admin role required' using errcode = '42501';
  end if;

  select * into v_contribution
  from ssf.author_contributions
  where id = p_contribution_id
  for update;

  if not found then raise exception 'Contribution not found' using errcode = 'P0002'; end if;
  if v_contribution.status <> 'approved' then raise exception 'Only approved contributions can be materialized' using errcode = '22023'; end if;
  if nullif(trim(coalesce(v_contribution.target_module_id, '')), '') is null then raise exception 'A target module is required for materialization' using errcode = '22023'; end if;
  if v_contribution.canonical_change_required and nullif(trim(coalesce(v_contribution.kg_request_ref, '')), '') is null then
    raise exception 'Canonical changes require a KG external-task reference' using errcode = '22023';
  end if;

  select display_name into v_author_name from ssf.profiles where id = v_contribution.author_id;
  select display_name into v_publisher_name from ssf.profiles where id = auth.uid();

  select e.actor_id into v_reviewer_id
  from ssf.author_contribution_events e
  where e.contribution_id = p_contribution_id
    and e.to_status in ('scientific_review', 'revision_requested')
    and e.actor_id is not null
  order by e.created_at desc limit 1;
  if v_reviewer_id is not null then select display_name into v_reviewer_name from ssf.profiles where id = v_reviewer_id; end if;

  select e.actor_id into v_approver_id
  from ssf.author_contribution_events e
  where e.contribution_id = p_contribution_id
    and e.to_status = 'approved'
    and e.actor_id is not null
  order by e.created_at desc limit 1;
  if v_approver_id is not null then select display_name into v_approver_name from ssf.profiles where id = v_approver_id; end if;

  select coalesce(max(version), 0) + 1 into v_version
  from ssf.published_module_contributions
  where contribution_id = p_contribution_id;

  update ssf.published_module_contributions
  set superseded_at = now()
  where contribution_id = p_contribution_id and superseded_at is null;

  insert into ssf.published_module_contributions (
    contribution_id, version, module_id, title, summary, body_markdown,
    source_notes, author_id, author_display_name, canonical_change_required, kg_request_ref,
    published_by, published_by_display_name, reviewed_by, reviewed_by_display_name,
    approved_by, approved_by_display_name, reviewer_note_snapshot, editor_note_snapshot
  ) values (
    v_contribution.id, v_version, upper(trim(v_contribution.target_module_id)),
    v_contribution.title, v_contribution.summary, v_contribution.body_markdown,
    v_contribution.source_notes, v_contribution.author_id, v_author_name,
    v_contribution.canonical_change_required, v_contribution.kg_request_ref,
    auth.uid(), v_publisher_name, v_reviewer_id, v_reviewer_name,
    v_approver_id, v_approver_name, v_contribution.reviewer_note, v_contribution.editor_note
  ) returning * into v_publication;

  update ssf.author_contributions
  set status = 'published', published_at = now(), updated_at = now()
  where id = p_contribution_id;

  insert into ssf.author_contribution_events (
    contribution_id, actor_id, event_type, from_status, to_status, note
  ) values (
    p_contribution_id, auth.uid(), 'materialize', 'approved', 'published',
    nullif(trim(coalesce(p_note, '')), '')
  );

  return v_publication;
end;
$$;

revoke all on function ssf.ssf_materialize_author_contribution(uuid, text) from public;
grant execute on function ssf.ssf_materialize_author_contribution(uuid, text) to authenticated;

comment on column ssf.published_module_contributions.author_display_name is
  'Display-name snapshot retained with the immutable publication for stable authorship attribution.';
comment on column ssf.published_module_contributions.reviewer_note_snapshot is
  'Review-note snapshot at publication time; later edits to the working contribution do not rewrite publication history.';

-- ===== aus 20260829141500_publication_version_history.sql =====
-- Curator/admin-only version history for comparing immutable publication snapshots.

create or replace function ssf.ssf_editorial_publication_history(p_contribution_id uuid)
returns table (
  id uuid,
  contribution_id uuid,
  version integer,
  module_id text,
  title text,
  summary text,
  body_markdown text,
  source_notes text,
  author_display_name text,
  reviewer_note_snapshot text,
  editor_note_snapshot text,
  published_by_display_name text,
  published_at timestamptz,
  superseded_at timestamptz
)
language plpgsql
security definer
set search_path = ssf
as $$
begin
  if not (ssf.ssf_has_role('ROLE:SSF:curator') or ssf.ssf_has_role('ROLE:SSF:admin')) then
    raise exception 'SSF curator or admin role required' using errcode = '42501';
  end if;

  return query
  select
    p.id, p.contribution_id, p.version, p.module_id, p.title, p.summary,
    p.body_markdown, p.source_notes, p.author_display_name,
    p.reviewer_note_snapshot, p.editor_note_snapshot,
    p.published_by_display_name, p.published_at, p.superseded_at
  from ssf.published_module_contributions p
  where p.contribution_id = p_contribution_id
  order by p.version desc;
end;
$$;

revoke all on function ssf.ssf_editorial_publication_history(uuid) from public;
grant execute on function ssf.ssf_editorial_publication_history(uuid) to authenticated;

-- ===== aus 20260829142000_published_revision_cycle.sql =====
-- A published contribution may be reopened for a new reviewed version.
-- The existing publication snapshot remains immutable and public until a later approved revision is materialized.

create or replace function ssf.ssf_editorial_transition_author_contribution(
  p_contribution_id uuid,
  p_status text,
  p_note text default null
)
returns ssf.author_contributions
language plpgsql
security definer
set search_path = ssf
as $$
declare
  v_row ssf.author_contributions;
  v_from text;
  v_allowed boolean := false;
begin
  if not (ssf.ssf_has_role('ROLE:SSF:curator') or ssf.ssf_has_role('ROLE:SSF:admin')) then
    raise exception 'SSF curator or admin role required' using errcode = '42501';
  end if;

  select * into v_row from ssf.author_contributions where id = p_contribution_id for update;
  if not found then raise exception 'Contribution not found' using errcode = 'P0002'; end if;
  v_from := v_row.status;

  v_allowed := case v_from
    when 'submitted' then p_status in ('scientific_review','revision_requested','rejected')
    when 'scientific_review' then p_status in ('revision_requested','editorial_review','rejected')
    when 'revision_requested' then false
    when 'editorial_review' then p_status in ('revision_requested','approved','rejected')
    when 'approved' then p_status = 'archived'
    when 'published' then p_status in ('revision_requested','archived')
    else false
  end;

  if not v_allowed then
    raise exception 'Invalid transition from % to %', v_from, p_status using errcode = '22023';
  end if;
  if p_status = 'revision_requested' and nullif(trim(coalesce(p_note,'')), '') is null then
    raise exception 'Revision requests require a note' using errcode = '22023';
  end if;

  update ssf.author_contributions
  set
    status = p_status,
    reviewer_note = case when p_status in ('scientific_review','revision_requested') then nullif(trim(coalesce(p_note,'')), '') else reviewer_note end,
    editor_note = case when p_status in ('editorial_review','approved','rejected','archived') then nullif(trim(coalesce(p_note,'')), '') else editor_note end,
    reviewed_at = case when p_status in ('scientific_review','revision_requested','editorial_review') then now() else reviewed_at end,
    approved_at = case when p_status = 'approved' then now() when p_status = 'revision_requested' then null else approved_at end,
    updated_at = now()
  where id = p_contribution_id
  returning * into v_row;

  insert into ssf.author_contribution_events(contribution_id, actor_id, event_type, from_status, to_status, note)
  values (
    v_row.id,
    auth.uid(),
    case when v_from = 'published' and p_status = 'revision_requested' then 'new_version_requested' else 'editorial_transition' end,
    v_from,
    p_status,
    nullif(trim(coalesce(p_note,'')), '')
  );
  return v_row;
end;
$$;

revoke all on function ssf.ssf_editorial_transition_author_contribution(uuid, text, text) from public;
grant execute on function ssf.ssf_editorial_transition_author_contribution(uuid, text, text) to authenticated;

comment on function ssf.ssf_editorial_transition_author_contribution(uuid, text, text) is
  'Controlled editorial state machine. Published contributions may be reopened for revision; the current immutable publication remains live until a later approved revision is materialized as the next version.';

-- ===== aus 20260829143000_public_authors_and_foundation_features.sql =====
-- Public SSF authorship and curated Foundation feed.
-- Public profiles are opt-in. Editorial feature selection is separate from publication.

create table if not exists ssf.public_author_profiles (
  author_id uuid primary key references ssf.profiles(id) on delete cascade,
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$' and char_length(slug) between 3 and 80),
  public_name text not null check (char_length(trim(public_name)) between 2 and 120),
  short_bio text check (short_bio is null or char_length(trim(short_bio)) <= 1200),
  expertise text check (expertise is null or char_length(trim(expertise)) <= 800),
  website_url text check (website_url is null or char_length(trim(website_url)) <= 500),
  is_public boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table ssf.public_author_profiles enable row level security;

create policy "public_author_profiles_read_visible_or_own"
  on ssf.public_author_profiles
  for select using (is_public or auth.uid() = author_id);

create policy "public_author_profiles_insert_own_author"
  on ssf.public_author_profiles
  for insert with check (
    auth.uid() = author_id
    and (
      ssf.ssf_has_role('ROLE:SSF:contributor')
      or ssf.ssf_has_role('ROLE:SSF:co-author')
      or ssf.ssf_has_role('ROLE:SSF:curator')
      or ssf.ssf_has_role('ROLE:SSF:admin')
    )
  );

create policy "public_author_profiles_update_own"
  on ssf.public_author_profiles
  for update using (auth.uid() = author_id)
  with check (auth.uid() = author_id);

create table if not exists ssf.foundation_featured_contributions (
  publication_id uuid primary key references ssf.published_module_contributions(id) on delete cascade,
  placement text not null default 'foundation' check (placement in ('foundation','home')),
  sort_order integer not null default 100,
  editorial_note text check (editorial_note is null or char_length(trim(editorial_note)) <= 800),
  is_active boolean not null default true,
  featured_by uuid references ssf.profiles(id) on delete set null,
  featured_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table ssf.foundation_featured_contributions enable row level security;

create policy "foundation_featured_contributions_read_active"
  on ssf.foundation_featured_contributions
  for select using (is_active);

create or replace function ssf.ssf_set_featured_contribution(
  p_publication_id uuid,
  p_placement text default 'foundation',
  p_sort_order integer default 100,
  p_editorial_note text default null,
  p_active boolean default true
)
returns ssf.foundation_featured_contributions
language plpgsql
security definer
set search_path = ssf
as $$
declare
  v_row ssf.foundation_featured_contributions;
  v_publication ssf.published_module_contributions;
begin
  if not (ssf.ssf_has_role('ROLE:SSF:curator') or ssf.ssf_has_role('ROLE:SSF:admin')) then
    raise exception 'SSF curator or admin role required' using errcode = '42501';
  end if;
  if p_placement not in ('foundation','home') then
    raise exception 'Unsupported placement' using errcode = '22023';
  end if;

  select * into v_publication
  from ssf.published_module_contributions
  where id = p_publication_id and superseded_at is null;
  if not found then
    raise exception 'Only current publications can be featured' using errcode = '22023';
  end if;

  insert into ssf.foundation_featured_contributions (
    publication_id, placement, sort_order, editorial_note, is_active, featured_by, featured_at, updated_at
  ) values (
    p_publication_id, p_placement, p_sort_order,
    nullif(trim(coalesce(p_editorial_note,'')), ''), p_active, auth.uid(), now(), now()
  )
  on conflict (publication_id) do update set
    placement = excluded.placement,
    sort_order = excluded.sort_order,
    editorial_note = excluded.editorial_note,
    is_active = excluded.is_active,
    featured_by = auth.uid(),
    updated_at = now()
  returning * into v_row;

  return v_row;
end;
$$;

revoke all on function ssf.ssf_set_featured_contribution(uuid, text, integer, text, boolean) from public;
grant execute on function ssf.ssf_set_featured_contribution(uuid, text, integer, text, boolean) to authenticated;

comment on table ssf.public_author_profiles is
  'Opt-in public SSF author profiles. Private account profile data is never exposed through this table unless the author publishes it.';
comment on table ssf.foundation_featured_contributions is
  'Editorially selected current SSF publication snapshots for Foundation/Home presentation. Selection never changes publication or KG canon.';

-- ===== aus 20260829143500_foundation_feature_admin.sql =====
-- Curator/admin management for the public Foundation feature selection.

create or replace function ssf.ssf_admin_list_feature_candidates()
returns table (
  publication_id uuid,
  contribution_id uuid,
  module_id text,
  title text,
  version integer,
  author_display_name text,
  published_at timestamptz,
  placement text,
  sort_order integer,
  editorial_note text,
  is_active boolean
)
language plpgsql
security definer
set search_path = ssf
as $$
begin
  if not (ssf.ssf_has_role('ROLE:SSF:curator') or ssf.ssf_has_role('ROLE:SSF:admin')) then
    raise exception 'SSF curator or admin role required' using errcode = '42501';
  end if;

  return query
    select
      p.id,
      p.contribution_id,
      p.module_id,
      p.title,
      p.version,
      p.author_display_name,
      p.published_at,
      f.placement,
      f.sort_order,
      f.editorial_note,
      coalesce(f.is_active, false)
    from ssf.published_module_contributions p
    left join ssf.foundation_featured_contributions f on f.publication_id = p.id
    where p.superseded_at is null
    order by coalesce(f.is_active, false) desc, coalesce(f.sort_order, 100), p.published_at desc;
end;
$$;

revoke all on function ssf.ssf_admin_list_feature_candidates() from public;
grant execute on function ssf.ssf_admin_list_feature_candidates() to authenticated;

-- ===== aus 20260829144000_public_author_profile_url_guard.sql =====
-- Public profile links are rendered as anchors. Restrict them to HTTP(S) URLs.
alter table ssf.public_author_profiles
  add constraint public_author_profiles_website_http
  check (website_url is null or website_url ~* '^https?://');


-- ===== Rechte für die Data API (Schema ssf muss zusätzlich in den API-Einstellungen freigegeben werden) =====
grant usage on schema ssf to anon, authenticated, service_role;
grant all on all tables in schema ssf to anon, authenticated, service_role;
grant all on all sequences in schema ssf to anon, authenticated, service_role;
alter default privileges for role postgres in schema ssf grant all on tables to anon, authenticated, service_role;
alter default privileges for role postgres in schema ssf grant all on sequences to anon, authenticated, service_role;
