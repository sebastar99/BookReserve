"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { signOut } from "@/services/auth.service";

type LogoutButtonProps = {
  variant?: "default" | "outline" | "ghost";
};

export function LogoutButton({ variant = "outline" }: LogoutButtonProps) {
  const router = useRouter();

  async function handleLogout() {
    try {
      await signOut();
      toast.success("Sesión cerrada correctamente.");
      router.replace("/login");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "No se pudo cerrar sesión.",
      );
    }
  }

  return (
    <Button type="button" variant={variant} onClick={handleLogout}>
      <LogOut className="size-4" />
      Cerrar sesión
    </Button>
  );
}
