// =====================================
// Funcion para descifrar nombres de archivos
// =====================================

function decodeFilename(filename) {

    // Separamos el nombre del archivo usando el punto.
    const partes = filename.split(".");

    // Guardamos la parte que contiene el nombre real y su extension.
    // El primer elemento es el numero y el ultimo es la extension extra.
    const nombreArchivo = partes.slice(1, partes.length - 1);

    // Unimos las partes para recuperar el nombre completo.
    const resultado = nombreArchivo.join(".");

    // Regresamos el nombre del archivo ya descifrado.
    return resultado;
}

// Pruebas
console.log(decodeFilename("2023122512345678_gameAssets.png.tmp"));
console.log(decodeFilename("42_user-data.json.backup"));
console.log(decodeFilename("987654321_level-1-config.csv.old"));