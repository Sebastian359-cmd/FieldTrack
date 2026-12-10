package com.fieldtrack.mobile.data.repository

import com.fieldtrack.mobile.data.local.dao.AsignacionDao
import com.fieldtrack.mobile.data.local.entity.AsignacionLocalEntity
import kotlinx.coroutines.flow.Flow

class AsignacionRepository(
    private val asignacionDao: AsignacionDao
) {

    fun obtenerAsignaciones(): Flow<List<AsignacionLocalEntity>> {
        return asignacionDao.obtenerTodas()
    }

    suspend fun obtenerPorId(id: String): AsignacionLocalEntity? {
        return asignacionDao.obtenerPorId(id)
    }

    suspend fun guardar(asignacion: AsignacionLocalEntity) {
        asignacionDao.guardar(asignacion)
    }

    suspend fun guardarTodas(asignaciones: List<AsignacionLocalEntity>) {
        asignacionDao.guardarTodas(asignaciones)
    }
}
