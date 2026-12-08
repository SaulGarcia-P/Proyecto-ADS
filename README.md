<p align="center">
  <img src="docs/images/image1.png" alt="Escudo Instituto Politécnico Nacional (IPN)" height="90" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="docs/images/image2.png" alt="Escudo Escuela Superior de Cómputo (ESCOM)" height="90" />
</p>

# FindMus — Sistema de Descubrimiento Musical

**INSTITUTO POLITÉCNICO NACIONAL · ESCOM**  
Análisis y Diseño de Sistemas · Grupo **4BV1** · Ingeniería en Inteligencia Artificial

Aplicación web de descubrimiento musical basada en un cuestionario breve (3 a 5 preguntas), motor de afinidad/novedad, reproductor embebido e historial local en el navegador.

**Equipo:** Chapina de la Rosa José Antonio · García Peñalva Saúl · López Aguilar Minerva · Pena Galvez Iokebed

---

## Documentación del Proyecto

Para mantener este `README` ligero, puedes consultar **solo la sección que necesites** desplegando cada módulo abajo, o bien abrir toda la documentación junta en una sola página:

- **📖 [Ver toda la documentación completa](docs/DOCUMENTACION_COMPLETA.md)** *(82 secciones y 20 diagramas en un solo documento)*
- **🧱 [Arquitectura del Frontend](docs/ARQUITECTURA_FRONTEND.md)** *(estructura React/Vite y componentes)*

### Contenido interactivo por módulo

<details>
<summary><strong>1. Planeación</strong> — Introducción, propuesta, objetivos, metodología, arquitectura y cronograma</summary>

> 📂 **[Abrir todo el módulo 1. Planeación](docs/01-planeacion.md)**

- [Introducción:](docs/secciones/01-planeacion/introduccion.md)
- [Propuesta:](docs/secciones/01-planeacion/propuesta.md)
- [Objetivo General:](docs/secciones/01-planeacion/objetivo-general.md)
- [Objetivos específicos:](docs/secciones/01-planeacion/objetivos-especificos.md)
- [Metodología](docs/secciones/01-planeacion/metodologia.md)
- [Arquitectura del proyecto](docs/secciones/01-planeacion/arquitectura-del-proyecto.md)
- [Diagrama de contexto](docs/secciones/01-planeacion/diagrama-de-contexto.md)
- [Cronograma](docs/secciones/01-planeacion/cronograma.md)

</details>

<details>
<summary><strong>2. Requerimientos</strong> — Historial de revisiones, visión, RF/RNF, stakeholders, actores, reglas de negocio y Product Backlog</summary>

> 📂 **[Abrir todo el módulo 2. Requerimientos](docs/02-requerimientos.md)**

