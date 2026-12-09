
import { Router } from "express";

import { UsuarioController } from "../../controllers/usuarios/usuarios.controller.js";
import { crearUsuarioSchema } from "../../schemas/usuarios/usuario.schemas.js";
import { validate } from "../../middlewares/validate.js";
import { authenticate } from "../../middlewares/auth.middlewares.js";
import { authorizeRoles } from "../../middlewares/role.middlewares.js";

const router = Router();

// Registro público
router.post(
  "/",
  validate(crearUsuarioSchema),
  UsuarioController.create
);

// Consultas exclusivas para administradores
router.get(
  "/",
  authenticate,
  authorizeRoles("ADMIN"),
  UsuarioController.findAll
);

router.get(
  "/:id",
  authenticate,
  authorizeRoles("ADMIN"),
  UsuarioController.findById
);

export default router;
