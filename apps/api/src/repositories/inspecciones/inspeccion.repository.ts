import { prisma } from "../../config/prisma.js";

export const InspeccionRepository = {
  findAll() {
    return prisma.inspeccion.findMany({
      include: {
        creador: {
          select: {
            id: true,
            nombre: true,
            apellido: true,
            correo: true
          }
        }
      },
      orderBy: {
        createdAt: "desc"
      }
    });
  },

  findById(id: string) {
    return prisma.inspeccion.findUnique({
      where: { id },
      include: {
        creador: {
          select: {
            id: true,
            nombre: true,
            apellido: true,
            correo: true
          }
        }
      }
    });
  },

  create(data: {
    titulo: string;
    descripcion?: string;
    ubicacion: string;
    fechaProgramada?: Date;
    creadorId: string;
  }) {
    return prisma.inspeccion.create({
      data
    });
  },

  update(
    id: string,
    data: {
      titulo?: string;
      descripcion?: string | null;
      ubicacion?: string;
      fechaProgramada?: Date | null;
    }
  ) {
    return prisma.inspeccion.update({
      where: { id },
      data
    });
  },

  delete(id: string) {
    return prisma.inspeccion.delete({
      where: { id }
    });
  }

};
