"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { clientEnv } from "@/lib/env";
import {
  forgotPasswordSchema,
  type ForgotPasswordInput,
} from "@/lib/validations/auth";
import { resetPasswordForEmail } from "@/services/auth.service";
import { AuthInput } from "./auth-input";
import { FieldError } from "./field-error";

export function ForgotPasswordForm() {
  const form = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await resetPasswordForEmail(
        values.email,
        `${clientEnv.NEXT_PUBLIC_APP_URL}/reset-password`,
      );
      toast.success("Te enviamos un enlace para recuperar tu contraseña.");
      form.reset();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "No se pudo enviar el email.",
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
      <Button
        type="submit"
        className="w-full"
        size="lg"
        disabled={isSubmitting}
      >
        {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : null}
        Enviar enlace
      </Button>
    </form>
  );
}
