import { z } from "zod";

// Validar la creación de una asignación
export const crearAsignacionSchema = z.object({
  usuarioId: z.uuid("El ID del inspector no es válido"),

  inspeccionId: z.uuid("El ID de la inspección no es válido")
});

// Validar la actualización del estado
export const actualizarEstadoAsignacionSchema = z.object({
  estado: z.enum([
    "ASIGNADA",
    "EN_PROGRESO",
    "COMPLETADA",
    "CANCELADA"
  ], {
    error: "El estado de la asignación no es válido"
  })
});
