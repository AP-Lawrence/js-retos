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