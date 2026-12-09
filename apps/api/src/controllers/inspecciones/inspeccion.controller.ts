import type { Request, Response } from "express";
import { InspeccionService } from "../../services/inspeccion/inspeccion.service.js";

export const InspeccionController = {
  async create(req: Request, res: Response) {
    try {
      if (!req.usuario) {
        return res.status(401).json({
          status: "error",
          message: "No estás autenticado"
        });
      }

      const inspeccion = await InspeccionService.create(
        {
          ...req.body,
          fechaProgramada: req.body.fechaProgramada
            ? new Date(req.body.fechaProgramada)
            : undefined
        },
        req.usuario.id
      );

      return res.status(201).json({
        status: "success",
        message: "Inspección creada correctamente",
        data: inspeccion
      });
    } catch (error) {
      console.error("Error al crear inspección:", error);

      return res.status(500).json({
        status: "error",
        message: "Error interno al crear la inspección"
      });
    }
  },

  async findAll(_req: Request, res: Response) {
    try {
      const inspecciones = await InspeccionService.findAll();

      return res.status(200).json({
        status: "success",
        data: inspecciones
      });
    } catch (error) {
      console.error("Error al listar inspecciones:", error);

      return res.status(500).json({
        status: "error",
        message: "Error al obtener las inspecciones"
      });
    }
  },

  async findById(req: Request, res: Response) {
    try {
      const inspeccion = await InspeccionService.findById(
        req.params.id as string
      );

      return res.status(200).json({
        status: "success",
        data: inspeccion
      });
    } catch (error) {
      const message = error instanceof Error
        ? error.message
        : "Error al obtener inspección";

      if (message === "Inspección no encontrada") {
        return res.status(404).json({
          status: "error",
          message
        });
      }

      console.error("Error al consultar inspección:", error);

      return res.status(500).json({
        status: "error",
        message: "Error interno del servidor"
      });
    }
  },

  async update(req: Request, res: Response) {
    try {
      const inspeccion = await InspeccionService.update(
        req.params.id as string,
        {
          ...req.body,
          fechaProgramada:
            req.body.fechaProgramada === null
              ? null
              : req.body.fechaProgramada
                ? new Date(req.body.fechaProgramada)
                : undefined
        }
      );

      return res.status(200).json({
        status: "success",
        message: "Inspección actualizada correctamente",
        data: inspeccion
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "";

      if (message === "Inspección no encontrada") {
        return res.status(404).json({
          status: "error",
          message
        });
      }

      console.error("Error al actualizar inspección:", error);

      return res.status(500).json({
        status: "error",
        message: "Error interno al actualizar la inspección"
      });
    }
  },

  async delete(req: Request, res: Response) {
    try {
      await InspeccionService.delete(req.params.id as string);

      return res.status(200).json({
        status: "success",
        message: "Inspección eliminada correctamente"
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "";

      if (message === "Inspección no encontrada") {
        return res.status(404).json({
          status: "error",
          message
        });
      }

      // P2003: existe una relación que impide eliminar el registro.
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "P2003"
      ) {
        return res.status(409).json({
          status: "error",
          message: "No se puede eliminar la inspección porque tiene registros relacionados"
        });
      }

      console.error("Error al eliminar inspección:", error);

      return res.status(500).json({
        status: "error",
        message: "Error interno al eliminar la inspección"
      });
    }
  }

};
