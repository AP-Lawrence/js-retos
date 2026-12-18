# Reto Difícil: Primos gemelos hasta N

## Enunciado resumido
Programa en JavaScript para un laboratorio de matemáticas que encuentra todas las parejas de **primos gemelos** `(p, p + 2)` hasta un límite `N` (donde `p + 2 <= N`), utilizando ciclos anidados optimizados hasta la raíz cuadrada y contabilizando las divisiones realizadas en la variable `operaciones`.

### Entrada
| Parámetro | Tipo | Descripción |
| :--- | :--- | :--- |
| `N` | `number` | Entero límite del recorrido (`2 <= N <= 100000`), declarado como `const` al inicio de `index.js`. |

### Salida
- Si `N` es válido y existen parejas: las parejas en formato `(3, 5) (5, 7) ...`, seguidas de la cantidad de parejas y el total de operaciones (`· Parejas: <cantidad> · Operaciones: <operaciones>`).
- Si `N` es válido y no hay parejas: `Sin parejas · Parejas: 0 · Operaciones: <operaciones>`.
- Si `N` es inválido: `Entrada inválida: <motivo>`.

### Restricciones
- **Sin funciones ni arreglos:** toda la lógica se resuelve con ciclos y variables primitivas.
- Límite máximo: `N <= 100000`.
- Probar divisores únicamente hasta la raíz cuadrada (`d * d <= n`), equivalente a `d <= Math.sqrt(n)`.
- Usar `break` para detener la búsqueda de divisores en cuanto se encuentra uno, y `continue` para saltar pares mayores que `2` y candidatos compuestos.
- Acumular las parejas en un `string` con `+=`.
- Usar únicamente `const` y `let` (sin `var`) y comparaciones estrictas (`===`, `!==`).

---

## Solución explicada paso a paso

1. **Validación de entrada:** Se verifica con `Number.isInteger(N)` que `N` sea un entero `>= 2` y `<= 100000`. Si no cumple, se imprime el mensaje de error y termina la ejecución.
2. **Inicialización de acumuladores:** Se declaran `parejas = ""`, `cantidadParejas = 0` y `operaciones = 0`.
3. **Ciclo externo (`for` de `p = 2` mientras `p + 2 <= N`):**
   - Si `p > 2` y `p % 2 === 0`, se usa `continue` para saltar todos los números pares mayores que `2` (ninguno puede ser primo).
4. **Prueba de primalidad de `p`:**
   - Se asigna `n = p` y `pEsPrimo = true`.
   - Un ciclo `for` interno prueba divisores `d` desde `2` mientras `d * d <= n`. En cada iteración se incrementa `operaciones++`. Si `n % d === 0`, se marca `pEsPrimo = false` y se corta de inmediato con `break`.
   - Si `p` no es primo, se usa `continue` para pasar al siguiente candidato sin evaluar `p + 2`.
5. **Prueba de primalidad de `p + 2`:**
   - Se asigna `n = p + 2` y `parEsPrimo = true`, repitiendo el ciclo interno con `d * d <= n`, `operaciones++` y `break`.
   - Si ambos son primos, se concatena `(${p},${p + 2})` en `parejas` con `+=` y se incrementa `cantidadParejas`.
6. **Salida final:** Si `cantidadParejas > 0` se imprime `parejas`; de lo contrario, `Sin parejas`, siempre acompañado del conteo de parejas y operaciones.

### Traza del ejemplo `N = 6`

| `p` | Filtro par (`continue`) | Prueba de `n = p` | Prueba de `n = p + 2` | `parejas` | `cantidadParejas` | `operaciones` |
| :---: | :--- | :--- | :--- | :--- | :---: | :---: |
| `2` | No salta | `n = 2`: `2*2 <= 2` falso → primo (`0` ops) | `n = 4`: `d = 2`, `4 % 2 === 0` → `break` (`1` op) | `""` | `0` | `1` |
| `3` | No salta | `n = 3`: `2*2 <= 3` falso → primo (`0` ops) | `n = 5`: `d = 2`, `5 % 2 !== 0` → primo (`1` op) | `"(3, 5)"` | `1` | `2` |
| `4` | Salta (`continue`) | — | — | `"(3, 5)"` | `1` | `2` |
| `5` | `5 + 2 <= 6` falso (fin) | — | — | `"(3, 5)"` | `1` | `2` |

**Salida producida:** `(3, 5) · Parejas: 1 · Operaciones: 2`

---

## Tabla de pruebas

| # | Entrada (`N`) | Resultado esperado | Resultado obtenido | ¿Pasa? |
| :---: | :---: | :--- | :--- | :---: |
| 1 | `20` | `(3, 5) (5, 7) (11, 13) (17, 19) · Parejas: 4 · Operaciones: 25` | `(3, 5) (5, 7) (11, 13) (17, 19) · Parejas: 4 · Operaciones: 25` | ✓ |
| 2 | `6` | `(3, 5) · Parejas: 1 · Operaciones: 2` | `(3, 5) · Parejas: 1 · Operaciones: 2` | ✓ |
| 3 | `4` | `Sin parejas · Parejas: 0 · Operaciones: 1` | `Sin parejas · Parejas: 0 · Operaciones: 1` | ✓ |
| 4 | `1` | `Entrada inválida: N debe ser un entero mayor o igual a 2.` | `Entrada inválida: N debe ser un entero mayor o igual a 2.` | ✓ |
| 5* | `31` | `(3, 5) (5, 7) (11, 13) (17, 19) (29, 31) · Parejas: 5 · Operaciones: 53` | `(3, 5) (5, 7) (11, 13) (17, 19) (29, 31) · Parejas: 5 · Operaciones: 53` | ✓ |
| 6* | `100001` | `Entrada inválida: N no puede superar 100000.` | `Entrada inválida: N no puede superar 100000.` | ✓ |

> \* Casos propios (5 verifica el límite exacto con `(29, 31)` y 6 verifica el tope máximo `N <= 100000`).

---

## Medición de operaciones

| `N` | Parejas encontradas | `operaciones` (divisiones `%`) |
| ---: | ---: | ---: |
| `100` | `8` | `[anotar resultado de consola]` |
| `1000` | `35` | `[anotar resultado de consola]` |
| `10000` | `205` | `[anotar resultado de consola]` |

Al multiplicar `N` por `10`, las operaciones crecen aproximadamente por un factor de `10 × √10 ≈ 31.6` (en la práctica algo menos por el `break` temprano en números compuestos y la densidad decreciente de primos), confirmando un comportamiento mucho más eficiente que `O(N²)`.

---

## Depuración (Breakpoint y panel Watch)

![Captura del breakpoint con n, d y operaciones en Watch](./debug-watch.png)

---

## Complejidad

| Tipo | Big O | Justificación |
| :--- | :---: | :--- |
| **Temporal** | **O(N · √N)** | El ciclo externo recorre a lo sumo `N / 2` candidatos impares (`O(N)`). Para cada candidato, el ciclo interno prueba divisores `d` hasta `√n` (`d * d <= n`), lo que toma como máximo `O(√N)` iteraciones. El uso de `continue` y `break` reduce las constantes en números compuestos, pero en el peor caso (primos grandes) el costo total es `O(N · √N)`. |
| **Espacial** | **O(1)** auxiliar *(u `O(K)` por el string de salida)* | Los cálculos solo utilizan un número fijo de variables primitivas (`p`, `n`, `d`, `pEsPrimo`, `parEsPrimo`, `cantidadParejas`, `operaciones`). Si se considera el texto acumulado en `parejas`, el espacio crece proporcionalmente a la cantidad de parejas encontradas (`K`), sin arreglos auxiliares. |