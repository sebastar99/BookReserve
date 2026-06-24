import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

export async function getDashboardStats(supabase: SupabaseClient<Database>) {
  const [
    books,
    reservations,
    users,
    availableBooks,
    activeReservations,
    overdueReservations,
  ] = await Promise.all([
    supabase
      .from("books")
      .select("id", { count: "exact", head: true })
      .is("deleted_at", null),
    supabase
      .from("reservations")
      .select("id", { count: "exact", head: true })
      .is("deleted_at", null),
    supabase
      .from("profiles")
      .select("id", { count: "exact", head: true })
      .is("deleted_at", null),
    supabase
      .from("books")
      .select("id", { count: "exact", head: true })
      .is("deleted_at", null)
      .gt("available_copies", 0),
    supabase
      .from("reservations")
      .select("id", { count: "exact", head: true })
      .is("deleted_at", null)
      .is("cancelled_at", null)
      .is("returned_at", null),
    supabase
      .from("reservations")
      .select("id", { count: "exact", head: true })
      .is("deleted_at", null)
      .is("cancelled_at", null)
      .is("returned_at", null)
      .lt("due_at", new Date().toISOString()),
  ]);

  const errors = [
    books,
    reservations,
    users,
    availableBooks,
    activeReservations,
    overdueReservations,
  ]
    .map((result) => result.error)
    .filter(Boolean);

  if (errors[0]) {
    throw new Error(errors[0].message);
  }

  return {
    books: books.count ?? 0,
    reservations: reservations.count ?? 0,
    users: users.count ?? 0,
    availableBooks: availableBooks.count ?? 0,
    activeReservations: activeReservations.count ?? 0,
    overdueReservations: overdueReservations.count ?? 0,
  };
}
