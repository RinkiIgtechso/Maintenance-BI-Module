"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, useRef } from "react"
// import { projectsService } from "@/lib/api/services"
import type { Customer } from "@/types"

interface ProjectContextType {
  selectedProject: any | null
  setSelectedProject: (project: any) => void
  allProjects: any[]
  customersData: Customer[]
  refreshData: () => Promise<void>
  lastUpdated: Date | null
  isLoading: boolean
  addProject: (project: any) => void
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined)

export function ProjectProvider({ children }: { children: React.ReactNode }) {
  const [selectedProject, setSelectedProjectState] = useState<any | null>(null)
  const [customersData, setCustomersData] = useState<Customer[]>([])
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const isInitialLoad = useRef(true)

  const loadData = async () => {
    try {
      if (isInitialLoad.current) {
        setIsLoading(true)
      }

      console.log("[v0] Loading data from JSON file")
      const response = await fetch("/data/reno_bi_projects_dataset.json")
      const jsonData = await response.json()
      const data: Customer[] = jsonData.customers

      setCustomersData(data)
      setLastUpdated(new Date())

      // If no project selected, select first one
      if (!selectedProject && data.length > 0 && data[0].expedientes.length > 0) {
        const defaultProject = {
          customer: data[0].customer_name,
          ...data[0].expedientes[0],
        }
        setSelectedProjectState(defaultProject)
        localStorage.setItem("reno-fms-selected-project", JSON.stringify(defaultProject))
      }
    } catch (error) {
      console.error("[v0] Error loading project data:", error)
    } finally {
      if (isInitialLoad.current) {
        setIsLoading(false)
        isInitialLoad.current = false
      }
    }
  }

  useEffect(() => {
    const saved = localStorage.getItem("reno-fms-selected-project")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setSelectedProjectState(parsed)
      } catch (e) {
        console.error("[v0] Error loading saved project:", e)
      }
    }
    loadData()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      loadData()
    }, 15000) // 15 seconds

    return () => clearInterval(interval)
  }, [])

  const setSelectedProject = (project: any) => {
    setSelectedProjectState(project)
    localStorage.setItem("reno-fms-selected-project", JSON.stringify(project))
  }

  const refreshData = async () => {
    await loadData()
  }

  const addProject = (project: any) => {
    // Find if customer already exists
    const customerIndex = customersData.findIndex((c) => c.customer === project.customer)

    if (customerIndex >= 0) {
      // Add to existing customer
      const updatedCustomers = [...customersData]
      updatedCustomers[customerIndex].expedientes.push(project)
      setCustomersData(updatedCustomers)
    } else {
      // Create new customer
      const newCustomer = {
        customer: project.customer,
        expedientes: [project],
      }
      setCustomersData([...customersData, newCustomer])
    }

    // Select the new project
    setSelectedProject(project)
  }

  const allProjects = customersData.flatMap((customer) =>
    customer.expedientes.map((exp: any) => ({
      customer: customer.customer_name,
      ...exp,
    })),
  )

  return (
    <ProjectContext.Provider
      value={{
        selectedProject,
        setSelectedProject,
        allProjects,
        customersData,
        refreshData,
        lastUpdated,
        isLoading,
        addProject,
      }}
    >
      {children}
    </ProjectContext.Provider>
  )
}

export function useProject() {
  const context = useContext(ProjectContext)
  if (context === undefined) {
    throw new Error("useProject must be used within a ProjectProvider")
  }
  return context
}
