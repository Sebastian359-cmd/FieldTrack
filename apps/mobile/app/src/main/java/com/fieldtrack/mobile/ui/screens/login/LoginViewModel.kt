package com.fieldtrack.mobile.ui.screens.login

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.fieldtrack.mobile.data.repository.AuthRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

data class LoginUiState(
    val correo: String = "",
    val password: String = "",
    val cargando: Boolean = false,
    val autenticado: Boolean = false,
    val nombreUsuario: String = "",
    val error: String? = null
)

class LoginViewModel(
    private val authRepository: AuthRepository
) : ViewModel() {

    private val _uiState = MutableStateFlow(LoginUiState())
    val uiState: StateFlow<LoginUiState> = _uiState.asStateFlow()

    fun actualizarCorreo(correo: String) {
        _uiState.value = _uiState.value.copy(
            correo = correo,
            error = null
        )
    }

    fun actualizarPassword(password: String) {
        _uiState.value = _uiState.value.copy(
            password = password,
            error = null
        )
    }

    fun iniciarSesion() {
        val estado = _uiState.value

        if (estado.correo.isBlank() || estado.password.isBlank()) {
            _uiState.value = estado.copy(
                error = "Ingresa tu correo y contraseña."
            )
            return
        }

        viewModelScope.launch {
            _uiState.value = _uiState.value.copy(
                cargando = true,
                error = null
            )

            val resultado = authRepository.login(
                correo = estado.correo.trim(),
                password = estado.password
            )

            resultado.onSuccess {
                _uiState.value = _uiState.value.copy(
                    cargando = false,
                    autenticado = true,
                    nombreUsuario = estado.correo
                )
            }.onFailure { excepcion ->
                _uiState.value = _uiState.value.copy(
                    cargando = false,
                    error = excepcion.message
                        ?: "No se pudo iniciar sesión."
                )
            }
        }
    }

    fun cerrarSesion() {
        viewModelScope.launch {
            authRepository.cerrarSesion()
            _uiState.value = LoginUiState()
        }
    }
}
