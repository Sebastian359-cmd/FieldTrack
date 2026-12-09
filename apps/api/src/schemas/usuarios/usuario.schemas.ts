import { z } from "zod";

export const crearUsuarioSchema = z.object({
  nombre: z.string()
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(100),

  apellido: z.string()
    .trim()
    .min(2, "El apellido debe tener al menos 2 caracteres")
    .max(100),

  correo: z.string()
    .trim()
    .email("El correo electrónico no es válido")
    .max(150),

  password: z.string()
    .min(8, "La contraseña debe tener al menos 8 caracteres"),

  telefono: z.string()
    .trim()
    .max(20)
    .optional()
});
