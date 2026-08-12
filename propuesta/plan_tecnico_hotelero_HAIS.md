# Plan Técnico Detallado – Sistema Integral Administrativo Hotelero (HAIS)

## 1. Resumen ejecutivo

Este plan técnico define la arquitectura, los componentes, la base de datos, el diseño de pantallas y el cronograma ajustado del sistema HAIS. El objetivo es entregar una solución modular, con prioridad en los módulos de recepción y contabilidad, y garantizar un despliegue escalable y mantenible.

---

## 2. Prioridades del proyecto

Prioridad inicial de los módulos:

1. Recepción
2. Contabilidad
3. Inventarios
4. RRHH
5. Contable e impuestos

Esta priorización permite iniciar la operación hotelera central y asegurar el manejo financiero básico antes de avanzar en nómina e impuestos.

---

## 3. Arquitectura del sistema

### 3.1 Visión general

HAIS será una aplicación web empresarial con arquitectura de tres capas basada en el patrón MVC (Modelo-Vista-Controlador):

- Modelo: capa de acceso a datos y lógica de negocio
- Vista: interfaz de usuario para los módulos administrativos
- Controlador: capa que procesa las solicitudes y coordina modelo y vista

### 3.2 Componentes principales

- Frontend: SPA para usuario administrativo
- API Gateway / Backend REST
- Base de datos relacional
- Autenticación y autorización basada en roles
- Servicio de documentos y reportes
- Módulos de microservicios desacoplados para cada dominio principal

### 3.3 Microservicios y Docker

Este sistema adoptará una arquitectura de microservicios en la capa de backend para que cada dominio funcional tenga su propio servicio independiente. Los microservicios permiten:

- Desarrollar y desplegar cada módulo de forma independiente
- Escalar sólo los servicios que lo requieran
- Mantener un acoplamiento bajo entre módulos
- Facilitar la evolución y el mantenimiento del sistema

Cada microservicio se encargará de un área específica como Recepción, Contabilidad, Inventarios, RRHH o Gestión de Impuestos. Estos servicios se comunicarán mediante APIs REST y, si se requiere, un bus de mensajería ligero.

Docker será la plataforma de contenedores recomendada para el despliegue de los microservicios. Con Docker:

- Cada servicio se empaqueta con sus dependencias en un contenedor aislado
- Se garantiza consistencia entre entornos de desarrollo, prueba y producción
- Se simplifica la gestión de versiones y la orquestación futura
- Se puede usar Docker Compose para un entorno local y Kubernetes en producción si es necesario

### 3.4 Diagramas arquitectónicos

#### 3.3.1 Diagrama de componentes

```mermaid
flowchart LR
    UI[Frontend SPA]
    API[API Backend REST]
    DB[Base de datos relacional]
    Auth[Servicio de Autenticación]
    Files[Servicio de Documentos / Reportes]

    UI -->|REST API| API
    API --> DB
    API --> Auth
    API --> Files
```

#### 3.3.2 Diagrama de despliegue simplificado

```mermaid
flowchart TB
    subgraph Cliente
      Browser[Browser / Usuario]
    end

    subgraph Servidor
      Web[Servidor Web / CDN]
      App[App Backend]
      DB[Base de Datos]
      Auth[Autenticación]
      Storage[Almacenamiento de Archivos]
    end

    Browser --> Web --> App
    App --> DB
    App --> Auth
    App --> Storage
```

---

## 4. Plataforma tecnológica recomendada

### 4.1 Backend

- .NET Core 8 o superior
- Java Spring Boot 3.x
- Node.js 20+ con NestJS

### 4.2 Frontend

- React 19 con TypeScript
- Angular 17
- Vue 3 con TypeScript

### 4.3 Base de datos

- PostgreSQL 16
- SQL Server 2022
- MySQL 8

### 4.4 Otras capas

- Autenticación: JWT + roles
- Almacenamiento: AWS S3 / Azure Blob / filesystem local
- Reportes: PDF dinámico, exportable a Excel

---

## 5. Diseño de la base de datos

### 5.1 Modelo de datos principal

Entidades clave:

- `Usuario`, `Rol`, `Permiso`
- `Empleado`, `Departamento`, `HistorialAsistencia`
- `Habitacion`, `Reserva`, `Huesped`, `Tarifa`
- `CuentaContable`, `Asiento`, `Transaccion`, `PeriodoFiscal`
- `Producto`, `Almacen`, `MovimientoInventario`
- `Impuesto`, `DeclaracionFiscal`, `Comprobante`

