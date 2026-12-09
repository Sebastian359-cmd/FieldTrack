import { prisma } from "../../config/prisma.js";

type ResultadoInspeccion =
  | "APROBADO"
  | "OBSERVADO"
  | "RECHAZADO";

interface CrearRegistroData {
  clientId: string;
  observaciones?: string;
  resultado: ResultadoInspeccion;
  asignacionId: string;
  dispositivoId?: string;
  fotografias?: {
    url: string;
    nombre?: string;
    tipoMime?: string;
    tamano?: number;
  }[];
}

export const RegistroRepository = {
  // Buscar un registro por su identificador offline
  findByClientId(clientId: string) {
    return prisma.registro.findUnique({
      where: { clientId }
    });
  },

  // Crear un registro con sus fotografías
  create(data: CrearRegistroData) {
    return prisma.registro.create({
      data: {
        clientId: data.clientId,
        observaciones: data.observaciones,
        resultado: data.resultado,
        asignacionId: data.asignacionId,
        dispositivoId: data.dispositivoId,
        fotografias: {
          create: data.fotografias?.map((foto) => ({
            url: foto.url,
            nombre: foto.nombre,
            tipoMime: foto.tipoMime,
            tamano: foto.tamano
          })) ?? []
        }
      },
      include: {
        fotografias: true,
        asignacion: {
          include: {
            inspeccion: true
          }
        }
      }
    });
  },

  // Obtener todos los registros
  findAll() {
    return prisma.registro.findMany({
      include: {
        fotografias: true,
        asignacion: {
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
        }
      },
      orderBy: {
        fechaRegistro: "desc"
      }
    });
  },

  // Obtener un registro por ID
  findById(id: string) {
    return prisma.registro.findUnique({
      where: { id },
      include: {
        fotografias: true,
        asignacion: {
          include: {
            inspeccion: true
          }
        }
      }
    });
  },

  // Obtener los registros de un inspector
  findByUsuarioId(usuarioId: string) {
    return prisma.registro.findMany({
      where: {
        asignacion: {
          usuarioId
        }
      },
      include: {
        fotografias: true,
        asignacion: {
          include: {
            inspeccion: true
          }
        }
      },
      orderBy: {
        fechaRegistro: "desc"
      }
    });
  }
};
