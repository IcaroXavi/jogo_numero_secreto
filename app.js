let listadeNum = [];
let numMax = 10
let numSecreto = numAleatorio();
let tentativas = 1;

function camposTextos(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function textoTela() {
    camposTextos('h1', 'Jogo do Número Secreto!');
    camposTextos('p', 'Escolha um número entre 1 e 10:');
}

textoTela();

function verificarChute() {
    let chute = document.querySelector('input').value;

    if (chute == numSecreto) {
      let msgTentativa = tentativas > 1 ? 'tentativas' : 'tentativa'; 
      let msgTentativas = `Acertou com ${tentativas} ${msgTentativa}`;
      camposTextos('p', msgTentativas);
      document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
      if (chute > numSecreto) {
        camposTextos('p', 'O número é menor');
      } else {
        camposTextos('p', 'O número é maior');
      }
    } 
    tentativas++;
    limparCampo();
}

function numAleatorio() {
  let numeroEscolhido = parseInt(Math.random() * 10 +1 );
  let qtdeElementosList = listadeNum.length;

  if (qtdeElementosList == numMax) {
    listadeNum = [];
  }

  if (listadeNum.includes(numeroEscolhido)){
    return numAleatorio();
  } else {
    listadeNum.push(numeroEscolhido);
    console.log(listadeNum);
    return numeroEscolhido;
  }
}

function limparCampo() {
  chute = document.querySelector('input');
  chute.value = ' ';
}

function reiniciarJogo() {
  numSecreto = numAleatorio();
  limparCampo();
  tentativas = 1;
  textoTela();
  document.getElementById('reiniciar').setAttribute('disabled', true)
}



// =========================================================================================

// function numeroUm() {
//     return (Math.floor(Math.random()*10));
//   }

//   function numeroDois() {
//     return (Math.floor(Math.random()*10));
//   } 

//   function numeroTres() {
//     return (Math.floor(Math.random()*10));
//   } 

//   let primNum = numeroUm();
//   let segNum = numeroDois();
//   let tecNum = numeroTres();

//   console.log(primNum)
//   console.log(segNum);
//   console.log(tecNum);
//   console.log((primNum + segNum + tecNum)/3)

// =========================================================================================

// let nota1 = 6;
// let nota2 = 10;
// let nota3 = 3;
// let nota4 = 5;

// calcularMedia = (nota1 + nota2 + nota3 + nota4)/4;
//     alert (calcularMedia);

// verificarAprovacao = calcularMedia > 5 ? 'aprovado' : 'reprovado';
//     alert (verificarAprovacao);

// =========================================================================================

// let altura = prompt ('Altura');
// let peso = prompt ('Peso')

// function resultImc() {
//   return (altura/peso);
// }

// alert (resultImc())