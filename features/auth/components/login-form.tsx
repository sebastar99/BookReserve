"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { loginSchema, type LoginInput } from "@/lib/validations/auth";
import {
  getAuthenticatedProfile,
  signInWithPassword,
} from "@/services/auth.service";
import {
  getDashboardPathByRole,
  getSafeRedirectPath,
} from "@/utils/auth-redirect";
import { AuthInput } from "./auth-input";
import { FieldError } from "./field-error";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedRedirectTo = searchParams.get("redirectTo");
  const redirectTo = getSafeRedirectPath(requestedRedirectTo);
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await signInWithPassword(values);
      const profile = await getAuthenticatedProfile();
      toast.success("Sesión iniciada correctamente.");
      router.replace(
        requestedRedirectTo
          ? redirectTo
          : getDashboardPathByRole(profile?.role),
      );
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "No se pudo iniciar sesión.",
      );
    }
  });

  const isSubmitting = form.formState.isSubmitting;

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <AuthInput
          id="email"
          type="email"
          autoComplete="email"
          disabled={isSubmitting}
          {...form.register("email")}
        />
        <FieldError message={form.formState.errors.email?.message} />
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-4">
          <label htmlFor="password" className="text-sm font-medium">
            Contraseña
          </label>
          <Link
            href="/forgot-password"
            className="text-primary text-sm font-medium hover:underline"
          >
            ¿Olvidaste tu contraseña?
          </Link>
        </div>
        <AuthInput
          id="password"
          type="password"
          autoComplete="current-password"
          disabled={isSubmitting}
          {...form.register("password")}
        />
        <FieldError message={form.formState.errors.password?.message} />
      </div>
      <Button
        type="submit"
        className="w-full"
        size="lg"
        disabled={isSubmitting}
      >
        {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : null}
        Iniciar sesión
      </Button>
    </form>
  );
}
