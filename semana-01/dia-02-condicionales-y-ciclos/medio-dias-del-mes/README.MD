# Reto Medio: Calendario — ¿cuántos días tiene el mes?

## Enunciado resumido
Programa en JavaScript para una app de reservas que calcula cuántos días tiene un mes determinado de un año dado, aplicando la regla exacta de años bisiestos y validando que las entradas sean correctas.

### Entradas
| Parámetro | Tipo inicial | Tipo convertido | Descripción |
| :--- | :--- | :--- | :--- |
| `mesEntrada` | `string` | `number` (`mes`) | Número del mes, entero entre `1` y `12`. |
| `anioEntrada` | `string` | `number` (`anio`) | Año calendario, entero positivo (`> 0`). |

### Salida
- El número de días del mes (`28`, `29`, `30` o `31`), o
- Un mensaje descriptivo con el formato `Entrada inválida: <motivo>`.

### Restricciones
- Usar estrictamente `===` y `!==` (prohibido `==` o `!=`).
- No utilizar arreglos ni objetos.
- Usar únicamente `const` y `let` (prohibido `var`).
- Determinar si el año es bisiesto en una sola expresión lógica.
- Usar `switch` con agrupación de casos (sin `break` intermedios) para meses de `31` y `30` días, un operador ternario para febrero y un caso `default`.

---

## Solución explicada paso a paso

1. **Lectura y conversión:** Se reciben `mesEntrada` y `anioEntrada` como texto y se convierten a número con `Number()`.
2. **Validación en cascada (`if / else if`):**
   - Se verifica con `Number.isNaN()` que tanto `mes` como `anio` sean números válidos.
   - Se comprueba con `Number.isInteger()` y operadores de comparación que `mes` esté entre `1` y `12` y que `anio` sea un entero mayor que `0`.
   - Si alguna regla falla, se imprime el mensaje de error correspondiente y no se ejecuta el cálculo.
3. **Evaluación de año bisiesto:** Dentro del `else`, se evalúa en una sola expresión lógica:
   `const esBisiesto = (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;`
4. **Selección de días con `switch`:**
   - Casos `1, 3, 5, 7, 8, 10, 12` agrupados asignan `31`.
   - Casos `4, 6, 9, 11` agrupados asignan `30`.
   - Caso `2` asigna `esBisiesto ? 29 : 28`.
   - Caso `default` cubre cualquier valor inesperado.

### Tabla de verdad de la regla bisiesta
Expresión evaluada: `(A && B) || C`, donde:
- **A:** `anio % 4 === 0` (divisible entre 4)
- **B:** `anio % 100 !== 0` (no divisible entre 100)
- **C:** `anio % 400 === 0` (divisible entre 400)

| `A` (`% 4 === 0`) | `B` (`% 100 !== 0`) | `C` (`% 400 === 0`) | `A && B` | `(A && B) \|\| C` (`esBisiesto`) | Ejemplo | Motivo |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `false` | `true` | `false` | `false` | **`false`** | `2026` | No es divisible entre 4. |
| `true` | `true` | `false` | `true` | **`true`** | `2024` | Divisible entre 4 y no entre 100. |
| `true` | `false` | `false` | `false` | **`false`** | `1900` | Excepción secular: divisible entre 100, pero no entre 400. |
| `true` | `false` | `true` | `false` | **`true`** | `2000` | Excepción de la excepción: divisible entre 400. |

*(Las demás combinaciones aritméticas no existen en los enteros, ya que todo múltiplo de 400 es necesariamente múltiplo de 100 y de 4).*

### Traza del ejemplo `mesEntrada = "2"`, `anioEntrada = "1900"`

| Paso | Operación / Validación | Resultado |
| :---: | :--- | :--- |
| 1 | `mes = Number("2")`, `anio = Number("1900")` | `mes = 2`, `anio = 1900` |
| 2 | Validaciones de `NaN`, entero y rangos | Todas pasan → entra al `else` |
| 3 | `1900 % 4 === 0` (`true`) `&&` `1900 % 100 !== 0` (`false`) | `false` |
| 4 | `false \|\| (1900 % 400 === 0)` (`false`) | `esBisiesto = false` |
| 5 | `switch (2)` → `esBisiesto ? 29 : 28` | `dias = 28` |
| 6 | `console.log(dias)` | **`28`** |