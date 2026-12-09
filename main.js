document.addEventListener("DOMContentLoaded", () => {
  const btnCalcular = document.getElementById("btnCalcularRiego");
  const resultadoRiego = document.getElementById("resultadoRiego");

  // Funcionalidad 1 (T04): calcular frecuencia estimada de riego según planta y maceta
  function calcularFrecuenciaRiego() {
    const tipoPlanta = document.getElementById("tipoPlanta").value;
    const tipoMaceta = document.getElementById("tipoMaceta").value;

    let baseDias = 7;
    if (tipoPlanta === "suculenta") {
      baseDias = 12;
    } else if (tipoPlanta === "helecho") {
      baseDias = 4;
    } else if (tipoPlanta === "aromatica") {
      baseDias = 5;
    }

    if (tipoMaceta === "barro") {
      baseDias = Math.max(2, baseDias - 1);
    }

    resultadoRiego.textContent = `Recomendación: regar cada ${baseDias} días aprox. (${tipoPlanta}, maceta de ${tipoMaceta}).`;
  }

  btnCalcular.addEventListener("click", calcularFrecuenciaRiego);

  // Funcionalidad 2 (T05): registrar planta con validación de datos
  const btnRegistrar = document.getElementById("btnRegistrarPlanta");
  const mensajeValidacion = document.getElementById("mensajeValidacion");
  const listaPlantas = document.getElementById("listaPlantas");

  btnRegistrar.addEventListener("click", () => {
    const nombre = document.getElementById("nombrePlanta").value.trim();
    const dias = Number(document.getElementById("diasSinRiego").value);

    if (nombre === "" || Number.isNaN(dias) || dias < 1 || dias > 60) {
      mensajeValidacion.className = "mt-3 mb-2 fw-semibold text-danger";
      mensajeValidacion.textContent = "Ingresa un nombre de planta válido y un número de días entre 1 y 60.";
      return;
    }

    const item = document.createElement("li");
    item.className = "list-group-item";
    item.textContent = `${nombre} — Último riego hace ${dias} día(s).`;
    listaPlantas.appendChild(item);

    mensajeValidacion.className = "mt-3 mb-2 fw-semibold text-success";
    mensajeValidacion.textContent = `Planta "${nombre}" registrada correctamente.`;
  });
});
