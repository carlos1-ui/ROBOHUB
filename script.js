document.addEventListener('DOMContentLoaded', () => {
    const btnEntrar = document.querySelector('.btn-entrar');
    const telaBoasVindas = document.getElementById('tela-boas-vindas');
    const mainWrapper = document.querySelector('.main-wrapper');

    // ESTADO INICIAL: Ao carregar a página, garante que estamos na Tela 1 (Boas-Vindas)
    // e esconde a Tela 2 (Login) caso ela não esteja oculta por padrão.
    if (mainWrapper) {
        mainWrapper.style.display = 'none';
    }

    // 1. QUANDO CLICAR EM "ENTRAR"
    if (btnEntrar) {
        btnEntrar.addEventListener('click', (e) => {
            e.preventDefault(); // Evita comportamento padrão de links/botões se houver

            // Muda o fundo da página para o fundo 2 (fundo2.png)
            document.body.classList.add('fundo-tela-login');

            // Esconde a tela de boas-vindas
            if (telaBoasVindas) {
                telaBoasVindas.style.display = 'none';
            }

            // Mostra a tela de login (.main-wrapper)
            if (mainWrapper) {
                mainWrapper.style.display = 'flex';
            }

            // REGISTRA NO HISTÓRICO: Cria um estado para a seta de voltar funcionar
            history.pushState({ tela: 'login' }, '', '#login');
        });
    }

    // 2. QUANDO O USUÁRIO CLICAR NA SETA DE "VOLTAR" DO NAVEGADOR
    window.addEventListener('popstate', (event) => {
        // Remove o fundo de login e volta para o fundo 1
        document.body.classList.remove('fundo-tela-login');

        // Mostra novamente a tela de boas-vindas
        if (telaBoasVindas) {
            telaBoasVindas.style.display = 'flex';
        }

        // Esconde a tela de login
        if (mainWrapper) {
            mainWrapper.style.display = 'none';
        }
    });
});