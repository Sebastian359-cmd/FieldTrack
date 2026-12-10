package com.fieldtrack.mobile.data.remote.dto

data class ApiResponse<T>(
    val status: String,
    val message: String? = null,
    val data: T
)
