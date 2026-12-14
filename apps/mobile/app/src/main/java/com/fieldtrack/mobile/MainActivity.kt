
package com.fieldtrack.mobile

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.lifecycle.ViewModelProvider
import com.fieldtrack.mobile.data.local.preferences.SessionManager
import com.fieldtrack.mobile.data.remote.RetrofitClient
import com.fieldtrack.mobile.data.repository.AuthRepository
import com.fieldtrack.mobile.ui.screens.login.LoginScreen
import com.fieldtrack.mobile.ui.screens.login.LoginViewModel
import com.fieldtrack.mobile.ui.screens.login.LoginViewModelFactory
import com.fieldtrack.mobile.ui.theme.FieldtrackTheme

class MainActivity : ComponentActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        val sessionManager = SessionManager(applicationContext)

        val authRepository = AuthRepository(
            apiService = RetrofitClient.apiService,
            sessionManager = sessionManager
        )

        val viewModel = ViewModelProvider(
            this,
            LoginViewModelFactory(authRepository)
        )[LoginViewModel::class.java]

        setContent {
            FieldtrackTheme {
                LoginScreen(viewModel = viewModel)
            }
        }
    }
}