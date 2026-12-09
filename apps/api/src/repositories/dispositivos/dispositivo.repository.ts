import { prisma } from "../../config/prisma.js";

interface CrearDispositivoData {
  identificador: string;
  nombre?: string;
  usuarioId: string;
}

export const DispositivoRepository = {
  findByIdentificador(identificador: string) {
    return prisma.dispositivo.findUnique({
      where: { identificador }
    });
  },

  findById(id: string) {
    return prisma.dispositivo.findUnique({
      where: { id }
    });
  },

  findByUsuarioId(usuarioId: string) {
    return prisma.dispositivo.findMany({
      where: { usuarioId },
      orderBy: { createdAt: "desc" }
    });
  },

  findAll() {
    return prisma.dispositivo.findMany({
      include: {
        usuario: {
          select: {
            id: true,
            nombre: true,
            apellido: true,
            correo: true
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });
  },

  create(data: CrearDispositivoData) {
    return prisma.dispositivo.create({
      data,
      include: {
        usuario: {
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

  updateLastConnection(id: string) {
    return prisma.dispositivo.update({
      where: { id },
      data: {
        ultimaConexion: new Date()
      }
    });
  }
};
