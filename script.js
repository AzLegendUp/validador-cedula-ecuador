const provincias = {
  "01": "Azuay",
  "02": "Bolívar",
  "03": "Cañar",
  "04": "Carchi",
  "05": "Cotopaxi",
  "06": "Chimborazo",
  "07": "El Oro",
  "08": "Esmeraldas",
  "09": "Guayas",
  "10": "Imbabura",
  "11": "Loja",
  "12": "Los Ríos",
  "13": "Manabí",
  "14": "Morona Santiago",
  "15": "Napo",
  "16": "Pastaza",
  "17": "Pichincha",
  "18": "Tungurahua",
  "19": "Zamora Chinchipe",
  "20": "Galápagos",
  "21": "Sucumbíos",
  "22": "Orellana",
  "23": "Santo Domingo de los Tsáchilas",
  "24": "Santa Elena",
  "30": "Exterior"
};

document.addEventListener("DOMContentLoaded", () => {
  cargarHistorial();

  const inputCedula = document.getElementById("cedula");

  inputCedula.addEventListener("input", () => {
    inputCedula.value = inputCedula.value.replace(/\D/g, "");
  });
});

function validarCedula() {
  const cedula = document.getElementById("cedula").value.trim();
  const resultado = document.getElementById("resultado");

  resultado.className = "resultado";
  resultado.classList.remove("oculto");

  if (!/^\d{10}$/.test(cedula)) {
    mostrarResultado(false, "La cédula debe tener exactamente 10 dígitos.");
    mostrarDetalleError("Formato incorrecto. Solo se permiten 10 números.");
    guardarHistorial(cedula || "Sin datos", "Inválida");
    cargarHistorial();
    return;
  }

  const codigoProvincia = cedula.substring(0, 2);
  const tercerDigito = parseInt(cedula[2]);
  const ultimoDigito = parseInt(cedula[9]);

  if (!provincias[codigoProvincia]) {
    mostrarResultado(false, "El código de provincia no es válido.");
    mostrarDetalleError(`El código ${codigoProvincia} no corresponde a una provincia válida.`);
    guardarHistorial(cedula, "Inválida");
    cargarHistorial();
    return;
  }

  mostrarDetalleCompleto(
    cedula,
    codigoProvincia,
    tercerDigito,
    ultimoDigito
  );

  if (tercerDigito >= 6) {
    mostrarResultado(false, "El tercer dígito no corresponde a una persona natural.");
    guardarHistorial(cedula, "Inválida");
    cargarHistorial();
    return;
  }

  if (todosDigitosIguales(cedula)) {
    mostrarResultado(false, "La cédula no puede tener todos los dígitos iguales.");
    guardarHistorial(cedula, "Inválida");
    cargarHistorial();
    return;
  }

  const esValida = validarModulo10(cedula);

  if (esValida) {
    mostrarResultado(true, `La cédula es válida. Provincia: ${provincias[codigoProvincia]}.`);
    guardarHistorial(cedula, "Válida");
  } else {
    mostrarResultado(false, "La cédula no es válida.");
    guardarHistorial(cedula, "Inválida");
  }

  cargarHistorial();
}

function validarModulo10(cedula) {
  const coeficientes = [2, 1, 2, 1, 2, 1, 2, 1, 2];
  let suma = 0;

  for (let i = 0; i < 9; i++) {
    let valor = parseInt(cedula[i]) * coeficientes[i];

    if (valor >= 10) {
      valor = valor - 9;
    }

    suma += valor;
  }

  const residuo = suma % 10;
  const digitoCalculado = residuo === 0 ? 0 : 10 - residuo;
  const ultimoDigito = parseInt(cedula[9]);

  return digitoCalculado === ultimoDigito;
}

function mostrarResultado(esValida, mensaje) {
  const resultado = document.getElementById("resultado");

  resultado.textContent = mensaje;

  if (esValida) {
    resultado.classList.add("valida");
  } else {
    resultado.classList.add("invalida");
  }
}

function mostrarDetalleCompleto(
  cedula,
  codigoProvincia,
  tercerDigito,
  ultimoDigito
) {
  const detalle = document.getElementById("detalle");

  detalle.innerHTML = `
    <p><strong>Cédula ingresada:</strong> ${cedula}</p>
    <p><strong>Provincia:</strong> ${codigoProvincia} - ${provincias[codigoProvincia]}</p>
    <p><strong>Tercer dígito:</strong> ${tercerDigito}</p>
    <p><strong>Último dígito de la cédula:</strong> ${ultimoDigito}</p>
  `;
}

function mostrarDetalleError(mensaje) {
  const detalle = document.getElementById("detalle");

  detalle.innerHTML = `
    <p><strong>Error encontrado:</strong> ${mensaje}</p>
  `;
}

function todosDigitosIguales(cedula) {
  return cedula.split("").every(digito => digito === cedula[0]);
}

function guardarHistorial(cedula, resultado) {
  const historial = JSON.parse(localStorage.getItem("historialCedulas")) || [];

  const nuevaValidacion = {
    cedula: cedula,
    resultado: resultado,
    fecha: new Date().toLocaleString()
  };

  historial.push(nuevaValidacion);

  localStorage.setItem("historialCedulas", JSON.stringify(historial));
}

function cargarHistorial() {
  const historial = JSON.parse(localStorage.getItem("historialCedulas")) || [];
  const tabla = document.getElementById("tablaHistorial");

  const totalValidaciones = document.getElementById("totalValidaciones");
  const totalValidas = document.getElementById("totalValidas");
  const totalInvalidas = document.getElementById("totalInvalidas");

  tabla.innerHTML = "";

  if (historial.length === 0) {
    tabla.innerHTML = `
      <tr>
        <td colspan="3">No hay validaciones registradas.</td>
      </tr>
    `;

    totalValidaciones.textContent = 0;
    totalValidas.textContent = 0;
    totalInvalidas.textContent = 0;

    return;
  }

  historial.forEach(item => {
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${item.cedula}</td>
      <td>${item.resultado}</td>
      <td>${item.fecha}</td>
    `;

    tabla.appendChild(fila);
  });

  const validas = historial.filter(item => item.resultado === "Válida").length;
  const invalidas = historial.filter(item => item.resultado === "Inválida").length;

  totalValidaciones.textContent = historial.length;
  totalValidas.textContent = validas;
  totalInvalidas.textContent = invalidas;
}

function limpiarFormulario() {
  document.getElementById("cedula").value = "";

  const resultado = document.getElementById("resultado");
  resultado.className = "resultado oculto";
  resultado.textContent = "";

  document.getElementById("detalle").innerHTML = `
    <p>Ingrese una cédula para ver el detalle de validación.</p>
  `;
}

function borrarHistorial() {
  localStorage.removeItem("historialCedulas");
  cargarHistorial();
}