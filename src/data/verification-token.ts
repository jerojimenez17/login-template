import { db } from "@/lib/db";
import { VerificationToken } from "@prisma/client";

/**
 * Obtiene un token de verificación por email
 * @param email - Email asociado al token
 * @returns Token de verificación o null si no existe o hay error
 */
export const getVerificationTokenByEmail = async (
  email: string
): Promise<VerificationToken | null> => {
  try {
    const verificationToken = await db.verificationToken.findFirst({
      where: { email },
      orderBy: { expires: "desc" }, // Obtener el más reciente
    });
    return verificationToken;
  } catch (error) {
    console.error("Error al obtener token de verificación por email:", error);
    return null;
  }
};

/**
 * Obtiene un token de verificación por el token mismo
 * @param token - Token de verificación
 * @returns Token de verificación o null si no existe o hay error
 */
export const getVerificationTokenByToken = async (
  token: string
): Promise<VerificationToken | null> => {
  try {
    const verificationToken = await db.verificationToken.findUnique({
      where: { token },
    });
    return verificationToken;
  } catch (error) {
    console.error("Error al obtener token de verificación:", error);
    return null;
  }
};
