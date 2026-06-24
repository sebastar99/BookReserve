import { BookOpen, Heart } from "lucide-react";
import Link from "next/link";
import { ActionButton } from "@/features/user/components/action-button";
import { addFavoriteAction, reserveBookAction } from "@/features/user/actions";
import type { Tables } from "@/types/database";

type BookCardProps = {
  book: Tables<"books"> & { authors?: Tables<"authors"> | null };
};

export function BookCard({ book }: BookCardProps) {
  return (
    <article className="bg-card flex h-full flex-col rounded-3xl border p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="bg-muted text-muted-foreground mb-5 grid aspect-[4/3] place-items-center rounded-2xl">
        <BookOpen className="size-10" />
      </div>
      <div className="flex-1">
        <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
          {book.authors?.name ?? "Autor no disponible"}
        </p>
        <h2 className="mt-2 line-clamp-2 text-lg font-semibold">
          {book.title}
        </h2>
        <p className="text-muted-foreground mt-3 line-clamp-3 text-sm leading-6">
          {book.description ?? "Sin descripción disponible."}
        </p>
      </div>
      <div className="text-muted-foreground mt-5 flex items-center justify-between gap-3 text-sm">
        <span>{book.available_copies} disponibles</span>
        <span>{book.published_at?.slice(0, 4) ?? "—"}</span>
      </div>
      <div className="mt-5 grid gap-2 sm:grid-cols-3">
        <Link
          href={`/books/${book.slug}`}
          className="hover:bg-muted inline-flex h-9 items-center justify-center rounded-lg border px-3 text-sm font-medium sm:col-span-1"
        >
          Ver
        </Link>
        <ActionButton action={reserveBookAction.bind(null, book.id)}>
          Reservar
        </ActionButton>
        <ActionButton
          variant="outline"
          action={addFavoriteAction.bind(null, book.id)}
        >
          <Heart className="size-4" />
        </ActionButton>
      </div>
    </article>
  );
}
