package com.fieldtrack.mobile.data.remote

import com.fieldtrack.mobile.data.remote.dto.ApiResponse
import com.fieldtrack.mobile.data.remote.dto.AsignacionDto
import com.fieldtrack.mobile.data.remote.dto.AuthDataDto
import com.fieldtrack.mobile.data.remote.dto.LoginRequest
import retrofit2.http.Body
import retrofit2.http.GET
import retrofit2.http.Header
import retrofit2.http.POST

interface ApiService {

    @POST("api/auth/login")
    suspend fun login(
        @Body request: LoginRequest
    ): ApiResponse<AuthDataDto>

    @GET("api/asignaciones/mis-asignaciones")
    suspend fun obtenerMisAsignaciones(
        @Header("Authorization") token: String
    ): ApiResponse<List<AsignacionDto>>
}
