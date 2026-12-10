package com.fieldtrack.mobile.data.local.entity

import androidx.room.Entity
import androidx.room.Index
import androidx.room.PrimaryKey

@Entity(
    tableName = "registros_locales",
    indices = [
        Index(value = ["asignacionId"]),
        Index(value = ["estadoSync"])
    ]
)
data class RegistroLocalEntity(

    @PrimaryKey
    val clientId: String,

    val asignacionId: String,
    val dispositivoId: String?,
    val observaciones: String?,
    val resultado: String,
    val fechaRegistro: Long,

    // Control de sincronización local
    val estadoSync: String = "PENDIENTE",
    val intentosSync: Int = 0,
    val ultimoError: String? = null
)
