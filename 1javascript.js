// Aguarda o carregamento completo do DOM antes de executar o script
document.addEventListener("DOMContentLoaded", () => {
    // --- Lógica da Barra de Busca ---
    const searchBar = document.querySelector('.search-bar');
    const searchButton = document.getElementById('botao-busca');
    const searchInput = document.querySelector('.search-input');

    searchButton.addEventListener('click', (event) => {
        event.stopPropagation();
        searchBar.classList.toggle('active');
        if (searchBar.classList.contains('active')) {
            searchInput.focus();
        }
    });

    // Seleciona o container principal onde os cards serão inseridos.
    const mainContainer = document.querySelector("main");
    // Variável para guardar todos os dados carregados do JSON
    let todosOsDados = [];

    // Função assíncrona para buscar os dados do arquivo JSON
    async function carregarConteudos() {

        // Exibe o loader antes de iniciar a busca dos dados
        mainContainer.innerHTML = '<div class="loader"></div>';

        try {
            // Busca o arquivo JSON. Note a correção de 'jason' para 'json'.
            const response = await fetch('data2.json');
            // Converte a resposta em formato JSON para um objeto/array JavaScript
            todosOsDados = await response.json();
            // Chama a função para renderizar os cards, passando os dados recebidos
            // A função renderizarCards já limpa o container, removendo o loader.
            renderizarCards(todosOsDados); // Mostra todos os cards inicialmente
        } catch (error) {
            mainContainer.innerHTML = '<p class="no-results-message">Ocorreu um erro ao carregar os conteúdos.</p>';
            // Exibe um erro no console caso a busca falhe
            console.error('Erro ao carregar os dados:', error);
        }
    }

    // Função para criar e exibir os cards na tela
    function renderizarCards(dados) {
        // Limpa o container antes de adicionar os novos cards
        mainContainer.innerHTML = '';

        // Se não houver dados para renderizar, exibe a mensagem
        if (dados.length === 0) {
            mainContainer.innerHTML = '<p class="no-results-message">Nenhum resultado encontrado para sua busca.</p>';
            return; // Encerra a função aqui
        }

        // Itera sobre cada item (objeto) no array de dados
        for (const item of dados) {
            const article = document.createElement("article");
            // A sintaxe correta para template literals é ${variavel}
            article.innerHTML = `
                <h2>${item.nome}</h2>
                <p>${item.descrição}</p>
                <p><strong>Matérias:</strong> ${item.materias}</p>
                <a href="${item.link}" target="_blank">Acessar conteúdo</a>
            `;
            mainContainer.appendChild(article);
        }
    }

    // --- Lógica da Função de Busca ---
    function filtrarConteudos() {
        const termoBusca = searchInput.value.toLowerCase();

        if (termoBusca.trim() === '') {
            renderizarCards(todosOsDados); // Mostra todos se a busca estiver vazia
            return;
        }

        const resultadosFiltrados = todosOsDados.filter(item => {
            return item.nome.toLowerCase().includes(termoBusca) ||
                   item.descrição.toLowerCase().includes(termoBusca) ||
                   item.materias.toLowerCase().includes(termoBusca);
        });

        renderizarCards(resultadosFiltrados);
    }

    // --- Lógica para fechar a busca ao clicar fora ---
    document.addEventListener('click', (event) => {
        if (searchBar.classList.contains('active') && !searchBar.contains(event.target)) {
            searchBar.classList.remove('active');
        }
    });

    // Adiciona o evento 'input' para filtrar em tempo real enquanto o usuário digita
    searchInput.addEventListener('input', filtrarConteudos);

    // Inicia o processo carregando os dados
    carregarConteudos();
});