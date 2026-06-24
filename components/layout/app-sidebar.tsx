"use client";

import {
  BarChart3,
  BookOpen,
  Bookmark,
  ChevronLeft,
  FolderOpen,
  Heart,
  History,
  Home,
  Library,
  Settings,
  Tags,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types/database";

const userItems = [
  { label: "Dashboard", href: "/dashboard", icon: Home },
  { label: "Libros", href: "/books", icon: BookOpen },
  { label: "Reservas", href: "/reservations", icon: Bookmark },
  { label: "Favoritos", href: "/favorites", icon: Heart },
  { label: "Historial", href: "/history", icon: History },
];

const adminItems = [
  { label: "Admin", href: "/admin", icon: BarChart3 },
  { label: "Libros", href: "/admin/books", icon: Library },
  { label: "Autores", href: "/admin/authors", icon: Users },
  { label: "Categorías", href: "/admin/categories", icon: Tags },
  { label: "Reservas", href: "/admin/reservations", icon: FolderOpen },
  { label: "Usuarios", href: "/admin/users", icon: Settings },
];

type AppSidebarProps = {
  role: UserRole;
};

export function AppSidebar({ role }: AppSidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const items = role === "ADMIN" ? adminItems : userItems;

  return (
    <aside
      className={cn(
        "bg-sidebar text-sidebar-foreground sticky top-0 hidden h-screen shrink-0 border-r transition-all duration-300 lg:flex lg:flex-col",
        collapsed ? "w-20" : "w-72",
      )}
    >
      <div className="flex h-16 items-center justify-between border-b px-4">
        <Link
          href={role === "ADMIN" ? "/admin" : "/dashboard"}
          className="flex min-w-0 items-center gap-3"
        >
          <span className="bg-sidebar-primary text-sidebar-primary-foreground grid size-10 shrink-0 place-items-center rounded-2xl shadow-sm">
            <BookOpen className="size-5" />
          </span>
          {!collapsed ? (
            <span className="truncate font-semibold">BookReserve</span>
          ) : null}
        </Link>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => setCollapsed((value) => !value)}
        >
          <ChevronLeft
            className={cn(
              "size-4 transition-transform",
              collapsed && "rotate-180",
            )}
          />
        </Button>
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {items.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                isActive &&
                  "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm",
                collapsed && "justify-center px-2",
              )}
              title={item.label}
            >
              <item.icon className="size-4 shrink-0" />
              {!collapsed ? <span>{item.label}</span> : null}
            </Link>
          );
        })}
      </nav>
      <div className="border-t p-4">
        <div
          className={cn(
            "bg-muted/50 rounded-2xl p-4",
            collapsed && "p-2 text-center",
          )}
        >
          {!collapsed ? (
            <>
              <p className="text-sm font-medium">Plan profesional</p>
              <p className="text-muted-foreground mt-1 text-xs">
                Sistema preparado para escalar funcionalidades SaaS.
              </p>
            </>
          ) : (
            <Library className="mx-auto size-4" />
          )}
        </div>
      </div>
    </aside>
  );
}
