let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 100; // Máximo número a adivinar

function asignarTextoElemento(elemento , texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    

    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('h1', `¡Acertaste el número secreto en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'} !`);
        asignarTextoElemento('p', `¡Felicidades! el número es ${numeroSecreto}.`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //El usuario no acertó.
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es menor, Intenta de nuevo.');
        } else {
            asignarTextoElemento('p', 'El número secreto es mayor, Intenta de nuevo.');
        }
        intentos++;
        limpiarCajaTexto();
    }
        return;
} 

function limpiarCajaTexto() {
    document.querySelector('#valorUsuario').value = '';
}


function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo)+1;          
    // Genera un número aleatorio entre 1 y 100

        console.log(numeroGenerado);
        console.log(listaNumerosSorteados);

    //Si ya sorteamos todos los números
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('h1', '¡Todos los números han sido sorteados!');
        asignarTextoElemento('p', 'Reinicia el juego para volver a jugar.');
    } else {
        // Si el número generado esta en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            // Llamar a la función de nuevo para generar un nuevo número
            return generarNumeroSecreto();
        } else {
            // Si el número no está en la lista, agregarlo a la lista
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales() {
    asignarTextoElemento('h1', '¡Juego del número secreto!');
    asignarTextoElemento('p', `Adivina el número secreto del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    //Limpiar caja
        limpiarCajaTexto();
    //Indicar mensaje de números
    //Generar un nuevo número aleatorio
    //Inicializar intentos
        condicionesIniciales();
    //Deshabilitar el botón de nuevo juego
    document.getElementById('reiniciar').setAttribute('disabled', 'true');
}

condicionesIniciales();


 


