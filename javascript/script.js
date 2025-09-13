// Variables
let numeroMagico;       
let intentos;           // Contador de intentos
let intentosPrevios;    
let intentosRestantes;  // Intentos disponibles (10 máx)

// Temporizador 
let tiempoRestante;  
let temporizador;       // Referencia al setInterval
let temporizadorActivo = false; // Para que arranque solo con el primer intento

// Referencias a elementos del DOM
const guessInput = document.getElementById("guessInput");
const submitBtn = document.getElementById("submitBtn");
const feedback = document.getElementById("feedback");
const attempts = document.getElementById("attempts");
const restartBtn = document.getElementById("restartBtn");
const remaining = document.getElementById("remaining");
const timerDisplay = document.getElementById("timer");

// Inicializa o reinicia el juego
function iniciarJuego() {
  numeroMagico = Math.floor(Math.random() * 100) + 1; // Número aleatorio
  intentos = 1;
  intentosPrevios = [];
  intentosRestantes = 10;

  feedback.textContent = "";
  attempts.textContent = "";
  remaining.textContent = "";
  guessInput.value = "";
  guessInput.disabled = false;
  submitBtn.disabled = false;
  restartBtn.style.display = "none";

  // Reinicia temporizador
  tiempoRestante = 60;
  timerDisplay.textContent = "01:00";
  clearInterval(temporizador);
  temporizadorActivo = false;
}

// Inicia el temporizador
function iniciarTemporizador() {
  temporizadorActivo = true;
  temporizador = setInterval(() => {
    tiempoRestante--;
    actualizarTimer();

    if (tiempoRestante <= 0) {
      clearInterval(temporizador);
      Swal.fire({
        icon: "error",
        title: "Jugador 456 eliminado",
        text: "⏳ Se acabó el tiempo",
        confirmButtonColor: "#d33"
      });
      terminarJuego();
    }
  }, 1000);
}

// Actualiza visualmente el temporizador
function actualizarTimer() {
  let minutos = Math.floor(tiempoRestante / 60);
  let segundos = tiempoRestante % 60;
  timerDisplay.textContent = `${minutos.toString().padStart(2,"0")}:${segundos.toString().padStart(2,"0")}`;
}

// Verifica el intento del jugador
function verificarIntento() {
  const intento = Number(guessInput.value);

  // Validación de número válido
  if (!intento || intento < 1 || intento > 100 || !Number.isInteger(intento)) {
    feedback.textContent = "Ingresa un número entero válido entre 1 y 100.";
    return;
  }

  // Arranca temporizador en el primer intento
  if (!temporizadorActivo) {
    iniciarTemporizador();
  }

  // Guarda intento
  intentosPrevios.push(intento);
  intentosRestantes--;

  // Mostrar numeros que ya se ingresaron e intentos restantes
  attempts.textContent =
    "Intentos previos: " + intentosPrevios.join(", ") +
    "\nIntentos restantes: " + intentosRestantes;

  // Caso 1: jugador acierta
  if (intento === numeroMagico) {
    clearInterval(temporizador);
    Swal.fire({
      icon: "success",
      title: "Jugador 456: GANASTE",
      text: "¡Felicidades! Adivinaste el número mágico.",
      confirmButtonColor: "#28a745"
    });
    terminarJuego();
  }

  // Caso 2: jugador pierde al quedarse sin intentos
  else if (intentosRestantes === 0) {
    clearInterval(temporizador);
    Swal.fire({
      icon: "error",
      title: "Jugador 456: ELIMINADO",
      text: `El número mágico era ${numeroMagico}`,
      confirmButtonColor: "#d33"
    });
    terminarJuego();
  }
  // Caso 3: jugador falla pero aún tiene intentos
  else {
    feedback.textContent =
      intento < numeroMagico
        ? "📈 El número mágico es mayor."
        : "📉 El número mágico es menor.";
  }
  intentos++;
  guessInput.value = "";
  guessInput.focus();
}

// Finaliza el juego
function terminarJuego() {
  guessInput.disabled = true;
  submitBtn.disabled = true;
  restartBtn.style.display = "inline-block";
  clearInterval(temporizador);
}

// Eventos
submitBtn.addEventListener("click", verificarIntento);
restartBtn.addEventListener("click", iniciarJuego);

// Permitir usar enter para ingresar nums
guessInput.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    submitBtn.click();
  }
});

// --- Inicia el juego al cargar ---
iniciarJuego();
