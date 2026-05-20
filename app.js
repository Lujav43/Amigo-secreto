const nombres = [];


function limpiar() {
  document.getElementById("amigo").value = " ";
}

function lista() {
  let len = nombres.length;

  let text = "";
  for (let i = 0; i < len; i++) {
    text += nombres[i] + "<br>";
  }
  document.getElementById("listaAmigos").innerHTML= text;
}

function agregarAmigo() {
  var nombre = document.getElementById("amigo").value;

  if (nombre == " ") {
    alert("Por favor, inserte un nombre")
  }
  else {
    nombres.push(nombre);
    lista();
    limpiar();

  }

}