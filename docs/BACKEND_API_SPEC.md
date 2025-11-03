# Especificación de API Backend - Reno FMS

## Información General

**Base URL**: `http://localhost:8000/api/v1`

**Autenticación**: Bearer Token (JWT)

**Content-Type**: `application/json`

**Formato de Respuesta Estándar**:

\`\`\`json
{
  "success": true,
  "data": { ... },
  "message": "Optional message",
  "timestamp": "2024-11-18T10:30:00Z"
}
\`\`\`

**Formato de Error Estándar**:

\`\`\`json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description",
    "details": { ... }
  },
  "timestamp": "2024-11-18T10:30:00Z"
}
\`\`\`

---

## 1. Autenticación

### POST /auth/login

Iniciar sesión y obtener tokens de acceso.

**Request Body**:
\`\`\`json
{
  "email": "usuario@ejemplo.com",
  "password": "password123"
}
\`\`\`

**Response**:
\`\`\`json
{
  "success": true,
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expires_in": 3600,
    "user": {
      "user_id": "usr_123",
      "username": "usuario",
      "email": "usuario@ejemplo.com",
      "full_name": "Usuario Ejemplo",
      "role": "Manager",
      "permissions": ["view_dashboard", "view_bi", "manage_projects"],
      "assigned_projects": ["exp_001", "exp_002"]
    }
  }
}
\`\`\`

### POST /auth/logout

Cerrar sesión y revocar tokens.

**Headers**: `Authorization: Bearer {access_token}`

**Response**:
\`\`\`json
{
  "success": true,
  "message": "Logged out successfully"
}
\`\`\`

### POST /auth/refresh

Refrescar el token de acceso.

**Request Body**:
\`\`\`json
{
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
\`\`\`

**Response**:
\`\`\`json
{
  "success": true,
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expires_in": 3600
  }
}
\`\`\`

### GET /auth/me

Obtener información del usuario actual.

**Headers**: `Authorization: Bearer {access_token}`

**Response**:
\`\`\`json
{
  "success": true,
  "data": {
    "user_id": "usr_123",
    "username": "usuario",
    "email": "usuario@ejemplo.com",
    "full_name": "Usuario Ejemplo",
    "role": "Manager",
    "permissions": ["view_dashboard", "view_bi"],
    "assigned_projects": ["exp_001"]
  }
}
\`\`\`

---

## 2. Clientes y Proyectos

### GET /customers

Obtener todos los clientes con sus expedientes.

**Response**:
\`\`\`json
{
  "success": true,
  "data": [
    {
      "customer_id": "cust_001",
      "customer_name": "TurboFin",
      "expedientes": [
        {
          "expediente_id": "exp_001",
          "expediente_code": "EXP-2024-001",
          "service_type": "Full Service",
          "region": "Norte",
          "start_date": "2024-01-01",
          "end_date": "2025-12-31",
          "status": "Activo",
          "contracts": [
            {
              "contract_code": "CONT-TF-2024-001",
              "contract_type": "Arrendamiento",
              "monthly_fee": 150000,
              "currency": "MXN"
            }
          ],
          "units": [...],
          "maintenance_data": {...},
          "cost_data": {...},
          "vendor_data": {...},
          "profitability_data": {...},
          "inventory_data": {...}
        }
      ]
    }
  ]
}
\`\`\`

### GET /customers/:id

Obtener un cliente específico.

**Response**: Similar a GET /customers pero con un solo cliente.

### POST /customers

Crear un nuevo cliente.

**Request Body**:
\`\`\`json
{
  "customer_name": "Nuevo Cliente SA",
  "contact_email": "contacto@cliente.com",
  "contact_phone": "+52 55 1234 5678"
}
\`\`\`

### GET /projects

Obtener todos los proyectos/expedientes.

**Query Parameters**:
- `customer_id` (optional): Filtrar por cliente
- `status` (optional): Filtrar por estado
- `region` (optional): Filtrar por región
- `start_date` (optional): Fecha inicio
- `end_date` (optional): Fecha fin

**Response**:
\`\`\`json
{
  "success": true,
  "data": [
    {
      "expediente_id": "exp_001",
      "expediente_code": "EXP-2024-001",
      "customer_id": "cust_001",
      "customer_name": "TurboFin",
      "service_type": "Full Service",
      "region": "Norte",
      "start_date": "2024-01-01",
      "end_date": "2025-12-31",
      "status": "Activo"
    }
  ]
}
\`\`\`

### GET /projects/:id

Obtener un proyecto específico con todos sus datos.

### POST /projects

Crear un nuevo proyecto.

**Request Body**:
\`\`\`json
{
  "customer_id": "cust_001",
  "expediente_code": "EXP-2024-005",
  "service_type": "Full Service",
  "region": "Centro",
  "start_date": "2024-06-01",
  "end_date": "2025-05-31",
  "contracts": [
    {
      "contract_code": "CONT-2024-005",
      "contract_type": "Arrendamiento",
      "monthly_fee": 200000,
      "currency": "MXN"
    }
  ]
}
\`\`\`

### PUT /projects/:id

Actualizar un proyecto existente.

### DELETE /projects/:id

Eliminar un proyecto.

---

## 3. Unidades y Flota

### GET /units

Obtener todas las unidades.

**Query Parameters**:
- `project_id` (optional)
- `status` (optional)
- `page` (optional, default: 1)
- `page_size` (optional, default: 20)

**Response**:
\`\`\`json
{
  "success": true,
  "data": [
    {
      "unit_id": "unit_001",
      "vin": "1HGBH41JXMN109186",
      "brand": "Freightliner",
      "model": "Cascadia",
      "year": 2023,
      "plate": "ABC-123-XY",
      "status": "En Servicio",
      "location": "CDMX",
      "odometer": 45000,
      "last_maintenance": "2024-10-15",
      "next_maintenance": "2024-12-15"
    }
  ],
  "pagination": {
    "page": 1,
    "page_size": 20,
    "total_items": 180,
    "total_pages": 9
  }
}
\`\`\`

### GET /units/:id

Obtener una unidad específica.

### POST /units

Crear una nueva unidad.

### PUT /units/:id

Actualizar una unidad.

### PATCH /units/:id/status

Actualizar solo el estado de una unidad.

**Request Body**:
\`\`\`json
{
  "status": "En Mantenimiento"
}
\`\`\`

---

## 4. Mantenimiento

### GET /maintenance

Obtener registros de mantenimiento.

**Query Parameters**:
- `unit_id` (optional)
- `project_id` (optional)
- `maintenance_type` (optional)
- `start_date` (optional)
- `end_date` (optional)
- `page`, `page_size`

**Response**:
\`\`\`json
{
  "success": true,
  "data": [
    {
      "record_id": "maint_001",
      "unit_id": "unit_001",
      "vin": "1HGBH41JXMN109186",
      "maintenance_type": "Preventivo",
      "service_date": "2024-10-15",
      "description": "Cambio de aceite y filtros",
      "vendor_id": "vend_001",
      "vendor_name": "Taller Mecánico Central",
      "cost": 3500,
      "status": "Completado",
      "odometer_reading": 45000
    }
  ]
}
\`\`\`

### POST /maintenance

Crear un registro de mantenimiento.

### GET /maintenance/history

Obtener historial completo de mantenimiento con filtros avanzados.

---

## 5. Incidentes

### GET /incidents

Obtener todos los incidentes.

**Response**:
\`\`\`json
{
  "success": true,
  "data": [
    {
      "incident_id": "inc_001",
      "unit_id": "unit_001",
      "vin": "1HGBH41JXMN109186",
      "incident_type": "Falla Mecánica",
      "priority": "Alta",
      "reported_date": "2024-11-01T08:30:00Z",
      "status": "En Proceso",
      "description": "Motor presenta ruido anormal",
      "assigned_to": "Juan Pérez",
      "sla_deadline": "2024-11-02T08:30:00Z",
      "sla_met": false
    }
  ]
}
\`\`\`

### POST /incidents

Crear un nuevo incidente.

### POST /incidents/:id/resolve

Resolver un incidente.

**Request Body**:
\`\`\`json
{
  "resolution": "Se reemplazó el componente defectuoso",
  "resolved_date": "2024-11-01T14:30:00Z"
}
\`\`\`

---

## 6. Costos y Finanzas

### GET /costs/summary

Obtener resumen de costos.

**Query Parameters**:
- `project_id` (optional)
- `start_date` (optional)
- `end_date` (optional)

**Response**:
\`\`\`json
{
  "success": true,
  "data": {
    "total_maintenance_cost": 1373047,
    "budget": 1500000,
    "variance": -126953,
    "variance_percentage": -8.46,
    "cost_by_category": [
      {
        "category": "Mantenimiento Preventivo",
        "amount": 685000,
        "percentage": 49.9
      }
    ],
    "cost_trend": [
      {
        "month": "2024-01",
        "actual": 120000,
        "budget": 125000,
        "forecast": 122000
      }
    ]
  }
}
\`\`\`

### GET /invoices

Obtener facturas.

**Response**:
\`\`\`json
{
  "success": true,
  "data": [
    {
      "invoice_id": "inv_001",
      "invoice_number": "FAC-2024-001",
      "vendor_id": "vend_001",
      "vendor_name": "Taller Central",
      "issue_date": "2024-10-15",
      "due_date": "2024-11-15",
      "amount": 15000,
      "status": "Pendiente"
    }
  ]
}
\`\`\`

### POST /invoices/:id/approve

Aprobar una factura.

### POST /invoices/:id/pay

Registrar pago de una factura.

---

## 7. Proveedores

### GET /vendors

Obtener todos los proveedores.

**Response**:
\`\`\`json
{
  "success": true,
  "data": [
    {
      "vendor_id": "vend_001",
      "vendor_name": "Taller Mecánico Central",
      "vendor_type": "Taller Mecánico",
      "contact_name": "Carlos López",
      "contact_email": "carlos@taller.com",
      "contact_phone": "+52 55 1234 5678",
      "rating": 4.8,
      "performance_metrics": {
        "sla_compliance": 95,
        "quality_score": 92,
        "cost_competitiveness": 88,
        "response_time_hours": 2.5
      }
    }
  ]
}
\`\`\`

### GET /vendors/:id/performance

Obtener métricas de desempeño de un proveedor.

### GET /vendors/top-performers

Obtener ranking de mejores proveedores.

---

## 8. Inventario

### GET /inventory

Obtener partes del inventario.

**Response**:
\`\`\`json
{
  "success": true,
  "data": [
    {
      "part_id": "part_001",
      "part_number": "FLT-001",
      "part_name": "Filtro de Aceite",
      "category": "Filtros",
      "quantity": 45,
      "min_stock": 20,
      "max_stock": 100,
      "unit_cost": 250,
      "total_value": 11250,
      "status": "En Stock"
    }
  ]
}
\`\`\`

### GET /inventory/low-stock

Obtener partes con stock bajo.

### GET /inventory/movements

Obtener movimientos de inventario.

---

## 9. Analítica y BI

### GET /analytics/dashboard

Obtener datos del dashboard principal.

**Query Parameters**:
- `project_id` (optional)

**Response**:
\`\`\`json
{
  "success": true,
  "data": {
    "total_units": 180,
    "in_service": 165,
    "in_maintenance": 12,
    "available": 3,
    "utilization_rate": 87.5,
    "total_maintenance_cost": 1373047,
    "active_work_orders": 12,
    "cost_per_km": 2.85
  }
}
\`\`\`

### GET /analytics/predictive

Obtener analítica predictiva.

**Response**:
\`\`\`json
{
  "success": true,
  "data": {
    "failure_predictions": [
      {
        "unit_id": "unit_045",
        "vin": "1HGBH41JXMN109186",
        "component": "Transmisión",
        "failure_probability": 0.75,
        "predicted_failure_date": "2024-12-15",
        "confidence_level": 0.85,
        "recommended_action": "Programar inspección preventiva"
      }
    ],
    "cost_forecast": [...],
    "maintenance_recommendations": [...]
  }
}
\`\`\`

---

## 10. Calendario

### GET /calendar/events

Obtener eventos del calendario.

**Query Parameters**:
- `project_id` (optional)
- `start_date` (required)
- `end_date` (required)
- `event_type` (optional)

**Response**:
\`\`\`json
{
  "success": true,
  "data": [
    {
      "event_id": "evt_001",
      "title": "Mantenimiento Preventivo - Unidad ABC-123",
      "event_type": "Mantenimiento Preventivo",
      "start_date": "2024-11-20T09:00:00Z",
      "end_date": "2024-11-20T12:00:00Z",
      "unit_id": "unit_001",
      "vin": "1HGBH41JXMN109186",
      "vendor_id": "vend_001",
      "status": "Programado",
      "priority": "Media"
    }
  ]
}
\`\`\`

### POST /calendar/events

Crear un nuevo evento.

---

## Códigos de Error Comunes

| Código | Descripción |
|--------|-------------|
| `AUTH_INVALID_CREDENTIALS` | Credenciales inválidas |
| `AUTH_TOKEN_EXPIRED` | Token expirado |
| `AUTH_UNAUTHORIZED` | No autorizado |
| `RESOURCE_NOT_FOUND` | Recurso no encontrado |
| `VALIDATION_ERROR` | Error de validación |
| `DUPLICATE_ENTRY` | Entrada duplicada |
| `SERVER_ERROR` | Error interno del servidor |

---

## Notas de Implementación

1. **Paginación**: Usar `page` y `page_size` en query params
2. **Filtros**: Todos los endpoints GET soportan filtros via query params
3. **Ordenamiento**: Usar `sort_by` y `sort_order` (asc/desc)
4. **CORS**: Configurar para permitir origen del frontend
5. **Rate Limiting**: Implementar límites por usuario/IP
6. **Logging**: Registrar todas las peticiones para auditoría
7. **Validación**: Validar todos los inputs antes de procesar
8. **Transacciones**: Usar transacciones para operaciones críticas
