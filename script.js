
var colores = ["#ffdac3","#ffc3d6","#fffdc3","#c3ffc5","#d5c3ff"]
var contador = 0
var fondo = document.querySelector("body")
function cambiar(){
    fondo.style.backgroundColor = colores[contador]
    contador++
    if (contador == 5) {
        contador = 0
function login() {
    let usuario = document.getElementById("usuario").value;
    let password = document.getElementById("password").value;

    if (usuario === "mario" && password === "1234") {
        alert("Correcto");
    } else {
        alert("Usuario o contraseña incorrectos");
    }
<<<<<<< HEAD
}
const fuentes = [
    "Arial",
    "Georgia",
    "Courier New",
    "Verdana",
    "Tahoma",
    "Times New Roman"
];

let indice = 0;

const boton = document.getElementById("cambiarFuente");

boton.addEventListener("click", () => {
    indice = (indice + 1) % fuentes.length;
    document.body.style.fontFamily = fuentes[indice];
});
function regresarInicio() {
    alert("Regresando al inicio...");
    window.location.href = "index.html";
}
=======
}
>>>>>>> Edwin
