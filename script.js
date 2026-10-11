let contador = 0;

function mostrarMensagem() {
    contador = contador + 1;

    let numero = document.getElementById("contador");

    numero.textContent = contador;
}

let botao = document.getElementById("botaoOrcamento");

botao.addEventListener("click", mostrarMensagem);