### 5.2 Relaciones críticas

- Una `Reserva` asocia `Habitacion` y `Huesped`
- Un `Asiento` asocia varias `Transaccion`
- Un `Empleado` pertenece a un `Departamento`
- Un `MovimientoInventario` referencia `Producto` y `Almacen`

---

## 6. Diseño de pantallas y experiencia

### 6.1 Principios de diseño

- Navegación clara por módulos
- Panel de control central con indicadores esenciales
- Formularios con validación en línea
- Listados con filtros y búsqueda rápida
- Minimalismo funcional para uso operacional diario

### 6.2 Módulos clave de UI

- Dashboard operativo
- Gestión de reservas y check-in/check-out
- Gestión contable y generación de asientos
- Control de inventarios por almacén
- Gestión de empleados y nómina
- Centro de impuestos y reportes fiscales

---

## 7. Seguridad y control de acceso

### 7.1 Autenticación

- Inicio de sesión con usuario y contraseña
- JWT para sesiones de API
- Política de caducidad de tokens

### 7.2 Autorización

- Roles: Admin, Recepción, Contabilidad, Inventario, RRHH
- Control de acceso por módulo y acción

### 7.3 Auditoría

- Registro de acciones clave para cambios en reservas, asientos contables, movimientos de inventario y datos de empleados

---

## 8. Cronograma ajustado por prioridades

Se propone un esquema de 5 fases con entregas incrementales.

### 8.1 Fase 1 – Recepción (6 semanas)

- Análisis de requisitos específicos de recepción
- Diseño UX de reservaciones y check-in
- Implementación backend de reservas, habitaciones y huéspedes
- Interfaz de reservaciones y panel de ocupación
- Pruebas de funcionamiento

### 8.2 Fase 2 – Contabilidad (6 semanas)

- Diseño de plan contable y estructura financiera
- Implementación de asientos, cuentas y movimientos
- Reportes de libro diario y mayor
- Cierre básico de periodo
- Validación de transacciones

### 8.3 Fase 3 – Inventarios (5 semanas)

- Diseño de catalogo de productos y almacenes
- Implementación de entradas/salidas y stock
- Reposiciones y alertas de stock mínimo
- Auditorías de inventario

### 8.4 Fase 4 – RRHH (5 semanas)

- Gestión de empleados y cargos
- Control de asistencia y nómina básica
- Reportes de personal
- Integración de usuarios y roles

### 8.5 Fase 5 – Contable e impuestos (4 semanas)

- Configuración de impuestos locales
- Cálculo automático de impuestos en facturación
- Generación de declaraciones básicas
- Reportes tributarios

### 8.6 Cronograma global

- Total estimado: 26 semanas
- Tiempo efectivo de desarrollo: 5.5 meses
- El ritmo considera entregas escalonadas y ajustes por pruebas

---

## 9. Estimación de esfuerzo y costo

### 9.1 Esfuerzo por módulo

- Recepción: 200 horas
- Contabilidad: 200 horas
- Inventarios: 200 horas
- RRHH: 200 horas
- Contable e impuestos: 200 horas

### 9.2 Totales

- Esfuerzo total: 1,000 horas
- Tarifa por hora: USD 10
- Costo estimado: **USD 10,000**

---

## 10. Entregables técnicos

- Documento de requerimientos funcionales y técnicos
- Arquitectura de solución
- Diagrama de la base de datos
- Mockups / diseños de pantalla
- API y backend implementado
- Frontend funcional para los módulos prioritarios
- Pruebas unitarias y de integración básicas
- Manual de despliegue y configuración

---

## 11. Recomendaciones adicionales

- Empezar por un MVP que cubra recepción y contabilidad
- Validar con usuarios de recepción antes de avanzar
- Planificar entregas iterativas cada 6 semanas
- Mantener una sola base de datos relacional para evitar duplicidad

---

## 12. Siguientes pasos

1. Revisar y validar el alcance de los módulos prioritarios.
2. Definir el stack definitivo (backend, frontend y base de datos).
3. Elaborar el plan de trabajo con entregas semanales.
4. Iniciar la primera fase con el módulo de recepción.

> Este plan técnico está listo para convertirse en un cronograma ejecutable y en la base para una propuesta de trabajo detallada.
