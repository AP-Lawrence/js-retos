const monto = 187000;

// const monto = 9000;

// const monto = 0;

// const monto = 1000;

const DENOM_100 = 100000;
const DENOM_50 = 50000;
const DENOM_20 = 20000;
const DENOM_10 = 10000;
const DENOM_5 = 5000;
const DENOM_2 = 2000;
const DENOM_1 = 1000;

let restante = monto;
let totalPiezas = 0;

const b100 = Math.floor(restante / DENOM_100);
restante %= DENOM_100;
totalPiezas += b100;

const b50 = Math.floor(restante / DENOM_50);
restante %= DENOM_50;
totalPiezas += b50;

const b20 = Math.floor(restante / DENOM_20);
restante %= DENOM_20;
totalPiezas += b20;

const b10 = Math.floor(restante / DENOM_10);
restante %= DENOM_10;
totalPiezas += b10;