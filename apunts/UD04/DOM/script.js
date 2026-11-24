const app = document.querySelector('#app');
const titol = document.querySelector('main h1');
const missatge = document.querySelector('.missatge');
const missatges = document.querySelectorAll('.missatge');
const avis = document.querySelector(".avis");

console.log(app);
console.log(titol);
console.log(missatge);
console.log(missatges);

missatges.forEach(m => console.log(m));

if(!missatges) {
    throw new Error("El missatge no existeix");
} else {
    console.log("El missatge existeix")
}

console.log('Avis: ', avis);
avis.textContent = "Sense cap missatge important";
console.log('Avis: ', avis);
avis.innerHTML = '<strong>Sense cap missatge important</strong>';
console.log('Avis: ', avis);



// append(... node)
const article = document.createElement('article');
article.className = 'targeta';

const titulo = document.createElement('h2');
titulo.textContent = 'Teclat';

const preu = document.createElement('p');
preu.textContent = '39.99€';



article.append(titulo, preu);
document.querySelector('#llista-articles').append(article);
// prepend(...node) --> insertar al principi
const prepend = document.createElement('h4');
prepend.textContent = 'Prepend';
article.prepend(prepend);

// before(...node) --> insertar abans de l'element
const before = document.createElement('p');
before.textContent = 'Before';
preu.before(before);
// after(...node)
const after = document.createElement('p');
after.textContent = 'After';
before.after(after);
// replaceWith(node)
const replace = document.createElement('p');
replace.textContent = 'Replace';
before.replaceWith(replace);
// remove()
replace.remove();


// Crear articulo, poner classe targeta, crear parrafo, mostrar precio toFixed(2)

function crearTargeta(producte) {
    const articulo = document.createElement('article');
    articulo.className = 'targeta';
    articulo.id = productes.id


    const titol = document.createElement('h2');
    titol.textContent = producte.titol;
    const precio = document.createElement('p');
    precio.textContent = `${producte.preu.toFixed(2)}€ · ${producte.estoc} unitats`;

    articulo.append(titol, precio);
    return articulo;

}



const llistaArticles = document.querySelector("#llista-articles");

const productes = [
    {id: 1, titol: 'Teclat', preu: 45.99, estoc: 60},
    {id: 2, titol: 'Monitor', preu: 425.99, estoc: 9},
    {id: 3, titol: 'Ratoli', preu: 23.99, estoc: 200}
];

function renderitzarProductes(productes, contenidor) {


    contenidor.replaceChildren(); // Buidar contenidor
    const fragment = document.createDocumentFragment()
    productes.forEach((producte)=> {
        fragment.append(crearTargeta(producte));
    })
    contenidor.append(fragment);
}

renderitzarProductes(productes, llistaArticles);

// Navegació per l'arbre
// parentElement            Element pare
console.log(titol.parentElement);
// children                 Col·lecció dels elements fills
console.log(app.children);
// firstElementChild        Primer element fill
console.log(app.firstElementChild);
// lastElementChild         Darrer element fill
console.log(app.lastElementChild);

// nextElementSibling       Germà següent     

// previousElementSibling   Germà anterior     
// closest('selector')      Element més próxim que coincideix amb el selector



const inputNom = document.getElementById('nom');
inputNom.value = 'Josep';
console.log(inputNom.getAttribute('value')); // attribute a HTML
console.log(inputNom.value); //Valor actual
console.log(inputNom.disabled);


// hasAttribute
// toggleAttribute
const documentacio = document.querySelector('#documentacio');
documentacio.setAttribute('href', 'https://fcbarcelona.cat');
documentacio.setAttribute('target', '_blank');
console.log(documentacio.hasAttribute('gkubgi'));
documentacio.toggleAttribute('href');
documentacio.toggleAttribute('href');

const targeta = document.querySelector('.targeta');
targeta.classList.add('destacada');
targeta.classList.add('oculta');
targeta.classList.remove('oculta');
targeta.classList.toggle('seleccionar');
targeta.classList.toggle('esgotada', producte.estoc === 0);