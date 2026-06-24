create or replace function public.current_user_role()
returns public.user_role
language sql
stable
security definer
set search_path = public
as $$
  select role
  from public.profiles
  where id = auth.uid()
    and is_active = true
    and deleted_at is null
  limit 1;
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(public.current_user_role() = 'ADMIN', false);
$$;

create or replace function public.is_active_user()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and is_active = true
      and deleted_at is null
  );
$$;

alter table public.profiles enable row level security;
alter table public.authors enable row level security;
alter table public.categories enable row level security;
alter table public.books enable row level security;
alter table public.book_categories enable row level security;
alter table public.reservation_status enable row level security;
alter table public.reservations enable row level security;
alter table public.favorites enable row level security;
alter table public.activity_logs enable row level security;

create policy "profiles_select_own_or_admin"
on public.profiles
for select
to authenticated
using (id = auth.uid() or public.is_admin());

create policy "profiles_update_own_basic_data"
on public.profiles
for update
to authenticated
using (id = auth.uid() and public.is_active_user())
with check (
  id = auth.uid()
  and role = public.current_user_role()
  and is_active = true
  and deleted_at is null
);

create policy "profiles_admin_all"
on public.profiles
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "authors_select_active"
on public.authors
for select
to authenticated
using (deleted_at is null and public.is_active_user());

create policy "authors_admin_all"
on public.authors
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "categories_select_active"
on public.categories
for select
to authenticated
using (deleted_at is null and public.is_active_user());

create policy "categories_admin_all"
on public.categories
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "books_select_active"
on public.books
for select
to authenticated
using (deleted_at is null and public.is_active_user());

create policy "books_admin_all"
on public.books
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "book_categories_select_for_active_books"
on public.book_categories
for select
to authenticated
using (
  public.is_active_user()
  and exists (
    select 1
    from public.books
    where books.id = book_categories.book_id
      and books.deleted_at is null
  )
);

create policy "book_categories_admin_all"
on public.book_categories
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "reservation_status_select_authenticated"
on public.reservation_status
for select
to authenticated
using (public.is_active_user());

create policy "reservation_status_admin_all"
on public.reservation_status
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "reservations_select_own_or_admin"
on public.reservations
for select
to authenticated
using ((user_id = auth.uid() and deleted_at is null) or public.is_admin());

create policy "reservations_insert_own"
on public.reservations
for insert
to authenticated
with check (
  user_id = auth.uid()
  and public.is_active_user()
  and deleted_at is null
  and cancelled_at is null
  and returned_at is null
  and exists (
    select 1
    from public.books
    where books.id = reservations.book_id
      and books.deleted_at is null
      and books.available_copies > 0
  )
  and exists (
    select 1
    from public.reservation_status
    where reservation_status.id = reservations.status_id
      and reservation_status.code = 'ACTIVE'
  )
);

create policy "reservations_cancel_own"
on public.reservations
for update
to authenticated
using (
  user_id = auth.uid()
  and public.is_active_user()
  and deleted_at is null
  and returned_at is null
  and cancelled_at is null
)
with check (
  user_id = auth.uid()
  and deleted_at is null
  and returned_at is null
  and cancelled_at is not null
  and exists (
    select 1
    from public.reservation_status
    where reservation_status.id = reservations.status_id
      and reservation_status.code = 'CANCELLED'
  )
);

create policy "reservations_admin_all"
on public.reservations
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "favorites_select_own_or_admin"
on public.favorites
for select
to authenticated
using (user_id = auth.uid() or public.is_admin());

create policy "favorites_insert_own"
on public.favorites
for insert
to authenticated
with check (
  user_id = auth.uid()
  and public.is_active_user()
  and exists (
    select 1
    from public.books
    where books.id = favorites.book_id
      and books.deleted_at is null
  )
);

create policy "favorites_delete_own"
on public.favorites
for delete
to authenticated
using (user_id = auth.uid() and public.is_active_user());

create policy "favorites_admin_all"
on public.favorites
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "activity_logs_admin_select"
on public.activity_logs
for select
to authenticated
using (public.is_admin());

create policy "activity_logs_admin_insert"
on public.activity_logs
for insert
to authenticated
with check (public.is_admin());

create policy "activity_logs_admin_update"
on public.activity_logs
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "activity_logs_admin_delete"
on public.activity_logs
for delete
to authenticated
using (public.is_admin());
