import { PrismaClient } from "@prisma/client";

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

/**
 * Cliente de Prisma singleton para evitar múltiples instancias en desarrollo
 * En producción, se crea una nueva instancia por request
 *
 * En Prisma 7+, la URL de conexión se pasa al constructor como 'adapter'
 * o se configura en prisma.config.ts para migraciones
 */
export const db =
  globalThis.prisma ||
  new PrismaClient({
    // En Prisma 7+, si necesitas especificar la URL directamente aquí,
    // usa el formato adecuado según tu configuración
    // Por defecto, Prisma usa la URL de prisma.config.ts o DATABASE_URL
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = db;
}
