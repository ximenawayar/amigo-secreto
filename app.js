let nombres = [];

function agregarNombre() {
  const input = document.getElementById("nombre");
  const nombre = input.value.trim();

  if (nombre === "") {
    alert("Por favor, ingresa un nombre.");
    input.focus();
    return;
  }

  nombres.push(nombre);
  input.value = "";
  actualizarLista();
  input.focus();
}

function eliminarNombre(indice) {
  nombres.splice(indice, 1);
  actualizarLista();
}

function actualizarLista() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";

  nombres.forEach((nombre, index) => {
    const li = document.createElement("li");
    li.textContent = nombre ;
    
    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "X";
    botonEliminar.onclick = () => eliminarAmigo(index);
    
    li.appendChild(botonEliminar);
    lista.appendChild(li);
  });
}

function sortearNombre() {
  if (nombres.length === 0) {
    alert("Agrega al menos un nombre antes de sortear.");
    return;
  }
  
  const indiceAleatorio = Math.floor(Math.random() * nombres.length);
  const nombreSorteado = nombres[indiceAleatorio];

  document.getElementById("resultado").textContent = `Tu amigo secreto es: ${nombreSorteado}`;
}

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("amigo");

  input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      agregarAmigo();
    }
  });

  input.focus();
});