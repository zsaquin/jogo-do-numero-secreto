let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroAle = gerarNum();
let tentativas = 1;

function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate: 1.2})
}



exibirTextoNaTela('h1', 'Jogo do número secreto');
exibirTextoNaTela('p', 'Digite um número de 1 a 10.');

exibirMensagemInicial();



function verificarChute(){
    let chute = document.querySelector('input').value;

    if (chute == numeroAle){
        exibirTextoNaTela('h1', 'Acertou');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativa =  `Você acertou o número secreto com ${tentativas} ${palavraTentativa}!`;
        exibirTextoNaTela('p', mensagemTentativa);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else{
        if (chute > numeroAle){
            exibirTextoNaTela('p', 'O número digitado é maior que o número secreto!');
        } else{
            exibirTextoNaTela('p', 'O número digitado é menor que o número secreto!');
        }
        tentativas++;
        limparCampo();
    }
    
}

function exibirMensagemInicial(){
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Digite um número de 1 a 10.'); 
}

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function gerarNum() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeElementoLista = listaDeNumerosSorteados.length;

    if (quantidadeElementoLista == numeroLimite){
        listaDeNumerosSorteados = [];
    }

    if (listaDeNumerosSorteados.includes(numeroEscolhido)){
        return gerarNum();
    } else{
        listaDeNumerosSorteados.push(numeroEscolhido);
        return numeroEscolhido;
    }
    
}

function reiniciarJogo() {
    numeroAle = gerarNum();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}