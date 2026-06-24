import { BookOpenCheck } from "lucide-react";
import Link from "next/link";

type AuthShellProps = {
  title: string;
  description: string;
  children: React.ReactNode;
  footer: React.ReactNode;
};

export function AuthShell({
  title,
  description,
  children,
  footer,
}: AuthShellProps) {
  return (
    <main className="bg-background grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
      <section className="bg-muted/30 relative hidden overflow-hidden border-r lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.18),transparent_32%),radial-gradient(circle_at_80%_0%,hsl(var(--primary)/0.12),transparent_28%)]" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Link
            href="/"
            className="flex items-center gap-3 text-lg font-semibold"
          >
            <span className="bg-primary text-primary-foreground grid size-10 place-items-center rounded-2xl shadow-sm">
              <BookOpenCheck className="size-5" />
            </span>
            BookReserve
          </Link>
          <div className="max-w-xl">
            <p className="text-muted-foreground mb-6 text-sm font-medium">
              Biblioteca moderna
            </p>
            <h1 className="text-5xl font-semibold tracking-tight text-balance">
              Reserva libros, administra disponibilidad y escala tu biblioteca
              con seguridad.
            </h1>
            <p className="text-muted-foreground mt-6 text-lg leading-8">
              Plataforma profesional con Supabase, roles, sesiones persistentes
              y una experiencia diseñada para usuarios y administradores.
            </p>
          </div>
          <p className="text-muted-foreground text-sm">
            © 2026 BookReserve. Portfolio SaaS project.
          </p>
        </div>
      </section>
      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Link
              href="/"
              className="flex items-center gap-3 text-lg font-semibold"
            >
              <span className="bg-primary text-primary-foreground grid size-10 place-items-center rounded-2xl shadow-sm">
                <BookOpenCheck className="size-5" />
              </span>
              BookReserve
            </Link>
          </div>
          <div className="bg-card rounded-3xl border p-8 shadow-sm">
            <div className="mb-8">
              <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
              <p className="text-muted-foreground mt-2 text-sm leading-6">
                {description}
              </p>
            </div>
            {children}
          </div>
          <div className="text-muted-foreground mt-6 text-center text-sm">
            {footer}
          </div>
        </div>
      </section>
    </main>
  );
}
