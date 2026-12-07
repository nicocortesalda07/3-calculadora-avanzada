// Fórmulas matemáticas (funciones puras, sin acceso al DOM)

function areaCirculo(radio) {
  return Math.PI * radio ** 2;
}

function areaRectangulo(base, altura) {
  return base * altura;
}

function areaTriangulo(base, altura) {
  return (base * altura) / 2;
}

function hipotenusa(catetoA, catetoB) {
  return Math.hypot(catetoA, catetoB);
}

// Resuelve ax² + bx + c = 0. Devuelve un arreglo con las soluciones reales.
function ecuacionCuadratica(a, b, c) {
  if (a === 0) throw new Error("'a' no puede ser 0 en una ecuación cuadrática.");
  const discriminante = b ** 2 - 4 * a * c;
  if (discriminante < 0) return [];
  const raiz = Math.sqrt(discriminante);
  const x1 = (-b + raiz) / (2 * a);
  const x2 = (-b - raiz) / (2 * a);
  return discriminante === 0 ? [x1] : [x1, x2];
}

function porcentaje(valor, tasa) {
  return (valor * tasa) / 100;
}

function factorial(n) {
  if (n < 0 || !Number.isInteger(n)) {
    throw new Error("El factorial solo existe para enteros no negativos.");
  }
  if (n > 170) throw new Error("El número es demasiado grande (máximo 170).");
  let resultado = 1;
  for (let i = 2; i <= n; i++) resultado *= i;
  return resultado;
}

function promedio(numeros) {
  if (numeros.length === 0) throw new Error("Ingresa al menos un número.");
  return numeros.reduce((suma, n) => suma + n, 0) / numeros.length;
}

function celsiusAFahrenheit(c) {
  return (c * 9) / 5 + 32;
}

// Permite probar las funciones con Node (node test.js)
if (typeof module !== "undefined") {
  module.exports = {
    areaCirculo, areaRectangulo, areaTriangulo, hipotenusa,
    ecuacionCuadratica, porcentaje, factorial, promedio, celsiusAFahrenheit,
  };
}
