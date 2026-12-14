# Reto: Convertir kilómetros a millas

## Enunciado

Dado un valor de distancia en kilómetros, convertirlo a millas utilizando el factor de conversión **1 km = 0.621371 mi**, redondeando el resultado a **2 decimales**.

### Entrada

| Parámetro | Tipo   | Descripción                        |
|-----------|--------|------------------------------------|
| `km`      | number | Distancia en kilómetros (km ≥ 0).  |

### Salida

| Parámetro | Tipo   | Descripción                                  |
|-----------|--------|----------------------------------------------|
| `millas`  | number | Distancia equivalente en millas (2 decimales). |

### Restricciones

- `km` es un número real no negativo (`km ≥ 0`).
- El resultado debe redondearse a exactamente 2 decimales.
- Factor de conversión fijo: **0.621371**.

---

## Solución explicada paso a paso

```js
function kmToMillas(km) {
  const millas = Math.round(km * 0.621371 * 100) / 100;
  return millas;
}
```

### Pasos del algoritmo

1. **Multiplicar** el valor en kilómetros por el factor de conversión (`0.621371`) para obtener el equivalente en millas con toda la precisión de punto flotante.
2. **Redondear a 2 decimales** con la técnica *multiply-round-divide*:
   - Multiplicar por `100` para desplazar los 2 decimales deseados a la parte entera.
   - Aplicar `Math.round()` para redondear al entero más cercano.
   - Dividir entre `100` para restaurar la escala original.
3. **Devolver** el resultado.

### Traza del ejemplo `km = 42.5`

| Paso | Operación                          | Valor            |
|------|------------------------------------|------------------|
| 1    | `42.5 * 0.621371`                  | `26.40826750`    |
| 2a   | `26.40826750 * 100`                | `2640.826750`    |
| 2b   | `Math.round(2640.826750)`          | `2641`           |
| 2c   | `2641 / 100`                       | `26.41`          |
| 3    | Resultado final                    | **26.41 mi**     |

---

## Tabla de pruebas

| #  | Entrada (`km`) | Resultado esperado | Resultado obtenido | ¿Pasa? |
|----|---------------:|-------------------:|-------------------:|:------:|
| 1  |          42.5  |             26.41  |             26.41  |   ✓    |
| 2  |           1.0  |              0.62  |              0.62  |   ✓    |
| 3  |           0.0  |              0.00  |              0.00  |   ✓    |
| 4* |         100.0  |             62.14  |             62.14  |   ✓    |
| 5* |           5.5  |              3.42  |              3.42  |   ✓    |

> \* Casos propios (4 y 5).

### Verificación manual de los casos propios

- **Caso 4:** `100 × 0.621371 = 62.1371` → redondeado → `62.14`
- **Caso 5:** `5.5 × 0.621371 = 3.4175405` → redondeado → `3.42`

---

## Complejidad

| Tipo     | Big O  | Justificación                                                                                           |
|----------|--------|---------------------------------------------------------------------------------------------------------|
| Temporal | **O(1)** | Se realizan exactamente 3 operaciones aritméticas (`*`, `round`, `/`) sin importar el valor de entrada. |
| Espacial | **O(1)** | Solo se usa una variable auxiliar (`millas`); no se crean estructuras de datos adicionales.              |

La conversión es una fórmula directa sin bucles ni recursión, por lo que tanto el tiempo como el espacio son constantes.

# Reto Medio: Odómetro del ciclista

## Enunciado resumido
Programa en JavaScript para un club de ciclismo de Medellín que transforma los kilómetros recorridos (`km`) y la duración total en minutos (`minutos`) de una salida en un resumen legible de una sola línea.

- **Entradas:** Dos constantes declaradas al inicio de `index.js`: `km` (número decimal `>= 0`) y `minutos` (entero `> 0`).
- **Salida:** Una cadena de texto con el formato exacto:  
  `Recorrido: <km> km (<millas> mi) | Duración: <horas> h <minutos> min | Velocidad: <velocidad> km/h`
- **Restricciones:**
  - Usar únicamente `const` y `let` (prohibido `var`).
  - No utilizar condicionales (`if`, ternarios, `switch`) ni ciclos (`for`, `while`).
  - Redondear las millas a 2 decimales con `Math.round(valor * 100) / 100` y la velocidad a 1 decimal con `Math.round(valor * 10) / 10`.
  - Calcular horas completas con `Math.floor(minutos / 60)` y minutos sobrantes con `minutos % 60`.
  - Construir la salida usando un único template literal (sin concatenación con `+`).
  - Nombrar todas las variables y constantes de forma descriptiva en `camelCase`.

---

## Análisis (fórmulas estilo PSeInt)

