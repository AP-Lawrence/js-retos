# Reto Difícil: Cajero sin ciclos (desglose de billetes)

## Enunciado resumido
Programa en JavaScript para un cajero automático de prueba que desglosa un monto en pesos colombianos utilizando la **menor cantidad posible de billetes y monedas**, sin emplear ciclos, arreglos ni condicionales.

Las denominaciones disponibles son billetes de **100.000, 50.000, 20.000, 10.000, 5.000, 2.000** y moneda de **1.000**.

### Entrada
| Parámetro | Tipo | Descripción |
| :--- | :--- | :--- |
| `monto` | `number` | Entero mayor o igual a `0` y múltiplo de `1.000`, declarado como `const` al inicio de `index.js`. |

### Salida
Ocho líneas en consola impresas mediante un único template literal:
- 7 líneas con la cantidad entregada por cada denominación (de mayor a menor), incluyendo las que tengan `0` unidades.
- 1 línea final con el total de piezas entregadas (`Total piezas: <totalPiezas>`).

### Restricciones
- **Sin ciclos** (`for`, `while`) **ni arreglos**: se escribe un bloque de cálculo por cada denominación.
- **Sin condicionales** (`if`, `switch`, ternarios): se imprimen todas las denominaciones aunque su cantidad sea `0`.
- Declarar cada denominación como constante usando **separador numérico** (ej. `100_000`).
- Actualizar el saldo pendiente con **asignación compuesta** (`%=`) y acumular piezas con `+=`.
- Usar únicamente `const` y `let` (prohibido `var`).

---

## Solución explicada paso a paso

1. **Declaración de entrada y constantes:** Se define `const monto` y una constante por cada una de las 7 denominaciones usando separadores numéricos (`100_000`, `50_000`, `20_000`, `10_000`, `5_000`, `2_000`, `1_000`).
2. **Variables acumuladoras:** Se inicializan `let restante = monto;` para llevar el saldo por desglosar y `let totalPiezas = 0;` para contar los billetes y monedas entregados.
3. **Desglose secuencial de mayor a menor:** Para cada denominación se repiten exactamente tres instrucciones:
   - `Math.floor(restante / DENOM)`: obtiene cuántas piezas enteras caben en el saldo actual.
   - `restante %= DENOM`: conserva únicamente el residuo para pasarlo a la siguiente denominación menor.
   - `totalPiezas += cantidad`: suma las piezas entregadas al acumulador total.
4. **Impresión en bloque:** Se interpolan los 7 contadores y `totalPiezas` dentro de un único template literal multilínea y se muestra en consola con `console.log()`.

### ¿Por qué funciona la estrategia voraz (*greedy*) con estas denominaciones?
Una estrategia voraz consiste en tomar siempre la mayor cantidad posible de la denominación más alta disponible en cada paso. En este problema **garantiza el mínimo global de piezas** porque el sistema de pesos colombianos es un **sistema canónico**: cada denominación mayor se puede expresar como una combinación exacta y eficiente de las menores sin generar desperdicio (`100.000 = 2 × 50.000`, `50.000 = 2 × 20.000 + 10.000`, `20.000 = 2 × 10.000`, `10.000 = 2 × 5.000`, `5.000 = 2 × 2.000 + 1.000`).

Por lo tanto, nunca conviene "dejar de usar" un billete más grande para intentar ahorrar piezas con billetes más pequeños. *(Por el contrario, en sistemas no canónicos —como monedas de `1`, `3` y `4` para formar `6`— el enfoque voraz fallaría al entregar `4 + 1 + 1` = 3 piezas en lugar del óptimo `3 + 3` = 2 piezas).*