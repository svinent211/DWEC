const formulari = document.getElementById("formulariTasques");
const textTasca = document.getElementById("textTasca");
const resum = document.getElementById("resum");
const llistaTasques = document.getElementById("llistaTasques");

let seguentId = 3;
let tasques = [
    {id: 1, text: 'CRUD Customer', completada: true},
    {id: 2, text: 'Desenvolupar un projecte en JS', completada: false}
]

// functions

function crearElementTasca(tasca) {
    const element = document.createElement('li');

    element.dataset.id = tasca.id;
    element.classList.toggle('completada', tasca.completada);
    element.innerHTML = `
    <input type="checkbox" data-accio="alternar" ${tasca.completada ? 'checked' : ''}>
    <span>${tasca.text}</span>
    <button class="eliminar" data-accio="eliminar">Eliminar</button>
    `;
    return element;
}

function afegirTasca(e) {
    e.preventDefault();

    const textAux = textTasca.value.trim();
    if(!textAux) return;

    tasques = [...tasques, {id: seguentId, text: textAux, completada: false}];
    seguentId++;
    formulari.reset();
    renderitzar();

}

function gestionarCanvi(e) {
    if(!e.target.matches('[data-accio="alternar')) return;

    const id = Number(e.target.closest('li').dataset.id);

    tasques = tasques.map(tasca =>
        tasca.id === id ? {...tasca, completada: !tasca.completada} : tasca
    );
    renderitzar();

}

function gestionarClic(e) {
    const boto = e.target.closest('[data-accio="eliminar"]');
    if(!boto) return;
    const id = Number(boto.closest('li').dataset.id);
    tasques = tasques.filter(t => t.id !== id);
    renderitzar();
}

function renderitzar() {
    llistaTasques.replaceChildren(...tasques.map(crearElementTasca));
    const pendents = tasques.filter(tasca => !tasca.completada).length;
    resum.textContent = `Pendents: ${pendents}`;
}

// events
formulari.addEventListener('submit', afegirTasca);
llistaTasques.addEventListener('change', gestionarCanvi);
llistaTasques.addEventListener('click', gestionarClic);


renderitzar();
