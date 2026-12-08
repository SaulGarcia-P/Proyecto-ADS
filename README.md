<p align="center">
  <img src="docs/images/image1.png" alt="Escudo Instituto Politécnico Nacional (IPN)" height="95" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="docs/images/image2.png" alt="Escudo Escuela Superior de Cómputo (ESCOM)" height="95" />
</p>

# FindMus — Sistema de Descubrimiento Musical

**INSTITUTO POLITÉCNICO NACIONAL · ESCOM**  
Análisis y Diseño de Sistemas · Grupo **4BV1** · Ingeniería en Inteligencia Artificial

Aplicación web de descubrimiento musical basada en un cuestionario breve (3 a 5 preguntas), motor de afinidad/novedad, reproductor embebido e historial local en el navegador.

**Equipo:** Chapina de la Rosa José Antonio · García Peñalva Saúl · López Aguilar Minerva · Pena Galvez Iokebed

---

## Estructura del Proyecto (`proy FindMus`)

```text
proy FindMus/
├── narrativaEq4_Los_ADS.docx  # Documento maestro completo (Word)
├── Requerimientos/          # Módulo 2: Requerimientos, actores, reglas y Product Backlog
├── ModAnalisis/             # Módulo 3: Ambiente, contexto, CRC, Dominio, comportamiento, algoritmos e IU
├── ModDiseño/               # Módulo 4: Estilo arquitectónico, objetos, robustez, clases, componentes y despliegue
├── Implementación/          # Código fuente React + Vite, Backend Express + MongoDB y pruebas
├── VideoEntrega/            # Carpeta reservada para el video de entrega final
└── docs/                    # Módulo 1 (Planeación) y Documentación Completa en Markdown
```

### Accesos directos por carpeta

| Entregable | Contenido | Acceso |
| --- | --- | --- |
| **Narrativa completa (Word)** | Documento base maestro con los 4 módulos | [narrativaEq4_Los_ADS.docx](narrativaEq4_Los_ADS.docx) |
| **Requerimientos** | Visión, RF/RNF, stakeholders, actores, reglas y Backlog | [Requerimientos/](Requerimientos/README.md) |
| **Modelo de Análisis** | Ambiente, contexto, CRC, Dominio, Diccionario, comportamiento y algoritmos | [ModAnalisis/](ModAnalisis/README.md) |
| **Modelo de Diseño** | Estilo arquitectónico, objetos, robustez, clases, componentes y despliegue | [ModDiseño/](ModDiseño/README.md) |
| **Implementación** | Frontend React, Backend Node/Express, pruebas unitarias y build | [Implementación/](Implementación/README.md) |
| **Video de Entrega** | Espacio reservado para video demostrativo del sistema | [VideoEntrega/](VideoEntrega/README.md) |
| **Documentación Completa (MD)** | Todas las 82 secciones y 20 diagramas en una sola vista | [docs/DOCUMENTACION_COMPLETA.md](docs/DOCUMENTACION_COMPLETA.md) |

---

## Documentación interactiva por contenido

Despliega el bloque del módulo que te interese para abrir **únicamente la sección seleccionada**, o abre la [Documentación Completa](docs/DOCUMENTACION_COMPLETA.md):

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

> 📂 **[Abrir todo el módulo 2. Requerimientos](Requerimientos/README.md)**

