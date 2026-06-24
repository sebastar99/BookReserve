import type { UserRole } from "@/types/database";

export function getDashboardPathByRole(role?: UserRole | null) {
  return role === "ADMIN" ? "/admin" : "/dashboard";
}

export function getSafeRedirectPath(path?: string | null) {
  if (!path || !path.startsWith("/") || path.startsWith("//")) {
    return "/dashboard";
  }

  return path;
}
