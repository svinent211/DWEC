const tema = document.getElementById("tema");
const formulariTasca = document.getElementById("formulariTasca");
const textTasca = document.getElementById("textTasca");
const filtre = document.getElementById("filtre");
const eliminarCompletades = document.getElementById("eliminarCompletades");
const esborrarTot = document.getElementById("esborrarTot");
const resum = document.getElementById("resum");
const llistaTasques = document.getElementById("llistaTasques");
const senseResultats = document.getElementById("senseResultats");

const CLAUS = {
  tasques: 'dwec-s22-tasques',
  filtre: 'dwec-s22-filtre',
  tema: 'dwec-s22-tema'
};

const versioActual = 1;

let estat = carregarEstat();

// Functions

function estatInicial() {
    return {versio: versioActual, tasques: [] };
}

function normalitzarEstat(dades) {
    if(Array.isArray(dades)) {
        return { versio: versioActual, tasques: dades };
    }

    if (!dades || !Array.isArray(dades.tasques)) {
        return estatInicial();
    }

    return { versio: versioActual,
        tasques: dades.tasques.filter((tasca)=>
            Number.isFinite(tasca.id) && typeof tasca.text === 'string' &&
            typeof tasca.completada === 'boolean'    
        )
    }
}

function carregarEstat() {
    try {
        const textDesat = localStorage.getItem(CLAUS.tasques);
        if (textDesat === null) return estatInicial();
        return normalitzarEstat(JSON.parse(textDesat));
    } catch(error) {
        console.warn("No s'ha pogut recuperar l'estat.");
        return estatInicial();
    }
}

function desarEstat() {
    localStorage.setItem(CLAUS['tasques'], JSON.stringify(estat));
}

function llegirCookie(nom) {
    const prefix = `${encodeURIComponent(nom)}`;
    const cookie = document.cookie
    .split('; ')
    .find(fragment => fragment.startsWith(prefix));

    return cookie ? decodeURIComponent(cookie.slice(prefix.length)) : null;
}

function desarCookie(nom, valor, dies) {
    const segons = dies*24*60*60;
    document.cookie = `${encodeURIComponent(nom)}=${encodeURIComponent(valor)};max-age=${segons};path=/;SamSite=Lax`;
}

function carregarPreferencies() {
    const filtreDesat = sessionStorage.getItem(CLAUS.filtre) ?? 'totes';
    const temaDesat = llegirCookie(CLAUS.tema) ?? 'clar';

    filtre.value = filtreDesat;
    tema.value = temaDesat;
    document.body.classList.toggle('tema-fosc', temaDesat === 'fosc');
}

function crearElementTasca(tasca) {
    const element = document.createElement('li');
    element.className = 'tasca';
    element.classList.toggle('tasca-completada', tasca.completada);
    element.id = `tasca-${tasca.id}`;

    const casella = document.createElement('input');
    casella.type = 'checkbox';
    casella.checked = tasca.completada;
    casella.classList.add('accio-alternar');
    
    const text = document.createElement('span');
    text.textContent = tasca.text;

    const boto = document.createElement('button');
    boto.type = 'button';
    boto.className = 'perill';
    boto.classList.add('accio-eliminar');
    boto.textContent = 'Eliminar';

    element.append(casella, text, boto);
    return element;
}

function obtenirTasquesVisibles() {
    if(filtre.value === 'pendents') {
        return estat.tasques.filter(tasca => !tasca.completada);
    }
    if(filtre.value === 'completades') {
        return estat.tasques.filter(tasca => tasca.completada)
    }
    return estat.tasques;
}


function afegirTasca(e) {
    e.preventDefault();
    const text = textTasca.value.trim();
    if(!text) return;
    estat = {...estat, tasques: [...estat.tasques, {id: Date.now(), text, completada: false}]};

    formulariTasca.reset();

    desarEstat();
    renderitzar();
}

function gestionarLlista(e) {
    const control = e.target.closest('.accio-alternar, .accio-eliminar');
    if(!control) return;

    const id = Number(control.closest('.tasca').id.replace('tasca-', ''));
    const accio = control.classList.contains('accio-alternar') ? 'alternar' : 'eliminar';

    if(accio === 'alternar' && e.type !== 'change') return;
    if(accio === 'eliminar' && e.type !== 'click') return;

    if(accio === 'alternar') {
        estat = {...estat, 
            tasques: estat.tasques.map(tasca => tasca.id == id ? 
                {...tasca, completada: !tasca.completada} : tasca)};

    }

    if(accio = 'eliminar') {
        estat = {...estat, tasques: tasques.filter(tasca = tasca.id !== id)};
    }

    desarEstat();
    //

}
function renderitzar() {
    const visibles = obtenirTasquesVisibles();
    llistaTasques.replaceChildren(...visibles.map(crearElementTasca));

    const completades = estat.tasques.filter(tasca => tasca.completada).length;
    resum.textContent = `${completades} de ${estat.tasques.length} tasques completades`;

    senseResultats.hidden = visibles.length > 0;
    eliminarCompletades.disabled = completades === 0;
    esborrarTot.disabled = estat.tasques.length === 0;
}

// Esdeveniments

formulariTasca.addEventListener('submit', afegirTasca);
llistaTasques.addEventListener('click', gestionarLlista);
llistaTasques.addEventListener('change', gestionarLlista);

filtre.addEventListener('change', () => {
    sessionStorage.setItem(CLAUS.filtre, filtre.value);
    renderitzar();
});

tema.addEventListener('change', () => {
    document.body.classList.toggle('tema-fosc', tema.value === 'fosc');
    desarCookie(CLAUS.tema, tema.value, 30);
});

eliminarCompletades.addEventListener('click', () => {
    estat = {
        ...estat,
        tasques: estat.tasques.filter(tasca => !tasca.completada)
    };
    desarEstat();
    renderitzar();
});

esborrarTot.addEventListener('click', () => {
    if(!confirm("Vols eliminar totes les tasques?")) return;
    estat = estatInicial();
    renderitzar();
});

window.addEventListener('storage', e => {
    if(e.key === CLAUS.tasques) {
        estat = carregarEstat();
    };
    renderitzar();
});

carregarPreferencies();
renderitzar();