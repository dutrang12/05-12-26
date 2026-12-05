let cliques = 0;
let intervalo;

var botao = document.querySelector(".clicador");
var contador = document.querySelector("#contador");

function adicionarClique() {
    cliques = cliques + 1;

    contador.innerHTML = cliques;
}

function diminuircliques(){
    
    if(cliques > 0){
        cliques = cliques - 1;
        contador.innerHTML = cliques;
    }
    
}

function zerar(){
    cliques = 0;

    contador.innerHTML = cliques;
}

