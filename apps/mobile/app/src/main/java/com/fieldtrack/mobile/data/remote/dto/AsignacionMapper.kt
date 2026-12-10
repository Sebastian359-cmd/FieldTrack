package com.fieldtrack.mobile.data.remote.dto

import com.fieldtrack.mobile.data.local.entity.AsignacionLocalEntity

fun AsignacionDto.toEntity(): AsignacionLocalEntity {

    return AsignacionLocalEntity(
        id = id,
        inspeccionId = inspeccionId,
        titulo = inspeccion.titulo,
        descripcion = inspeccion.descripcion,
        ubicacion = inspeccion.ubicacion,
        fechaProgramada = inspeccion.fechaProgramada,
        estadoAsignacion = estado,
        estadoInspeccion = inspeccion.estado
    )
}