```text
Algoritmo OdometroCiclista
    Definir km, minutos Como Real
    Definir millasSinRedondear, millasRedondeadas Como Real
    Definir horas, minutosRestantes Como Entero
    Definir velocidadSinRedondear, velocidadRedondeada Como Real

    // 1. Conversión de kilómetros a millas (1 km = 0.621371 mi)
    millasSinRedondear <- km * 0.621371
    millasRedondeadas <- redon(millasSinRedondear * 100) / 100

    // 2. Conversión de minutos totales a horas y minutos
    horas <- trunc(minutos / 60)
    minutosRestantes <- minutos MOD 60

    // 3. Cálculo de velocidad promedio en km/h (1 decimal)
    velocidadSinRedondear <- km / (minutos / 60)
    velocidadRedondeada <- redon(velocidadSinRedondear * 10) / 10

    Escribir "Recorrido: ", km, " km (", millasRedondeadas, " mi) | Duración: ", horas, " h ", minutosRestantes, " min | Velocidad: ", velocidadRedondeada, " km/h"
FinAlgoritmo

### 3. Velocidad promedio en km/h (1 decimal)

Dada una distancia en kilómetros y una duración total en minutos, calcular la velocidad promedio en **km/h**, redondeando el resultado a **1 decimal**.

### Entrada

| Parámetro | Tipo   | Descripción                               |
|-----------|--------|-------------------------------------------|
| `km`      | number | Distancia en kilómetros (km ≥ 0).         |
| `minutos` | number | Duración total en minutos (minutos > 0).  |

### Salida

| Parámetro             | Tipo   | Descripción                                   |
|-----------------------|--------|-----------------------------------------------|
| `velocidadRedondeada` | number | Velocidad promedio en km/h (1 decimal).       |

### Restricciones

- `km` es un número real no negativo (`km ≥ 0`).
- `minutos` debe ser mayor que 0 (no se puede dividir entre 0).
- El resultado debe redondearse a 1 decimal con `Math.round(valor * 10) / 10`.

---

## Solución explicada paso a paso

```js
function calcularVelocidad(km, minutos) {
  const horasDecimales = minutos / 60;
  const velocidadSinRedondear = km / horasDecimales;
  const velocidadRedondeada = Math.round(velocidadSinRedondear * 10) / 10;
  return velocidadRedondeada;
}
```

### Pasos del algoritmo

1. **Convertir los minutos a horas** dividiendo entre `60`, porque la velocidad se pide en km/**h**.
2. **Dividir la distancia entre el tiempo** en horas: `velocidad = km / horas`.
3. **Redondear a 1 decimal** con la técnica *multiply-round-divide*:
   - Multiplicar por `10` para pasar el decimal deseado a la parte entera.
   - Aplicar `Math.round()` para redondear al entero más cercano.
   - Dividir entre `10` para volver a la escala original.
4. **Devolver** el resultado.

### Traza del ejemplo `km = 13`, `minutos = 35`

| Paso | Operación                    | Valor           |
|------|------------------------------|-----------------|
| 1    | `35 / 60`                    | `0.583333...`   |
| 2    | `13 / 0.583333...`           | `22.285714...`  |
| 3a   | `22.285714... * 10`          | `222.85714...`  |
| 3b   | `Math.round(222.85714...)`   | `223`           |
| 3c   | `223 / 10`                   | `22.3`          |
| 4    | Resultado final              | **22.3 km/h**   |

---

## Tabla de pruebas

| #  | Entrada (`km`) | Entrada (`minutos`) | Resultado esperado | Resultado obtenido | ¿Pasa? |
|----|---------------:|--------------------:|-------------------:|-------------------:|:------:|
| 1  |          42.5  |                150  |               17   |               17   |   ✓    |
| 2  |          10.0  |                 60  |               10   |               10   |   ✓    |
| 3  |           0.0  |                 30  |                0   |                0   |   ✓    |
| 4* |          25.0  |                 45  |             33.3   |             33.3   |   ✓    |
| 5* |          13.0  |                 35  |             22.3   |             22.3   |   ✓    |

> \* Casos propios (4 y 5).

### Verificación manual de los casos propios

- **Caso 4:** `45 / 60 = 0.75` → `25 / 0.75 = 33.333...` → redondeado → `33.3`
- **Caso 5:** `35 / 60 = 0.58333...` → `13 / 0.58333... = 22.2857...` → redondeado → `22.3`

---

## Complejidad

| Tipo     | Big O    | Justificación                                                                                       |
|----------|----------|-----------------------------------------------------------------------------------------------------|
| Temporal | **O(1)** | Se hacen siempre las mismas 4 operaciones (`/`, `/`, `*` y `round`, `/`), sin importar la entrada.    |
| Espacial | **O(1)** | Solo se usan variables auxiliares (`horasDecimales`, `velocidadSinRedondear`, `velocidadRedondeada`). |

El cálculo es una fórmula directa sin bucles ni recursión, por lo que tanto el tiempo como el espacio son constantes.