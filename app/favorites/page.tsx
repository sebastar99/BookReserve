import { Heart, Trash2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { removeFavoriteAction } from "@/features/user/actions";
import { ActionButton } from "@/features/user/components/action-button";
import { requireProfile } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Favoritos" };

export default async function FavoritesPage() {
  const profile = await requireProfile();
  const supabase = await createSupabaseServerClient();
  const { data: favorites, error } = await supabase
    .from("favorites")
    .select("*, books(title,slug,description,authors(name))")
    .eq("user_id", profile.id)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  return (
    <AppShell profile={profile}>
      <PageHeader
        eyebrow="Colección"
        title="Favoritos"
        description="Libros guardados para consultar o reservar más adelante."
        breadcrumbs={[{ label: "Favoritos" }]}
      />
      {favorites?.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {favorites.map((favorite) => (
            <article
              key={favorite.id}
              className="bg-card rounded-3xl border p-5 shadow-sm"
            >
              <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                {favorite.books?.authors?.name ?? "Autor"}
              </p>
              <h2 className="mt-2 text-lg font-semibold">
                {favorite.books?.title ?? "Libro"}
              </h2>
              <p className="text-muted-foreground mt-3 line-clamp-3 text-sm">
                {favorite.books?.description ?? "Sin descripción."}
              </p>
              <div className="mt-5 flex gap-2">
                <Link
                  href={`/books/${favorite.books?.slug}`}
                  className="hover:bg-muted inline-flex h-9 items-center rounded-lg border px-3 text-sm font-medium"
                >
                  Ver
                </Link>
                <ActionButton
                  variant="outline"
                  action={removeFavoriteAction.bind(null, favorite.book_id)}
                >
                  <Trash2 className="size-4" />
                  Eliminar
                </ActionButton>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Heart}
          title="Aún no tienes favoritos"
          description="Guarda libros desde el catálogo para verlos aquí."
        />
      )}
    </AppShell>
  );
}
