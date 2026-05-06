export function calcularMedia (array: number[]): number {
    if (array.length === 0) {
        return 0;
    }
    let suma: number = 0;
    for (const valor of array) {
        suma += valor;
    }
    return suma / array.length;
}

export function calcularMediana (array: number[]): number {
    if (array.length === 0) {
        return 0;
    }
    const arrayOrdenado = [...array].sort((a, b) => a - b);
    const indiceCentral = Math.floor(arrayOrdenado.length / 2);
    if (arrayOrdenado.length % 2 === 0) {
        return (arrayOrdenado[indiceCentral]! + arrayOrdenado[indiceCentral - 1]!) / 2;
    } else {
        return arrayOrdenado[indiceCentral]!;
    }
}

export function filtrarAtipicos(array: number[], limite: number): number[] {
    if (array.length === 0) {
        return [];
    }

    const media = calcularMedia(array);

    const varianza =
        array.reduce((acum, valor) => acum + (valor - media) ** 2, 0) / array.length;
    const desviacion = Math.sqrt(varianza);

    // Si todos los valores son iguales, no hay atípicos
    if (desviacion === 0) {
        return [];
    }

    const umbral = limite * desviacion;
    return array.filter((valor) => Math.abs(valor - media) > umbral);
}

