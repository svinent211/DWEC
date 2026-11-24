const barra = document.querySelector('#barra');
const selectorPercentatge = document.querySelector('#selectorPercentatge');
const valorPercentatge = document.querySelector('#valorPercentatge');

const formulari = document.querySelector('#formulari');
const nom = document.querySelector('#nom')
const missatge = document.querySelector('#missatge');



function actualitzarProgres(percentatge) {
    // Limitar a entre 0 i 100
    const percentatgeValid = Math.max(0, Math.min(100, percentatge));
    // Actualitzar barra visual
    barra.style.width = `${percentatgeValid}%`;
    // Afegir propietat progres
    barra.style.setProperty("--progres", percentatgeValid);
    // Canviar Progres actual en texte
    valorPercentatge.textContent = percentatgeValid;
}

function mostraMissatge(text, hiHaError) {
    missatge.textContent = text;
    missatge.classList.toggle("missatge--error", hiHaError);
}

selectorPercentatge.addEventListener("input", ()=> {
    const percentatge = Number(selectorPercentatge.value);
    actualitzarProgres(percentatge);

});

formulari.addEventListener("submit", (event) => {
    event.preventDefault();

    const nomForm = nom.value.trim();
    const hiHaError = nomForm === "";
    if(hiHaError) {
        mostraMissatge("El nom és obligatori", true);
        nom.focus();
        return;
    }
    mostraMissatge(`Dades correctes. Hola ${nomForm}`, false);
});

actualitzarProgres(0);