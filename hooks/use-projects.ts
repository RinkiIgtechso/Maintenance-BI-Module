"use client"

// Hooks para gestión de proyectos y clientes

import { useCallback } from "react"
import { projectsService } from "@/lib/api/services"
import { useApi } from "./use-api"
import type { Customer, Expediente, FilterParams } from "@/types"

export function useCustomers(immediate = true) {
  return useApi<Customer[]>(() => projectsService.getCustomers(), { immediate })
}

export function useCustomer(customerId: string, immediate = true) {
  return useApi<Customer>(() => projectsService.getCustomer(customerId), { immediate })
}

export function useProjects(filters?: FilterParams, immediate = true) {
  return useApi<Expediente[]>(() => projectsService.getProjects(filters), { immediate })
}

export function useProject(projectId: string, immediate = true) {
  return useApi<Expediente>(() => projectsService.getProject(projectId), { immediate })
}

export function useProjectsByCustomer(customerId: string, immediate = true) {
  return useApi<Expediente[]>(() => projectsService.getProjectsByCustomer(customerId), { immediate })
}

export function useCreateProject() {
  const { execute, loading, error } = useApi<Expediente>(projectsService.createProject)

  const createProject = useCallback(
    async (data: Partial<Expediente>) => {
      await execute(data)
    },
    [execute],
  )

  return { createProject, loading, error }
}

export function useUpdateProject() {
  const { execute, loading, error } = useApi<Expediente>(projectsService.updateProject)

  const updateProject = useCallback(
    async (projectId: string, data: Partial<Expediente>) => {
      await execute(projectId, data)
    },
    [execute],
  )

  return { updateProject, loading, error }
}

export function useDeleteProject() {
  const { execute, loading, error } = useApi<void>(projectsService.deleteProject)

  const deleteProject = useCallback(
    async (projectId: string) => {
      await execute(projectId)
    },
    [execute],
  )

  return { deleteProject, loading, error }
}
