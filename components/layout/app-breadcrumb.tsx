import { ChevronRight } from "lucide-react";
import Link from "next/link";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type AppBreadcrumbProps = {
  items: BreadcrumbItem[];
};

export function AppBreadcrumb({ items }: AppBreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="text-muted-foreground flex items-center gap-1 text-sm"
    >
      <Link href="/dashboard" className="hover:text-foreground">
        Inicio
      </Link>
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-1">
          <ChevronRight className="size-4" />
          {item.href ? (
            <Link href={item.href} className="hover:text-foreground">
              {item.label}
            </Link>
          ) : (
            <span className="text-foreground">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
}
