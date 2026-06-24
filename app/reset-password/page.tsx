import type { Metadata } from "next";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";

export const metadata: Metadata = {
  title: "Restablecer contraseña",
};

export default function ResetPasswordPage() {
  return (
    <AuthShell
      title="Define una nueva contraseña"
      description="Elige una contraseña segura para recuperar el acceso a tu cuenta."
      footer="Por seguridad, usa una contraseña única que no reutilices en otros servicios."
    >
      <ResetPasswordForm />
    </AuthShell>
  );
}
