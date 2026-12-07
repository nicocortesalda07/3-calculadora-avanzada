// Pruebas de las fórmulas. Ejecutar con: node test.js
const assert = require("assert");
const f = require("./js/formulas.js");

assert.strictEqual(f.areaRectangulo(5, 4), 20);
assert.strictEqual(f.areaTriangulo(10, 4), 20);
assert.ok(Math.abs(f.areaCirculo(1) - Math.PI) < 1e-9);
assert.strictEqual(f.hipotenusa(3, 4), 5);
assert.deepStrictEqual(f.ecuacionCuadratica(1, -3, 2).sort(), [1, 2]);
assert.deepStrictEqual(f.ecuacionCuadratica(1, 0, 1), []);
assert.throws(() => f.ecuacionCuadratica(0, 1, 1));
assert.strictEqual(f.porcentaje(200, 15), 30);
assert.strictEqual(f.factorial(5), 120);
assert.throws(() => f.factorial(-1));
assert.strictEqual(f.promedio([2, 4, 6]), 4);
assert.strictEqual(f.celsiusAFahrenheit(100), 212);

console.log("Todas las pruebas pasaron ✔");
