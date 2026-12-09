
import { DispositivoRepository } from "../../repositories/dispositivos/dispositivo.repository.js";

interface CrearDispositivoData {
  identificador: string;
  nombre?: string;
}

export const DispositivoService = {
  async register(data: CrearDispositivoData, usuarioId: string) {
    const dispositivoExistente =
      await DispositivoRepository.findByIdentificador(
        data.identificador
      );

    if (dispositivoExistente) {
      if (dispositivoExistente.usuarioId !== usuarioId) {
        throw new Error("DISPOSITIVO_REGISTRADO");
      }

      return DispositivoRepository.updateLastConnection(
        dispositivoExistente.id
      );
    }

    return DispositivoRepository.create({
      identificador: data.identificador,
      nombre: data.nombre,
      usuarioId
    });
  },

  async findAll() {
    return DispositivoRepository.findAll();
  },

  async findMyDevices(usuarioId: string) {
    return DispositivoRepository.findByUsuarioId(usuarioId);
  },

  async findById(id: string) {
    const dispositivo = await DispositivoRepository.findById(id);

    if (!dispositivo) {
      throw new Error("DISPOSITIVO_NO_ENCONTRADO");
    }

    return dispositivo;
  }
};
