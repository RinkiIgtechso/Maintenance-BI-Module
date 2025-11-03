"use client"

// Hook genérico para llamadas a la API con manejo de estados

import { useState, useEffect, useCallback } from "react"
import type { ApiResponse, ApiError } from "@/types"

interface UseApiOptions<T> {
  onSuccess?: (data: T) => void
  onError?: (error: ApiError) => void
  immediate?: boolean
}

interface UseApiReturn<T> {
  data: T | null
  loading: boolean
  error: ApiError | null
  execute: (...args: any[]) => Promise<void>
  reset: () => void
}

export function useApi<T>(
  apiFunction: (...args: any[]) => Promise<ApiResponse<T>>,
  options: UseApiOptions<T> = {},
): UseApiReturn<T> {
  const { onSuccess, onError, immediate = false } = options

  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(immediate)
  const [error, setError] = useState<ApiError | null>(null)

  const execute = useCallback(
    async (...args: any[]) => {
      try {
        setLoading(true)
        setError(null)

        const response = await apiFunction(...args)

        if (response.success) {
          setData(response.data)
          onSuccess?.(response.data)
        }
      } catch (err: any) {
        const apiError = err as ApiError
        setError(apiError)
        onError?.(apiError)
      } finally {
        setLoading(false)
      }
    },
    [apiFunction, onSuccess, onError],
  )

  const reset = useCallback(() => {
    setData(null)
    setError(null)
    setLoading(false)
  }, [])

  useEffect(() => {
    if (immediate) {
      execute()
    }
  }, [immediate, execute])

  return { data, loading, error, execute, reset }
}
