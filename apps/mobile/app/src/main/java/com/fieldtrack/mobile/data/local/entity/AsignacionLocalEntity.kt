package com.fieldtrack.mobile.data.local.entity

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "asignaciones_locales")
data class AsignacionLocalEntity(

    @PrimaryKey
    val id: String,

    val inspeccionId: String,
    val titulo: String,
    val descripcion: String?,
    val ubicacion: String,
    val fechaProgramada: String?,
    val estadoAsignacion: String,
    val estadoInspeccion: String
)
