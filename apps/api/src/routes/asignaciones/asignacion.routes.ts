
import { Router } from "express";

import { AsignacionController } from "../../controllers/asignaciones/asignacion.controller.js";
import {
  crearAsignacionSchema,
  actualizarEstadoAsignacionSchema
} from "../../schemas/asignaciones/asignacion.schemas.js";

import { validate } from "../../middlewares/validate.js";
import { authenticate } from "../../middlewares/auth.middlewares.js";
import { authorizeRoles } from "../../middlewares/role.middlewares.js";

const router = Router();

// Todas las rutas requieren autenticación
router.use(authenticate);

// ADMIN: crear una asignación
router.post(
  "/",
  authorizeRoles("ADMIN"),
  validate(crearAsignacionSchema),
  AsignacionController.create
);

// ADMIN: consultar todas las asignaciones
router.get(
  "/",
  authorizeRoles("ADMIN"),
  AsignacionController.findAll
);

// INSPECTOR: consultar únicamente sus propias asignaciones
router.get(
  "/mis-asignaciones",
  authorizeRoles("INSPECTOR"),
  AsignacionController.findMyAssignments
);

// ADMIN: consultar una asignación específica
router.get(
  "/:id",
  authorizeRoles("ADMIN"),
  AsignacionController.findById
);

// ADMIN: actualizar el estado de una asignación
router.patch(
  "/:id/estado",
  authorizeRoles("ADMIN"),
  validate(actualizarEstadoAsignacionSchema),
  AsignacionController.updateEstado
);

export default router;
