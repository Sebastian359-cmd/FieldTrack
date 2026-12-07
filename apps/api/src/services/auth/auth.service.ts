
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { UsuarioRepository } from "../../repositories/usuarios/usuarios.repository.js";

interface LoginDTO {
  correo: string;
  password: string;
}

export const AuthService = {
  async login(data: LoginDTO) {
    const usuario = await UsuarioRepository.findByEmail(data.correo);

    // No revelar si el correo existe o no.
    if (!usuario) {
      throw new Error("Credenciales incorrectas");
    }

    if (!usuario.activo) {
      throw new Error("Usuario inactivo");
    }

    const passwordValida = await bcrypt.compare(
      data.password,
      usuario.password
    );

    if (!passwordValida) {
      throw new Error("Credenciales incorrectas");
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET no está configurado");
    }

    const token = jwt.sign(
      {
        rol: usuario.rol
      },
      secret,
      {
        subject: usuario.id,
        expiresIn: "1d"
      }
    );

    const {
      password,
      ...usuarioSeguro
    } = usuario;

    return {
      usuario: usuarioSeguro,
      token
    };
  }
};
