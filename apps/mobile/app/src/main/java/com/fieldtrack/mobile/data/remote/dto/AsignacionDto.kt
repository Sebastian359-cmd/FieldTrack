package com.fieldtrack.mobile.data.remote.dto

data class AsignacionDto(
    val id: String,
    val estado: String,
    val fechaAsignacion: String,
    val usuarioId: String,
    val inspeccionId: String,
    val inspeccion: InspeccionDto
)

data class InspeccionDto(
    val id: String,
    val titulo: String,
    val descripcion: String?,
    val ubicacion: String,
    val fechaProgramada: String?,
    val estado: String
)
