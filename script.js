let botao = document.getElementById("meuBotao");
let texto = document.getElementById("texto");

let original = texto.innerText;
let mudou = false;

botao.addEventListener("click", function(){
    if(mudou === false) {
        texto.innerText = 'Meu nome é Gabriel Guzzoni Mendes e cursei 3 anos de ADS(Análise e Desenvolvimento de Sistemas). \n Estou buscando entrar na área de TI e, antes de começar a me candidatar, quero revisar o que aprendi para ver se me sinto preparado.';
        mudou = true;
    } else {
        texto.innerText = original;
        mudou = false
    }    
});