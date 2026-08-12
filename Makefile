# Makefile para atajos de desarrollo
.PHONY: build backend-build frontend-build up down logs logs-backend logs-frontend logs-postgres clean

build: backend-build frontend-build

backend-build:
	docker build -f Dockerfile.backend -t hais-backend:local .

frontend-build:
	docker build -f frontend/Dockerfile.frontend -t hais-frontend:local frontend

up:
	docker compose up -d --build

down:
	docker compose down

logs: logs-backend logs-frontend logs-postgres

logs-backend:
	docker logs -f hais-backend

logs-frontend:
	docker logs -f hais-frontend

logs-postgres:
	docker logs -f hais-postgres

clean:
	docker compose down --volumes --remove-orphans
	docker image rm hais-backend:local hais-frontend:local || true
