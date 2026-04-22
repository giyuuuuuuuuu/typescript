export interface RespuestaAPI<T> {
  codigoEstado: number;
  exito: boolean;
  datos: T;
  errores?: string[];
}

const baseDeDatosSimulada: Record<string, unknown> = {
  "/estudiantes/1": {
    id: "EST-001",
    nombre: "Ana Torres",
    edad: 20,
    correo: "ana.torres@universidad.edu",
    grado: "Ingenieria de Software",
  },
  "/asignaturas/1": {
    id: "MAT-101",
    nombreAsignatura: "Matematicas Discretas",
    descripcion: "Fundamentos de logica y estructuras matematicas",
  },
  "/saludo": "Hola desde la API simulada",
};

function construirRespuesta<T>(
  codigoEstado: number,
  exito: boolean,
  datos: T,
  errores?: string[]
): RespuestaAPI<T> {
  return { codigoEstado, exito, datos, errores };
}

function esRespuestaAPI<T>(valor: unknown): valor is RespuestaAPI<T> {
  if (typeof valor !== "object" || valor === null) {
    return false;
  }

  const candidato = valor as Partial<RespuestaAPI<T>>;

  return (
    typeof candidato.codigoEstado === "number" &&
    typeof candidato.exito === "boolean" &&
    (candidato.errores === undefined ||
      (Array.isArray(candidato.errores) &&
        candidato.errores.every((error) => typeof error === "string"))) &&
    ("datos" in candidato)
  );
}

export function obtenerRecurso<T>(endpoint: string): Promise<RespuestaAPI<T>> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const recurso = baseDeDatosSimulada[endpoint];
      const existeRecurso = recurso !== undefined;

      const respuesta = existeRecurso
        ? construirRespuesta<T>(
            200,
            true,
            recurso as T
          )
        : construirRespuesta<T>(
            404,
            false,
            {} as T,
            ["No se encontro informacion para ese endpoint"]
          );

      if (!esRespuestaAPI<T>(respuesta)) {
        reject(new Error("La respuesta no cumple con la estructura RespuestaAPI<T>"));
        return;
      }

      resolve(respuesta);
    }, 600);
  });
}
