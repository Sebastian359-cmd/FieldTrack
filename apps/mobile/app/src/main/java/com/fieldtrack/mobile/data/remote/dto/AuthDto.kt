package com.fieldtrack.mobile.data.remote.dto

data class LoginRequest(
    val correo: String,
    val password: String
)

data class UsuarioDto(
    val id: String,
    val nombre: String,
    val apellido: String,
    val correo: String,
    val rol: String
)

data class AuthDataDto(
    val usuario: UsuarioDto,
    val token: String
)
