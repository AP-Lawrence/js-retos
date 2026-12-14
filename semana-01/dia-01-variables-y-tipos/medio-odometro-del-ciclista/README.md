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
