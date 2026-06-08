create extension if not exists "uuid-ossp";

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  full_name text,
  phone text,
  language text default 'en' check (language in ('en', 'hi')),
  emergency_message text default 'I need help! This is an emergency.'
);

create table public.contacts (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  name text not null,
  phone text not null,
  relationship text,
  notify_via text[] default array['sms'],
  is_active boolean default true
);

create table public.sos_alerts (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  triggered_at timestamptz default now(),
  resolved_at timestamptz,
  latitude double precision,
  longitude double precision,
  address text,
  status text default 'active' check (status in ('active', 'resolved', 'false_alarm')),
  contacts_notified int default 0
);

create table public.location_sessions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  started_at timestamptz default now(),
  ended_at timestamptz,
  is_active boolean default true,
  share_token text unique default encode(gen_random_bytes(16), 'hex'),
  latitude double precision,
  longitude double precision,
  last_updated timestamptz default now()
);

create table public.checkins (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  expected_checkin_at timestamptz not null,
  checked_in_at timestamptz,
  status text default 'pending' check (status in ('pending', 'checked_in', 'missed', 'alerted')),
  destination text
);

alter table public.profiles enable row level security;
alter table public.contacts enable row level security;
alter table public.sos_alerts enable row level security;
alter table public.location_sessions enable row level security;
alter table public.checkins enable row level security;

create policy "Users own profile" on public.profiles for all using (auth.uid() = id);
create policy "Users own contacts" on public.contacts for all using (auth.uid() = user_id);
create policy "Users own sos" on public.sos_alerts for all using (auth.uid() = user_id);
create policy "Users own location" on public.location_sessions for all using (auth.uid() = user_id);
create policy "Public view location by token" on public.location_sessions for select using (is_active = true);
create policy "Users own checkins" on public.checkins for all using (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
