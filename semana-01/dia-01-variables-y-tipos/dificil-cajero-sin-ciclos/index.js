const monto = 187_000;

// const monto = 9_000;

// const monto = 0;

const monto = 1_000;

const DENOM_100 = 100_000;
const DENOM_50 = 50_000;
const DENOM_20 = 20_000;
const DENOM_10 = 10_000;
const DENOM_5 = 5_000;
const DENOM_2 = 2_000;
const DENOM_1 = 1_000;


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