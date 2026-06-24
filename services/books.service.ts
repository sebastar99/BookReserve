import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";
import type { PaginationParams, SortDirection } from "@/types/domain";

export type BookFilters = PaginationParams & {
  search?: string;
  authorId?: string;
  categoryId?: string;
  available?: boolean;
  sortBy?: "title" | "published_at" | "created_at";
  sortDirection?: SortDirection;
};

export async function getBooks(
  supabase: SupabaseClient<Database>,
  filters: BookFilters = {},
) {
  const page = filters.page ?? 1;
  const pageSize = filters.pageSize ?? 12;
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabase
    .from("books")
    .select("*, authors(*), book_categories(categories(*))", { count: "exact" })
    .is("deleted_at", null)
    .range(from, to);

  if (filters.search) {
    query = query.ilike("title", `%${filters.search}%`);
  }

  if (filters.authorId) {
    query = query.eq("author_id", filters.authorId);
  }

  if (filters.available !== undefined) {
    query = filters.available
      ? query.gt("available_copies", 0)
      : query.eq("available_copies", 0);
  }

  query = query.order(filters.sortBy ?? "title", {
    ascending: (filters.sortDirection ?? "asc") === "asc",
  });

  const { data, error, count } = await query;

  if (error) {
    throw new Error(error.message);
  }

  return { data, count };
}

export async function getBookBySlug(
  supabase: SupabaseClient<Database>,
  slug: string,
) {
  const { data, error } = await supabase
    .from("books")
    .select("*, authors(*), book_categories(categories(*))")
    .eq("slug", slug)
    .is("deleted_at", null)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
