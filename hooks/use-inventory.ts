"use client"

// Hooks para gestión de inventario

import { useCallback } from "react"
import { inventoryService } from "@/lib/api/services"
import { useApi } from "./use-api"
import type { InventoryPart, InventoryMovement, SearchParams } from "@/types"

export function useInventoryParts(params?: SearchParams, immediate = true) {
  return useApi(() => inventoryService.getInventoryParts(params), { immediate })
}

export function useInventoryPart(partId: string, immediate = true) {
  return useApi<InventoryPart>(() => inventoryService.getInventoryPart(partId), { immediate })
}

export function useLowStockParts(immediate = true) {
  return useApi<InventoryPart[]>(() => inventoryService.getLowStockParts(), { immediate })
}

export function useInventoryByProject(projectId: string, immediate = true) {
  return useApi<InventoryPart[]>(() => inventoryService.getInventoryByProject(projectId), { immediate })
}

export function useInventoryMovements(filters?: any, immediate = true) {
  return useApi<InventoryMovement[]>(() => inventoryService.getInventoryMovements(filters), { immediate })
}

export function useCreateInventoryPart() {
  const { execute, loading, error } = useApi<InventoryPart>(inventoryService.createInventoryPart)

  const createInventoryPart = useCallback(
    async (data: Partial<InventoryPart>) => {
      await execute(data)
    },
    [execute],
  )

  return { createInventoryPart, loading, error }
}

export function useUpdateInventoryPart() {
  const { execute, loading, error } = useApi<InventoryPart>(inventoryService.updateInventoryPart)

  const updateInventoryPart = useCallback(
    async (partId: string, data: Partial<InventoryPart>) => {
      await execute(partId, data)
    },
    [execute],
  )

  return { updateInventoryPart, loading, error }
}
