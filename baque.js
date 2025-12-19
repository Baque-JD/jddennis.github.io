let nombre = prompt("Ingrese su nombre completo:");
let fecha = new Date(prompt("Ingrese su fecha de nacimiento (YYYY-MM-DD):"));
let sangre = prompt("Ingrese su tipo de sangre:");
let altura = parseFloat(prompt("Ingrese su altura en pulgadas:"));
let peso = parseFloat(prompt("Ingrese su peso en kilogramos:"));
let sexo = prompt("Ingrese su sexo (M/F):");

let alturaCm = (altura * 2.54).toFixed(1);
let pesoLb = (peso * 2.20462).toFixed(1);

let hoy = new Date();
let edad = hoy.getFullYear() - fecha.getFullYear();
if (hoy.getMonth() < fecha.getMonth() || 
   (hoy.getMonth() === fecha.getMonth() && hoy.getDate() < fecha.getDate())) {
  edad--;
}

let icono = sexo.toUpperCase() === "M" ? "🧑" : "👩‍🦰";

document.getElementById("tarjeta").innerHTML = `
  <h3>Información del Usuario</h3>
  ${icono}<br>
  Nombre: ${nombre}<br>
  Tipo de sangre: ${sangre}<br>
  Altura: ${alturaCm} cm<br>
  Peso: ${pesoLb} lbs<br>
  Edad: ${edad} años
`;
