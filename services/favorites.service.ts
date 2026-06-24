import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

export async function getUserFavorites(
  supabase: SupabaseClient<Database>,
  userId: string,
) {
  const { data, error } = await supabase
    .from("favorites")
    .select("*, books(*, authors(*))")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function addFavorite(
  supabase: SupabaseClient<Database>,
  userId: string,
  bookId: string,
) {
  const { data, error } = await supabase
    .from("favorites")
    .insert({ user_id: userId, book_id: bookId })
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function removeFavorite(
  supabase: SupabaseClient<Database>,
  userId: string,
  bookId: string,
) {
  const { error } = await supabase
    .from("favorites")
    .delete()
    .eq("user_id", userId)
    .eq("book_id", bookId);

  if (error) {
    throw new Error(error.message);
  }
}
