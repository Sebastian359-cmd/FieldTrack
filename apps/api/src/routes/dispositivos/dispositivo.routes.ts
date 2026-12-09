
import { Router } from "express";
import { DispositivoController } from "../../controllers/dispositivos/dispositivo.controller.js";
import { authenticate } from "../../middlewares/auth.middlewares.js";
import { authorizeRoles } from "../../middlewares/role.middlewares.js";
import { validate } from "../../middlewares/validate.js";
import { registrarDispositivoSchema } from "../../schemas/dispositivos/dispositivos.schemas.js";

const router = Router();

router.use(authenticate);

// Inspector: registrar su dispositivo
router.post(
  "/",
  authorizeRoles("INSPECTOR"),
  validate(registrarDispositivoSchema),
  DispositivoController.register
);

// Administrador: consultar todos los dispositivos
router.get(
  "/",
  authorizeRoles("ADMIN"),
  DispositivoController.findAll
);

// Inspector: consultar sus dispositivos
router.get(
  "/mis-dispositivos",
  authorizeRoles("INSPECTOR"),
  DispositivoController.findMyDevices
);

// Administrador: consultar un dispositivo específico
router.get(
  "/:id",
  authorizeRoles("ADMIN"),
  DispositivoController.findById
);

export default router;
