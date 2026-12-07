
import type { Request, Response } from "express";
import { AuthService } from "../../services/auth/auth.service.js";

export const AuthController = {
  async login(req: Request, res: Response) {
    try {
      const resultado = await AuthService.login(req.body);

      return res.status(200).json({
        status: "success",
        message: "Inicio de sesión correcto",
        data: resultado
      });
    } catch (error) {
      const message = error instanceof Error
        ? error.message
        : "Error al iniciar sesión";

      if (message === "Credenciales incorrectas") {
        return res.status(401).json({
          status: "error",
          message
        });
      }

      if (message === "Usuario inactivo") {
        return res.status(403).json({
          status: "error",
          message
        });
      }

      console.error("Error en el inicio de sesión:", error);

      return res.status(500).json({
        status: "error",
        message: "Error interno del servidor"
      });
    }
  }
};
