const afegirProducte = document.getElementById("afegirProducte");
const totalFavorits = document.getElementById("totalFavorits");
const llistaProductes = document.getElementById("llistaProductes");

let seguentId = 4;
let productes = [
    {id: 1, nom: 'Teclat', preu: 49.99, favorit: false},
    {id: 2, nom: 'Ratoli', preu: 19.95, favorit: true},
    {id: 3, nom: 'Pantalla', preu: 199.90, favorit: false}

];


// Functions
function renderitzar() {
    llistaProductes.replaceChildren(...productes.map(crearTargeta));
    totalFavorits.textContent = productes.filter(producte => producte.favorit).length;
}

function gestionarClicProductes(e) {

    const boto = e.target.closest('button[data-accio]');

    if(!boto || !llistaProductes.contains(boto)) return;

    const targeta = boto.closest('.producte');
    const id = Number(targeta.dataset.id);
    const accio = boto.dataset.accio;
    console.log(targeta,id,accio)
    if(accio === 'favorit') {
        productes = productes.map((p) => 
            p.id === id ? {...p, favorit: !p.favorit} : p
        );
    }
    
    if(accio === 'eliminar') {
        productes = productes.filter(producte => producte.id !== id);
    }
    renderitzar();
}

function afegirUnProducte() {
    productes = [...productes, 
                {id: seguentId, nom: `Producte ${seguentId}`, preu: 10 + seguentId, favorit: false}];
    seguentId += 1;
    renderitzar();
}

function crearTargeta(producte) {
    const article = document.createElement('article');
    article.className = 'producte';
    article.classList.toggle('producte-favorit', producte.favorit);
    // data-*
    article.dataset.id = producte.id;
    article.innerHTML = `
    <h2>${producte.nom}</h2>
    <p>${producte.preu.toFixed(2)}€</p>
    <div class="fila">
        <button data-accio="favorit">
        ${producte.favorit ? 'Treure de favorits' : 'Afegir a favorits'}</button>
        <button class="eliminar" data-accio="eliminar">Eliminar</button>
    </div>
    `;
    return article;
    
}


// Events
llistaProductes.addEventListener("click", gestionarClicProductes);
afegirProducte.addEventListener("click", afegirUnProducte);

renderitzar();
