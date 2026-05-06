# Modelo de datos de `modulo-2`

Este documento resume las estructuras de datos del modulo y explica por que se eligieron ciertos patrones de tipado en TypeScript.

## Entidades principales

### `Estudiante`

Representa la informacion de un estudiante.

- `id: string` (solo lectura)
- `nombre: string`
- `edad: number`
- `correo: string`
- `grado: string`
- `fechaDeAdmision: Date`

Se define como `interface` porque modela una entidad de dominio con un contrato claro y extensible.

### `Asignatura`

Representa una asignatura academica.

- `id: string` (solo lectura)
- `nombreAsignatura: string`
- `descripcion: string`

Tambien se define como `interface` por la misma razon: describir un objeto de dominio con propiedades nominales y reutilizables.

## Estado de matricula

El estado de matricula se modela como una union discriminada:

- `matriculaActiva` -> `{ estado: 'activa' }`
- `matriculaInactiva` -> `{ estado: 'inactiva' }`
- `matriculaSuspendida` -> `{ estado: 'suspendida' }`

Y luego:

- `type EstadoMatricula = matriculaActiva | matriculaInactiva | matriculaSuspendida`

Esta estructura permite que funciones como `generarReporte(estado)` hagan `switch` seguro sobre `estado.estado`, con autocompletado y chequeo exhaustivo del compilador.

## Respuesta de API generica

En `src/services/api-client.ts` se define:

- `interface RespuestaAPI<T> { codigoEstado; exito; datos; errores? }`

### Por que `interface` en `RespuestaAPI<T>`

`RespuestaAPI<T>` describe el contrato estable que deben cumplir todas las respuestas de red del modulo. Elegir `interface` facilita:

- expresar forma estructural de objetos
- mantener legibilidad en contratos
- extenderla en el futuro si hiciera falta

### Como los genericos (`<T>`) abstraen la logica

El tipo `T` permite reutilizar la misma envoltura de respuesta para distintos recursos sin duplicar tipos:

- `RespuestaAPI<Estudiante>`
- `RespuestaAPI<Asignatura>`
- `RespuestaAPI<string>`

La logica de red (`codigoEstado`, `exito`, `errores`) se mantiene comun, y solo cambia el tipo de `datos`.

Esto separa claramente:

- **metadatos de transporte** (estado HTTP/logico y errores)
- **payload de dominio** (contenido en `datos`)

## Sobre `interface` vs `type` en este modulo

Regla aplicada en este codigo:

- `interface` para modelos de objetos de dominio o contratos (`Estudiante`, `Asignatura`, `RespuestaAPI<T>`)
- `type` para composiciones y uniones de tipos (`EstadoMatricula`)

Esta combinacion mejora claridad semantica:

- `interface` comunica "forma de entidad/contrato"
- `type` comunica "combinacion o transformacion de tipos"

## Beneficios practicos del modelo actual

- Menos duplicacion de tipos para respuestas de red.
- Mejor seguridad de tipos en tiempo de compilacion.
- API mas predecible para consumidores (`obtenerRecurso<T>`).
- Escalabilidad: se pueden agregar nuevas entidades sin cambiar la infraestructura de respuesta.