- [Historial de revisiones:](docs/secciones/02-requerimientos/historial-de-revisiones.md)
- [Visión del producto:](docs/secciones/02-requerimientos/vision-del-producto.md)
- [Requerimientos de software:](docs/secciones/02-requerimientos/requerimientos-de-software.md)
  - [Requerimientos Funcionales (RF)](docs/secciones/02-requerimientos/requerimientos-de-software.md#requerimientos-funcionales-rf)
  - [Requerimientos No Funcionales (RNF)](docs/secciones/02-requerimientos/requerimientos-de-software.md#requerimientos-no-funcionales-rnf)
- [Definición de Stakeholders:](docs/secciones/02-requerimientos/definicion-de-stakeholders.md)
- [Definición de actores:](docs/secciones/02-requerimientos/definicion-de-actores.md)
- [Reglas del negocio:](docs/secciones/02-requerimientos/reglas-del-negocio.md)
- [Gestión del proyecto:](docs/secciones/02-requerimientos/gestion-del-proyecto.md)
  - [Tablero de requerimientos.](docs/secciones/02-requerimientos/gestion-del-proyecto.md#tablero-de-requerimientos)

</details>

<details>
<summary><strong>3. Modelo de Análisis</strong> — Ambiente, contexto, características, CRC, Dominio, Diccionario de datos, especificación, comportamiento, algoritmos e IU</summary>

> 📂 **[Abrir todo el módulo 3. Modelo de Análisis](docs/03-modelo-analisis.md)**

- [Modelo de ambiente](docs/secciones/03-modelo-analisis/modelo-de-ambiente.md)
  - [Elementos del ambiente](docs/secciones/03-modelo-analisis/modelo-de-ambiente.md#elementos-del-ambiente)
  - [Interfaces](docs/secciones/03-modelo-analisis/modelo-de-ambiente.md#interfaces)
  - [Restricciones ambientales](docs/secciones/03-modelo-analisis/modelo-de-ambiente.md#restricciones-ambientales)
  - [Supuestos y dependencias externas](docs/secciones/03-modelo-analisis/modelo-de-ambiente.md#supuestos-y-dependencias-externas)
  - [Trazabilidad](docs/secciones/03-modelo-analisis/modelo-de-ambiente.md#trazabilidad)
- [Modelo de contexto](docs/secciones/03-modelo-analisis/modelo-de-contexto.md)
  - [Descripción de actores y sistemas externos](docs/secciones/03-modelo-analisis/modelo-de-contexto.md#descripción-de-actores-y-sistemas-externos)
  - [Flujos principales](docs/secciones/03-modelo-analisis/modelo-de-contexto.md#flujos-principales)
- [Características de alto nivel del sistema](docs/secciones/03-modelo-analisis/caracteristicas-de-alto-nivel-del-sistema.md)
  - [Características funcionales de alto nivel](docs/secciones/03-modelo-analisis/caracteristicas-de-alto-nivel-del-sistema.md#características-funcionales-de-alto-nivel)
  - [Características no funcionales de alto nivel](docs/secciones/03-modelo-analisis/caracteristicas-de-alto-nivel-del-sistema.md#características-no-funcionales-de-alto-nivel)
  - [Trazabilidad con requerimientos](docs/secciones/03-modelo-analisis/caracteristicas-de-alto-nivel-del-sistema.md#trazabilidad-con-requerimientos)
- [Modelo CRC](docs/secciones/03-modelo-analisis/modelo-crc.md)
  - [Identificación de clases candidatas](docs/secciones/03-modelo-analisis/modelo-crc.md#identificación-de-clases-candidatas)
  - [Tarjetas CRC](docs/secciones/03-modelo-analisis/modelo-crc.md#tarjetas-crc)
  - [Relación entre clases](docs/secciones/03-modelo-analisis/modelo-crc.md#relación-entre-clases)
  - [Trazabilidad con características y requerimientos](docs/secciones/03-modelo-analisis/modelo-crc.md#trazabilidad-con-características-y-requerimientos)
- [Modelo de Dominio](docs/secciones/03-modelo-analisis/modelo-de-dominio.md)
- [Diccionario de datos](docs/secciones/03-modelo-analisis/diccionario-de-datos.md)
  - [Respuestas Quiz:](docs/secciones/03-modelo-analisis/diccionario-de-datos.md#respuestas-quiz)
  - [Perfil Semilla:](docs/secciones/03-modelo-analisis/diccionario-de-datos.md#perfil-semilla)
  - [Canción:](docs/secciones/03-modelo-analisis/diccionario-de-datos.md#canción)
  - [Playlist:](docs/secciones/03-modelo-analisis/diccionario-de-datos.md#playlist)
- [Especificación de requerimientos](docs/secciones/03-modelo-analisis/especificacion-de-requerimientos.md)
  - [Especificación detallada de requerimientos funcionales](docs/secciones/03-modelo-analisis/especificacion-de-requerimientos.md#especificación-detallada-de-requerimientos-funcionales)
  - [Especificación de requerimientos no funcionales y restricciones](docs/secciones/03-modelo-analisis/especificacion-de-requerimientos.md#especificación-de-requerimientos-no-funcionales-y-restricciones)
- [Modelo de comportamiento](docs/secciones/03-modelo-analisis/modelo-de-comportamiento.md)
- [Algoritmos](docs/secciones/03-modelo-analisis/algoritmos.md)
- [Flujo de navegación usando IU](docs/secciones/03-modelo-analisis/flujo-de-navegacion-usando-iu.md)

</details>

<details>
<summary><strong>4. Modelo de Diseño</strong> — Estilo arquitectónico, objetos, robustez, interacción, clases, componentes y despliegue</summary>

> 📂 **[Abrir todo el módulo 4. Modelo de Diseño](docs/04-modelo-diseno.md)**

- [Definición del estilo arquitectónico](docs/secciones/04-modelo-diseno/definicion-del-estilo-arquitectonico.md)
  - [Estilo arquitectónico seleccionado](docs/secciones/04-modelo-diseno/definicion-del-estilo-arquitectonico.md#estilo-arquitectónico-seleccionado)
  - [Justificación del estilo arquitectónico](docs/secciones/04-modelo-diseno/definicion-del-estilo-arquitectonico.md#justificación-del-estilo-arquitectónico)
- [Modelo de objetos](docs/secciones/04-modelo-diseno/modelo-de-objetos.md)
  - [Descripción](docs/secciones/04-modelo-diseno/modelo-de-objetos.md#descripción)
- [Modelo de Robustez](docs/secciones/04-modelo-diseno/modelo-de-robustez.md)
  - [Descripción](docs/secciones/04-modelo-diseno/modelo-de-robustez.md#descripción)
- [Modelo de interacción/dinámico](docs/secciones/04-modelo-diseno/modelo-de-interaccion-dinamico.md)
  - [Descripción](docs/secciones/04-modelo-diseno/modelo-de-interaccion-dinamico.md#descripción)
- [Clases de software](docs/secciones/04-modelo-diseno/clases-de-software.md)
  - [Descripción](docs/secciones/04-modelo-diseno/clases-de-software.md#descripción)
  - [Clases de dominio](docs/secciones/04-modelo-diseno/clases-de-software.md#clases-de-dominio)
  - [Servicios e infraestructura](docs/secciones/04-modelo-diseno/clases-de-software.md#servicios-e-infraestructura)
  - [Clases de control](docs/secciones/04-modelo-diseno/clases-de-software.md#clases-de-control)
  - [Clases de la capa de presentación](docs/secciones/04-modelo-diseno/clases-de-software.md#clases-de-la-capa-de-presentación)
  - [Catálogo de clases y trazabilidad](docs/secciones/04-modelo-diseno/clases-de-software.md#catálogo-de-clases-y-trazabilidad)
  - [Supuestos de diseño](docs/secciones/04-modelo-diseno/clases-de-software.md#supuestos-de-diseño)
- [Definición de componentes de software](docs/secciones/04-modelo-diseno/definicion-de-componentes-de-software.md)
  - [Descripción](docs/secciones/04-modelo-diseno/definicion-de-componentes-de-software.md#descripción)
  - [Vista general del sistema](docs/secciones/04-modelo-diseno/definicion-de-componentes-de-software.md#vista-general-del-sistema)
  - [Componentes del backend](docs/secciones/04-modelo-diseno/definicion-de-componentes-de-software.md#componentes-del-backend)
  - [Catálogo de componentes](docs/secciones/04-modelo-diseno/definicion-de-componentes-de-software.md#catálogo-de-componentes)
  - [Interfaz REST de la API](docs/secciones/04-modelo-diseno/definicion-de-componentes-de-software.md#interfaz-rest-de-la-api)
- [Modelo de despliegue](docs/secciones/04-modelo-diseno/modelo-de-despliegue.md)
  - [Descripción](docs/secciones/04-modelo-diseno/modelo-de-despliegue.md#descripción)
  - [Diagrama de despliegue](docs/secciones/04-modelo-diseno/modelo-de-despliegue.md#diagrama-de-despliegue)
  - [Nodos y artefactos](docs/secciones/04-modelo-diseno/modelo-de-despliegue.md#nodos-y-artefactos)
  - [Rutas de comunicación](docs/secciones/04-modelo-diseno/modelo-de-despliegue.md#rutas-de-comunicación)
  - [Ambientes de despliegue](docs/secciones/04-modelo-diseno/modelo-de-despliegue.md#ambientes-de-despliegue)
  - [Consideraciones de seguridad y calidad](docs/secciones/04-modelo-diseno/modelo-de-despliegue.md#consideraciones-de-seguridad-y-calidad)

</details>

---

## Ejecución rápida local

| Componente | Comando | Puerto / URL | Documentación |
| --- | --- | --- | --- |
| **Frontend** (`React 19 + Vite`) | `npm run dev` | `http://localhost:5173` | [ARQUITECTURA_FRONTEND.md](docs/ARQUITECTURA_FRONTEND.md) |
| **Backend** (`Node.js + Express + YouTube Data API`) | `cd backend && npm run dev` | `http://localhost:3000/api` | [Interfaz REST de la API](docs/secciones/04-modelo-diseno/definicion-de-componentes-de-software.md#interfaz-rest-de-la-api) |
| **Pruebas y Build** | `npm test` / `npm run build` | `dist/` | [package.json](package.json) |

> Variables de entorno del frontend configurables en [.env.example](.env.example) (`VITE_API_BASE_URL`, `VITE_API_MODE`).
