<!--
KUEPER - Solar Science Foundation (SSF)
Path: docs/SUPABASE.md
Repo: github.com/thomaspeterkueper/solarsciencefoundation/blob/main/docs/SUPABASE.md
Name: Supabase setup guide
Version: 0.1.0
Created: 2026-06-27
Modified: 2026-12-13 – Umzug in das KG-Projekt, Schema ssf
Depends: supabase/config.toml, supabase/migrations
-->

# Supabase setup for SSF

SSF stores members, progress, exercise attempts, unlocks and achievements in the Supabase project of the Knowledge Graph, in its own schema `ssf`.

## Project (seit 13.12.2026)

```text
Project:    kueper-knowledge-graph
Project ref: ehuoafluxkmizvatmyzt
Project URL: https://ehuoafluxkmizvatmyzt.supabase.co
Schema:      ssf   (alle Clients setzen db.schema = 'ssf', siehe lib/supabase/schema.ts)
```

Bis 13.12.2026 lief SSF in einem eigenen Projekt (`eiwudquwkymshqdskjxm`). Umzug zur Kostensenkung
(Entscheidung Thomas, 13.12.2026): eine Supabase-Instanz weniger, rund 10 $ im Monat.

- Schema-Stand: `supabase/kg/20261213_ssf_schema_in_kg.sql` – alle 15 Migrationen aus `supabase/migrations`,
  von `public` auf `ssf` umgeschrieben. Neue Schemaänderungen als weitere Datei unter `supabase/kg/`
  und im Schema `ssf` anlegen, nie in `public` des KG-Projekts.
- Das Schema `ssf` muss im KG-Projekt unter Settings → API → Exposed schemas freigegeben sein.
- Auth: SSF nutzt die Anmeldung des KG-Projekts. Der Trigger `on_auth_user_created_ssf` legt für jedes
  neue Konto ein SSF-Profil an. Achtung: Der Retention-Cron (`app/api/cron/retention`) löscht inaktive
  Konten des ganzen Projekts – sobald weitere Anwendungen die KG-Anmeldung nutzen, muss er auf SSF-Konten
  eingeschränkt werden.

## Local setup

From the repository root:

```bash
supabase login
supabase init
supabase link --project-ref ehuoafluxkmizvatmyzt
# Migrationen nicht mehr mit db push aus supabase/migrations einspielen (die gehören zum alten Projekt);
# Änderungen als SQL-Datei unter supabase/kg/ anlegen und im Schema ssf anwenden.
```

The working directory is the repository root because the `supabase/` folder is at root level.

## Vercel environment variables

Set these in Vercel for the SSF project:

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
```

Rules:

- `NEXT_PUBLIC_SUPABASE_URL` is public.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` / publishable key is public-client usable.
- `SUPABASE_SERVICE_ROLE_KEY` is server-only and must never be committed.
- Database passwords and direct connection strings must never be committed.

## Initial tables

```text
profiles
membership_roles
member_roles
supporter_records
learning_progress
exercise_attempts
unlocks
achievements
user_achievements
project_access_audit
```

## Compatibility rule

NOXIA and later projects should consume SSF through APIs, not through direct database writes.

```text
SSF Supabase
    ↑
SSF API
    ↓
NOXIA / future projects
```
