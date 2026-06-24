import { CalendarX, Library } from "lucide-react";
import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { cancelReservationAction } from "@/features/user/actions";
import { ActionButton } from "@/features/user/components/action-button";
import { requireProfile } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Reservas" };

export default async function ReservationsPage() {
  const profile = await requireProfile();
  const supabase = await createSupabaseServerClient();
  const { data: reservations, error } = await supabase
    .from("reservations")
    .select("*, books(title,slug), reservation_status(code,name)")
    .eq("user_id", profile.id)
    .is("deleted_at", null)
    .is("cancelled_at", null)
    .is("returned_at", null)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  return (
    <AppShell profile={profile}>
      <PageHeader
        eyebrow="Biblioteca"
        title="Mis reservas"
        description="Consulta y cancela tus reservas activas."
        breadcrumbs={[{ label: "Reservas" }]}
      />
      {reservations?.length ? (
        <div className="space-y-3">
          {reservations.map((reservation) => (
            <article
              key={reservation.id}
              className="bg-card flex flex-col gap-4 rounded-3xl border p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium">
                  {reservation.books?.title ?? "Libro"}
                </p>
                <p className="text-muted-foreground mt-1 text-sm">
                  Vence: {new Date(reservation.due_at).toLocaleDateString("es")}
                </p>
              </div>
              <ActionButton
                variant="outline"
                action={cancelReservationAction.bind(null, reservation.id)}
              >
                <CalendarX className="size-4" />
                Cancelar
              </ActionButton>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Library}
          title="No tienes reservas activas"
          description="Explora el catálogo y reserva tu próximo libro."
        />
      )}
    </AppShell>
  );
}
