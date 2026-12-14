const km = 42.5;
const minutos = 125;

// const km = 10;
// const minutos = 60;

// const km = 0;
// const minutos = 45;

// Constante de conversión
const factorConversionMillas = 0.621371;

// Convertir kilómetros a millas (redondeado a 2 decimales)
const millasRedondeadas = Math.round(km * factorConversionMillas * 100) / 100;

// Convertir minutos totales a horas y minutos restantes
const horas = Math.floor(minutos / 60);
const minutosRestantes = minutos % 60;

// Calcular velocidad promedio en km/h (redondeado a 1 decimal)
const horasDecimales = minutos / 60;
const velocidadRedondeada = Math.round((km / horasDecimales) * 10) / 10;


const resumen = `Recorrido: ${km} km (${millasRedondeadas} mi) | Duración: ${horas} h ${minutosRestantes} min | Velocidad promedio: ${velocidadRedondeada} km/h`;
console.log(resumen);