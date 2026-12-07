
import bcrypt from "bcryptjs";
import { UsuarioRepository } from "../../repositories/usuarios/usuarios.repository.js";

interface CrearUsuarioDTO {
  nombre: string;
  apellido: string;
  correo: string;
  password: string;
  telefono?: string;
}

export const UsuarioService = {
  // Registrar un nuevo usuario
  async create(data: CrearUsuarioDTO) {
    // Comprobar si el correo ya está registrado
    const usuarioExistente = await UsuarioRepository.findByEmail(
      data.correo
    );

    if (usuarioExistente) {
      throw new Error("El correo electrónico ya está registrado");
    }

    // Cifrar la contraseña
    const passwordHash = await bcrypt.hash(data.password, 12);

    // Crear usuario
    const usuario = await UsuarioRepository.create({
      nombre: data.nombre,
      apellido: data.apellido,
      correo: data.correo,
      password: passwordHash,
      telefono: data.telefono
    });

    // Nunca devolver la contraseña
    const { password, ...usuarioSeguro } = usuario;

    return usuarioSeguro;
  },

  // Obtener todos los usuarios
  async findAll() {
    return UsuarioRepository.findAll();
  },

  // Obtener usuario por ID
  async findById(id: string) {
    const usuario = await UsuarioRepository.findById(id);

    if (!usuario) {
      throw new Error("Usuario no encontrado");
    }

    const { password, ...usuarioSeguro } = usuario;

    return usuarioSeguro;
  }
};
