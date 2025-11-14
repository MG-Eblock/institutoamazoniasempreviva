//OBJETIVO 1 - quando clicarmos na seta de avançar temos que mostrar o proximo 
//cartao da lista

//- passo 1 - dar um jeito de pegar o elemento HTML da seta avancar
//const btnAvancar = document.getElementById("btn-avancar");
//variavel para selecionar os cartoes
//const acoes = document.querySelectorAll(".acao");

//variavel para selecionar o cartao atual
//let acaoAtual = 0;


//- passo 2 - dar um jeito de identificar o clique do usuário na seta avançar


/*btnAvancar.addEventListener("click", function(){

    
    

    if(acaoAtual === acoes.length -1) return;

    // -passo 4 remover o cartao que esta selecionado e esconder    
    const acaoSelecionada = document.querySelector(".selecionada");
    acaoSelecionada.classList.remove("selecionada");

    //-passo 3 fazer aparecer o proximo cartao da lista
    acaoAtual++;
    
    acoes[acaoAtual].classList.add("selecionada");

});

/*OBJETIVO 2 - quando clicarmos na seta de voltar temos que mostrar o cartão 
anterior da lista
  
 
  
    
    */


//- passo 1 - dar um jeito de pegar o elemento HTML da seta voltar   
//const btnVoltar = document.getElementById("btn-voltar");

// - passo 2 - dar um jeito de identificar o clique do usuário na seta voltar
/*btnVoltar.addEventListener("click", function(){

    
    
                    
     if(acaoAtual === 0) return;
                    
      //- passo 4 - buscar o cartão que esta selecionado e esconder   
     const acaoSelecionado = document.querySelector(".selecionada");
     acaoSelecionado.classList.remove("selecionada");
                    
       //-passo 3 fazer aparecer o cartao anterior da lista                  
     acaoAtual--;
     
     acoes[acaoAtual].classList.add("selecionada");
                    
 });
 */
// Pegando os botões de avançar e voltar
const btnAvancar = document.getElementById("btn-avancar");
const btnVoltar = document.getElementById("btn-voltar");

// Pegando os objetos da lista de imagens
const acoes = document.querySelectorAll(".acao");
let acaoAtual = 0;

// Pegando as imagens inferiores correspondentes aos objetos
const pjt1 = document.getElementById("projeto1");
const pjt2 = document.getElementById("projeto2");
const pjt3 = document.getElementById("projeto3");
const pjt4 = document.getElementById("projeto4");
const pjt5 = document.getElementById("projeto5");
const pjt6 = document.getElementById("projeto6");
const pjt7 = document.getElementById("projeto7");
const pjt8 = document.getElementById("projeto8");
const pjt9 = document.getElementById("projeto9");
const pjt10 = document.getElementById("projeto10");
const pjt11 = document.getElementById("projeto11");
const pjt12 = document.getElementById("projeto12");
const pjt13 = document.getElementById("projeto13");
const pjt14 = document.getElementById("projeto14");
const pjt15 = document.getElementById("projeto15");
const pjt16 = document.getElementById("projeto16");
const pjt17 = document.getElementById("projeto17");
const pjt18 = document.getElementById("projeto18");
const pjt19 = document.getElementById("projeto19");
const pjt20 = document.getElementById("projeto20");


// Função para atualizar a imagem visível
function mostrarAcao(novoIndice) {
    // Remove a classe "selecionado" do objeto atual
    document.querySelector(".selecionada").classList.remove("selecionada");

    // Atualiza o índice para o novo objeto
    acaoAtual = novoIndice;

    // Adiciona a classe "selecionado" ao novo objeto
    acoes[acaoAtual].classList.add("selecionada");

    const carrossel = document.querySelector(".imagem_project");
    carrossel.scrollIntoView({ behavior: "smooth", block: "start" });
}

// Evento de clique para cada imagem inferior
pjt1.addEventListener("click", function() {
    mostrarAcao(0); // Vai para a foto de frente do primeiro objeto (índice 0)
});

