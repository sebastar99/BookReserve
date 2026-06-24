import { ArrowLeft, BookOpen, Heart } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { addFavoriteAction, reserveBookAction } from "@/features/user/actions";
import { ActionButton } from "@/features/user/components/action-button";
import { requireProfile } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Detalle del libro",
};

type BookDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function BookDetailPage({ params }: BookDetailPageProps) {
  const profile = await requireProfile();
  const { slug } = await params;
  const supabase = await createSupabaseServerClient();
  const { data: book, error } = await supabase
    .from("books")
    .select("*, authors(*), book_categories(categories(*))")
    .eq("slug", slug)
    .is("deleted_at", null)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!book) {
    notFound();
  }

  return (
    <AppShell profile={profile}>
      <PageHeader
        eyebrow="Detalle"
        title={book.title}
        description={
          book.description ?? "Libro disponible en el catálogo de BookReserve."
        }
        breadcrumbs={[
          { label: "Libros", href: "/books" },
          { label: book.title },
        ]}
        actions={
          <Link
            href="/books"
            className="hover:bg-muted inline-flex h-9 items-center justify-center gap-2 rounded-lg border px-3 text-sm font-medium"
          >
            <ArrowLeft className="size-4" />
            Volver
          </Link>
        }
      />
      <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="bg-card text-muted-foreground grid min-h-96 place-items-center rounded-3xl border shadow-sm">
          <BookOpen className="size-20" />
        </div>
        <div className="bg-card rounded-3xl border p-6 shadow-sm">
          <dl className="grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground text-sm">Autor</dt>
              <dd className="mt-1 font-medium">{book.authors?.name ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground text-sm">ISBN</dt>
              <dd className="mt-1 font-medium">{book.isbn ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground text-sm">Editorial</dt>
              <dd className="mt-1 font-medium">{book.publisher ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground text-sm">Publicación</dt>
              <dd className="mt-1 font-medium">{book.published_at ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground text-sm">Páginas</dt>
              <dd className="mt-1 font-medium">{book.pages ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground text-sm">Disponibilidad</dt>
              <dd className="mt-1 font-medium">
                {book.available_copies} de {book.total_copies}
              </dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ActionButton action={reserveBookAction.bind(null, book.id)}>
              Reservar libro
            </ActionButton>
            <ActionButton
              variant="outline"
              action={addFavoriteAction.bind(null, book.id)}
            >
              <Heart className="size-4" />
              Agregar a favoritos
            </ActionButton>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
