import { auth } from "../auth";
import { apiAuthPrefix, authRoutes, publicRoutes } from "../routes";

export default auth((req) => {
  const { nextUrl } = req;

  const isLoggedIn = !!req.auth;
  const isApiAuthRoute = nextUrl.pathname.startsWith(apiAuthPrefix);
  const isPublicRoute = publicRoutes.includes(nextUrl.pathname);
  const isAuthRoute = authRoutes.includes(nextUrl.pathname);

  // Permitir acceso a rutas de API de autenticación
  if (isApiAuthRoute) {
    return;
  }

  // Permitir acceso a rutas de catálogo (puedes personalizar esto)
  if (nextUrl.pathname.includes("/catalogo")) {
    return;
  }

  // Si está en ruta de autenticación y ya está logueado, redirigir
  if (isAuthRoute) {
    if (isLoggedIn) {
      return Response.redirect(new URL("/orders", nextUrl));
    }
    return;
  }

  // Si no está logueado y no es ruta pública, redirigir a login
  if (!isLoggedIn && !isPublicRoute) {
    const callbackUrl = encodeURIComponent(nextUrl.pathname + nextUrl.search);
    return Response.redirect(
      new URL(`/auth/login?callbackUrl=${callbackUrl}`, nextUrl)
    );
  }
  return;
});

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};
