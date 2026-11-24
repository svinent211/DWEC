const comptador = document.getElementById("comptador");
const botoComptar = document.getElementById("botoComptar");
const botoDesactivar = document.getElementById("botoDesactivar");
const missatge = document.getElementById("missatge");

let clicks = 0;

function comptarClicks() {
    clicks += 1;
    comptador.textContent = clicks;
}

function desactivarComptador() {
    botoComptar.removeEventListener('click', comptarClicks);
    botoComptar.disabled = true;
    missatge.textContent = "El gestor s'ha eliminat";
}


botoComptar.addEventListener("click", comptarClicks); // Hay que ponerlo sin parentesis
botoDesactivar.addEventListener("click", desactivarComptador);


