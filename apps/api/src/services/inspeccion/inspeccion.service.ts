
import { InspeccionRepository } from "../../repositories/inspecciones/inspeccion.repository.js";

interface CrearInspeccionDTO {
  titulo: string;
  descripcion?: string;
  ubicacion: string;
  fechaProgramada?: Date;
}

export const InspeccionService = {
  async create(data: CrearInspeccionDTO, creadorId: string) {
    return InspeccionRepository.create({
      ...data,
      creadorId
    });
  },

  async findAll() {
    return InspeccionRepository.findAll();
  },

  async findById(id: string) {
    const inspeccion = await InspeccionRepository.findById(id);

    if (!inspeccion) {
      throw new Error("Inspección no encontrada");
    }

    return inspeccion;
  },

 
  async update(
    id: string,
    data: {
      titulo?: string;
      descripcion?: string | null;
      ubicacion?: string;
      fechaProgramada?: Date | null;
    }
  ) {
    await this.findById(id);

    return InspeccionRepository.update(id, data);
  },

  async delete(id: string) {
    await this.findById(id);

    return InspeccionRepository.delete(id);
  }

};
