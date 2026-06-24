import { History } from "lucide-react";
import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { requireProfile } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Historial" };

export default async function HistoryPage() {
  const profile = await requireProfile();
  const supabase = await createSupabaseServerClient();
  const { data: reservations, error } = await supabase
    .from("reservations")
    .select("*, books(title,slug), reservation_status(code,name)")
    .eq("user_id", profile.id)
    .is("deleted_at", null)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  return (
    <AppShell profile={profile}>
      <PageHeader
        eyebrow="Actividad"
        title="Historial"
        description="Consulta todas tus reservas, cancelaciones y devoluciones registradas."
        breadcrumbs={[{ label: "Historial" }]}
      />
      {reservations?.length ? (
        <div className="bg-card overflow-hidden rounded-3xl border shadow-sm">
          <div className="bg-muted/40 text-muted-foreground grid grid-cols-4 gap-4 border-b px-5 py-3 text-sm font-medium">
            <span>Libro</span>
            <span>Estado</span>
            <span>Reserva</span>
            <span>Vencimiento</span>
          </div>
          {reservations.map((reservation) => (
            <div
              key={reservation.id}
              className="grid grid-cols-4 gap-4 border-b px-5 py-4 text-sm last:border-0"
            >
              <span className="font-medium">
                {reservation.books?.title ?? "Libro"}
              </span>
              <span>{reservation.reservation_status?.name ?? "—"}</span>
              <span>
                {new Date(reservation.created_at).toLocaleDateString("es")}
              </span>
              <span>
                {new Date(reservation.due_at).toLocaleDateString("es")}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={History}
          title="Sin historial"
          description="Tus reservas y movimientos aparecerán aquí."
        />
      )}
    </AppShell>
  );
}
