const form = document.getElementById('form');
const nomusuari = document.getElementById('nomusuari');
const email = document.getElementById('email');
const password = document.getElementById('password');
const password2 = document.getElementById('password2');

// Funcions

function mostraError(input, missatge) {
    const formControl = input.parentElement;
    formControl.className = 'form-control error';
    const label = formControl.querySelector('label');
    const small = formControl.querySelector('small');
    small.innerText = label.innerText + ': ' + missatge;

}

function mostraCorrecte(input) {
    const formControl = input.parentElement;
    formControl.className = 'form-control correcto';
}

function esValidEmail(email) {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLocaleLowerCase());
}

function esObligatori(inputArray) {
    inputArray.forEach((input) => {
    
    if(input.value.trim() === '') {
        mostraError(input, 'és obligatori');
    }else {
        mostraCorrecte(input);
    }
    });
}

function comprovaLongitud(input, min, max) {
    if(input.value.length < min) {
        mostraError(input, `ha de tenir almenys ${min} caràcters`);
    } else if(input.value.length > max) {
        mostraError(input, `no ha de tenir més de ${max} caràcters`);
    }else {
        mostraCorrecte(input);
    }
}

comprovaContrasenyesIguals = (input1, input2) => {
    if(input1.value !== input2.value) {
        mostraError(input2, 'les contrasenyes no coincideixen');
    } else {
        mostraCorrecte(input2);
    }
}


// Esdeveniments
form.addEventListener('submit', e => {
    e.preventDefault();

    esObligatori([nomusuari, email, password, password2]);

    comprovaLongitud(nomusuari, 3, 15);
    comprovaLongitud(password, 6, 25);
    esValidEmail(email);
    comprovaContrasenyesIguals(password, password2);    

});