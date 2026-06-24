import { BookOpen, BookmarkCheck, Clock, Heart } from "lucide-react";
import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Button } from "@/components/ui/button";
import { requireProfile } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const profile = await requireProfile();

  return (
    <AppShell profile={profile}>
      <PageHeader
        eyebrow="Dashboard de usuario"
        title={`Hola, ${profile.full_name}`}
        description="Explora el catálogo, administra tus reservas y continúa tu actividad bibliotecaria desde un espacio centralizado."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Reservas activas"
          value="0"
          description="Libros actualmente reservados"
          icon={BookmarkCheck}
        />
        <StatCard
          title="Favoritos"
          value="0"
          description="Libros guardados para después"
          icon={Heart}
          tone="success"
        />
        <StatCard
          title="Disponibles"
          value="—"
          description="Se conectará al catálogo en la siguiente fase"
          icon={BookOpen}
        />
        <StatCard
          title="Vencimientos"
          value="0"
          description="Reservas próximas a vencer"
          icon={Clock}
          tone="warning"
        />
      </div>
      <div className="mt-8">
        <EmptyState
          icon={BookOpen}
          title="Tu actividad aparecerá aquí"
          description="Cuando reserves libros o agregues favoritos, verás un resumen personalizado en este dashboard."
          action={<Button>Explorar catálogo</Button>}
        />
      </div>
    </AppShell>
  );
}
