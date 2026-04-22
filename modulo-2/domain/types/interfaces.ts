interface Estudiante {
    readonly id: string;
    nombre: string;
    edad: number;
    correo: string;
    grado: string;
    fechaDeAdmision: Date;
}

interface Asignatura {
    readonly id: string;
    nombreAsignatura: string;
    descripcion: string;
}

interface matriculaActiva {estado: 'activa';}
interface matriculaInactiva {estado: 'inactiva';}
interface matriculaSuspendida {estado: 'suspendida';}
    
type EstadoMatricula = matriculaActiva | matriculaInactiva | matriculaSuspendida;

function generarReporte(estado: EstadoMatricula){
    switch(estado.estado){
        case 'activa':
            return 'La matrícula se encuentra activa';
            break;
        case 'inactiva':
            return 'La matrícula se encuentra inactiva';
            break;
        case 'suspendida':
            return 'La matrícula se encuentra suspendida';
            break;
        default:
            throw new Error('Usted no se encuentra matriculado');
    }
}