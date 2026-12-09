import type { Request, Response } from "express";
import { Prisma } from "../../generated/prisma/client.js";
import { AsignacionService } from "../../services/asignaciones/asignacion.service.js";

export const AsignacionController = {
  // Crear una asignación
  async create(req: Request, res: Response) {
    try {
      const asignacion = await AsignacionService.create(req.body);

      return res.status(201).json({
        status: "success",
        message: "Inspección asignada correctamente",
        data: asignacion
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2002") {
          return res.status(409).json({
            status: "error",
            message: "Esta inspección ya está asignada a este inspector"
          });
        }
      }

      const message =
        error instanceof Error ? error.message : "Error interno del servidor";

      const statusCode =
        message === "El usuario no existe" ||
        message === "La inspección no existe" ||
        message === "Asignación no encontrada"
          ? 404
          : message.includes("Solo se pueden") ||
              message.includes("usuario inactivo")
            ? 400
            : message.includes("ya está asignada")
              ? 409
              : 500;

      return res.status(statusCode).json({
        status: "error",
        message
      });
    }
  },

  // Listar todas las asignaciones
  async findAll(_req: Request, res: Response) {
    try {
      const asignaciones = await AsignacionService.findAll();

      return res.status(200).json({
        status: "success",
        data: asignaciones
      });
    } catch {
      return res.status(500).json({
        status: "error",
        message: "Error al obtener las asignaciones"
      });
    }
  },

  // Obtener una asignación por ID
  async findById(req: Request, res: Response) {
    try {
      const asignacion = await AsignacionService.findById(
        req.params.id as string
      );

      return res.status(200).json({
        status: "success",
        data: asignacion
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Error interno del servidor";

      return res.status(message === "Asignación no encontrada" ? 404 : 500).json({
        status: "error",
        message
      });
    }
  },

  // Obtener las asignaciones del inspector autenticado
  async findMyAssignments(req: Request, res: Response) {
    try {
      const usuarioId = req.usuario!.id;

      const asignaciones =
        await AsignacionService.findMyAssignments(usuarioId);

      return res.status(200).json({
        status: "success",
        data: asignaciones
      });
    } catch {
      return res.status(500).json({
        status: "error",
        message: "Error al obtener tus asignaciones"
      });
    }
  },

  // Actualizar el estado de una asignación
  async updateEstado(req: Request, res: Response) {
    try {
      const asignacion = await AsignacionService.updateEstado(
        req.params.id as string,
        req.body.estado
      );

      return res.status(200).json({
        status: "success",
        message: "Estado de la asignación actualizado correctamente",
        data: asignacion
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Error interno del servidor";

      return res.status(message === "Asignación no encontrada" ? 404 : 500).json({
        status: "error",
        message
      });
    }
  }
};
