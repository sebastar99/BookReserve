import { Bell, Search } from "lucide-react";
import { LogoutButton } from "@/features/auth/components/logout-button";
import type { Profile } from "@/types/domain";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./theme-toggle";

type AppHeaderProps = {
  profile: Profile;
};

export function AppHeader({ profile }: AppHeaderProps) {
  return (
    <header className="bg-background/80 sticky top-0 z-30 border-b backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between gap-4 px-4 lg:px-6">
        <div className="bg-muted/30 text-muted-foreground hidden w-full max-w-md items-center gap-2 rounded-xl border px-3 py-2 text-sm md:flex">
          <Search className="size-4" />
          Buscar libros, autores o reservas...
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Button aria-label="Notificaciones" variant="outline" size="icon">
            <Bell className="size-4" />
          </Button>
          <ThemeToggle />
          <div className="hidden min-w-0 border-l pl-4 lg:block">
            <p className="truncate text-sm font-medium">{profile.full_name}</p>
            <p className="text-muted-foreground truncate text-xs">
              {profile.role}
            </p>
          </div>
          <LogoutButton variant="ghost" />
        </div>
      </div>
    </header>
  );
}
