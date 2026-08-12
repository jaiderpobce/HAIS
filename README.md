HAIS — Entorno de desarrollo Docker

Resumen
- Microservicio backend: Spring Boot (puerto 8080)
- Frontend: React + Vite (puerto 5173)
- Base de datos: PostgreSQL
- Red Docker: `hais-net`
- Volúmenes persistentes: backend logs, frontend uploads, Postgres data

Comandos rápidos
- Levantar la pila (usa las imágenes locales si existen):

```bash
cd /home/jaiderponce/Documentos/proyectos/HAIS
docker compose up -d
```

- Parar y eliminar los contenedores creados por Compose:

```bash
docker compose down
```

- Reconstruir imágenes manualmente (si editas backend o frontend):

```bash
# Backend
docker build -f Dockerfile.backend -t hais-backend:local .
# Frontend
docker build -f frontend/Dockerfile.frontend -t hais-frontend:local frontend
```

- Logs:

```bash
docker logs -f hais-backend
docker logs -f hais-frontend
docker logs -f hais-postgres
```

Desarrollo local
- Backend (Java/Maven):

```bash
# Ejecutar desde la carpeta backend
cd backend
mvn spring-boot:run
```

- Frontend (Vite):

```bash
# Ejecutar desde la carpeta frontend
cd frontend
npm install
npm run dev
# El front en modo dev escucha por defecto en http://localhost:5173
```

Persistencia y rutas de interés
- Volúmenes declarados en `docker-compose.yml`:
  - `postgres-data` → datos de PostgreSQL
  - `backend-logs` → logs de la aplicación backend (montado en `/var/log/hais-backend` dentro del contenedor)
  - `frontend-uploads` → carpeta `/app/uploads` para ficheros subidos por el frontend
  - `frontend-node-modules` → evita reconstruir node_modules en la imagen durante desarrollos locales

- Directorios host creados por este entorno:
  - `backend/logs/` → sincronizado con `backend` (logs)
  - `frontend/uploads/` → para archivos subidos desde la UI

Variables importantes
- JWT secret: configurar `JWT_SECRET` (actualmente `change-me-in-production`) en entorno/Compose.
- Base URL del API para el frontend: `VITE_API_BASE_URL` (en Compose está `http://localhost:8080/api`).

Reset y limpieza
- Para resetear la base de datos (elimina volumen):

```bash
docker compose down
docker volume rm hais_postgres-data
docker compose up -d
```

Notas y recomendaciones
- Cambia   `jwt.secret` en `backend/src/main/resources/application.yml` o via `JWT_SECRET` en el  Compose antes de usar este entorno fuera de desarrollo.
- Para desarrollo iterativo del backend es más rápido usar `mvn spring-boot:run` localmente y mantener Compose sólo para Postgres y frontend si lo prefieres.
- Si necesitas que Compose gestione la red `hais-net`, elimina el contenedor postgres creado manualmente y deja que Compose lo cree (ya está configurado para usar la red interna en `docker-compose.yml`).
Persistencia en carpetas del host
- Se usan bind-mounts para que los archivos y logs sean visibles y persistentes en el host:
  - `./backend/logs` ← logs de la app backend (montado en `/var/log/hais-backend`)
  - `./backend/uploads` ← uploads manejados por el backend
  - `./frontend/uploads` ← uploads desde la UI (montado en `/app/uploads`)
  - `./frontend/node_modules` ← cache local de `node_modules` para desarrollo

Makefile con atajos (opcional)
He añadido un `Makefile` con atajos útiles para desarrollo: `make build`, `make up`, `make down`, `make logs`.

Si quieres que personalize los atajos (por ejemplo, build separado para backend/frontend o targets para pruebas), dime qué prefieres y actualizo el `Makefile`.
