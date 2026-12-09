import { Router } from "express";

import { InspeccionController } from "../../controllers/inspecciones/inspeccion.controller.js";

import { crearInspeccionSchema } from "../../schemas/inspecciones/inspecion.schemas.js";
import { validate } from "../../middlewares/validate.js";
import { authenticate } from "../../middlewares/auth.middlewares.js";
import { authorizeRoles } from "../../middlewares/role.middlewares.js";
import { actualizarInspeccionSchema } from "../../schemas/inspecciones/inspecion.schemas.js";

const router = Router();

// Todas las rutas requieren autenticación y rol ADMIN
router.use(authenticate, authorizeRoles("ADMIN"));

// Crear inspección
router.post(
  "/",
  validate(crearInspeccionSchema),
  InspeccionController.create
);

// Listar inspecciones
router.get("/", InspeccionController.findAll);

// Consultar inspección por ID
router.get("/:id", InspeccionController.findById);

// Actualizar inspección
router.put(
  "/:id",
  validate(actualizarInspeccionSchema),
  InspeccionController.update
);

// Eliminar inspección
router.delete(
  "/:id",
  InspeccionController.delete
);

export default router;
