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