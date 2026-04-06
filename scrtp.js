

const display = document.querySelector('h2')
const botaoIniciar = document.querySelector('.ativo')
let segundo = 0
let minuto = 0
let hora = 0
let intervalo = null

function formatar(tempo) {
    return tempo < 10 ? `0${tempo}` : tempo;
}

function btnIniciar(){
    if (!intervalo) {
        
        intervalo = setInterval(InicioCronometro, 1000);
        botaoIniciar.innerHTML = "Pausar";
        botaoIniciar.classList.add('pausar'); 
    } else {
        
        clearInterval(intervalo);
        intervalo = null; 
        botaoIniciar.innerHTML = "Iniciar";
        botaoIniciar.classList.remove('pausar'); 
    }

}


function InicioCronometro(params) {
    segundo++
    
    if (segundo == 60 ) {
        minuto++
        segundo = 0
    }if (minuto == 60) {
        hora++
        minuto= 0
    }
    
   display.innerHTML = `${formatar(hora)}:${formatar(minuto)}:${formatar(segundo)}`;
}



function Resetar(params) {
    clearInterval(intervalo)

    hora = 0
    segundo = 0
    minuto = 0
    display.innerHTML = "00:00:00"
   
    botaoIniciar.innerHTML = "Iniciar"

}