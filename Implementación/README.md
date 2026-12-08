> [🏠 Inicio (README)](../README.md) · [🧱 Arquitectura del Frontend](ARQUITECTURA_FRONTEND.md) · [📂 Interfaz REST](../ModDiseño/secciones/definicion-de-componentes-de-software.md#interfaz-rest-de-la-api)

# Implementación — FindMus

Esta carpeta contiene el código fuente completo del sistema **FindMus** (capa de presentación en React + Vite y API REST en Node.js + Express + MongoDB).

## Estructura interna

```text
Implementación/
├── src/                        # Aplicación React 19 (quiz, perfil semilla, reproductor embed e historial)
├── tests/                      # Pruebas unitarias de reglas de negocio y dominio (node --test)
├── backend/                    # API REST en Node.js / Express + servicios externos + MongoDB
├── index.html                  # Punto de entrada HTML de Vite
├── package.json                # Dependencias y scripts del frontend
├── vite.config.js              # Configuración Vite y proxy /api -> localhost:3000
├── .env.example                # Variables de entorno recomendadas para el frontend
└── ARQUITECTURA_FRONTEND.md    # Detalle arquitectónico de la capa de presentación
```

## Ejecución local

### 1. Backend (`http://localhost:3000/api`)

```bash
cd Implementación/backend
npm install
npm run dev
```

### 2. Frontend (`http://localhost:5173`)

```bash
cd Implementación
npm install
npm run dev
```

### 3. Pruebas unitarias y compilación de producción

```bash
cd Implementación
npm test
npm run build
```

> Consulta las variables de entorno del cliente en [.env.example](.env.example) (`VITE_API_BASE_URL` y `VITE_API_MODE`).
