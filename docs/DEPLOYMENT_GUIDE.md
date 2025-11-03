# Guía de Despliegue - Reno FMS

## Requisitos Previos

- Node.js 18+ 
- Backend API funcionando
- Variables de entorno configuradas

## Configuración de Producción

### 1. Variables de Entorno

Crear archivo `.env.production`:

\`\`\`env
NEXT_PUBLIC_API_BASE_URL=https://api.renofms.com/api/v1
NEXT_PUBLIC_ENVIRONMENT=production
NEXT_PUBLIC_AUTH_ENABLED=true
NEXT_PUBLIC_DATA_REFRESH_INTERVAL=900
\`\`\`

### 2. Build de Producción

\`\`\`bash
npm run build
\`\`\`

### 3. Despliegue en Vercel

\`\`\`bash
vercel --prod
\`\`\`

O conectar el repositorio de GitHub a Vercel para despliegue automático.

### 4. Configuración del Backend

Asegurar que el backend:
- Esté accesible desde la URL configurada
- Tenga CORS configurado para el dominio del frontend
- Use HTTPS en producción
- Tenga rate limiting configurado

## Verificación Post-Despliegue

1. Verificar que la página de login carga correctamente
2. Probar autenticación con credenciales válidas
3. Verificar que los datos se cargan desde la API
4. Revisar el indicador de estado de API (debe mostrar "API Conectada")
5. Probar navegación entre módulos
6. Verificar que el asistente de voz funciona

## Monitoreo

- Vercel Analytics está habilitado por defecto
- Revisar logs en Vercel Dashboard
- Monitorear errores de API en el backend
- Configurar alertas para errores críticos

## Rollback

Si hay problemas:

\`\`\`bash
vercel rollback
\`\`\`

O revertir al deployment anterior desde Vercel Dashboard.
