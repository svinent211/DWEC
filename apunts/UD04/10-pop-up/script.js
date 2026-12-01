const boto = document.querySelector('button');
const popupEnvoltori = document.querySelector('.popup-envoltori');
const popupTanca = document.querySelector('.popup-tanca');

boto.addEventListener('click', () => {
    popupEnvoltori.style.display = 'block';
});

popupTanca.addEventListener('click', () => {
    popupEnvoltori.style.display = 'none';

});

popupEnvoltori.addEventListener('click', e => {
    if(e.target.className === 'popup-envoltori') {
        popupEnvoltori.style.display = 'none';
    }
});