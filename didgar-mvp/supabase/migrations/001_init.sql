-- Didgar MVP schema (Postgres)
create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text unique not null,
  phone text,
  locale text default 'fa',
  password_hash text,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  is_verified boolean default false
);

create table if not exists profiles (
  user_id uuid references users(id) on delete cascade,
  degree_level text,
  major_interest text,
  gpa text,
  transcripts_link text,
  language_scores jsonb,
  budget text,
  preferred_countries jsonb,
  created_at timestamptz default now()
);

create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  type text,
  storage_path text,
  status text,
  ocr_text text,
  created_at timestamptz default now()
);

create table if not exists universities (
  id text primary key,
  name text,
  country text,
  website text,
  intl_office_contact text,
  created_at timestamptz default now()
);

create table if not exists programs (
  id text primary key,
  university_id text references universities(id) on delete set null,
  name text,
  level text,
  language text,
  tuition_estimate text,
  application_deadline date,
  apply_url text,
  conditional_flag boolean default false,
  conditional_details text,
  min_language_requirements jsonb,
  min_gpa text,
  evidence_url text,
  confidence_score numeric,
  last_checked_at timestamptz
);

create table if not exists scholarships (
  id uuid primary key default gen_random_uuid(),
  program_id text references programs(id) on delete cascade,
  title text,
  amount text,
  eligibility_criteria text,
  apply_url text
);

create table if not exists matches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  program_id text references programs(id) on delete cascade,
  score numeric,
  reason_blob text,
  created_at timestamptz default now()
);

create table if not exists applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  program_id text references programs(id) on delete cascade,
  status text,
  submission_data jsonb,
  sent_via text, -- email | portal
  transcript_link text,
  offer_link text
);

create table if not exists email_outbox (
  id uuid primary key default gen_random_uuid(),
  application_id uuid references applications(id) on delete set null,
  "from" text,
  "to" text,
  subject text,
  body text,
  status text,
  provider_message_id text,
  created_at timestamptz default now()
);

create table if not exists audit_logs (
  actor_id text,
  action text,
  resource_type text,
  resource_id text,
  payload jsonb,
  "timestamp" timestamptz default now()
);