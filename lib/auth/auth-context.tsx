"use client"

// Contexto de autenticación

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"
import { authService } from "@/lib/api/services/auth.service"
import type { User, LoginCredentials } from "@/types"

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (credentials: LoginCredentials) => Promise<void>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Cargar usuario al iniciar
  useEffect(() => {
    const initAuth = async () => {
      try {
        if (authService.isAuthenticated()) {
          // Intentar obtener usuario del localStorage primero
          const storedUser = authService.getStoredUser()
          if (storedUser) {
            setUser(storedUser)
          }

          // Luego verificar con el servidor
          const response = await authService.getCurrentUser()
          if (response.success && response.data) {
            setUser(response.data)
            localStorage.setItem("user", JSON.stringify(response.data))
          }
        }
      } catch (error) {
        console.error("[v0] Error loading user:", error)
        // Si falla, limpiar autenticación
        await authService.logout()
        setUser(null)
      } finally {
        setIsLoading(false)
      }
    }

    initAuth()
  }, [])

  const login = useCallback(async (credentials: LoginCredentials) => {
    setIsLoading(true)
    try {
      const response = await authService.login(credentials)
      if (response.success && response.data) {
        setUser(response.data.user)
      }
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    setIsLoading(true)
    try {
      await authService.logout()
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const refreshUser = useCallback(async () => {
    try {
      const response = await authService.getCurrentUser()
      if (response.success && response.data) {
        setUser(response.data)
        localStorage.setItem("user", JSON.stringify(response.data))
      }
    } catch (error) {
      console.error("[v0] Error refreshing user:", error)
    }
  }, [])

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    refreshUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
