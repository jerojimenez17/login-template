"use server";

import { RegisterSchema } from "@/schemas";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { getUserByEmail } from "@/data/user";
// import { generateVerificationToken } from "@/lib/tokens";

export const register = async (values: z.infer<typeof RegisterSchema>) => {
  const validateFields = RegisterSchema.safeParse(values);

  if (!validateFields.success) {
    return { error: "Campos inválidos" };
  }

  const { email, password, name } = validateFields.data;

  // Verificar si el usuario ya existe
  const existingUser = await getUserByEmail(email);
  if (existingUser) {
    return { error: "Este email ya está registrado" };
  }

  // Hash de la contraseña
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    // Crear usuario en una transacción
    await db.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    // Generar token de verificación
    // const verificationToken = await generateVerificationToken(email);

    // TODO: Enviar email de verificación
    // Ejemplo: await sendVerificationEmail(email, verificationToken.token);

    return {
      success: "Usuario registrado exitosamente. Por favor verifica tu email.",
    };
  } catch (error) {
    console.error("Error en registro:", error);
    return { error: "Ocurrió un error al registrar el usuario" };
  }
};
