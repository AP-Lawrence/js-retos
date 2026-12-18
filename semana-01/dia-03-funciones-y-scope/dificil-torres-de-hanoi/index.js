function crearContador() {
  let cuenta = 0;

  return {
    incrementar() {
      cuenta++;
    },
    valor() {
      return cuenta;
    },
  };
}

function hanoi(n, origen, destino, auxiliar, alMover) {
  if (n === 0) {
    return;
  }

  hanoi(n - 1, origen, auxiliar, destino, alMover);

  alMover(n, origen, destino);

  hanoi(n - 1, auxiliar, destino, origen, alMover);
}

function ejecutarHanoi(n, imprimir = true) {
  if (!Number.isInteger(n) || n < 0 || n > 20) {
    console.log("Entrada inválida: n debe ser un entero entre 0 y 20.");
    return null;
  }

  const contador = crearContador();
  const debeImprimir = imprimir && n <= 10;

  if (n === 0) {
    if (debeImprimir) {
      console.log("Sin movimientos");
    }
    console.log(`Total: ${contador.valor()}`);
    return contador.valor();
  }

  const alMover = (disco, desde, hacia) => {
    contador.incrementar();
    if (debeImprimir) {
      console.log(`Mover disco ${disco} de ${desde} a ${hacia}`);
    }
  };

  hanoi(n, "A", "C", "B", alMover);

  const total = contador.valor();
  console.log(`Total: ${total}`);
  return total;
}

console.log("--- Ejemplo 1: n = 1 ---");
const total1 = ejecutarHanoi(1, true);
console.assert(total1 === 2 ** 1 - 1, "Para n = 1 el total debe ser 1");

console.log("\n--- Ejemplo 2: n = 3 ---");
const total3 = ejecutarHanoi(3, true);
console.assert(total3 === 2 ** 3 - 1, "Para n = 3 el total debe ser 7");

console.log("\n--- Ejemplo 3 (caso borde): n = 0 ---");
const total0 = ejecutarHanoi(0, true);
console.assert(total0 === 2 ** 0 - 1, "Para n = 0 el total debe ser 0");

console.log("\n--- Ejemplo 4: n = 20, imprimir = false ---");
const total20 = ejecutarHanoi(20, false);
console.assert(total20 === 2 ** 20 - 1, "Para n = 20 el total debe ser 1048575");

console.log("\n--- Caso propio 1: n = 2 ---");
const total2 = ejecutarHanoi(2, true);
console.assert(total2 === 2 ** 2 - 1, "Para n = 2 el total debe ser 3");

console.log("\n--- Caso propio 2 (límite de impresión n > 10): n = 11, imprimir = true ---");
const total11 = ejecutarHanoi(11, true);
console.assert(total11 === 2 ** 11 - 1, "Para n = 11 el total debe ser 2047");

console.log("\nTodas las verificaciones 2^n - 1 pasaron correctamente.");