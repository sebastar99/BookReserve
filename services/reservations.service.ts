import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

export type CreateReservationInput = {
  userId: string;
  bookId: string;
  statusId: string;
  dueAt: string;
  startsAt?: string;
};

export async function getUserReservations(
  supabase: SupabaseClient<Database>,
  userId: string,
) {
  const { data, error } = await supabase
    .from("reservations")
    .select("*, books(*), reservation_status(*)")
    .eq("user_id", userId)
    .is("deleted_at", null)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function createReservation(
  supabase: SupabaseClient<Database>,
  input: CreateReservationInput,
) {
  const { data, error } = await supabase
    .from("reservations")
    .insert({
      user_id: input.userId,
      book_id: input.bookId,
      status_id: input.statusId,
      due_at: input.dueAt,
      starts_at: input.startsAt,
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function cancelReservation(
  supabase: SupabaseClient<Database>,
  reservationId: string,
  statusId: string,
  reason?: string,
) {
  const { data, error } = await supabase
    .from("reservations")
    .update({
      status_id: statusId,
      cancelled_at: new Date().toISOString(),
      cancellation_reason: reason,
    })
    .eq("id", reservationId)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
