
import { z } from "zod";

export const crearInspeccionSchema = z.object({
  titulo: z.string()
    .trim()
    .min(3, "El título debe tener al menos 3 caracteres")
    .max(150, "El título no puede superar los 150 caracteres"),

  descripcion: z.string()
    .trim()
    .max(5000, "La descripción es demasiado larga")
    .optional(),

  ubicacion: z.string()
    .trim()
    .min(3, "La ubicación debe tener al menos 3 caracteres")
    .max(250, "La ubicación no puede superar los 250 caracteres"),

  fechaProgramada: z.iso.datetime()
    .optional()
});

export const actualizarInspeccionSchema = z.object({
  titulo: z.string()
    .trim()
    .min(3)
    .max(150)
    .optional(),

  descripcion: z.string()
    .trim()
    .max(5000)
    .nullable()
    .optional(),

  ubicacion: z.string()
    .trim()
    .min(3)
    .max(250)
    .optional(),

  fechaProgramada: z.iso.datetime()
    .nullable()
    .optional()
}).refine(
  (data) => Object.keys(data).length > 0,
  {
    message: "Debes proporcionar al menos un campo para actualizar"
  }
);
