
import type { Request, Response } from "express";
import { DispositivoService } from "../../services/dispositivos/dispositivo.service.js";

export const DispositivoController = {
  async register(req: Request, res: Response) {
    try {
      const dispositivo = await DispositivoService.register(
        req.body,
        req.usuario!.id
      );

      return res.status(200).json({
        status: "success",
        message: "Dispositivo registrado o actualizado correctamente",
        data: dispositivo
      });
    } catch (error) {
      const message = error instanceof Error
        ? error.message
        : "Error al registrar el dispositivo";

      if (message === "DISPOSITIVO_REGISTRADO") {
        return res.status(409).json({
          status: "error",
          message: "Este dispositivo ya está registrado por otro usuario"
        });
      }

      return res.status(500).json({
        status: "error",
        message
      });
    }
  },

  async findAll(_req: Request, res: Response) {
    try {
      const dispositivos = await DispositivoService.findAll();

      return res.status(200).json({
        status: "success",
        data: dispositivos
      });
    } catch {
      return res.status(500).json({
        status: "error",
        message: "Error al obtener los dispositivos"
      });
    }
  },

  async findMyDevices(req: Request, res: Response) {
    try {
      const dispositivos = await DispositivoService.findMyDevices(
        req.usuario!.id
      );

      return res.status(200).json({
        status: "success",
        data: dispositivos
      });
    } catch {
      return res.status(500).json({
        status: "error",
        message: "Error al obtener tus dispositivos"
      });
    }
  },

  async findById(req: Request, res: Response) {
    try {
      const dispositivo = await DispositivoService.findById(
        req.params.id as string
      );

      return res.status(200).json({
        status: "success",
        data: dispositivo
      });
    } catch (error) {
      const message = error instanceof Error
        ? error.message
        : "Error al obtener el dispositivo";

      if (message === "DISPOSITIVO_NO_ENCONTRADO") {
        return res.status(404).json({
          status: "error",
          message: "El dispositivo no existe"
        });
      }

      return res.status(500).json({
        status: "error",
        message
      });
    }
  }
};
