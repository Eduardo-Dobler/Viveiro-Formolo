function mostrarBoasVindas() {
    const overlay = document.getElementById('welcomeOverlay');
    const botaoFechar = document.getElementById('welcomeClose');
    const botaoProdutos = document.getElementById('welcomeButton');

    if (!overlay || localStorage.getItem('viveiro-boas-vindas-visto') === 'sim') return;

    overlay.hidden = false;
    document.body.classList.add('modal-aberto');
    localStorage.setItem('viveiro-boas-vindas-visto', 'sim');

    botaoFechar?.addEventListener('click', fecharBoasVindas);
    overlay.addEventListener('click', (evento) => {
        if (evento.target === overlay) fecharBoasVindas();
    });

    botaoProdutos?.addEventListener('click', () => {
        fecharBoasVindas();
        document.getElementById('produtos')?.scrollIntoView({ behavior: 'smooth' });
    });
}

document.addEventListener('DOMContentLoaded', mostrarBoasVindas);
