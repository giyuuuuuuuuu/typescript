# Arquitectura final: TypeScript estricto frente a JavaScript estandar

Este documento resume como las decisiones de tipado del Modulo 2 y del proyecto React reducen errores en runtime al mover validaciones importantes al compilador.

## Genericos

En el cliente de API, `RespuestaAPI<T>` permite reutilizar una misma estructura para diferentes entidades sin perder el tipo real del payload. En JavaScript estandar, `datos` podria contener cualquier forma y los errores aparecerian al consumir propiedades inexistentes. Con TypeScript, `RespuestaAPI<Estudiante>` y `RespuestaAPI<Asignatura>` mantienen la misma envoltura, pero cada llamada conserva el contrato exacto del recurso.

En React, `DataTable<T>` aplica el mismo principio: el componente no conoce de antemano la entidad concreta, pero sus props conectan `data: T[]` con `columns: DataColumn<T>[]`. Eso impide declarar una columna que apunte a una clave inexistente, porque `key` esta restringida a `keyof T`.

## Uniones discriminadas

`EstadoMatricula` se modela como una union discriminada por la propiedad `estado`. Cada variante describe un caso valido del dominio: `activa`, `inactiva` o `suspendida`. Esta estructura hace que `generarReporte(estado)` pueda decidir por `switch` de forma segura y expresiva.

En JavaScript, un estado mal escrito como `"suspendio"` podria llegar hasta runtime y caer en ramas no previstas. Con la union discriminada, el compilador solo acepta los literales definidos por el dominio.

## Analisis exhaustivo con `never`

El bloque `default` de `generarReporte` asigna el valor restante a una variable de tipo `never`. Si en el futuro se agrega una nueva variante a `EstadoMatricula` y no se actualiza el `switch`, TypeScript dejara de compilar. Esto convierte un olvido arquitectonico en un error temprano de compilacion.

Este patron escala mejor que un `default` que solo lanza un error. Un `throw` protege en runtime, pero no avisa durante el desarrollo cuando falta cubrir un nuevo caso del dominio.

## Tipos de utilidad

La edicion de filas en `DataTable<T>` usa `Partial<T>` para representar un borrador temporal. Durante la edicion, el usuario puede haber cambiado solo una parte de la fila; por eso no seria correcto exigir un `T` completo desde el primer cambio.

`Partial<T>` expresa esa transicion de forma precisa: el estado temporal puede contener algunas propiedades, mientras que al guardar se combina con la fila original para reconstruir una entidad completa. En JavaScript, este contrato quedaria implicito y seria mas facil guardar objetos incompletos por accidente.

## Librerias externas tipadas

La utilidad `obtenerDiferenciaEnDias(fechaInicio: Date, fechaFin: Date): number` usa `date-fns`, una libreria externa con tipos incluidos. La firma estricta evita pasar strings, numeros u objetos ambiguos como fechas y garantiza que el resultado sea numerico.

Al encapsular el calculo en una funcion utilitaria, el proyecto mantiene una frontera clara: la UI no depende de detalles internos de la libreria y el contrato de fechas queda centralizado.

## Resultado

La combinacion de genericos, uniones discriminadas, `never` y tipos de utilidad reduce errores porque:

- detecta claves de columnas invalidas antes de ejecutar la aplicacion;
- obliga a cubrir todos los estados del dominio cuando el modelo evoluciona;
- representa estados incompletos de UI sin relajar el tipo final de la entidad;
- mantiene contratos estrictos al integrar librerias externas.

Frente a una implementacion equivalente en JavaScript estandar, el proyecto desplaza una parte importante de los fallos desde runtime hacia compilacion, donde son mas baratos de encontrar y corregir.
