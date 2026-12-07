import type { RequestHandler } from "express";

type Rol = "ADMIN" | "INSPECTOR";

export const authorizeRoles = (...rolesPermitidos: Rol[]): RequestHandler => {
  return (req, res, next) => {
    if (!req.usuario) {
      return res.status(401).json({
        status: "error",
        message: "No estás autenticado"
      });
    }

    if (!rolesPermitidos.includes(req.usuario.rol)) {
      return res.status(403).json({
        status: "error",
        message: "No tienes permisos para realizar esta acción"
      });
    }

    next();
  };
};
