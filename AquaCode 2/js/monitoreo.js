// Panel de monitoreo de AquaCode (datos simulados)
// Cuando el Arduino esté conectado, reemplazar simularLectura()
// por la lectura real que envía el sensor.

let humedad = 55;
let bombaEncendida = false;

// Elementos de la página
const textoHumedad = document.getElementById("humedad");
const textoMensaje = document.getElementById("mensaje");
const estadoBomba = document.getElementById("estado-bomba");
const nivelAgua = document.getElementById("nivel-agua");
const selectModo = document.getElementById("modo");
const inputMinimo = document.getElementById("minimo");
const inputMaximo = document.getElementById("maximo");
const botonBomba = document.getElementById("boton-bomba");

// Simula el sensor: el suelo se seca poco a poco y se humedece al regar
function simularLectura() {
  if (bombaEncendida) {
    humedad = humedad + 3;
  } else {
    humedad = humedad - 1;
  }
  humedad = Math.max(0, Math.min(100, humedad));
}

// Riego automático: enciende bajo el mínimo y apaga al llegar al máximo
function revisarRiegoAutomatico() {
  if (selectModo.value !== "auto") return;

  const minimo = Number(inputMinimo.value);
  const maximo = Number(inputMaximo.value);

  if (humedad < minimo) bombaEncendida = true;
  if (humedad >= maximo) bombaEncendida = false;
}

// Actualiza todo lo que se ve en pantalla
function mostrarDatos() {
  const minimo = Number(inputMinimo.value);
  const maximo = Number(inputMaximo.value);

  textoHumedad.textContent = humedad;

  // La gota se llena según el porcentaje (el dibujo mide 120 de alto útil)
  const alto = humedad * 1.2;
  nivelAgua.setAttribute("y", 125 - alto);
  nivelAgua.setAttribute("height", alto + 5);

  if (humedad < minimo) {
    textoMensaje.textContent = "El suelo está seco.";
  } else if (humedad > maximo) {
    textoMensaje.textContent = "El suelo tiene mucha agua.";
  } else {
    textoMensaje.textContent = "La humedad está en el rango ideal.";
  }

  estadoBomba.textContent = bombaEncendida ? "Encendida" : "Apagada";
  estadoBomba.className = bombaEncendida ? "encendida" : "apagada";

  botonBomba.textContent = bombaEncendida ? "Apagar bomba" : "Encender bomba";
  botonBomba.disabled = selectModo.value === "auto"; // solo se usa en modo manual
}

// Riego manual: el botón enciende o apaga la bomba
botonBomba.addEventListener("click", function () {
  bombaEncendida = !bombaEncendida;
  mostrarDatos();
});

selectModo.addEventListener("change", mostrarDatos);

// Cada 2 segundos: leer el sensor, decidir y mostrar
setInterval(function () {
  simularLectura();
  revisarRiegoAutomatico();
  mostrarDatos();
}, 2000);

mostrarDatos();
