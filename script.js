let cardContainer = document.querySelector(".card-container");
let buscaInput = document.querySelector("#busca-input");
let dados = [];

// Função para carregar os dados do JSON e renderizar os cards iniciais
async function carregarDados() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

// Função de busca que filtra os dados já carregados
function IniciarBusca() {
    const termoBusca = buscaInput.value.toLowerCase();

    if (termoBusca.trim() === "") {
        renderizarCards(dados); // Mostra todos se a busca estiver vazia
        return;
    }

    const dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.Posicao.toLowerCase().includes(termoBusca)
    );

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>(${dado.Posicao})</p>
        <p>${dado.descricao}</p>
        <img src="${dado.gif}" alt="Animação da posição ${dado.nome}">
        <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;
        cardContainer.appendChild(article);
    }
}

// Carrega os dados quando a página é iniciada
window.addEventListener('DOMContentLoaded', carregarDados);