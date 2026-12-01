const botoOnce = document.getElementById('botoOnce');
const activar = document.getElementById('activar');
const desactivar = document.getElementById('desactivar');
const missatge = document.getElementById('missatge');

let controlador;

// Funcions

function activarSeguiment() {
    
    controlador?.abort();

    controlador = new AbortController();

    document.addEventListener('mousemove', e => {
        missatge.textContent = `Ratoli: ${e.clientX}, ${e.clientY}`
    }, {signal: controlador.signal});

}

function desactivarSeguiment() {
    controlador?.abort();
    missatge.textContent = 'Seguiment desactivat.';

}

// Esdeveniments
botoOnce.addEventListener('click', () => {
    console.log('Aquest gestor ja no es tornarà a executar.')
    missatge.textContent = 'Aquest gestor ja no es tornarà a executar.';

}, {once: true}); //once solo se disparará el evento una vez
// capture, passive, signal

activar.addEventListener('click', activarSeguiment);
desactivar.addEventListener('click', desactivarSeguiment);
