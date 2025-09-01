function longitud() {
  let cadena1 = document.getElementById("cadena1").value;
  document.getElementById("resultado").innerText = "Longitud: " + cadena1.length;
}

function concatenar() {
  let cadena1 = document.getElementById("cadena1").value;
  let cadena2 = document.getElementById("cadena2").value;
  document.getElementById("resultado").innerText = "Concatenación: " + cadena1 + cadena2;
}

function potenciaCadena() {
  let cadena1 = document.getElementById("cadena1").value;
  let n = parseInt(document.getElementById("potencia").value);
  document.getElementById("resultado").innerText = "Potencia: " + cadena1.repeat(n);
}

function inversa() {
  let cadena1 = document.getElementById("cadena1").value;
  let invertida = cadena1.split("").reverse().join("");
  document.getElementById("resultado").innerText = "Inversa: " + invertida;
}
