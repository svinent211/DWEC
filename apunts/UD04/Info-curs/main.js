const botoPanell = document.getElementById("botoPanell");
const panellInformacio = document.getElementById("panellInformacio");

function establirPanellObert(boto, panell, obert) {
    panell.hidden = !obert;

    panell.classList.toggle('panell--obert', obert);
    
    if(obert) {
        boto.textContent = 'Amagar informació';
    }else {
        boto.textContent = 'Mostrar informació';
    }
}


botoPanell.addEventListener("click", () => {
    const nouEstatObert = panellInformacio.hidden;
    establirPanellObert(botoPanell, panellInformacio, nouEstatObert);
});