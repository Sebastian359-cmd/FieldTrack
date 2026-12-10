package com.fieldtrack.mobile.data.local.dao

import androidx.room.Dao
import androidx.room.Delete
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import androidx.room.Upsert
import com.fieldtrack.mobile.data.local.entity.AsignacionLocalEntity
import kotlinx.coroutines.flow.Flow

@Dao
interface AsignacionDao {

    @Upsert
    suspend fun guardar(asignacion: AsignacionLocalEntity)

    @Upsert
    suspend fun guardarTodas(asignaciones: List<AsignacionLocalEntity>)

    @Query("SELECT * FROM asignaciones_locales ORDER BY fechaProgramada ASC")
    fun obtenerTodas(): Flow<List<AsignacionLocalEntity>>

    @Query("SELECT * FROM asignaciones_locales WHERE id = :id LIMIT 1")
    suspend fun obtenerPorId(id: String): AsignacionLocalEntity?

    @Query("DELETE FROM asignaciones_locales")
    suspend fun eliminarTodas()
}
