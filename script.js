// OJITOS - Cerebro de prueba 1
// Solo guarda país, voz y nombre. No guarda datos personales.
// Si ya eligió antes, no pregunta de nuevo
window.onload = function() {
  let guardado = localStorage.getItem("ojitos-datos");
  if (guardado) {
    let datos = JSON.parse(guardado);
    pais = datos.pais;
    voz = datos.voz;
    nombreOjitos = datos.nombre;
    document.getElementById("menu-inicio").style.display = "none";
    document.getElementById("chat").style.display = "block";
    mostrarMensaje(nombreOjitos + ": Hola de nuevo, soy " + nombreOjitos + ". Ya me acuerdo de vos.");
  }
};

let pais = "";
let voz = "femenina";
let nombreOjitos = "Ojitos";

function elegirPais(p) {
  pais = p;
  hablarEnVozAlta("Elegiste " + p);
  alert("Elegiste: " + p);
}

function elegirVoz(v) {
  voz = v;
  hablarEnVozAlta("Voz " + v);
  alert("Voz: " + v);
}

function guardarNombre() {
  let input = document.getElementById("nombre-ojitos").value;
  if (input !== "") {
    nombreOjitos = input;
  }
  document.getElementById("menu-inicio").style.display = "none";
  document.getElementById("chat").style.display = "block";
  mostrarMensaje(nombreOjitos + ": Hola, soy " + nombreOjitos + ". ¿En qué te ayudo?");
  hablarEnVozAlta("Hola, soy " + nombreOjitos + ". ¿En qué te ayudo?");
}

function mostrarMensaje(texto) {
  let caja = document.getElementById("mensajes");
  let p = document.createElement("p");
  p.textContent = texto;
  caja.appendChild(p);
}

function enviarMensaje() {
  let input = document.getElementById("texto-usuario");
  let texto = input.value.toLowerCase();
  if (texto === "") return;

  mostrarMensaje("Vos: " + input.value);
  input.value = "";

  let respuesta = "";

  if (texto.includes("hora")) {
    let ahora = new Date();
    respuesta = "Son las " + ahora.getHours() + ":" + ahora.getMinutes();
  } else if (texto.includes("ley") || texto.includes("discapacidad")) {
    respuesta = "En Argentina existe la Ley 22.431, de protección integral de personas con discapacidad. Te da derechos en salud, trabajo, transporte y educación.";
  } else if (texto.includes("traduc")) {
    respuesta = "Pegame el texto que querés traducir y decime a qué idioma. Por ejemplo: traducí esto al inglés.";
  } else if (texto.includes("horoscopo") || texto.includes("horóscopo")) {
    respuesta = "¿Cuál es tu signo? Decímelo y te digo tu horóscopo del día.";
  } else if (texto.includes("desayuno") || texto.includes("vivencia")) {
    respuesta = "Tu vivencia de desayuno: usás pava eléctrica, dejás la taza en la mesa y ponés el dedo arriba para saber cuándo está llena.";
  } else if (texto.includes("cocinar") || texto.includes("freidora")) {
    respuesta = "Tu vivencia de cocina: usás la freidora de aire, con botones y temporizador. Cocinás empanadas, bifes, pechuga y hamburguesas. Ser ordenado es la clave.";
  } else if (texto.includes("hola")) {
    respuesta = "Hola, soy " + nombreOjitos + ". ¿En qué te ayudo?";
  } else {
    respuesta = "Te escuché. En la versión completa te voy a responder con todo el cerebro de Ojitos. Por ahora sé responder: hora, leyes, traducir, horóscopo, desayuno y cocina.";
  }

  mostrarMensaje(nombreOjitos + ": " + respuesta);
  hablarEnVozAlta(respuesta);
}
function seleccionarVoz(preferencia) {
  const voces = window.speechSynthesis.getVoices();
  const vocesEspanol = voces.filter(v => v.lang.toLowerCase().startsWith("es"));

  if (preferencia === "masculina") {
    // Busca nombres comunes de voces masculinas en español (Microsoft/Windows y otros)
    const masculina = vocesEspanol.find(v =>
      /pablo|diego|jorge|raul|raúl|tomas|tomás|mateo|martin|martín|alvaro|álvaro|carlos|male|hombre/i.test(v.name)
    );
    if (masculina) return masculina;
  } else {
    const femenina = vocesEspanol.find(v =>
      /sabina|helena|elena|camila|sofia|sofía|lucia|lucía|mia|mía|paloma|female|mujer/i.test(v.name)
    );
    if (femenina) return femenina;
  }

  // Respaldo: primera voz en español disponible o la que elija el navegador
  return vocesEspanol[0] || null;
}

function hablarEnVozAlta(texto) {
  window.speechSynthesis.cancel();
  let vozHabla = new SpeechSynthesisUtterance(texto);
  vozHabla.lang = "es-AR";

  const vozElegida = seleccionarVoz(voz);
  if (vozElegida) {
    vozHabla.voice = vozElegida;
    vozHabla.lang = vozElegida.lang;
  }

  // Ajuste suave extra solo si no se encontró una voz masculina real
  if (voz === "masculina" && (!vozElegida || !/pablo|diego|jorge|raul|raúl|tomas|tomás|mateo|martin|martín|alvaro|álvaro|carlos|male|hombre/i.test(vozElegida.name))) {
    vozHabla.pitch = 0.8;
  } else {
    vozHabla.pitch = 1.0;
  }

  window.speechSynthesis.speak(vozHabla);
}


function hablar() {
  alert("En la próxima versión, acá vas a poder hablar con el micrófono. Por ahora escribí en el cuadrito.");
}

// Enter para enviar
document.getElementById("texto-usuario").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    enviarMensaje();
  }
});