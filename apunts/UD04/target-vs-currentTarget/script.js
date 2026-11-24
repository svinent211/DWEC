const panell = document.getElementById("panell");
const botoCompra = document.getElementById("botoCompra");
const registre = document.getElementById("registre");

// Funcions
function mostrarEvent(e) {
    const linies = [`Tipus: ${e.type}`, 
                    `Origen real (target): ${e.target}`,
                    `Element amb el gestor (currentTarget): ${e.currentTarget}`  ];

    registre.textContent += linies.join('\n');
    console.log(linies);
}


// Esdeveniments
botoCompra.addEventListener("click", mostrarEvent);



registre.addEventListener("click", (e) => {

});

