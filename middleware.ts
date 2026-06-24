import { NextResponse, type NextRequest } from "next/server";
import {
  adminRoutes,
  authRoutes,
  isRouteMatch,
  protectedRoutes,
} from "@/lib/auth/routes";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const { response, supabase, user } = await updateSession(request);

  const isAuthRoute = isRouteMatch(pathname, authRoutes);
  const isProtectedRoute = isRouteMatch(pathname, protectedRoutes);
  const isAdminRoute = isRouteMatch(pathname, adminRoutes);

  if (!user && (isProtectedRoute || isAdminRoute)) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("redirectTo", pathname);
    return NextResponse.redirect(url);
  }

  if (user && isAuthRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  if (user && isAdminRoute) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role,is_active,deleted_at")
      .eq("id", user.id)
      .maybeSingle();

    if (profile?.role !== "ADMIN" || !profile.is_active || profile.deleted_at) {
      const url = request.nextUrl.clone();
      url.pathname = "/dashboard";
      return NextResponse.redirect(url);
    }
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
