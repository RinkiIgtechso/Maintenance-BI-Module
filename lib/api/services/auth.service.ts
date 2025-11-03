// Servicio de autenticación

import { api } from "../client"
import { API_CONFIG } from "../config"
import type { User, AuthResponse, LoginCredentials, ApiResponse } from "@/types"

export const authService = {
  // Login
  async login(credentials: LoginCredentials): Promise<ApiResponse<AuthResponse>> {
    const response = await api.post<AuthResponse>(API_CONFIG.ENDPOINTS.AUTH.LOGIN, credentials)

    if (response.success && response.data) {
      // Guardar tokens en localStorage
      localStorage.setItem("access_token", response.data.access_token)
      localStorage.setItem("refresh_token", response.data.refresh_token)
      localStorage.setItem("user", JSON.stringify(response.data.user))
    }

    return response
  },

  // Logout
  async logout(): Promise<void> {
    try {
      await api.post(API_CONFIG.ENDPOINTS.AUTH.LOGOUT)
    } finally {
      // Limpiar tokens y datos del usuario
      localStorage.removeItem("access_token")
      localStorage.removeItem("refresh_token")
      localStorage.removeItem("user")
    }
  },

  // Refresh token
  async refreshToken(): Promise<ApiResponse<AuthResponse>> {
    const refreshToken = localStorage.getItem("refresh_token")

    if (!refreshToken) {
      throw new Error("No refresh token available")
    }

    const response = await api.post<AuthResponse>(API_CONFIG.ENDPOINTS.AUTH.REFRESH, {
      refresh_token: refreshToken,
    })

    if (response.success && response.data) {
      localStorage.setItem("access_token", response.data.access_token)
      localStorage.setItem("refresh_token", response.data.refresh_token)
    }

    return response
  },

  // Obtener usuario actual
  async getCurrentUser(): Promise<ApiResponse<User>> {
    return api.get<User>(API_CONFIG.ENDPOINTS.AUTH.ME)
  },

  // Verificar si el usuario está autenticado
  isAuthenticated(): boolean {
    return !!localStorage.getItem("access_token")
  },

  // Obtener usuario del localStorage
  getStoredUser(): User | null {
    const userStr = localStorage.getItem("user")
    if (userStr) {
      try {
        return JSON.parse(userStr)
      } catch {
        return null
      }
    }
    return null
  },

  // Obtener token de acceso
  getAccessToken(): string | null {
    return localStorage.getItem("access_token")
  },
}
