import { UserRound } from "lucide-react";
import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { ProfileForm } from "@/features/user/components/profile-form";
import { requireProfile } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Perfil",
};

export default async function ProfilePage() {
  const profile = await requireProfile();

  return (
    <AppShell profile={profile}>
      <PageHeader
        eyebrow="Cuenta"
        title="Perfil"
        description="Administra tus datos personales y mantén actualizada la información de tu cuenta."
        breadcrumbs={[{ label: "Perfil" }]}
      />
      <div className="bg-card mb-6 flex items-center gap-4 rounded-3xl border p-6 shadow-sm">
        <div className="bg-muted text-muted-foreground grid size-14 place-items-center rounded-2xl">
          <UserRound className="size-6" />
        </div>
        <div>
          <p className="font-medium">{profile.full_name}</p>
          <p className="text-muted-foreground text-sm">{profile.email}</p>
        </div>
      </div>
      <ProfileForm profile={profile} />
    </AppShell>
  );
}
