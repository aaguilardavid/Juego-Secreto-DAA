//let titulo = document.querySelector('h1');
//titulo.innerHTML = 'Hora del desafío';

//let parrafo =document.querySelector('p');
//parrafo.innerHTML = 'Inidica un número del 1 al 10'

let numeroSecreto = 0;
let intentos= 1;
let NumSorteados=[];
let numMax=10;
console.log(numeroSecreto);


function asignarTextoElemento(elemento,texto){
let elementoHTML = document.querySelector(elemento);
elementoHTML.innerHTML = texto;
}

function  VerificarIntento(){
    let numUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(intentos);
    //alert('click desde el botón');
    console.log(typeof(numUsuario)); 
    
    console.log(numUsuario===numeroSecreto);

    if (numUsuario===numeroSecreto){
        asignarTextoElemento('p', `Acertaste el número secreto en ${intentos}
         ${intentos===1 ? 'vez' : 'veces'}`);
         document.getElementById('reiniciar').removeAttribute('disabled');

    } else {
        //el usuario no acertó
        if (numUsuario>numeroSecreto){
            asignarTextoElemento('p','El número secreto es menor')
        } else {
            asignarTextoElemento('p','El número secreto es mayor')
        }
        intentos++;
        limpiarbox();
    }
    return;
}

 function limpiarbox(){
    //let valorcaja=document.querySelector('#valorUsuario');
    //valorcaja.value='';
    valorcaja=document.querySelector('#valorUsuario').value='';

 }

function GenerarNumSecreto(){
    let numGenerado = Math.floor(Math.random()*10)+1;
    console.log(numGenerado);
    console.log(NumSorteados);

    //si ya se sortearon todos los números
    if (NumSorteados.length==numMax){
        asignarTextoElemento('p','Ya se sortearon todos los números disponibles')
    }
    else{

    //si el # generado está en la lista se hace la operación 
    if (NumSorteados.includes(numGenerado)){
        return GenerarNumSecreto();

    } else {
        NumSorteados.push(numGenerado);
        return numGenerado;
    }
    }
}

function CondicionesIniciales(){
    asignarTextoElemento('h1','Juego del número secreto');
    asignarTextoElemento('p',`Ingresa un número del 1 al ${numMax}`);
    //Generar número secreto aleatorio
    numeroSecreto=GenerarNumSecreto();
     //Inicializar contador de intentos
     intentos=1;
}

function RestartJuego(){
    //limpiar caja
    limpiarbox();
    CondicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled','true');
}


CondicionesIniciales();