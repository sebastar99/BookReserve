import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database, Updates } from "@/types/database";

export async function getProfileById(
  supabase: SupabaseClient<Database>,
  id: string,
) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function updateProfile(
  supabase: SupabaseClient<Database>,
  id: string,
  payload: Updates<"profiles">,
) {
  const { data, error } = await supabase
    .from("profiles")
    .update(payload)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
