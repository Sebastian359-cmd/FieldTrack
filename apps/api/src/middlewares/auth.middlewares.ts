import type { RequestHandler } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";

interface TokenPayload extends JwtPayload {
  rol: "ADMIN" | "INSPECTOR";
}

export const authenticate: RequestHandler = (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return res.status(401).json({
      status: "error",
      message: "Token de acceso no proporcionado"
    });
  }

  const token = authorization.split(" ")[1];
  const secret = process.env.JWT_SECRET;

  if (!token) {
    return res.status(401).json({
      status: "error",
      message: "Token no válido"
    });
  }

  if (!secret) {
    console.error("JWT_SECRET no está configurado");

    return res.status(500).json({
      status: "error",
      message: "Error de configuración del servidor"
    });
  }

  try {
    const decoded = jwt.verify(token, secret, {
      algorithms: ["HS256"]
    }) as TokenPayload;

    if (
      typeof decoded.sub !== "string" ||
      (decoded.rol !== "ADMIN" && decoded.rol !== "INSPECTOR")
    ) {
      return res.status(401).json({
        status: "error",
        message: "Token no válido"
      });
    }

    req.usuario = {
      id: decoded.sub,
      rol: decoded.rol
    };

    next();
  } catch {
    return res.status(401).json({
      status: "error",
      message: "Token inválido o expirado"
    });
  }
};
