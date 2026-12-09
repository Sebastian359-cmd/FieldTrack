import { RegistroRepository } from "../../repositories/registros/registro.repository.js";
import { AsignacionRepository } from "../../repositories/asignaciones/asignacion.repository.js";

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

export const RegistroService = {
  async create(data: CrearRegistroData, usuarioId: string) {
    // 1. Verificar que la asignación exista.
    const asignacion = await AsignacionRepository.findById(
      data.asignacionId
    );

    if (!asignacion) {
      throw new Error("ASIGNACION_NO_ENCONTRADA");
    }

    // 2. Verificar que la asignación pertenezca al inspector autenticado.
    if (asignacion.usuarioId !== usuarioId) {
      throw new Error("ASIGNACION_NO_AUTORIZADA");
    }

    // 3. Verificar que la asignación permita registrar resultados.
    if (
      asignacion.estado !== "ASIGNADA" &&
      asignacion.estado !== "EN_PROGRESO"
    ) {
      throw new Error("ASIGNACION_NO_DISPONIBLE");
    }

    // 4. Comprobar si el registro ya fue sincronizado.
    const registroExistente = await RegistroRepository.findByClientId(
      data.clientId
    );

    if (registroExistente) {
      if (registroExistente.asignacionId !== data.asignacionId) {
        throw new Error("CLIENT_ID_EN_USO");
      }

      // Evita duplicados cuando el móvil reintenta la sincronización.
      return registroExistente;
    }

    // 5. Crear el registro.
    return RegistroRepository.create(data);
  },

  async findAll() {
    return RegistroRepository.findAll();
  },

  async findById(id: string) {
    const registro = await RegistroRepository.findById(id);

    if (!registro) {
      throw new Error("REGISTRO_NO_ENCONTRADO");
    }

    return registro;
  },

  async findMyRecords(usuarioId: string) {
    return RegistroRepository.findByUsuarioId(usuarioId);
  }
};