pjt2.addEventListener("click", function() {
    mostrarAcao(1); // Vai para a foto de frente do segundo objeto (índice 2)
});

pjt3.addEventListener("click", function() {
    mostrarAcao(2); // Vai para a foto de frente do terceiro objeto (índice 4)
});

pjt4.addEventListener("click", function() {
    mostrarAcao(3); // Vai para a foto de frente do segundo objeto (índice 2)
});

pjt5.addEventListener("click", function() {
    mostrarAcao(4); // Vai para a foto de frente do terceiro objeto (índice 4)
});

pjt6.addEventListener("click", function() {
    mostrarAcao(5); // Vai para a foto de frente do primeiro objeto (índice 0)
});

pjt7.addEventListener("click", function() {
    mostrarAcao(6); // Vai para a foto de frente do segundo objeto (índice 2)
});

pjt8.addEventListener("click", function() {
    mostrarAcao(7); // Vai para a foto de frente do terceiro objeto (índice 4)
});

pjt9.addEventListener("click", function() {
    mostrarAcao(8); // Vai para a foto de frente do segundo objeto (índice 2)
});

pjt10.addEventListener("click", function() {
    mostrarAcao(9); // Vai para a foto de frente do terceiro objeto (índice 4)
});

pjt11.addEventListener("click", function() {
    mostrarAcao(10); // Vai para a foto de frente do primeiro objeto (índice 0)
});

pjt12.addEventListener("click", function() {
    mostrarAcao(11); // Vai para a foto de frente do segundo objeto (índice 2)
});

pjt13.addEventListener("click", function() {
    mostrarAcao(12); // Vai para a foto de frente do terceiro objeto (índice 4)
});

pjt14.addEventListener("click", function() {
    mostrarAcao(13); // Vai para a foto de frente do segundo objeto (índice 2)
});

pjt15.addEventListener("click", function() {
    mostrarAcao(14); // Vai para a foto de frente do terceiro objeto (índice 4)
});
pjt16.addEventListener("click", function() {
    mostrarAcao(15); // Vai para a foto de frente do primeiro objeto (índice 0)
});

pjt17.addEventListener("click", function() {
    mostrarAcao(16); // Vai para a foto de frente do segundo objeto (índice 2)
});

pjt18.addEventListener("click", function() {
    mostrarAcao(17); // Vai para a foto de frente do terceiro objeto (índice 4)
});

pjt19.addEventListener("click", function() {
    mostrarAcao(18); // Vai para a foto de frente do segundo objeto (índice 2)
});

pjt20.addEventListener("click", function() {
    mostrarAcao(19); // Vai para a foto de frente do terceiro objeto (índice 4)
});

// Evento do botão Avançar
btnAvancar.addEventListener("click", function() {
    if (acaoAtual === acoes.length - 1) return;
    mostrarAcao(acaoAtual + 1);
});

// Evento do botão Voltar
btnVoltar.addEventListener("click", function() {
    if (acaoAtual === 0) return;
    mostrarAcao(acaoAtual - 1);
});

acoes[acaoAtual].classList.add("selecionado");

const container = document.querySelector('.projetos-disponiveis');

let isDown = false;
let startX;
let scrollLeft;

container.addEventListener('mousedown', (e) => {
  isDown = true;
  container.classList.add('arrastando'); // opcional: pra estilizar enquanto arrasta
  startX = e.pageX - container.offsetLeft;
  scrollLeft = container.scrollLeft;
});

container.addEventListener('mouseleave', () => {
  isDown = false;
  container.classList.remove('arrastando');
});

container.addEventListener('mouseup', () => {
  isDown = false;
  container.classList.remove('arrastando');
});

container.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - container.offsetLeft;
  const walk = (x - startX) * 1.5; // quanto mais alto, mais rápido arrasta
  container.scrollLeft = scrollLeft - walk;
});

