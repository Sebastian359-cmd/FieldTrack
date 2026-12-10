package com.fieldtrack.mobile.data.repository

import com.fieldtrack.mobile.data.local.preferences.SessionManager
import com.fieldtrack.mobile.data.remote.ApiService
import com.fieldtrack.mobile.data.remote.dto.LoginRequest

class AuthRepository(
    private val apiService: ApiService,
    private val sessionManager: SessionManager
) {

    suspend fun login(
        correo: String,
        password: String
    ): Result<Unit> {
        return try {
            val response = apiService.login(
                LoginRequest(
                    correo = correo,
                    password = password
                )
            )

            if (response.status != "success") {
                return Result.failure(
                    Exception(response.message ?: "No se pudo iniciar sesión")
                )
            }

            val authData = response.data

            if (authData.usuario.rol != "INSPECTOR") {
                return Result.failure(
                    Exception("La aplicación móvil es exclusiva para inspectores")
                )
            }

            sessionManager.guardarSesion(
                token = authData.token,
                userId = authData.usuario.id,
                userName = "${authData.usuario.nombre} ${authData.usuario.apellido}",
                userRole = authData.usuario.rol
            )

            Result.success(Unit)

        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    suspend fun cerrarSesion() {
        sessionManager.cerrarSesion()
    }
}