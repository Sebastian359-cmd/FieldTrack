package com.fieldtrack.mobile.data.local.dao

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import com.fieldtrack.mobile.data.local.entity.RegistroLocalEntity
import kotlinx.coroutines.flow.Flow

@Dao
interface RegistroDao {

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun guardar(registro: RegistroLocalEntity)

    @Query("SELECT * FROM registros_locales ORDER BY fechaRegistro DESC")
    fun obtenerTodos(): Flow<List<RegistroLocalEntity>>

    @Query("SELECT * FROM registros_locales WHERE clientId = :clientId LIMIT 1")
    suspend fun obtenerPorId(clientId: String): RegistroLocalEntity?

    @Query("""
        SELECT * FROM registros_locales
        WHERE estadoSync = 'PENDIENTE' OR estadoSync = 'ERROR'
        ORDER BY fechaRegistro ASC
    """)
    suspend fun obtenerPendientes(): List<RegistroLocalEntity>

    @Query("""
        UPDATE registros_locales
        SET estadoSync = :nuevoEstado,
            intentosSync = :intentos,
            ultimoError = :error
        WHERE clientId = :clientId
    """)
    suspend fun actualizarEstadoSync(
        clientId: String,
        nuevoEstado: String,
        intentos: Int,
        error: String?
    )

    @Query("DELETE FROM registros_locales WHERE clientId = :clientId")
    suspend fun eliminarPorId(clientId: String)
}
