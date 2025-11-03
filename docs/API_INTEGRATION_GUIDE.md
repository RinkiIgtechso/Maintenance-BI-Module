# Guía de Integración API - Reno FMS

## Resumen

El frontend de Reno FMS está completamente preparado para conectarse con el backend. Esta guía explica cómo funciona la integración y qué necesita hacer el equipo de backend.

## Arquitectura

\`\`\`
Frontend (Next.js)
  ↓
API Client (Axios)
  ↓
API Services Layer
  ↓
Custom React Hooks
  ↓
Components
\`\`\`

## Configuración

### Variables de Entorno

Crear archivo `.env.local` con:

\`\`\`env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_ENVIRONMENT=development
NEXT_PUBLIC_AUTH_ENABLED=true
\`\`\`

### Modo de Operación

El sistema funciona en dos modos:

1. **Modo API**: Cuando el backend está disponible, usa la API real
2. **Modo Offline**: Cuando el backend no está disponible, usa datos mock del archivo JSON

El cambio entre modos es automático y transparente para el usuario.

## Uso en Componentes

### Ejemplo 1: Obtener Proyectos

\`\`\`tsx
import { useProjects } from "@/hooks/use-projects"

function MyComponent() {
  const { data, loading, error } = useProjects()

  if (loading) return <div>Cargando...</div>
  if (error) return <div>Error: {error.error.message}</div>

  return (
    <div>
      {data?.map(project => (
        <div key={project.expediente_id}>{project.expediente_code}</div>
      ))}
    </div>
  )
}
\`\`\`

### Ejemplo 2: Crear un Proyecto

\`\`\`tsx
import { useCreateProject } from "@/hooks/use-projects"

function CreateProjectForm() {
  const { createProject, loading, error } = useCreateProject()

  const handleSubmit = async (formData) => {
    await createProject(formData)
  }

  return <form onSubmit={handleSubmit}>...</form>
}
\`\`\`

### Ejemplo 3: Autenticación

\`\`\`tsx
import { useAuth } from "@/hooks/use-auth"

function LoginForm() {
  const { login, isLoading } = useAuth()

  const handleLogin = async () => {
    await login({ email, password })
  }

  return <button onClick={handleLogin}>Login</button>
}
\`\`\`

## Componentes Listos para API

Todos los componentes principales están preparados para usar la API:

- Dashboard principal
- Módulos BI (Mantenimiento, Costos, Proveedores)
- Reportes
- Inventario
- Calendario
- Gestión de proyectos

## Próximos Pasos para el Backend

1. Implementar los endpoints definidos en `lib/api/config.ts`
2. Seguir la estructura de respuestas definida en `types/index.ts`
3. Implementar autenticación JWT
4. Configurar CORS para permitir peticiones del frontend
5. Probar con el frontend usando la URL configurada en `.env.local`

## Soporte

Para dudas sobre la integración, revisar:
- `lib/api/` - Configuración y servicios
- `hooks/` - Hooks personalizados
- `types/index.ts` - Tipos TypeScript
- `docs/BACKEND_API_SPEC.md` - Especificación completa de la API
