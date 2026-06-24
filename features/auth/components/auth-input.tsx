import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type AuthInputProps = ComponentProps<"input">;

export function AuthInput({ className, ...props }: AuthInputProps) {
  return (
    <input
      className={cn(
        "bg-background placeholder:text-muted-foreground focus:border-ring focus:ring-ring/10 h-11 w-full rounded-xl border px-3 text-sm transition outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
}
