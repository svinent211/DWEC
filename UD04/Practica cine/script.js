// Platea
const contenidor = document.querySelector(".contenidor");
// Seients
const seients = document.querySelectorAll(".fila .seient:not(.ocupat)");
console.log(seients);
// info
const contador = document.getElementById("contador");
const total = document.getElementById("total");
// Llista de selecció
const peliculaSelect = document.getElementById("pelicula");

let preuDelTiquet = +peliculaSelect.value;


ompleUI();


// Funcions

function actualitzaSeleccioSeients() {
    const seientsSeleccionats = document.querySelectorAll('.fila .seient.seleccionat');
    
    const seientsIndex = [...seientsSeleccionats].map(seient => [...seients].indexOf(seient));
    localStorage.setItem('seientsSeleccionats', JSON.stringify(seientsIndex));
    const contadorSeientsSeleccionats = seientsSeleccionats.length;
    contador.innerText = contadorSeientsSeleccionats;
    total.innerText = contadorSeientsSeleccionats * preuDelTiquet;
}

function guardaInfoPelicula(indexPelicula, preuPelicula) {
    console.log('22')
    localStorage.setItem('indexPeliculaSeleccionada', indexPelicula);
    localStorage.setItem('preuPeliculaSeleccionada', preuPelicula);
}

function ompleUI() {
    const seientsSeleccionats = JSON.parse(localStorage.getItem('seientsSeleccionats'));

    if(seientsSeleccionats !== null && seientsSeleccionats.length > 0) {
        seients.forEach((seient, index) => {
            if(seientsSeleccionats.indexOf(index) > -1) {
                seient.classList.add('seleccionat');
            }
        });
    }

    const indexPeliculaSeleccionada = localStorage.getItem('indexPeliculaSeleccionada');
    if(indexPeliculaSeleccionada !== null) {
        peliculaSelect.selectedIndex = indexPeliculaSeleccionada;
    }

    const preuPeliculaSeleccionada = localStorage.getItem('preuPeliculaSeleccionada');
    if(preuPeliculaSeleccionada !== null) {
        preuDelTiquet = +preuPeliculaSeleccionada;
    }
    }


// Events
contenidor.addEventListener('click', (e) => {
    if(e.target.classList.contains('seient') && !e.target.classList.contains('ocupat')) {
        e.target.classList.toggle('seleccionat');
        
        actualitzaSeleccioSeients();
    }

});


peliculaSelect.addEventListener('change', (e) => {
    preuDelTiquet = +e.target.value;
    guardaInfoPelicula(e.target.selectedIndex, e.target.value);


    actualitzaSeleccioSeients();
});

actualitzaSeleccioSeients();