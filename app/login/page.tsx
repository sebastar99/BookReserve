import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = {
  title: "Iniciar sesión",
};

export default function LoginPage() {
  return (
    <AuthShell
      title="Bienvenido de nuevo"
      description="Ingresa a tu cuenta para reservar libros, gestionar favoritos y revisar tu historial."
      footer={
        <>
          ¿No tienes una cuenta?{" "}
          <Link
            href="/register"
            className="text-primary font-medium hover:underline"
          >
            Crear cuenta
          </Link>
        </>
      }
    >
      <Suspense fallback={<div className="bg-muted/40 h-64 rounded-2xl" />}>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
