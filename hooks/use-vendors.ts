"use client"

// Hooks para gestión de proveedores

import { useCallback } from "react"
import { vendorsService } from "@/lib/api/services"
import { useApi } from "./use-api"
import type { Vendor, VendorPerformance, SearchParams } from "@/types"

export function useVendors(params?: SearchParams, immediate = true) {
  return useApi(() => vendorsService.getVendors(params), { immediate })
}

export function useVendor(vendorId: string, immediate = true) {
  return useApi<Vendor>(() => vendorsService.getVendor(vendorId), { immediate })
}

export function useVendorPerformance(vendorId: string, immediate = true) {
  return useApi<VendorPerformance>(() => vendorsService.getVendorPerformance(vendorId), { immediate })
}

export function useTopPerformers(limit?: number, immediate = true) {
  return useApi<VendorPerformance[]>(() => vendorsService.getTopPerformers(limit), { immediate })
}

export function useCreateVendor() {
  const { execute, loading, error } = useApi<Vendor>(vendorsService.createVendor)

  const createVendor = useCallback(
    async (data: Partial<Vendor>) => {
      await execute(data)
    },
    [execute],
  )

  return { createVendor, loading, error }
}

export function useUpdateVendor() {
  const { execute, loading, error } = useApi<Vendor>(vendorsService.updateVendor)

  const updateVendor = useCallback(
    async (vendorId: string, data: Partial<Vendor>) => {
      await execute(vendorId, data)
    },
    [execute],
  )

  return { updateVendor, loading, error }
}
