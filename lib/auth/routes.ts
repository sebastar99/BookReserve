export const authRoutes = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
];
export const protectedRoutes = [
  "/dashboard",
  "/profile",
  "/books",
  "/reservations",
  "/favorites",
  "/history",
];
export const adminRoutes = ["/admin"];

export function isRouteMatch(pathname: string, routes: string[]) {
  return routes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}
