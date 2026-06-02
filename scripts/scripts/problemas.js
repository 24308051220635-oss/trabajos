// problemas.js — semana 13, problemas condicionales

function cargarNombre() {
  var nombre = localStorage.getItem("nombre");
  var el = document.getElementById("nombre-nav");
  if (nombre && el) el.textContent = nombre;
}

function editarNombre() {
  var nuevo = prompt("Escribe tu nombre:");
  if (nuevo) {
    localStorage.setItem("nombre", nuevo);
    document.getElementById("nombre-usuario").textContent = nuevo;
  }
}

function mostrar() {
  document.getElementById("resultado").style.display = "block";
}

// 3.1 Votar
function calcular_3_1() {
  var edad = parseInt(document.getElementById("edad").value);
  if (isNaN(edad)) { alert("Ingresa una edad válida"); return; }
  var resultado = edad >= 18 ? "✅ SÍ puede votar" : "❌ NO puede votar";
  document.getElementById("r-edad").textContent = edad;
  document.getElementById("r-resultado").textContent = resultado;
  mostrar();
}

// 3.2 Sueldo semanal
function calcular_3_2() {
  var horas = parseFloat(document.getElementById("horas").value);
  var pago = parseFloat(document.getElementById("pago").value);
  if (isNaN(horas) || isNaN(pago)) { alert("Ingresa valores válidos"); return; }
  var sueldo;
  if (horas <= 40) {
    sueldo = horas * pago;
  } else {
    sueldo = (40 * pago) + ((horas - 40) * pago * 2);
  }
  document.getElementById("r-horas").textContent = horas;
  document.getElementById("r-pago").textContent = "$" + pago.toFixed(2);
  document.getElementById("r-sueldo").textContent = sueldo.toFixed(2);
  mostrar();
}

// 3.3 Regalo San Valentin
function calcular_3_3() {
  var dinero = parseFloat(document.getElementById("dinero").value);
  if (isNaN(dinero)) { alert("Ingresa un monto válido"); return; }
  var regalo;
  if (dinero <= 10) regalo = "🎴 Tarjeta";
  else if (dinero <= 100) regalo = "🍫 Chocolates";
  else if (dinero <= 250) regalo = "🌹 Flores";
  else regalo = "💍 Anillo";
  document.getElementById("r-dinero").textContent = "$" + dinero.toFixed(2);
  document.getElementById("r-regalo").textContent = regalo;
  mostrar();
}

// 3.4 Estacionamiento
function calcular_3_4() {
  var horas = parseFloat(document.getElementById("horas").value);
  if (isNaN(horas) || horas <= 0) { alert("Ingresa horas válidas"); return; }
  var costo = 0;
  if (horas <= 2) {
    costo = horas * 5;
  } else if (horas <= 5) {
    costo = (2 * 5) + ((horas - 2) * 4);
  } else if (horas <= 10) {
    costo = (2 * 5) + (3 * 4) + ((horas - 5) * 3);
  } else {
    costo = (2 * 5) + (3 * 4) + (5 * 3) + ((horas - 10) * 2);
  }
  document.getElementById("r-horas").textContent = horas;
  document.getElementById("r-costo").textContent = costo.toFixed(2);
  mostrar();
}

// 3.5 Persona menor edad
function calcular_3_5() {
  var n1 = document.getElementById("nombre1").value;
  var e1 = parseInt(document.getElementById("edad1").value);
  var n2 = document.getElementById("nombre2").value;
  var e2 = parseInt(document.getElementById("edad2").value);
  var n3 = document.getElementById("nombre3").value;
  var e3 = parseInt(document.getElementById("edad3").value);
  if (!n1 || !n2 || !n3 || isNaN(e1) || isNaN(e2) || isNaN(e3)) { alert("Llena todos los campos"); return; }
  var menorNombre, menorEdad;
  if (e1 <= e2 && e1 <= e3) { menorNombre = n1; menorEdad = e1; }
  else if (e2 <= e1 && e2 <= e3) { menorNombre = n2; menorEdad = e2; }
  else { menorNombre = n3; menorEdad = e3; }
  document.getElementById("r-nombre").textContent = menorNombre;
  document.getElementById("r-edad").textContent = menorEdad + " años";
  mostrar();
}

// 3.6 Descuento por precio
function calcular_3_6() {
  var precio = parseFloat(document.getElementById("precio").value);
  if (isNaN(precio)) { alert("Ingresa un precio válido"); return; }
  var descPct, descMonto, total;
  if (precio >= 200) { descPct = 15; }
  else if (precio > 100) { descPct = 12; }
  else { descPct = 10; }
  descMonto = precio * (descPct / 100);
  total = precio - descMonto;
  document.getElementById("r-precio").textContent = "$" + precio.toFixed(2);
  document.getElementById("r-desc-pct").textContent = descPct + "%";
  document.getElementById("r-desc-monto").textContent = "-$" + descMonto.toFixed(2);
  document.getElementById("r-total").textContent = total.toFixed(2);
  mostrar();
}

// 3.7 Becas
function calcular_3_7() {
  var edad = parseInt(document.getElementById("edad").value);
  var promedio = parseFloat(document.getElementById("promedio").value);
  if (isNaN(edad) || isNaN(promedio)) { alert("Ingresa valores válidos"); return; }
  var beca;
  if (edad > 18) {
    if (promedio >= 9) beca = "$2,000.00";
    else if (promedio >= 7.5) beca = "$1,000.00";
    else if (promedio >= 6) beca = "$500.00";
    else beca = "Carta de invitación";
  } else {
    if (promedio >= 9) beca = "$3,000.00";
    else if (promedio >= 8) beca = "$2,000.00";
    else if (promedio >= 6) beca = "$1,000.00";
    else beca = "Carta de invitación";
  }
  document.getElementById("r-edad").textContent = edad;
  document.getElementById("r-promedio").textContent = promedio;
  document.getElementById("r-beca").textContent = beca;
  mostrar();
}

