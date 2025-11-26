import { db } from "@/lib/db";
import { User } from "@prisma/client";

/**
 * Obtiene un usuario por su email
 * Normaliza el email a lowercase y trim antes de buscar para evitar problemas de case-sensitivity
 * @param email - Email del usuario
 * @returns Usuario o null si no existe o hay error
 */
export const getUserByEmail = async (email: string): Promise<User | null> => {
  try {
    // Normalizar email para asegurar consistencia (defensa en profundidad)
    const normalizedEmail = email.toLowerCase().trim();
    const user = await db.user.findUnique({
      where: { email: normalizedEmail },
    });
    return user;
  } catch (error) {
    console.error("Error al obtener usuario por email:", error);
    return null;
  }
};

/**
 * Obtiene un usuario por su ID
 * @param id - ID del usuario
 * @returns Usuario o null si no existe o hay error
 */
export const getUserById = async (id: string): Promise<User | null> => {
  try {
    const user = await db.user.findUnique({ where: { id } });
    return user;
  } catch (error) {
    console.error("Error al obtener usuario por ID:", error);
    return null;
  }
};
