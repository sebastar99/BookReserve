"use client";

import { Loader2 } from "lucide-react";
import { useRef, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { updateProfileAction } from "@/features/user/actions";
import type { Profile } from "@/types/domain";

type ProfileFormProps = {
  profile: Profile;
};

export function ProfileForm({ profile }: ProfileFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [pending, startTransition] = useTransition();

  return (
    <form
      ref={formRef}
      className="bg-card rounded-3xl border p-6 shadow-sm"
      action={(formData) => {
        startTransition(async () => {
          const result = await updateProfileAction(formData);
          if (result.ok) {
            toast.success(result.message);
          } else {
            toast.error(result.message);
          }
        });
      }}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="fullName" className="text-sm font-medium">
            Nombre completo
          </label>
          <input
            id="fullName"
            name="fullName"
            defaultValue={profile.full_name}
            className="bg-background focus:ring-ring/10 h-11 w-full rounded-xl border px-3 text-sm outline-none focus:ring-4"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            value={profile.email}
            disabled
            className="bg-muted text-muted-foreground h-11 w-full rounded-xl border px-3 text-sm"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm font-medium">
            Teléfono
          </label>
          <input
            id="phone"
            name="phone"
            defaultValue={profile.phone ?? ""}
            className="bg-background focus:ring-ring/10 h-11 w-full rounded-xl border px-3 text-sm outline-none focus:ring-4"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="avatarUrl" className="text-sm font-medium">
            Avatar URL
          </label>
          <input
            id="avatarUrl"
            name="avatarUrl"
            defaultValue={profile.avatar_url ?? ""}
            className="bg-background focus:ring-ring/10 h-11 w-full rounded-xl border px-3 text-sm outline-none focus:ring-4"
          />
        </div>
      </div>
      <div className="mt-6 flex justify-end">
        <Button disabled={pending}>
          {pending ? <Loader2 className="size-4 animate-spin" /> : null}
          Guardar cambios
        </Button>
      </div>
    </form>
  );
}
