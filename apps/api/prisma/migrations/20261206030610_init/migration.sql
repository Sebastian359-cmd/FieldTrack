-- CreateEnum
CREATE TYPE "RolUsuario" AS ENUM ('ADMIN', 'INSPECTOR');

-- CreateEnum
CREATE TYPE "EstadoInspeccion" AS ENUM ('PENDIENTE', 'EN_PROGRESO', 'COMPLETADA', 'CANCELADA');

-- CreateEnum
CREATE TYPE "EstadoAsignacion" AS ENUM ('ASIGNADA', 'EN_PROGRESO', 'COMPLETADA', 'CANCELADA');

-- CreateEnum
CREATE TYPE "ResultadoInspeccion" AS ENUM ('APROBADO', 'OBSERVADO', 'RECHAZADO');

-- CreateTable
CREATE TABLE "usuarios" (
    "id" UUID NOT NULL,
    "nombre" VARCHAR(100) NOT NULL,
    "apellido" VARCHAR(100) NOT NULL,
    "correo" VARCHAR(150) NOT NULL,
    "password" TEXT NOT NULL,
    "telefono" VARCHAR(20),
    "rol" "RolUsuario" NOT NULL DEFAULT 'INSPECTOR',
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "usuarios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "inspecciones" (
    "id" UUID NOT NULL,
    "titulo" VARCHAR(150) NOT NULL,
    "descripcion" TEXT,
    "ubicacion" VARCHAR(250) NOT NULL,
    "fechaProgramada" TIMESTAMP(3),
    "estado" "EstadoInspeccion" NOT NULL DEFAULT 'PENDIENTE',
    "creadorId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "inspecciones_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "asignaciones" (
    "id" UUID NOT NULL,
    "estado" "EstadoAsignacion" NOT NULL DEFAULT 'ASIGNADA',
    "fechaAsignacion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "usuarioId" UUID NOT NULL,
    "inspeccionId" UUID NOT NULL,

    CONSTRAINT "asignaciones_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "registros" (
    "id" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "observaciones" TEXT,
    "resultado" "ResultadoInspeccion" NOT NULL,
    "fechaRegistro" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "asignacionId" UUID NOT NULL,
    "dispositivoId" UUID,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "registros_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fotografias" (
    "id" UUID NOT NULL,
    "url" VARCHAR(500) NOT NULL,
    "nombre" VARCHAR(200),
    "tipoMime" VARCHAR(100),
    "tamano" INTEGER,
    "registroId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "fotografias_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dispositivos" (
    "id" UUID NOT NULL,
    "identificador" VARCHAR(150) NOT NULL,
    "nombre" VARCHAR(100),
    "ultimaConexion" TIMESTAMP(3),
    "usuarioId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "dispositivos_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_correo_key" ON "usuarios"("correo");

-- CreateIndex
CREATE INDEX "inspecciones_estado_idx" ON "inspecciones"("estado");

-- CreateIndex
CREATE INDEX "inspecciones_fechaProgramada_idx" ON "inspecciones"("fechaProgramada");

-- CreateIndex
CREATE INDEX "asignaciones_usuarioId_idx" ON "asignaciones"("usuarioId");

-- CreateIndex
CREATE INDEX "asignaciones_inspeccionId_idx" ON "asignaciones"("inspeccionId");

-- CreateIndex
CREATE UNIQUE INDEX "asignaciones_usuarioId_inspeccionId_key" ON "asignaciones"("usuarioId", "inspeccionId");

-- CreateIndex
CREATE UNIQUE INDEX "registros_clientId_key" ON "registros"("clientId");

-- CreateIndex
CREATE INDEX "registros_asignacionId_idx" ON "registros"("asignacionId");

-- CreateIndex
CREATE INDEX "registros_fechaRegistro_idx" ON "registros"("fechaRegistro");

-- CreateIndex
CREATE INDEX "fotografias_registroId_idx" ON "fotografias"("registroId");

-- CreateIndex
CREATE UNIQUE INDEX "dispositivos_identificador_key" ON "dispositivos"("identificador");

-- AddForeignKey
ALTER TABLE "inspecciones" ADD CONSTRAINT "inspecciones_creadorId_fkey" FOREIGN KEY ("creadorId") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asignaciones" ADD CONSTRAINT "asignaciones_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asignaciones" ADD CONSTRAINT "asignaciones_inspeccionId_fkey" FOREIGN KEY ("inspeccionId") REFERENCES "inspecciones"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "registros" ADD CONSTRAINT "registros_asignacionId_fkey" FOREIGN KEY ("asignacionId") REFERENCES "asignaciones"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "registros" ADD CONSTRAINT "registros_dispositivoId_fkey" FOREIGN KEY ("dispositivoId") REFERENCES "dispositivos"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fotografias" ADD CONSTRAINT "fotografias_registroId_fkey" FOREIGN KEY ("registroId") REFERENCES "registros"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dispositivos" ADD CONSTRAINT "dispositivos_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
