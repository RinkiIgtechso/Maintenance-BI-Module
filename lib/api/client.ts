// Cliente HTTP para la API de Reno FMS usando Axios

import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse, type AxiosError } from "axios"
import { API_CONFIG } from "./config"
import type { ApiResponse, ApiError } from "@/types"

// Crear instancia de Axios
const apiClient: AxiosInstance = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: API_CONFIG.DEFAULT_HEADERS,
})

// Interceptor de peticiones - agregar token de autenticación
apiClient.interceptors.request.use(
  (config) => {
    // Obtener token del localStorage
    const token = localStorage.getItem("access_token")

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // Log de peticiones en desarrollo
    if (process.env.NODE_ENV === "development") {
      console.log("[v0] API Request:", {
        method: config.method?.toUpperCase(),
        url: config.url,
        data: config.data,
      })
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// Interceptor de respuestas - manejo de errores y refresh token
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // Log de respuestas en desarrollo
    if (process.env.NODE_ENV === "development") {
      console.log("[v0] API Response:", {
        status: response.status,
        url: response.config.url,
        data: response.data,
      })
    }

    return response
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean }

    // Si el error es 401 y no hemos intentado refrescar el token
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        // Intentar refrescar el token
        const refreshToken = localStorage.getItem("refresh_token")

        if (refreshToken) {
          const response = await axios.post(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.REFRESH}`, {
            refresh_token: refreshToken,
          })

          const { access_token } = response.data
          localStorage.setItem("access_token", access_token)

          // Reintentar la petición original con el nuevo token
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${access_token}`
          }

          return apiClient(originalRequest)
        }
      } catch (refreshError) {
        // Si falla el refresh, limpiar tokens y redirigir al login
        localStorage.removeItem("access_token")
        localStorage.removeItem("refresh_token")
        window.location.href = "/login"
        return Promise.reject(refreshError)
      }
    }

    // Log de errores en desarrollo
    if (process.env.NODE_ENV === "development") {
      console.error("[v0] API Error:", {
        status: error.response?.status,
        url: error.config?.url,
        message: error.message,
        data: error.response?.data,
      })
    }

    return Promise.reject(error)
  },
)

// Clase wrapper para el cliente API
class ApiClient {
  // GET request
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await apiClient.get<ApiResponse<T>>(url, config)
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }

  // POST request
  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await apiClient.post<ApiResponse<T>>(url, data, config)
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }

  // PUT request
  async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await apiClient.put<ApiResponse<T>>(url, data, config)
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }

  // PATCH request
  async patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await apiClient.patch<ApiResponse<T>>(url, data, config)
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }

  // DELETE request
  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await apiClient.delete<ApiResponse<T>>(url, config)
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }

  // Manejo de errores
  private handleError(error: any): ApiError {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<ApiError>

      if (axiosError.response?.data) {
        return axiosError.response.data
      }

      return {
        success: false,
        error: {
          code: axiosError.code || "UNKNOWN_ERROR",
          message: axiosError.message || "An unknown error occurred",
          details: axiosError.response?.data,
        },
        timestamp: new Date().toISOString(),
      }
    }

    return {
      success: false,
      error: {
        code: "UNKNOWN_ERROR",
        message: error.message || "An unknown error occurred",
      },
      timestamp: new Date().toISOString(),
    }
  }
}

// Exportar instancia única del cliente
export const api = new ApiClient()
export default apiClient
