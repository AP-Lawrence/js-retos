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