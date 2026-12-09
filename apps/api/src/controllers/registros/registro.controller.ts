import type { Request, Response } from "express";
import { RegistroService } from "../../services/registros/registro.service.js";

export const RegistroController = {
  async create(req: Request, res: Response) {
    try {
      const registro = await RegistroService.create(req.body, req.usuario!.id);

      return res.status(201).json({
        status: "success",
        message: "Registro de inspección creado correctamente",
        data: registro,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Error al crear el registro";

      if (message === "ASIGNACION_NO_ENCONTRADA") {
        return res.status(404).json({
          status: "error",
          message: "La asignación no existe",
        });
      }

      if (message === "ASIGNACION_NO_AUTORIZADA") {
        return res.status(403).json({
          status: "error",
          message: "No tienes permiso para registrar esta asignación",
        });
      }

      if (message === "ASIGNACION_NO_DISPONIBLE") {
        return res.status(409).json({
          status: "error",
          message: "La asignación no está disponible para registrar",
        });
      }

      if (message === "CLIENT_ID_DUPLICADO") {
        return res.status(409).json({
          status: "error",
          message: "Este registro ya fue sincronizado",
        });
      }

      return res.status(500).json({
        status: "error",
        message,
      });
    }
  },

  async findAll(_req: Request, res: Response) {
    try {
      const registros = await RegistroService.findAll();

      return res.status(200).json({
        status: "success",
        data: registros,
      });
    } catch {
      return res.status(500).json({
        status: "error",
        message: "Error al obtener los registros",
      });
    }
  },

  async findById(req: Request, res: Response) {
    try {
      const registro = await RegistroService.findById(req.params.id as string);

      return res.status(200).json({
        status: "success",
        data: registro,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Error al obtener el registro";

      if (message === "REGISTRO_NO_ENCONTRADO") {
        return res.status(404).json({
          status: "error",
          message: "El registro no existe",
        });
      }

      return res.status(500).json({
        status: "error",
        message,
      });
    }
  },

  async findMyRecords(req: Request, res: Response) {
    try {
      const registros = await RegistroService.findMyRecords(req.usuario!.id);

      return res.status(200).json({
        status: "success",
        data: registros,
      });
    } catch {
      return res.status(500).json({
        status: "error",
        message: "Error al obtener tus registros",
      });
    }
  },
};
