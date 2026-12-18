const N = 20;

// const N = 6;

// const N = 4;

// const N = 1;

// const N = 100;
// const N = 1000;
// const N = 10000;

let parejas = "";
let cantidadParejas = 0;
let operaciones = 0;

if (!Number.isInteger(N) || N < 2) {
  console.log("Entrada inválida: N debe ser un entero mayor o igual a 2.");
} else if (N > 100000) {
  console.log("Entrada inválida: N no puede superar 100000.");
} else {
  for (let p = 2; p + 2 <= N; p++) {
    if (p > 2 && p % 2 === 0) {
      continue;
    }

    let n = p;
    let pEsPrimo = true;

    for (let d = 2; d * d <= n; d++) {
      operaciones++;
      if (n % d === 0) {
        pEsPrimo = false;
        break;
      }
    }

    if (!pEsPrimo) {
      continue;
    }

    n = p + 2;
    let parEsPrimo = true;

    for (let d = 2; d * d <= n; d++) {
      operaciones++;
      if (n % d === 0) {
        parEsPrimo = false;
        break;
      }
    }

    if (parEsPrimo) {
      if (cantidadParejas > 0) {
        parejas += " ";
      }
      parejas += `(${p}, ${p + 2})`;
      cantidadParejas++;
    }
  }

  const listado = cantidadParejas > 0 ? parejas : "Sin parejas";
  console.log(`${listado} · Parejas: ${cantidadParejas} · Operaciones: ${operaciones}`);
}