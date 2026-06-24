import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar";
import type { Profile } from "@/types/domain";

type AppShellProps = {
  profile: Profile;
  children: React.ReactNode;
};

export function AppShell({ profile, children }: AppShellProps) {
  return (
    <div className="bg-muted/20 text-foreground min-h-screen">
      <div className="flex min-h-screen">
        <AppSidebar role={profile.role} />
        <div className="min-w-0 flex-1">
          <AppHeader profile={profile} />
          <main className="mx-auto w-full max-w-7xl px-4 py-6 lg:px-8 lg:py-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
