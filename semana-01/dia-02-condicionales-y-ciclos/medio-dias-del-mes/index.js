const mesEntrada = "2";
const anioEntrada = "2024";

// const mesEntrada = "2";
// const anioEntrada = "1900";

// const mesEntrada = "2";
// const anioEntrada = "2000";

// const mesEntrada = "11";
// const anioEntrada = "2026";

// const mesEntrada = "13";
// const anioEntrada = "2026";

// const mesEntrada = "abc";
// const anioEntrada = "2026";

const mes = Number(mesEntrada);
const anio = Number(anioEntrada);

if (Number.isNaN(mes)) {
  console.log("Entrada inválida: el mes debe ser un número.");
} else if (!Number.isInteger(mes)) {
  console.log("Entrada inválida: el mes debe ser un número entero.");
} else if (mes < 1 || mes > 12) {
  console.log("Entrada inválida: el mes debe estar entre 1 y 12.");
} else if (Number.isNaN(anio)) {
  console.log("Entrada inválida: el año debe ser un número.");
} else if (!Number.isInteger(anio) || anio <= 0) {
  console.log("Entrada inválida: el año debe ser un entero positivo.");
} else {

  const esBisiesto = (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;
  let dias;

  switch (mes) {
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
      dias = 31;
      break;
    case 4:
    case 6:
    case 9:
    case 11:
      dias = 30;
      break;
    case 2:
      dias = esBisiesto ? 29 : 28;
      break;
    default:
      console.log("Entrada inválida: mes no reconocido.");
  }

  if (dias !== undefined) {
    console.log(dias);
  }
}