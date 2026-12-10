package com.fieldtrack.mobile.data.local.database

import androidx.room.Database
import androidx.room.RoomDatabase
import com.fieldtrack.mobile.data.local.dao.AsignacionDao
import com.fieldtrack.mobile.data.local.dao.RegistroDao
import com.fieldtrack.mobile.data.local.entity.AsignacionLocalEntity
import com.fieldtrack.mobile.data.local.entity.RegistroLocalEntity

@Database(
    entities = [
        AsignacionLocalEntity::class,
        RegistroLocalEntity::class
    ],
    version = 1,
    exportSchema = false
)
abstract class FieldTrackDatabase : RoomDatabase() {

    abstract fun asignacionDao(): AsignacionDao

    abstract fun registroDao(): RegistroDao
}
