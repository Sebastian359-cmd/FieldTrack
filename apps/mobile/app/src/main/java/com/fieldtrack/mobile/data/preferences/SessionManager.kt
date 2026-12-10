package com.fieldtrack.mobile.data.local.preferences

import android.content.Context
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

private val Context.dataStore by preferencesDataStore(
    name = "fieldtrack_session"
)

class SessionManager(private val context: Context) {

    companion object {
        private val TOKEN_KEY = stringPreferencesKey("auth_token")
        private val USER_ID_KEY = stringPreferencesKey("user_id")
        private val USER_NAME_KEY = stringPreferencesKey("user_name")
        private val USER_ROLE_KEY = stringPreferencesKey("user_role")
    }

    val token: Flow<String?> = context.dataStore.data.map {
        it[TOKEN_KEY]
    }

    val userId: Flow<String?> = context.dataStore.data.map {
        it[USER_ID_KEY]
    }

    val userName: Flow<String?> = context.dataStore.data.map {
        it[USER_NAME_KEY]
    }

    val userRole: Flow<String?> = context.dataStore.data.map {
        it[USER_ROLE_KEY]
    }

    suspend fun guardarSesion(
        token: String,
        userId: String,
        userName: String,
        userRole: String
    ) {
        context.dataStore.edit {
            it[TOKEN_KEY] = token
            it[USER_ID_KEY] = userId
            it[USER_NAME_KEY] = userName
            it[USER_ROLE_KEY] = userRole
        }
    }

    suspend fun cerrarSesion() {
        context.dataStore.edit {
            it.clear()
        }
    }
}