- [Historial de revisiones:](Requerimientos/secciones/historial-de-revisiones.md)
- [Visión del producto:](Requerimientos/secciones/vision-del-producto.md)
- [Requerimientos de software:](Requerimientos/secciones/requerimientos-de-software.md)
  - [Requerimientos Funcionales (RF)](Requerimientos/secciones/requerimientos-de-software.md#requerimientos-funcionales-rf)
  - [Requerimientos No Funcionales (RNF)](Requerimientos/secciones/requerimientos-de-software.md#requerimientos-no-funcionales-rnf)
- [Definición de Stakeholders:](Requerimientos/secciones/definicion-de-stakeholders.md)
- [Definición de actores:](Requerimientos/secciones/definicion-de-actores.md)
- [Reglas del negocio:](Requerimientos/secciones/reglas-del-negocio.md)
- [Gestión del proyecto:](Requerimientos/secciones/gestion-del-proyecto.md)
  - [Tablero de requerimientos.](Requerimientos/secciones/gestion-del-proyecto.md#tablero-de-requerimientos)

</details>

<details>
<summary><strong>3. Modelo de Análisis</strong> — Ambiente, contexto, características, CRC, Dominio, Diccionario de datos, especificación, comportamiento, algoritmos e IU</summary>

> 📂 **[Abrir todo el módulo 3. Modelo de Análisis](ModAnalisis/README.md)**

- [Modelo de ambiente](ModAnalisis/secciones/modelo-de-ambiente.md)
  - [Elementos del ambiente](ModAnalisis/secciones/modelo-de-ambiente.md#elementos-del-ambiente)
  - [Interfaces](ModAnalisis/secciones/modelo-de-ambiente.md#interfaces)
  - [Restricciones ambientales](ModAnalisis/secciones/modelo-de-ambiente.md#restricciones-ambientales)
  - [Supuestos y dependencias externas](ModAnalisis/secciones/modelo-de-ambiente.md#supuestos-y-dependencias-externas)
  - [Trazabilidad](ModAnalisis/secciones/modelo-de-ambiente.md#trazabilidad)
- [Modelo de contexto](ModAnalisis/secciones/modelo-de-contexto.md)
  - [Descripción de actores y sistemas externos](ModAnalisis/secciones/modelo-de-contexto.md#descripción-de-actores-y-sistemas-externos)
  - [Flujos principales](ModAnalisis/secciones/modelo-de-contexto.md#flujos-principales)
- [Características de alto nivel del sistema](ModAnalisis/secciones/caracteristicas-de-alto-nivel-del-sistema.md)
  - [Características funcionales de alto nivel](ModAnalisis/secciones/caracteristicas-de-alto-nivel-del-sistema.md#características-funcionales-de-alto-nivel)
  - [Características no funcionales de alto nivel](ModAnalisis/secciones/caracteristicas-de-alto-nivel-del-sistema.md#características-no-funcionales-de-alto-nivel)
  - [Trazabilidad con requerimientos](ModAnalisis/secciones/caracteristicas-de-alto-nivel-del-sistema.md#trazabilidad-con-requerimientos)
- [Modelo CRC](ModAnalisis/secciones/modelo-crc.md)
  - [Identificación de clases candidatas](ModAnalisis/secciones/modelo-crc.md#identificación-de-clases-candidatas)
  - [Tarjetas CRC](ModAnalisis/secciones/modelo-crc.md#tarjetas-crc)
  - [Relación entre clases](ModAnalisis/secciones/modelo-crc.md#relación-entre-clases)
  - [Trazabilidad con características y requerimientos](ModAnalisis/secciones/modelo-crc.md#trazabilidad-con-características-y-requerimientos)
- [Modelo de Dominio](ModAnalisis/secciones/modelo-de-dominio.md)
- [Diccionario de datos](ModAnalisis/secciones/diccionario-de-datos.md)
  - [Respuestas Quiz:](ModAnalisis/secciones/diccionario-de-datos.md#respuestas-quiz)
  - [Perfil Semilla:](ModAnalisis/secciones/diccionario-de-datos.md#perfil-semilla)
  - [Canción:](ModAnalisis/secciones/diccionario-de-datos.md#canción)
  - [Playlist:](ModAnalisis/secciones/diccionario-de-datos.md#playlist)
- [Especificación de requerimientos](ModAnalisis/secciones/especificacion-de-requerimientos.md)
  - [Especificación detallada de requerimientos funcionales](ModAnalisis/secciones/especificacion-de-requerimientos.md#especificación-detallada-de-requerimientos-funcionales)
  - [Especificación de requerimientos no funcionales y restricciones](ModAnalisis/secciones/especificacion-de-requerimientos.md#especificación-de-requerimientos-no-funcionales-y-restricciones)
- [Modelo de comportamiento](ModAnalisis/secciones/modelo-de-comportamiento.md)
- [Algoritmos](ModAnalisis/secciones/algoritmos.md)
- [Flujo de navegación usando IU](ModAnalisis/secciones/flujo-de-navegacion-usando-iu.md)

</details>

<details>
<summary><strong>4. Modelo de Diseño</strong> — Estilo arquitectónico, objetos, robustez, interacción, clases, componentes y despliegue</summary>

> 📂 **[Abrir todo el módulo 4. Modelo de Diseño](ModDiseño/README.md)**

- [Definición del estilo arquitectónico](ModDiseño/secciones/definicion-del-estilo-arquitectonico.md)
  - [Estilo arquitectónico seleccionado](ModDiseño/secciones/definicion-del-estilo-arquitectonico.md#estilo-arquitectónico-seleccionado)
  - [Justificación del estilo arquitectónico](ModDiseño/secciones/definicion-del-estilo-arquitectonico.md#justificación-del-estilo-arquitectónico)
- [Modelo de objetos](ModDiseño/secciones/modelo-de-objetos.md)
  - [Descripción](ModDiseño/secciones/modelo-de-objetos.md#descripción)
- [Modelo de Robustez](ModDiseño/secciones/modelo-de-robustez.md)
  - [Descripción](ModDiseño/secciones/modelo-de-robustez.md#descripción)
- [Modelo de interacción/dinámico](ModDiseño/secciones/modelo-de-interaccion-dinamico.md)
  - [Descripción](ModDiseño/secciones/modelo-de-interaccion-dinamico.md#descripción)
- [Clases de software](ModDiseño/secciones/clases-de-software.md)
  - [Descripción](ModDiseño/secciones/clases-de-software.md#descripción)
  - [Clases de dominio](ModDiseño/secciones/clases-de-software.md#clases-de-dominio)
  - [Servicios e infraestructura](ModDiseño/secciones/clases-de-software.md#servicios-e-infraestructura)
  - [Clases de control](ModDiseño/secciones/clases-de-software.md#clases-de-control)
  - [Clases de la capa de presentación](ModDiseño/secciones/clases-de-software.md#clases-de-la-capa-de-presentación)
  - [Catálogo de clases y trazabilidad](ModDiseño/secciones/clases-de-software.md#catálogo-de-clases-y-trazabilidad)
  - [Supuestos de diseño](ModDiseño/secciones/clases-de-software.md#supuestos-de-diseño)
- [Definición de componentes de software](ModDiseño/secciones/definicion-de-componentes-de-software.md)
  - [Descripción](ModDiseño/secciones/definicion-de-componentes-de-software.md#descripción)
  - [Vista general del sistema](ModDiseño/secciones/definicion-de-componentes-de-software.md#vista-general-del-sistema)
  - [Componentes del backend](ModDiseño/secciones/definicion-de-componentes-de-software.md#componentes-del-backend)
  - [Catálogo de componentes](ModDiseño/secciones/definicion-de-componentes-de-software.md#catálogo-de-componentes)
  - [Interfaz REST de la API](ModDiseño/secciones/definicion-de-componentes-de-software.md#interfaz-rest-de-la-api)
- [Modelo de despliegue](ModDiseño/secciones/modelo-de-despliegue.md)
  - [Descripción](ModDiseño/secciones/modelo-de-despliegue.md#descripción)
  - [Diagrama de despliegue](ModDiseño/secciones/modelo-de-despliegue.md#diagrama-de-despliegue)
  - [Nodos y artefactos](ModDiseño/secciones/modelo-de-despliegue.md#nodos-y-artefactos)
  - [Rutas de comunicación](ModDiseño/secciones/modelo-de-despliegue.md#rutas-de-comunicación)
  - [Ambientes de despliegue](ModDiseño/secciones/modelo-de-despliegue.md#ambientes-de-despliegue)
  - [Consideraciones de seguridad y calidad](ModDiseño/secciones/modelo-de-despliegue.md#consideraciones-de-seguridad-y-calidad)

</details>

---

## Ejecución rápida local (`Implementación/`)

| Componente | Comandos | Puerto / URL | Guía |
| --- | --- | --- | --- |
| **Frontend** (`React 19 + Vite`) | `cd Implementación && npm run dev` | `http://localhost:5173` | [ARQUITECTURA_FRONTEND.md](Implementación/ARQUITECTURA_FRONTEND.md) |
| **Backend** (`Node.js + Express + YouTube Data API`) | `cd Implementación/backend && npm run dev` | `http://localhost:3000/api` | [Interfaz REST de la API](ModDiseño/secciones/definicion-de-componentes-de-software.md#interfaz-rest-de-la-api) |
| **Pruebas y Build** | `cd Implementación && npm test && npm run build` | `Implementación/dist/` | [Implementación/README.md](Implementación/README.md) |
