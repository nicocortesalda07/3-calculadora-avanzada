// Cada ejercicio define su categoría, título, fórmula, campos y cómo calcular el resultado.
const redondear = (n) => parseFloat(n.toFixed(4));

const EJERCICIOS = [
  {
    categoria: "Geometría",
    titulo: "Área del círculo",
    formula: "A = π · r²",
    campos: ["Radio"],
    calcular: ([r]) => `Área = ${redondear(areaCirculo(r))}`,
  },
  {
    categoria: "Geometría",
    titulo: "Área del rectángulo",
    formula: "A = b · h",
    campos: ["Base", "Altura"],
    calcular: ([b, h]) => `Área = ${redondear(areaRectangulo(b, h))}`,
  },
  {
    categoria: "Geometría",
    titulo: "Área del triángulo",
    formula: "A = (b · h) / 2",
    campos: ["Base", "Altura"],
    calcular: ([b, h]) => `Área = ${redondear(areaTriangulo(b, h))}`,
  },
  {
    categoria: "Geometría",
    titulo: "Teorema de Pitágoras",
    formula: "c = √(a² + b²)",
    campos: ["Cateto a", "Cateto b"],
    calcular: ([a, b]) => `Hipotenusa = ${redondear(hipotenusa(a, b))}`,
  },
  {
    categoria: "Álgebra",
    titulo: "Ecuación cuadrática",
    formula: "x = (−b ± √(b² − 4ac)) / 2a",
    campos: ["a", "b", "c"],
    calcular: ([a, b, c]) => {
      const soluciones = ecuacionCuadratica(a, b, c);
      if (soluciones.length === 0) return "No tiene soluciones reales.";
      return soluciones.map((x, i) => `x${i + 1} = ${redondear(x)}`).join(" | ");
    },
  },
  {
    categoria: "Aritmética",
    titulo: "Porcentaje",
    formula: "resultado = valor · % / 100",
    campos: ["Valor", "Porcentaje (%)"],
    calcular: ([v, p]) => `El ${p}% de ${v} es ${redondear(porcentaje(v, p))}`,
  },
  {
    categoria: "Aritmética",
    titulo: "Factorial",
    formula: "n! = n · (n−1) · … · 1",
    campos: ["Número entero"],
    calcular: ([n]) => `${n}! = ${factorial(n)}`,
  },
  {
    categoria: "Aritmética",
    titulo: "Promedio",
    formula: "suma de los datos / cantidad",
    campos: ["Números separados por coma"],
    lista: true,
    calcular: (numeros) => `Promedio = ${redondear(promedio(numeros))}`,
  },
  {
    categoria: "Conversión",
    titulo: "Celsius a Fahrenheit",
    formula: "°F = °C · 9/5 + 32",
    campos: ["Grados Celsius"],
    calcular: ([c]) => `${c} °C = ${redondear(celsiusAFahrenheit(c))} °F`,
  },
];

const contenedor = document.getElementById("lista-ejercicios");
const contenedorFiltros = document.getElementById("filtros");
const statCalculos = document.getElementById("stat-calculos");
let totalCalculos = 0;

// Convierte el texto del campo en número(s) y valida
function leerValores(ejercicio, inputs) {
  if (ejercicio.lista) {
    const numeros = inputs[0].value
      .split(/[,\s]+/)
      .filter((t) => t !== "")
      .map(Number);
    if (numeros.some(Number.isNaN)) throw new Error("Escribe solo números.");
    return numeros;
  }
  return inputs.map((input) => {
    const valor = parseFloat(input.value.replace(",", "."));
    if (Number.isNaN(valor)) throw new Error("Completa todos los campos con números válidos.");
    return valor;
  });
}

function crearTarjeta(ejercicio) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "tarjeta ejercicio revelar";
  tarjeta.dataset.tilt = "";
  tarjeta.dataset.categoria = ejercicio.categoria;

  tarjeta.innerHTML = `
    <span class="badge">${ejercicio.categoria}</span>
    <h2>${ejercicio.titulo}</h2>
    <p class="formula">${ejercicio.formula}</p>
    ${ejercicio.campos
      .map((c) => `<label>${c}<input type="text" inputmode="decimal" autocomplete="off"></label>`)
      .join("")}
    <button type="button" class="boton">Calcular</button>
    <p class="salida" aria-live="polite"></p>
  `;

  const inputs = [...tarjeta.querySelectorAll("input")];
  const boton = tarjeta.querySelector("button");
  const salida = tarjeta.querySelector(".salida");

  function ejecutar() {
    salida.classList.remove("pop");
    void salida.offsetWidth; // reinicia la animación
    try {
      salida.textContent = ejercicio.calcular(leerValores(ejercicio, inputs));
      salida.classList.remove("error");
      totalCalculos++;
      window.Efectos.contar(statCalculos, totalCalculos, 400);
      const caja = boton.getBoundingClientRect();
      window.Efectos.explosion(caja.left + caja.width / 2, caja.top, 10);
    } catch (error) {
      salida.textContent = error.message;
      salida.classList.add("error");
    }
    salida.classList.add("pop");
  }

  boton.addEventListener("click", ejecutar);
  inputs.forEach((i) => i.addEventListener("keydown", (e) => e.key === "Enter" && ejecutar()));

  return tarjeta;
}

// ---------- Filtros por categoría ----------
function filtrar(categoria) {
  contenedor.querySelectorAll(".ejercicio").forEach((t) => {
    t.classList.toggle("oculta", categoria !== "Todos" && t.dataset.categoria !== categoria);
  });
  contenedorFiltros.querySelectorAll(".filtro").forEach((b) => {
    b.classList.toggle("activo", b.textContent === categoria);
  });
}

["Todos", ...new Set(EJERCICIOS.map((e) => e.categoria))].forEach((categoria) => {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "filtro";
  boton.textContent = categoria;
  boton.addEventListener("click", () => filtrar(categoria));
  contenedorFiltros.appendChild(boton);
});

EJERCICIOS.forEach((ejercicio) => {
  const tarjeta = crearTarjeta(ejercicio);
  contenedor.appendChild(tarjeta);
  window.Efectos.observar(tarjeta);
});

filtrar("Todos");
