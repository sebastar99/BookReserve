import { ArrowRight, BookOpen, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const highlights = [
  {
    title: "Reservas inteligentes",
    description:
      "Gestiona disponibilidad, historial y cancelaciones desde una experiencia clara.",
    icon: BookOpen,
  },
  {
    title: "Roles seguros",
    description:
      "Base preparada para permisos diferenciados entre administradores y usuarios.",
    icon: ShieldCheck,
  },
  {
    title: "Diseño profesional",
    description:
      "Arquitectura moderna, componentes reutilizables y una UI lista para escalar.",
    icon: Sparkles,
  },
];

export default function Home() {
  return (
    <main className="bg-background text-foreground min-h-screen">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center px-6 py-20 text-center">
        <div className="bg-muted/40 text-muted-foreground mb-6 rounded-full border px-4 py-2 text-sm shadow-sm">
          Plataforma SaaS para reservas bibliotecarias
        </div>
        <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-balance sm:text-7xl">
          BookReserve
        </h1>
        <p className="text-muted-foreground mt-6 max-w-2xl text-lg leading-8">
          Una aplicación moderna para descubrir, reservar y administrar libros
          con Supabase, Next.js y una experiencia de usuario de nivel portfolio.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button size="lg">
            Comenzar configuración
            <ArrowRight className="size-4" />
          </Button>
          <Button size="lg" variant="outline">
            Ver arquitectura
          </Button>
        </div>
        <div className="mt-16 grid w-full gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <article
              key={item.title}
              className="bg-card rounded-2xl border p-6 text-left shadow-sm"
            >
              <item.icon className="text-primary mb-5 size-6" />
              <h2 className="font-medium">{item.title}</h2>
              <p className="text-muted-foreground mt-2 text-sm leading-6">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
