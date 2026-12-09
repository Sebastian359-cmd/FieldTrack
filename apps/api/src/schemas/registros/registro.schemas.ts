
import { z } from "zod";

export const crearRegistroSchema = z.object({
  clientId: z.uuid("El ID del registro no es válido"),

  observaciones: z
    .string()
    .trim()
    .max(5000, "Las observaciones no pueden superar los 5000 caracteres")
    .optional(),

  resultado: z.enum(
    ["APROBADO", "OBSERVADO", "RECHAZADO"],
    {
      error: "El resultado de la inspección no es válido"
    }
  ),

  asignacionId: z.uuid("El ID de la asignación no es válido"),

  dispositivoId: z
    .uuid("El ID del dispositivo no es válido")
    .optional(),

  fotografias: z
    .array(
      z.object({
        url: z.url("La URL de la fotografía no es válida")
          .max(500),

        nombre: z
          .string()
          .max(200)
          .optional(),

        tipoMime: z
          .string()
          .max(100)
          .optional(),

        tamano: z
          .number()
          .int()
          .positive()
          .optional()
      })
    )
    .optional()
});
