create table tutors (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, gender text not null check (gender in ('Brother','Sister')),
  subjects text not null, city text not null, languages text not null,
  grade_min int not null check (grade_min between 0 and 12),
  grade_max int not null check (grade_max between 0 and 12),
  price int not null check (price > 0), about text not null, element_link text not null,
  approved boolean not null default false, created_at timestamptz default now()
);
create table requests (
  id uuid primary key default gen_random_uuid(),
  tutor_id uuid references tutors(id) on delete cascade,
  parent_name text not null, parent_email text not null, grade int not null, message text not null,
  created_at timestamptz default now()
);
-- No public policies: only the server (secret key) can read or write.
alter table tutors enable row level security;
alter table requests enable row level security;
