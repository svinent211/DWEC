const formulari = document.getElementById("formulari");
const nomForm = document.getElementById("nom");
const correuForm = document.getElementById("correu");
const missatge = document.getElementById("missatge");

// funcions
function validarCorreu(correu) {
    return correu.includes('@') && correu.includes('.');
}

function procesarFormulari(e) {
    e.preventDefault();

    const nom = nomForm.value.trim();
    const correu = correuForm.value.trim();

    // Validaciones
    if(nom.length < 2 || !validarCorreu(correu)) {
        missatge.textContent = 'Revisa el nom i el correu';
        missatge.className = 'error';
        return;
    }

    missatge.textContent = `Inscripcio registrada per a ${nom}`;
    missatge.className = 'correcte';

    formulari.reset();
    

}

// Esdeveniments
formulari.addEventListener("submit", procesarFormulari);