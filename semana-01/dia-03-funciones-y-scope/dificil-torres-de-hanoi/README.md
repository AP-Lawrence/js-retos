# Reto Difícil: Torres de Hanói con contador de movimientos

## Enunciado resumido
Programa en JavaScript que resuelve el problema clásico de las **Torres de Hanói** mediante recursión, trasladando `n` discos desde el poste `A` hasta el poste `C` usando `B` como auxiliar (sin colocar nunca un disco grande sobre uno más pequeño), y contabilizando cada movimiento con un **closure** y un **callback**.

### Entradas
| Parámetro | Tipo | Descripción |
| :--- | :--- | :--- |
| `n` | `number` | Entero con la cantidad de discos (`0 <= n <= 20`). |
| `imprimir` | `boolean` | Indica si se imprimen en consola los pasos individuales (`true` o `false`). |

### Salida
- Si `imprimir` es `true` y `n <= 10`: cada movimiento en formato `Mover disco <k> de <origen> a <destino>`.
- Si `n === 0`: `Sin movimientos`.
- Siempre al final: `Total: <cantidad>` (que coincide exactamente con `2 ** n - 1`).

### Restricciones
- **Sin arreglos:** todo se resuelve mediante llamadas recursivas, variables primitivas, callbacks y closures.
- **Sin variables globales** para llevar el conteo: el estado privado debe vivir dentro de `crearContador()`.
- Si `n > 10`, **no se imprimen los movimientos** individuales (solo el total), sin importar el valor de `imprimir`.
- Caso base explícito (`n === 0`) dentro de `hanoi`.

---

## Solución explicada paso a paso

1. **Contador con closure (`crearContador()`):** Declara una variable privada `let cuenta = 0;` dentro de su alcance local y retorna un objeto con dos métodos: `incrementar()` (suma `1` a `cuenta`) y `valor()` (devuelve el total actual). Ningún código externo puede modificar `cuenta` directamente.
2. **Función recursiva (`hanoi(n, origen, destino, auxiliar, alMover)`):**
   - **Caso base:** Si `n === 0`, retorna de inmediato sin realizar movimientos.
   - **Paso recursivo 1:** Mueve los `n - 1` discos superiores de `origen` a `auxiliar`, usando `destino` como apoyo.
   - **Movimiento actual:** Ejecuta el callback `alMover(n, origen, destino)` para registrar el movimiento del disco `n` y actualizar el contador.
   - **Paso recursivo 2:** Mueve los `n - 1` discos desde `auxiliar` hasta `destino`, usando `origen` como apoyo.
3. **Orquestación (`ejecutarHanoi(n, imprimir)`):** Valida que `n` sea un entero entre `0` y `20`, instancia un contador nuevo con `crearContador()`, define el callback `alMover` (que llama a `contador.incrementar()` y solo imprime si `imprimir && n <= 10`), ejecuta `hanoi` y verifica el resultado con `console.assert(total === 2 ** n - 1)`.

### Traza del ejemplo `n = 3` (`origen = "A"`, `destino = "C"`, `auxiliar = "B"`)

| Movimiento # | Llamada activa que ejecuta `alMover` | Acción impresa | `contador.valor()` |
| :---: | :--- | :--- | :---: |
| 1 | `hanoi(1, "A", "C", "B")` | `Mover disco 1 de A a C` | `1` |
| 2 | `hanoi(2, "A", "B", "C")` | `Mover disco 2 de A a B` | `2` |
| 3 | `hanoi(1, "C", "B", "A")` | `Mover disco 1 de C a B` | `3` |
| 4 | `hanoi(3, "A", "C", "B")` | `Mover disco 3 de A a C` | `4` |
| 5 | `hanoi(1, "B", "A", "C")` | `Mover disco 1 de B a A` | `5` |
| 6 | `hanoi(2, "B", "C", "A")` | `Mover disco 2 de B a C` | `6` |
| 7 | `hanoi(1, "A", "C", "B")` | `Mover disco 1 de A a C` | `7` |

**Verificación:** `2 ** 3 - 1 = 7` → **`Total: 7`**.

## Depuración: Call Stack con n = 3

![Captura del Call Stack en el caso base con n = 3](./call-stack-n3.png)

En el momento en que hanoi alcanza el caso base (n = 0), la pila de llamadas mantiene exactamente n + 1 = 4 marcos activos simultáneamente (n = 3 → n = 2 → n = 1 → n = 0), lo que confirma visualmente el crecimiento lineal de la memoria en la pila.

---