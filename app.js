
let numeroSecreto = 0;
let intentos = 0;
let lista = [];
let numeroMaximo = 3;

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function verificarIntento(){
    let numeroUsuario = parseInt(document.getElementById("valorUsuario").value);
  
    if (numeroUsuario === numeroSecreto){
        asignarTextoElemento('p', `Felicidades, acertaste el número secreto.<br>Lo lograste en ${intentos} ${(intentos === 1) ? 'intento' : 'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else{
        if (numeroUsuario > numeroSecreto){
            asignarTextoElemento('p', 'El número secreto es menor.');
        }
        else{
            asignarTextoElemento('p', 'El número secreto es mayor.');
        }
        intentos ++;
        limpiarCampo ();
        }    
    return;

}   


function limpiarCampo (){
    document.getElementById("valorUsuario").value = "";
}

function generarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    if (lista.length == numeroMaximo){
        asignarTextoElemento('p', 'Felicidades, Adivinaste todos los números.');
        document.getElementById("intentar").setAttribute("disabled",true);
        
    } else{
        if (lista.includes(numeroGenerado)){
            return generarNumeroSecreto();
        }else{
            lista.push(numeroGenerado);
            return numeroGenerado;
        }
    }

}

function reiniciarJuego(){
    limpiarCampo();
    condicionesIniciales();
    document.getElementById("reiniciar").setAttribute("disabled",true);
}

function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del número secreto!');
    asignarTextoElemento('p', 'Elija un número del 1 al 10');
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
     
}

condicionesIniciales();

