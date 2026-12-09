
import { z } from "zod";

export const registrarDispositivoSchema = z.object({
  identificador: z
    .string()
    .trim()
    .min(5, "El identificador debe tener al menos 5 caracteres")
    .max(150, "El identificador es demasiado largo"),

  nombre: z
    .string()
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(100, "El nombre no puede superar los 100 caracteres")
    .optional()
});