// 3.8 Bono empresa
function calcular_3_8() {
  var antiguedad = parseFloat(document.getElementById("antiguedad").value);
  var sueldo = parseFloat(document.getElementById("sueldo").value);
  if (isNaN(antiguedad) || isNaN(sueldo)) { alert("Ingresa valores válidos"); return; }
  var bonoAntiguedad = 0, bonoSueldo = 0;
  if (antiguedad > 2 && antiguedad < 5) bonoAntiguedad = sueldo * 0.20;
  else if (antiguedad >= 5) bonoAntiguedad = sueldo * 0.30;
  if (sueldo < 1000) bonoSueldo = sueldo * 0.25;
  else if (sueldo <= 3500) bonoSueldo = sueldo * 0.15;
  else bonoSueldo = sueldo * 0.10;
  var bonoFinal = Math.max(bonoAntiguedad, bonoSueldo);
  document.getElementById("r-bono-ant").textContent = "$" + bonoAntiguedad.toFixed(2);
  document.getElementById("r-bono-sueldo").textContent = "$" + bonoSueldo.toFixed(2);
  document.getElementById("r-bono-final").textContent = bonoFinal.toFixed(2);
  mostrar();
}

// 3.9 Seguro de auto
function calcular_3_9() {
  var plan = document.getElementById("plan").value;
  var alcohol = document.getElementById("alcohol").checked;
  var lentes = document.getElementById("lentes").checked;
  var enfermedad = document.getElementById("enfermedad").checked;
  var edad = parseInt(document.getElementById("edad").value);
  if (isNaN(edad)) { alert("Ingresa la edad"); return; }
  var base = plan === "A" ? 1200 : 950;
  var cargo = 0;
  if (alcohol) cargo += base * 0.10;
  if (lentes) cargo += base * 0.05;
  if (enfermedad) cargo += base * 0.05;
  cargo += edad > 40 ? base * 0.20 : base * 0.10;
  var total = base + cargo;
  document.getElementById("r-plan").textContent = "Plan " + plan;
  document.getElementById("r-base").textContent = "$" + base.toFixed(2);
  document.getElementById("r-cargo").textContent = "$" + cargo.toFixed(2);
  document.getElementById("r-total").textContent = total.toFixed(2);
  mostrar();
}

// 3.10 Vacaciones
function calcular_3_10() {
  var dinero = parseFloat(document.getElementById("dinero").value);
  var costokm = parseFloat(document.getElementById("costokm").value);
  if (isNaN(dinero) || isNaN(costokm)) { alert("Ingresa valores válidos"); return; }
  var destinos = [
    { nombre: "México", km: 750 },
    { nombre: "Puerto Vallarta", km: 800 },
    { nombre: "Acapulco", km: 1200 },
    { nombre: "Cancún", km: 1800 }
  ];
  var posibles = [];
  for (var i = 0; i < destinos.length; i++) {
    var costo = destinos[i].km * costokm * 2;
    if (dinero >= costo) posibles.push(destinos[i].nombre + " ($" + costo.toFixed(2) + ")");
  }
  var resultado = posibles.length > 0 ? posibles.join(", ") : "🏠 Quedarse en casa";
  document.getElementById("r-dinero").textContent = "$" + dinero.toFixed(2);
  document.getElementById("r-destinos").textContent = resultado;
  mostrar();
}

// 3.11 Bono antigüedad
function calcular_3_11() {
  var anos = parseInt(document.getElementById("anos").value);
  if (isNaN(anos) || anos <= 0) { alert("Ingresa años válidos"); return; }
  var bono;
  if (anos > 5) bono = 1000;
  else bono = anos * 100;
  document.getElementById("r-anos").textContent = anos;
  document.getElementById("r-bono").textContent = bono.toFixed(2);
  mostrar();
}

// 3.12 Sueldo con horas extra
function calcular_3_12() {
  var horas = parseFloat(document.getElementById("horas").value);
  var pago = parseFloat(document.getElementById("pago").value);
  if (isNaN(horas) || isNaN(pago)) { alert("Ingresa valores válidos"); return; }
  if (horas > 50) { alert("No está permitido trabajar más de 50 horas"); return; }
  var sueldo;
  if (horas <= 40) sueldo = horas * pago;
  else if (horas <= 45) sueldo = (40 * pago) + ((horas - 40) * pago * 2);
  else sueldo = (40 * pago) + (5 * pago * 2) + ((horas - 45) * pago * 3);
  document.getElementById("r-horas").textContent = horas;
  document.getElementById("r-pago").textContent = "$" + pago.toFixed(2);
  document.getElementById("r-sueldo").textContent = sueldo.toFixed(2);
  mostrar();
}

// 3.13 Pasaje escolar
function calcular_3_13() {
  var alumnos = parseInt(document.getElementById("alumnos").value);
  if (isNaN(alumnos) || alumnos <= 0) { alert("Ingresa número de alumnos válido"); return; }
  var costoPorAlumno;
  if (alumnos > 100) costoPorAlumno = 20;
  else if (alumnos >= 50) costoPorAlumno = 35;
  else if (alumnos >= 20) costoPorAlumno = 40;
  else costoPorAlumno = 70;
  var total = alumnos * costoPorAlumno;
  document.getElementById("r-alumnos").textContent = alumnos;
  document.getElementById("r-costo-alumno").textContent = "$" + costoPorAlumno.toFixed(2);
  document.getElementById("r-total").textContent = total.toFixed(2);
  mostrar();
}