"use client"

import type React from "react"

// Componente para proteger rutas que requieren autenticación

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth/auth-context"
import type { Permission } from "@/types"

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredPermissions?: Permission[]
  fallback?: React.ReactNode
}

export function ProtectedRoute({ children, requiredPermissions, fallback }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, isLoading, router])

  if (isLoading) {
    return (
      fallback || (
        <div className="flex h-screen items-center justify-center">
          <div className="text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
            <p className="mt-4 text-muted-foreground">Cargando...</p>
          </div>
        </div>
      )
    )
  }

  if (!isAuthenticated) {
    return null
  }

  // Verificar permisos si se especificaron
  if (requiredPermissions && requiredPermissions.length > 0) {
    const hasPermission = requiredPermissions.every((permission) => user?.permissions.includes(permission))

    if (!hasPermission) {
      return (
        <div className="flex h-screen items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold">Acceso Denegado</h2>
            <p className="mt-2 text-muted-foreground">No tienes permisos para acceder a esta página.</p>
          </div>
        </div>
      )
    }
  }

  return <>{children}</>
}
