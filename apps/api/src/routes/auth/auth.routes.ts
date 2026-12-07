
import { Router } from "express";

import { AuthController } from "../../controllers/auth/auth.controller.js";
import { loginSchema } from "../../schemas/usuarios/login.schemas.js";
import { validate } from "../../middlewares/validate.js";

const router = Router();

router.post(
  "/login",
  validate(loginSchema),
  AuthController.login
);

export default router;
