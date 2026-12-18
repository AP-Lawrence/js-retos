# Reto Medio: Validador ISBN-10

## Enunciado resumido
Programa en JavaScript para la biblioteca *Libro Abierto* que valida códigos **ISBN-10** escritos a mano, descomponiendo la lógica en tres funciones pequeñas, puras y reutilizables.

Un ISBN-10 consta de 10 caracteres (9 dígitos iniciales y un dígito de control que puede ser `0`-`9` o `X`, cuyo valor es `10`). Es válido si la suma ponderada de cada dígito por su peso descendente (`10, 9, 8, ..., 1`) es divisible entre `11`.

### Entrada
| Parámetro | Tipo | Descripción |
| :--- | :--- | :--- |
| `isbn` | `string` | Cadena de texto de 10 caracteres sin guiones. |

### Salida
| Tipo | Descripción |
| :--- | :--- |
| `boolean` | `true` si el ISBN-10 cumple el formato y la suma ponderada es divisible entre `11`; `false` en caso contrario. |

### Restricciones
- Cada función debe tener una **única responsabilidad** y ser **pura** (no leer ni modificar variables globales).
- Usar al menos **dos sintaxis de función** (función flecha y declaración `function`).
- Sin arreglos ni métodos avanzados de strings: usar únicamente `.length`, acceso por índice `[i]` y `.toUpperCase()`.
- Probar cada función por separado con `console.assert`.

---

## Diseño de funciones (firmas)

| Función | Sintaxis | Parámetros | Retorno | Responsabilidad |
| :--- | :--- | :--- | :--- | :--- |
| `esDigito` | Función flecha | `caracter: string` | `boolean` | Verifica si un carácter único está entre `"0"` y `"9"`. |
| `valorCaracter` | Declaración `function` | `caracter: string`, `posicion: number` | `number \| null` | Convierte un dígito a su valor numérico, `"X"` (o `"x"`) en `10` solo si `posicion === 9`, o retorna `null` si es inválido. |
| `esIsbn10Valido` | Declaración `function` | `isbn: string` | `boolean` | Valida longitud `10`, suma cada valor por su peso `(10 - i)` y verifica si `suma % 11 === 0`. |

---

## Solución explicada paso a paso

1. **`esDigito(caracter)`:** Comprueba que la entrada sea un string de longitud `1` y esté en el rango lexicográfico `caracter >= "0" && caracter <= "9"`.
2. **`valorCaracter(caracter, posicion)`:**
   - Si no es un carácter único, retorna `null`.
   - Si `esDigito(caracter)` es `true`, retorna `Number(caracter)`.
   - Si `posicion === 9` y `caracter.toUpperCase() === "X"`, retorna `10`.
   - En cualquier otro caso, retorna `null`.
3. **`esIsbn10Valido(isbn)`:**
   - Verifica que `isbn` sea un string de longitud exacta `10`; si no, retorna `false`.
   - Recorre los índices `i` de `0` a `9` con un ciclo `for`.
   - Obtiene `valor = valorCaracter(isbn[i], i)`. Si `valor === null`, corta de inmediato retornando `false`.
   - Acumula `suma += valor * (10 - i)`.
   - Al terminar el ciclo, retorna `suma % 11 === 0`.

### Traza del ejemplo `isbn = "123456789X"`

| `i` | `isbn[i]` | `valorCaracter(isbn[i], i)` | Peso (`10 - i`) | Producto (`valor * peso`) | `suma` acumulada |
| :---: | :---: | :---: | :---: | :---: | :---: |
| `0` | `"1"` | `1` | `10` | `10` | `10` |
| `1` | `"2"` | `2` | `9` | `18` | `28` |
| `2` | `"3"` | `3` | `8` | `24` | `52` |
| `3` | `"4"` | `4` | `7` | `28` | `80` |
| `4` | `"5"` | `5` | `6` | `30` | `110` |
| `5` | `"6"` | `6` | `5` | `30` | `140` |
| `6` | `"7"` | `7` | `4` | `28` | `168` |
| `7` | `"8"` | `8` | `3` | `24` | `192` |
| `8` | `"9"` | `9` | `2` | `18` | `210` |
| `9` | `"X"` | `10` | `1` | `10` | `220` |

**Verificación final:** `220 % 11 === 0` → **`true`**.

---

## Tabla de pruebas

| # | Entrada (`isbn`) | Resultado esperado | Resultado obtenido | ¿Pasa? |
| :---: | :--- | :---: | :---: | :---: |
| 1 | `"0306406152"` | `true` | `true` | ✓ |
| 2 | `"123456789X"` | `true` | `true` | ✓ |
| 3 | `"0306406153"` | `false` | `false` | ✓ |
| 4 | `"12345"` | `false` | `false` | ✓ |
| 5 | `"X123456789"` | `false` | `false` | ✓ |
| 6* | `"123456789x"` | `true` | `true` | ✓ |
| 7* | `"03064A6152"` | `false` | `false` | ✓ |

> \* Casos propios (6 valida `"x"` minúscula en la posición 9 mediante `toUpperCase()`, y 7 valida rechazo de letras en posiciones intermedias).

---

## Complejidad

| Tipo | Big O | Justificación |
| :--- | :---: | :--- |
| **Temporal** | **O(1)** | Si la longitud de `isbn` es distinta de `10`, la función retorna de inmediato en tiempo constante. Cuando la longitud es `10`, el ciclo `for` ejecuta como máximo **10 iteraciones fijas**, y cada llamada a `valorCaracter` y `esDigito` hace un número constante de comparaciones. *(Generalizado a un código de longitud variable $n$, sería `O(n)`).* |
| **Espacial** | **O(1)** | Solo se reservan variables primitivas locales (`suma`, `i` y `valor`) y una profundidad de pila fija de 3 llamadas. No se crean arreglos ni estructuras proporcionales a la entrada. |
