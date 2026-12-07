import type { Request, Response } from "express";
import { UsuarioService } from "../../services/usuarios/usuarios.services.js";

export const UsuarioController = {

  // Registrar usuario
  async create(req: Request, res: Response) {
    try {
      const usuario = await UsuarioService.create(req.body);

      return res.status(201).json({
        status: "success",
        message: "Usuario registrado correctamente",
        data: usuario
      });

    } catch (error) {
      const message = error instanceof Error
        ? error.message
        : "Error al registrar usuario";

      if (message === "El correo electrónico ya está registrado") {
        return res.status(409).json({
          status: "error",
          message
        });
      }

      console.error("Error al registrar usuario:", error);

      return res.status(500).json({
        status: "error",
        message: "Error interno del servidor"
      });
    }
  },

  // Obtener todos los usuarios
  async findAll(_req: Request, res: Response) {
    try {
      const usuarios = await UsuarioService.findAll();

      return res.status(200).json({
        status: "success",
        data: usuarios
      });

    } catch (error) {
      console.error("Error al obtener usuarios:", error);

      return res.status(500).json({
        status: "error",
        message: "Error al obtener los usuarios"
      });
    }
  },

  // Obtener usuario por ID
  async findById(req: Request, res: Response) {
    try {
      const usuario = await UsuarioService.findById(
        req.params.id as string
      );

      return res.status(200).json({
        status: "success",
        data: usuario
      });

    } catch (error) {
      const message = error instanceof Error
        ? error.message
        : "Error al obtener usuario";

      if (message === "Usuario no encontrado") {
        return res.status(404).json({
          status: "error",
          message
        });
      }

      console.error("Error al obtener usuario:", error);

      return res.status(500).json({
        status: "error",
        message: "Error interno del servidor"
      });
    }
  }
};
