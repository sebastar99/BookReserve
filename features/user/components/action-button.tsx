"use client";

import { Loader2 } from "lucide-react";
import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

type ActionButtonProps = {
  children: React.ReactNode;
  action: () => Promise<{ ok: boolean; message: string }>;
  variant?: "default" | "outline" | "ghost" | "destructive";
};

export function ActionButton({
  children,
  action,
  variant = "default",
}: ActionButtonProps) {
  const [pending, startTransition] = useTransition();

  return (
    <Button
      type="button"
      variant={variant}
      disabled={pending}
      onClick={() => {
        startTransition(async () => {
          const result = await action();
          if (result.ok) {
            toast.success(result.message);
          } else {
            toast.error(result.message);
          }
        });
      }}
    >
      {pending ? <Loader2 className="size-4 animate-spin" /> : null}
      {children}
    </Button>
  );
}
