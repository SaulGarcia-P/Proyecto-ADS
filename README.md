# FindMus

Aplicación web interactiva de recomendación musical diseñada para ampliar el horizonte y la experiencia sensorial del oyente mediante un cuestionario breve (quiz) y la integración con servicios de catálogo musical.

---

## Información Académica

- **Institución:** Instituto Politécnico Nacional — Escuela Superior de Cómputo (ESCOM)
- **Programa:** Ingeniería en Inteligencia Artificial
- **Asignatura:** Análisis y Diseño de Sistemas (Grupo `4BV1`)
- **Equipo de Desarrollo:**
  - Chapina de la Rosa José Antonio
  - García Peñalva Saúl
  - López Aguilar Minerva
  - Pena Galvez Iokebed

---

## Visión del Producto

A diferencia de los algoritmos tradicionales enfocados en reforzar burbujas repetitivas, **FindMus** propone un flujo ligero y directo:
1. Responder un quiz rápido de 5 preguntas (sin requerir registro ni inicio de sesión).
2. Obtener una única canción principal recomendada combinando afinidad con el perfil musical y factor de novedad.
3. Escuchar una muestra o tema completo a través de un reproductor embebido.
4. Expandir la experiencia generando una playlist afín de al menos 5 canciones basada en la canción semilla.
5. Consultar el historial de recomendaciones y construir una playlist histórica.

---

## Arquitectura General

El sistema sigue una arquitectura cliente-servidor organizada en capas y patrón MVC:

- **Capa de presentación (Frontend):** SPA en React, JavaScript, HTML y CSS (`rama frontend`).
- **Capa de lógica de negocio (Backend):** API REST en Node.js y Express.
- **Capa de persistencia:** MongoDB + Mongoose para metadatos del historial de recomendaciones (las respuestas crudas del quiz no se persisten).
- **Servicios externos:** API de proveedor musical (Spotify Web API / Last.fm) y widget reproductor embebido.

---

## Estructura de Ramas

- `main`: Rama base del proyecto con la estructura general y documentación raíz.
- `frontend`: Desarrollo de la arquitectura e interfaz web de FindMus en React.
