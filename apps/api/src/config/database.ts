import { prisma } from "./prisma.js";

export const connectDatabase = async (): Promise<void> => {
  try {
    await prisma.$connect();
    console.log("Conexión con PostgreSQL establecida correctamente");
  } catch (error) {
    console.error("Error al conectar con PostgreSQL:", error);
    process.exit(1);
  }
};

export const disconnectDatabase = async (): Promise<void> => {
  try {
    await prisma.$disconnect();
    console.log("Conexión con PostgreSQL cerrada correctamente");
  } catch (error) {
    console.error("Error al cerrar la conexión:", error);
  }
};
