



// Lógica do contador regressivo para o Ano Novo de 2027

const anoNovo = new Date(2027, 0, 1);

const titulo = document.querySelector("#titulo");
const contador = document.querySelector("#contador");
const mensagem = document.querySelector("#mensagem");

function atualizarContagem() {
    const agora = new Date();
    const diferenca = anoNovo - agora;

    if (diferenca <= 0) {
        titulo.textContent = "🎉 Feliz Ano Novo 2027! 🎉";
        contador.textContent = "Bem-vindo, 2027!";
        mensagem.textContent = "Que Deus abençoe este novo ano!";

        clearInterval(intervalo);
        return;
    }

    const dias = Math.floor(diferenca / 86400000);
    const horas = Math.floor((diferenca / 3600000) % 24);
    const minutos = Math.floor((diferenca / 60000) % 60);
    const segundos = Math.floor((diferenca / 1000) % 60);

    contador.textContent = 
        `${dias}d ${horas}h ${minutos}m ${segundos}s`;
}

const intervalo = setInterval(atualizarContagem, 1000);

atualizarContagem();







const formulario = document.querySelector("#bem_vindo");
const inputNome = document.querySelector("#nome");

formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = inputNome.value.trim();

    if (!nome) {
        return;
    }
   console.log("Nome capturado:", nome);
    window.location.href = `celebracao.html?nome=${encodeURIComponent(nome)}`;
});


console.log("URL completa:", window.location.href);
console.log("Parâmetros:", window.location.search);

const parametros = new URLSearchParams(window.location.search);
const nomePessoa = parametros.get("nome");

console.log("Nome recebido:", nomePessoa);