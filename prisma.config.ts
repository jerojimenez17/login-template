// prisma.config.ts
// Configuración para Prisma 7+ migraciones
// En Prisma 7, las URLs de conexión se mueven desde schema.prisma a este archivo
export default {
  datasourceUrl: process.env.DATABASE_URL,
  // Para Neon y otros servicios serverless con pooling
  directUrl: process.env.DATABASE_URL_UNPOOLED,
};
