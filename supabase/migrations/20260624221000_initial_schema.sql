create extension if not exists "pgcrypto";

create type public.user_role as enum ('ADMIN', 'USER');

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null check (char_length(trim(full_name)) >= 2),
  email text not null unique,
  avatar_url text,
  phone text,
  role public.user_role not null default 'USER',
  is_active boolean not null default true,
  last_sign_in_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.authors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  biography text,
  birth_date date,
  nationality text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  constraint authors_name_length check (char_length(trim(name)) >= 2),
  constraint authors_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  color text not null default '#64748b',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  constraint categories_name_length check (char_length(trim(name)) >= 2),
  constraint categories_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  constraint categories_color_format check (color ~ '^#[0-9A-Fa-f]{6}$')
);

create table public.books (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.authors(id) on delete restrict,
  title text not null,
  slug text not null unique,
  isbn text unique,
  description text,
  cover_url text,
  publisher text,
  published_at date,
  language text not null default 'es',
  pages integer check (pages is null or pages > 0),
  total_copies integer not null default 1 check (total_copies >= 0),
  available_copies integer not null default 1 check (available_copies >= 0),
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  constraint books_title_length check (char_length(trim(title)) >= 2),
  constraint books_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  constraint books_available_lte_total check (available_copies <= total_copies)
);

create table public.book_categories (
  book_id uuid not null references public.books(id) on delete cascade,
  category_id uuid not null references public.categories(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (book_id, category_id)
);

create table public.reservation_status (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  description text,
  is_terminal boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint reservation_status_code_format check (code ~ '^[A-Z_]+$'),
  constraint reservation_status_name_length check (char_length(trim(name)) >= 2)
);

create table public.reservations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  book_id uuid not null references public.books(id) on delete restrict,
  status_id uuid not null references public.reservation_status(id) on delete restrict,
  reserved_at timestamptz not null default now(),
  starts_at timestamptz not null default now(),
  due_at timestamptz not null,
  returned_at timestamptz,
  cancelled_at timestamptz,
  cancellation_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  constraint reservations_due_after_start check (due_at > starts_at),
  constraint reservations_returned_after_reserved check (returned_at is null or returned_at >= reserved_at),
  constraint reservations_cancelled_after_reserved check (cancelled_at is null or cancelled_at >= reserved_at)
);

create unique index reservations_one_active_per_user_book_idx
on public.reservations(user_id, book_id)
where deleted_at is null and returned_at is null and cancelled_at is null;

create table public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  book_id uuid not null references public.books(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, book_id)
);

create table public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  entity_type text not null,
  entity_id uuid,
  action text not null,
  metadata jsonb not null default '{}'::jsonb,
  ip_address inet,
  user_agent text,
  created_at timestamptz not null default now(),
  constraint activity_logs_entity_type_length check (char_length(trim(entity_type)) >= 2),
  constraint activity_logs_action_length check (char_length(trim(action)) >= 2)
);

create index profiles_role_idx on public.profiles(role);
create index profiles_is_active_idx on public.profiles(is_active) where deleted_at is null;
create index profiles_email_idx on public.profiles(email);

create index authors_name_idx on public.authors using gin (to_tsvector('simple', name));
create index authors_active_idx on public.authors(created_at desc) where deleted_at is null;

create index categories_name_idx on public.categories using gin (to_tsvector('simple', name));
create index categories_active_idx on public.categories(created_at desc) where deleted_at is null;

create index books_author_id_idx on public.books(author_id);
create index books_title_idx on public.books using gin (to_tsvector('simple', title));
create index books_available_idx on public.books(available_copies) where deleted_at is null;
create index books_published_at_idx on public.books(published_at desc nulls last);
create index books_featured_idx on public.books(is_featured) where deleted_at is null;

create index book_categories_category_id_idx on public.book_categories(category_id);

create index reservations_user_id_idx on public.reservations(user_id);
create index reservations_book_id_idx on public.reservations(book_id);
create index reservations_status_id_idx on public.reservations(status_id);
create index reservations_due_at_idx on public.reservations(due_at);
create index reservations_created_at_idx on public.reservations(created_at desc);

create index favorites_user_id_idx on public.favorites(user_id);
create index favorites_book_id_idx on public.favorites(book_id);

create index activity_logs_actor_id_idx on public.activity_logs(actor_id);
create index activity_logs_entity_idx on public.activity_logs(entity_type, entity_id);
create index activity_logs_created_at_idx on public.activity_logs(created_at desc);
create index activity_logs_metadata_idx on public.activity_logs using gin (metadata);

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

create trigger authors_set_updated_at
before update on public.authors
for each row execute function public.set_updated_at();

create trigger categories_set_updated_at
before update on public.categories
for each row execute function public.set_updated_at();

create trigger books_set_updated_at
before update on public.books
for each row execute function public.set_updated_at();

create trigger reservation_status_set_updated_at
before update on public.reservation_status
for each row execute function public.set_updated_at();

create trigger reservations_set_updated_at
before update on public.reservations
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(new.email, '@', 1)),
    new.email,
    coalesce((new.raw_user_meta_data ->> 'role')::public.user_role, 'USER')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.decrement_available_copies()
returns trigger
language plpgsql
as $$
begin
  update public.books
  set available_copies = available_copies - 1
  where id = new.book_id
    and available_copies > 0
    and deleted_at is null;

  if not found then
    raise exception 'Book is not available for reservation';
  end if;

  return new;
end;
$$;

create trigger reservations_decrement_available_copies
after insert on public.reservations
for each row execute function public.decrement_available_copies();

create or replace function public.restore_available_copies()
returns trigger
language plpgsql
as $$
begin
  if old.cancelled_at is null and new.cancelled_at is not null then
    update public.books
    set available_copies = least(available_copies + 1, total_copies)
    where id = new.book_id;
  end if;

  if old.returned_at is null and new.returned_at is not null then
    update public.books
    set available_copies = least(available_copies + 1, total_copies)
    where id = new.book_id;
  end if;

  return new;
end;
$$;

create trigger reservations_restore_available_copies
after update on public.reservations
for each row execute function public.restore_available_copies();
