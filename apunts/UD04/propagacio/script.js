const exterior = document.getElementById("exterior");
const interior = document.getElementById("interior");
const boto = document.getElementById("boto");
const netejar = document.getElementById("netejar");
const registre = document.getElementById("registre");

// Functions

function crearGestor(nom, fase) {
    return function() {
        escriure(`${fase}: ${nom}`);
    }    
}

function escriure(text) {
    registre.textContent += `${text}\n`;
}

// Events
exterior.addEventListener("click", crearGestor('exterior','captura'), true);
interior.addEventListener("click", crearGestor('interior','captura'), true);

boto.addEventListener("click", crearGestor('boto', 'objectiu'));

exterior.addEventListener("click", crearGestor('exterior','burbuja'));
interior.addEventListener("click", crearGestor('interior','burbuja'));

netejar.addEventListener("click", ()=> {
    registre.textContent = '';
});