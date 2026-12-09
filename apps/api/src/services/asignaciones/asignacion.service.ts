import { AsignacionRepository } from "../../repositories/asignaciones/asignacion.repository.js";
import { UsuarioRepository } from "../../repositories/usuarios/usuario.repository.js";
import { InspeccionRepository } from "../../repositories/inspecciones/inspeccion.repository.js";

type EstadoAsignacion =
  | "ASIGNADA"
  | "EN_PROGRESO"
  | "COMPLETADA"
  | "CANCELADA";

interface CrearAsignacionDTO {
  usuarioId: string;
  inspeccionId: string;
}

export const AsignacionService = {
  // Crear una asignación
  async create(data: CrearAsignacionDTO) {
    const usuario = await UsuarioRepository.findById(data.usuarioId);

    if (!usuario) {
      throw new Error("El usuario no existe");
    }

    if (usuario.rol !== "INSPECTOR") {
      throw new Error("Solo se pueden asignar inspecciones a usuarios con rol INSPECTOR");
    }

    if (!usuario.activo) {
      throw new Error("No se puede asignar una inspección a un usuario inactivo");
    }

    await InspeccionRepository.findById(data.inspeccionId).then((inspeccion) => {
      if (!inspeccion) {
        throw new Error("La inspección no existe");
      }
    });

    const asignacionExistente =
      await AsignacionRepository.findByUsuarioAndInspeccion(
        data.usuarioId,
        data.inspeccionId
      );

    if (asignacionExistente) {
      throw new Error("Esta inspección ya está asignada a este inspector");
    }

    return AsignacionRepository.create(
      data.usuarioId,
      data.inspeccionId
    );
  },

  // Listar todas las asignaciones
  async findAll() {
    return AsignacionRepository.findAll();
  },

  // Buscar una asignación por ID
  async findById(id: string) {
    const asignacion = await AsignacionRepository.findById(id);

    if (!asignacion) {
      throw new Error("Asignación no encontrada");
    }

    return asignacion;
  },

  // Obtener las asignaciones del inspector autenticado
  async findMyAssignments(usuarioId: string) {
    return AsignacionRepository.findByUsuarioId(usuarioId);
  },

  // Actualizar el estado de una asignación
  async updateEstado(id: string, estado: EstadoAsignacion) {
    await this.findById(id);

    return AsignacionRepository.updateEstado(id, estado);
  }
};
