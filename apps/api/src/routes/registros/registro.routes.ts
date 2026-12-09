
import { Router } from "express";
import { RegistroController } from "../../controllers/registros/registro.controller.js";
import { authenticate } from "../../middlewares/auth.middlewares.js";
import { authorizeRoles } from "../../middlewares/role.middlewares.js";
import { validate } from "../../middlewares/validate.js";
import { crearRegistroSchema } from "../../schemas/registros/registro.schemas.js";

const router = Router();

router.use(authenticate);

// Inspector: crear un registro
router.post(
  "/",
  authorizeRoles("INSPECTOR"),
  validate(crearRegistroSchema),
  RegistroController.create
);

// Administrador: consultar todos los registros
router.get(
  "/",
  authorizeRoles("ADMIN"),
  RegistroController.findAll
);

// Inspector: consultar sus propios registros
router.get(
  "/mis-registros",
  authorizeRoles("INSPECTOR"),
  RegistroController.findMyRecords
);

// Administrador: consultar un registro específico
router.get(
  "/:id",
  authorizeRoles("ADMIN"),
  RegistroController.findById
);

export default router;
