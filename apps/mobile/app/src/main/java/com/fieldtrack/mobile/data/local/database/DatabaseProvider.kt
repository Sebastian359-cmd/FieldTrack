package com.fieldtrack.mobile.data.local.database

import android.content.Context
import androidx.room.Room

object DatabaseProvider {

    @Volatile
    private var INSTANCE: FieldTrackDatabase? = null

    fun getDatabase(context: Context): FieldTrackDatabase {

        return INSTANCE ?: synchronized(this) {

            INSTANCE ?: Room.databaseBuilder(
                context.applicationContext,
                FieldTrackDatabase::class.java,
                "fieldtrack_local.db"
            ).build().also { database ->
                INSTANCE = database
            }
        }
    }
}
