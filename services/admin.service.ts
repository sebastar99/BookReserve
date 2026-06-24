import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database, Inserts, Updates } from "@/types/database";

export async function createBook(
  supabase: SupabaseClient<Database>,
  payload: Inserts<"books">,
) {
  const { data, error } = await supabase
    .from("books")
    .insert(payload)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function updateBook(
  supabase: SupabaseClient<Database>,
  id: string,
  payload: Updates<"books">,
) {
  const { data, error } = await supabase
    .from("books")
    .update(payload)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function softDeleteBook(
  supabase: SupabaseClient<Database>,
  id: string,
) {
  const { data, error } = await supabase
    .from("books")
    .update({ deleted_at: new Date().toISOString() })
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function setUserActiveState(
  supabase: SupabaseClient<Database>,
  id: string,
  isActive: boolean,
) {
  const { data, error } = await supabase
    .from("profiles")
    .update({ is_active: isActive })
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
