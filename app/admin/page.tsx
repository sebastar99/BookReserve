import { BookOpen, CalendarCheck, Library, Users } from "lucide-react";
import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Button } from "@/components/ui/button";
import { requireAdmin } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Admin",
};

export default async function AdminPage() {
  const profile = await requireAdmin();

  return (
    <AppShell profile={profile}>
      <PageHeader
        eyebrow="Dashboard administrativo"
        title="Panel de administración"
        description={`Sesión activa como ${profile.full_name}. Gestiona catálogo, usuarios, reservas y métricas operativas desde un solo lugar.`}
        breadcrumbs={[{ label: "Admin" }]}
        actions={<Button>Crear libro</Button>}
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Libros"
          value="—"
          description="Total del catálogo"
          icon={BookOpen}
        />
        <StatCard
          title="Reservas"
          value="—"
          description="Reservas registradas"
          icon={CalendarCheck}
          tone="success"
        />
        <StatCard
          title="Usuarios"
          value="—"
          description="Cuentas activas"
          icon={Users}
        />
        <StatCard
          title="Disponibles"
          value="—"
          description="Copias disponibles"
          icon={Library}
          tone="warning"
        />
      </div>
      <div className="mt-8">
        <EmptyState
          icon={CalendarCheck}
          title="Las métricas aparecerán aquí"
          description="En las siguientes fases conectaremos estadísticas, últimos movimientos y actividad reciente desde Supabase."
          action={<Button variant="outline">Ver reservas</Button>}
        />
      </div>
    </AppShell>
  );
}
