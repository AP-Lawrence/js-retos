const esDigito = (caracter) =>
  typeof caracter === "string" &&
  caracter.length === 1 &&
  caracter >= "0" &&
  caracter <= "9";

function valorCaracter(caracter, posicion) {
  if (typeof caracter !== "string" || caracter.length !== 1) {
    return null;
  }

  if (esDigito(caracter)) {
    return Number(caracter);
  }

  if (posicion === 9 && caracter.toUpperCase() === "X") {
    return 10;
  }

  return null;
}

function esIsbn10Valido(isbn) {
  if (typeof isbn !== "string" || isbn.length !== 10) {
    return false;
  }

  let suma = 0;

  for (let i = 0; i < 10; i++) {
    const valor = valorCaracter(isbn[i], i);

    if (valor === null) {
      return false;
    }

    suma += valor * (10 - i);
  }

  return suma % 11 === 0;
}


// Pruebas de esDigito
console.assert(esDigito("0") === true, 'esDigito("0") debe ser true');
console.assert(esDigito("9") === true, 'esDigito("9") debe ser true');
console.assert(esDigito("X") === false, 'esDigito("X") debe ser false');
console.assert(esDigito("10") === false, 'esDigito("10") debe ser false');

// Pruebas de valorCaracter
console.assert(valorCaracter("5", 0) === 5, 'valorCaracter("5", 0) debe ser 5');
console.assert(valorCaracter("X", 9) === 10, 'valorCaracter("X", 9) debe ser 10');
console.assert(valorCaracter("x", 9) === 10, 'valorCaracter("x", 9) debe ser 10');
console.assert(valorCaracter("X", 0) === null, 'valorCaracter("X", 0) debe ser null');
console.assert(valorCaracter("A", 4) === null, 'valorCaracter("A", 4) debe ser null');

// Pruebas de esIsbn10Valido
console.assert(esIsbn10Valido("0306406152") === true, 'ISBN "0306406152" debe ser válido');
console.assert(esIsbn10Valido("123456789X") === true, 'ISBN "123456789X" debe ser válido');
console.assert(esIsbn10Valido("0306406153") === false, 'ISBN "0306406153" debe ser inválido');
console.assert(esIsbn10Valido("12345") === false, 'ISBN "12345" debe ser inválido por longitud');
console.assert(esIsbn10Valido("X123456789") === false, 'ISBN "X123456789" debe ser inválido (X al inicio)');
console.assert(esIsbn10Valido("123456789x") === true, 'ISBN "123456789x" con x minúscula debe ser válido');
console.assert(esIsbn10Valido("03064A6152") === false, 'ISBN "03064A6152" con letra intermedia debe ser inválido');

console.log("Todas las aserciones pasaron correctamente.");
