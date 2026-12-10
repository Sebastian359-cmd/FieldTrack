package com.fieldtrack.mobile.data.repository

import com.fieldtrack.mobile.data.local.dao.RegistroDao
import com.fieldtrack.mobile.data.local.entity.RegistroLocalEntity
import kotlinx.coroutines.flow.Flow
import java.util.UUID

class RegistroRepository(
    private val registroDao: RegistroDao
) {

    fun obtenerRegistros(): Flow<List<RegistroLocalEntity>> {
        return registroDao.obtenerTodos()
    }

    suspend fun guardar(
        asignacionId: String,
        dispositivoId: String?,
        observaciones: String?,
        resultado: String
    ): RegistroLocalEntity {

        val registro = RegistroLocalEntity(
            clientId = UUID.randomUUID().toString(),
            asignacionId = asignacionId,
            dispositivoId = dispositivoId,
            observaciones = observaciones,
            resultado = resultado,
            fechaRegistro = System.currentTimeMillis()
        )

        registroDao.guardar(registro)

        return registro
    }

    suspend fun obtenerPendientes(): List<RegistroLocalEntity> {
        return registroDao.obtenerPendientes()
    }

    suspend fun marcarSincronizado(clientId: String) {
        registroDao.actualizarEstadoSync(
            clientId = clientId,
            nuevoEstado = "SINCRONIZADO",
            intentos = 0,
            error = null
        )
    }

    suspend fun marcarError(
        registro: RegistroLocalEntity,
        mensaje: String
    ) {
        registroDao.actualizarEstadoSync(
            clientId = registro.clientId,
            nuevoEstado = "ERROR",
            intentos = registro.intentosSync + 1,
            error = mensaje
        )
    }
}
