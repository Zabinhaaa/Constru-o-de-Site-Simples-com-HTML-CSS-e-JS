// ============================================
// ELEMENTOS DO DOM
// ============================================
const btnAbrirLogin = document.getElementById('btnAbrirLogin');
const btnFecharLogin = document.getElementById('btnFecharLogin');
const modalLogin = document.getElementById('modalLogin');
const formLogin = document.getElementById('formLogin');

// ============================================
// ABRIR MODAL DE LOGIN
// ============================================
btnAbrirLogin.addEventListener('click', () => {
    modalLogin.classList.add('ativo');
});

// ============================================
// FECHAR MODAL DE LOGIN
// ============================================
btnFecharLogin.addEventListener('click', () => {
    modalLogin.classList.remove('ativo');
});

// Fechar ao clicar fora do modal
modalLogin.addEventListener('click', (e) => {
    if (e.target === modalLogin) {
        modalLogin.classList.remove('ativo');
    }
});

// Fechar com a tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalLogin.classList.contains('ativo')) {
        modalLogin.classList.remove('ativo');
    }
});

// ============================================
// FORMULÁRIO DE LOGIN
// ============================================
formLogin.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    // Simulação de login (aqui você integraria com um backend)
    console.log('Tentativa de login:', { email, senha });

    // Exemplo simples de validação
    if (email && senha) {
        alert('Login realizado com sucesso!\n\nE-mail: ' + email);
        modalLogin.classList.remove('ativo');
        formLogin.reset();
    }
});

// ============================================
// SCROLL SUAVE PARA SEÇÕES
// ============================================
function scrollParaSecao(idSecao) {
    const secao = document.getElementById(idSecao);
    if (secao) {
        secao.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// ============================================
// NAVEGAÇÃO SUAVE PARA LINKS
// ============================================
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const idAlvo = href.substring(1);
            scrollParaSecao(idAlvo);
        }
    });
});
