# Calculadora de ejercicios de matemáticas

Aplicación web (HTML, CSS y JavaScript) con las fórmulas y ejercicios trabajados en formación.

## Ejercicios incluidos
| Categoría | Ejercicio | Fórmula |
|-----------|-----------|---------|
| Geometría | Área del círculo | π · r² |
| Geometría | Área del rectángulo | b · h |
| Geometría | Área del triángulo | (b · h) / 2 |
| Geometría | Teorema de Pitágoras | c = √(a² + b²) |
| Álgebra | Ecuación cuadrática | x = (−b ± √(b² − 4ac)) / 2a |
| Aritmética | Porcentaje | valor · % / 100 |
| Aritmética | Factorial | n! |
| Aritmética | Promedio | suma / cantidad |
| Conversión | Celsius a Fahrenheit | °C · 9/5 + 32 |

## Funciones
- Filtros por categoría
- Validación de datos y mensajes de error claros
- Contador de cálculos realizados
- Tarjetas animadas con efectos visuales (se pueden desactivar con el botón "Efectos")

## Estructura
```
calculadora-matematica/
├── index.html
├── css/
│   ├── tema.css      (tema visual y animaciones)
│   └── style.css     (estilos de esta página)
├── js/
│   ├── efectos.js    (luces, nieve, confeti, inclinación)
│   ├── formulas.js   (fórmulas)
│   └── app.js        (interfaz)
└── test.js           (pruebas opcionales con Node)
```

## Cómo usarla
Abre `index.html` en el navegador o publícala con GitHub Pages.

## Pruebas (opcional)
```bash
node test.js
```

## Autor
Nicolas Cortes Aldana — Aprendiz ADSO
