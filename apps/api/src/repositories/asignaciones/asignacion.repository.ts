import { prisma } from "../../config/prisma.js";

export const AsignacionRepository = {
  // Obtener todas las asignaciones
  findAll() {
    return prisma.asignacion.findMany({
      include: {
        usuario: {
          select: {
            id: true,
            nombre: true,
            apellido: true,
            correo: true,
            rol: true
          }
        },
        inspeccion: true
      },
      orderBy: {
        fechaAsignacion: "desc"
      }
    });
  },

  // Buscar una asignación por su ID
  findById(id: string) {
    return prisma.asignacion.findUnique({
      where: { id },
      include: {
        usuario: {
          select: {
            id: true,
            nombre: true,
            apellido: true,
            correo: true,
            rol: true
          }
        },
        inspeccion: true
      }
    });
  },

  // Comprobar si ya existe una asignación para ese usuario e inspección
  findByUsuarioAndInspeccion(usuarioId: string, inspeccionId: string) {
    return prisma.asignacion.findUnique({
      where: {
        usuarioId_inspeccionId: {
          usuarioId,
          inspeccionId
        }
      }
    });
  },

  // Crear una asignación
  create(usuarioId: string, inspeccionId: string) {
    return prisma.asignacion.create({
      data: {
        usuarioId,
        inspeccionId
      },
      include: {
        usuario: {
          select: {
            id: true,
            nombre: true,
            apellido: true,
            correo: true,
            rol: true
          }
        },
        inspeccion: true
      }
    });
  },

  // Obtener las asignaciones de un inspector
  findByUsuarioId(usuarioId: string) {
    return prisma.asignacion.findMany({
      where: {
        usuarioId
      },
      include: {
        inspeccion: true
      },
      orderBy: {
        fechaAsignacion: "desc"
      }
    });
  },

  // Actualizar el estado de una asignación
  updateEstado(
    id: string,
    estado: "ASIGNADA" | "EN_PROGRESO" | "COMPLETADA" | "CANCELADA"
  ) {
    return prisma.asignacion.update({
      where: { id },
      data: { estado },
      include: {
        usuario: {
          select: {
            id: true,
            nombre: true,
            apellido: true,
            correo: true
          }
        },
        inspeccion: true
      }
    });
  }
};
