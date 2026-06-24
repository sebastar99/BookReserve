"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { profileSchema } from "@/lib/validations/profile";
import { requireProfile } from "@/lib/auth/session";

export async function updateProfileAction(formData: FormData) {
  const profile = await requireProfile();
  const parsed = profileSchema.safeParse({
    fullName: formData.get("fullName"),
    phone: formData.get("phone") || undefined,
    avatarUrl: formData.get("avatarUrl") || undefined,
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Datos inválidos.",
    };
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase
    .from("profiles")
    .update({
      full_name: parsed.data.fullName,
      phone: parsed.data.phone || null,
      avatar_url: parsed.data.avatarUrl || null,
    })
    .eq("id", profile.id);

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return { ok: true, message: "Perfil actualizado correctamente." };
}

export async function addFavoriteAction(bookId: string) {
  const profile = await requireProfile();
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase
    .from("favorites")
    .insert({ user_id: profile.id, book_id: bookId });

  if (error && error.code !== "23505") {
    return { ok: false, message: error.message };
  }

  revalidatePath("/books");
  revalidatePath("/favorites");
  return { ok: true, message: "Libro agregado a favoritos." };
}

export async function removeFavoriteAction(bookId: string) {
  const profile = await requireProfile();
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase
    .from("favorites")
    .delete()
    .eq("user_id", profile.id)
    .eq("book_id", bookId);

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath("/books");
  revalidatePath("/favorites");
  return { ok: true, message: "Libro eliminado de favoritos." };
}

export async function reserveBookAction(bookId: string) {
  const profile = await requireProfile();
  const supabase = await createSupabaseServerClient();
  const { data: status, error: statusError } = await supabase
    .from("reservation_status")
    .select("id")
    .eq("code", "ACTIVE")
    .single();

  if (statusError) {
    return { ok: false, message: statusError.message };
  }

  const dueAt = new Date();
  dueAt.setDate(dueAt.getDate() + 14);

  const { error } = await supabase.from("reservations").insert({
    user_id: profile.id,
    book_id: bookId,
    status_id: status.id,
    due_at: dueAt.toISOString(),
  });

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath("/books");
  revalidatePath("/reservations");
  revalidatePath("/history");
  return { ok: true, message: "Reserva creada correctamente." };
}

export async function cancelReservationAction(reservationId: string) {
  const supabase = await createSupabaseServerClient();
  const { data: status, error: statusError } = await supabase
    .from("reservation_status")
    .select("id")
    .eq("code", "CANCELLED")
    .single();

  if (statusError) {
    return { ok: false, message: statusError.message };
  }

  const { error } = await supabase
    .from("reservations")
    .update({ status_id: status.id, cancelled_at: new Date().toISOString() })
    .eq("id", reservationId);

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath("/reservations");
  revalidatePath("/history");
  return { ok: true, message: "Reserva cancelada correctamente." };
}
