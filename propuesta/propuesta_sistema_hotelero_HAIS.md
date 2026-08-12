# Propuesta de Desarrollo – Sistema Integral Administrativo Hotelero (HAIS)

**Programador Responsable:** Ing. Jaider Ponce  
**Experiencia:** +16 años en desarrollo de software empresarial  

---

## 1. Objetivo del Proyecto

Desarrollar un sistema hotelero integral con módulos integrados que permitan gestionar eficientemente todas las áreas clave del hotel:

- RRHH
- Recepción
- Contabilidad
- Inventarios
- Contable e impuestos

El sistema será escalable, seguro y fácil de usar, diseñado para apoyar la operación diaria, el control financiero y el cumplimiento tributario.

---

## 2. Alcance Funcional

### 2.1 Módulo RRHH

- Gestión de empleados
- Contratos y cargos
- Control de asistencia
- Nómina básica
- Capacitación y evaluaciones
- Reportes de personal

### 2.2 Módulo Recepción

- Reservas y check-in / check-out
- Gestión de habitaciones
- Tarifas y promociones
- Control de ocupación
- Registro de huéspedes
- Facturación directa al huésped

### 2.3 Módulo Contabilidad

- Plan contable configurable
- Registro de ingresos y egresos
- Libro diario y mayor
- Cierres mensuales
- Estados financieros básicos

### 2.4 Módulo Inventarios

- Gestión de activos y consumibles
- Entradas y salidas
- Control de stock por almacén
- Reabastecimiento automático
- Auditorías de inventario

### 2.5 Módulo Contable e Impuestos

- Configuración de impuestos locales
- Cálculo automático de IVA / IGV / otros
- Declaraciones fiscales básicas
- Integración de comprobantes electrónicos
- Reportes tributarios

---

## 3. Arquitectura y Plataforma

### Plataforma recomendada

- Aplicación web empresarial con arquitectura basada en MVC (Modelo-Vista-Controlador)
- Backend: .NET Core / Java Spring Boot / Node.js
- Frontend: React / Angular / Vue
- Base de datos: SQL Server / PostgreSQL / MySQL

### Consideraciones clave

- Arquitectura MVC para separación clara de responsabilidades
- APIs REST para integración y consumo de datos
- Seguridad de acceso y roles por módulo
- Escalabilidad para crecimiento futuro
- Multiusuario y multi-sede si se requiere
- Respaldo y recuperación de datos

---

## 4. Construcción de Base de Datos

### Diseño de base de datos

- Modelo relacional normalizado
- Entidades principales:
  - `Empleados`, `Usuarios`, `Departamentos`
  - `Reservas`, `Habitaciones`, `Huéspedes`
  - `AsientosContables`, `Cuentas`, `Transacciones`
  - `Productos`, `Almacenes`, `MovimientosInventario`
  - `Impuestos`, `Declaraciones`, `Comprobantes`

### Beneficios

- Integridad referencial clara
- Consultas eficientes
- Reportes robustos
- Facilidad para futuras integraciones
- Integración con el sistema Pushdemo de control de acceso con QR

---

## 5. Diseño de Pantallas y Experiencia de Usuario

### Enfoque de UI/UX

- Interfaz limpia y profesional
- Navegación intuitiva por módulos
- Panel de control central con KPI
- Formularios claros y validaciones
- Prioridad en la usabilidad para personal operativo

### Propuesta de diseño

- Desktop-first con responsividad básica
- Dashboard con indicadores de ocupación, caja, stock y tareas
- Listados con filtros y búsqueda avanzada
- Formularios por pasos cuando aplique

---

## 6. Selección de Colores

### Paleta sugerida

- Color primario: azul oscuro / verde corporativo
- Color secundario: tonos neutros (gris, blanco)
- Accentos: naranja o turquesa para acciones y alertas
- Énfasis en contraste alto para legibilidad

### Recomendación

- Usar colores sobrios para transmitir formalidad y confianza
- Mantener estilo consistente en todas las pantallas

---

## 7. Cronograma Tentativo

### Estimación general por módulo

- Mínimo 2 meses por módulo
- Cada módulo representa un sistema funcional completo, pero todos se integran en un solo ambiente de trabajo
- Incluye análisis, diseño, desarrollo, pruebas y ajustes

### Distribución aproximada

- RRHH: 2 meses
- Recepción: 2 meses
- Contabilidad: 2 meses
- Inventarios: 2 meses
- Contable e impuestos: 2 meses

### Total aproximado

- 10 meses de desarrollo
- Se puede considerar paralelizar algunos módulos si el equipo es mayor y la arquitectura lo permite
- El cronograma final dependerá del alcance exacto, revisiones, integraciones y requisitos adicionales

---

## 8. Costos Aproximados

### Tarifa por hora

- USD 10 por hora de desarrollo

### Estimación de horas

- Si se considera un promedio de 200 horas por módulo (2 meses de trabajo a tiempo completo):
  - 5 módulos x 200 horas = 1,000 horas
- Costo estimado: 1,000 horas x 10 USD = **USD 10,000**

### Nota

- Este costo es aproximado y debe confirmarse con el alcance final
- Ajustes pueden surgir según complejidad, herramientas específicas y requerimientos de integración

---

## 9. Entregables

- Documento de requerimientos y análisis funcional
- Modelo de datos / esquema de base de datos
- Diseño de pantalla / prototipos
- Sistema completo con módulos funcionales
- Manual básico de usuario y soporte inicial
- Configuración para despliegue en servidor

---



