import { BookOpen } from "lucide-react";
import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { BookCard } from "@/features/books/components/book-card";
import { requireProfile } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Libros",
};

type BooksPageProps = {
  searchParams: Promise<{
    q?: string;
    author?: string;
    category?: string;
    available?: string;
    sort?: "title" | "published_at" | "created_at";
  }>;
};

export default async function BooksPage({ searchParams }: BooksPageProps) {
  const profile = await requireProfile();
  const params = await searchParams;
  const supabase = await createSupabaseServerClient();

  let query = supabase
    .from("books")
    .select("*, authors(*), book_categories(categories(*))")
    .is("deleted_at", null);

  if (params.q) {
    query = query.ilike("title", `%${params.q}%`);
  }

  if (params.author) {
    query = query.eq("author_id", params.author);
  }

  if (params.available === "true") {
    query = query.gt("available_copies", 0);
  }

  query = query.order(params.sort ?? "title", { ascending: true });

  const [{ data: books, error }, { data: authors }, { data: categories }] =
    await Promise.all([
      query,
      supabase
        .from("authors")
        .select("id,name")
        .is("deleted_at", null)
        .order("name"),
      supabase
        .from("categories")
        .select("id,name")
        .is("deleted_at", null)
        .order("name"),
    ]);

  if (error) {
    throw new Error(error.message);
  }

  return (
    <AppShell profile={profile}>
      <PageHeader
        eyebrow="Catálogo"
        title="Explorar libros"
        description="Busca, filtra y reserva libros disponibles desde el catálogo conectado a Supabase."
        breadcrumbs={[{ label: "Libros" }]}
      />
      <form className="bg-card mb-6 grid gap-3 rounded-3xl border p-4 shadow-sm md:grid-cols-5">
        <input
          name="q"
          defaultValue={params.q ?? ""}
          placeholder="Buscar por nombre"
          className="bg-background h-10 rounded-xl border px-3 text-sm outline-none md:col-span-2"
        />
        <select
          name="author"
          defaultValue={params.author ?? ""}
          className="bg-background h-10 rounded-xl border px-3 text-sm"
        >
          <option value="">Todos los autores</option>
          {authors?.map((author) => (
            <option key={author.id} value={author.id}>
              {author.name}
            </option>
          ))}
        </select>
        <select
          name="sort"
          defaultValue={params.sort ?? "title"}
          className="bg-background h-10 rounded-xl border px-3 text-sm"
        >
          <option value="title">Nombre</option>
          <option value="published_at">Fecha</option>
          <option value="created_at">Recientes</option>
        </select>
        <Button>Filtrar</Button>
        <select
          name="category"
          defaultValue={params.category ?? ""}
          className="bg-background h-10 rounded-xl border px-3 text-sm md:col-span-2"
        >
          <option value="">Todas las categorías</option>
          {categories?.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        <label className="bg-background flex h-10 items-center gap-2 rounded-xl border px-3 text-sm md:col-span-3">
          <input
            type="checkbox"
            name="available"
            value="true"
            defaultChecked={params.available === "true"}
          />
          Solo disponibles
        </label>
      </form>
      {books?.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={BookOpen}
          title="No encontramos libros"
          description="Ajusta los filtros o intenta con otra búsqueda."
        />
      )}
    </AppShell>
  );
}
