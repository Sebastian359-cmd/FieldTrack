import { prisma } from "../../config/prisma.js";

export const UsuarioRepository = {
  // Buscar todos los usuarios
  findAll() {
    return prisma.usuario.findMany({
      select: {
        id: true,
        nombre: true,
        apellido: true,
        correo: true,
        telefono: true,
        rol: true,
        activo: true,
        createdAt: true
      },
      orderBy: {
        createdAt: "desc"
      }
    });
  },

  // Buscar usuario por ID
  findById(id: string) {
    return prisma.usuario.findUnique({
      where: { id }
    });
  },

  // Buscar usuario por correo
  findByEmail(correo: string) {
    return prisma.usuario.findUnique({
      where: { correo }
    });
  },

  // Crear usuario
  create(data: {
    nombre: string;
    apellido: string;
    correo: string;
    password: string;
    telefono?: string;
    rol?: "ADMIN" | "INSPECTOR";
  }) {
    return prisma.usuario.create({
      data
    });
  }
};
