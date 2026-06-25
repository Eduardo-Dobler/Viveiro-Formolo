const produtos = [
    { nome: 'Alface Crespa', preco: '128: R$20,00 | 200: R$17,00', imagem: 'images/crespa.jpg', categoria: 'alface' },
    { nome: 'Alface Americana Ludmila', preco: '128: R$20,00 | 200: R$18,00', imagem: 'images/ludmila.jpg', categoria: 'alface' },
    { nome: 'Alface Americana Lucybrow', preco: '128: R$20,00 | 200: R$18,00', imagem: 'images/lucybrow.jpg', categoria: 'alface' },
    { nome: 'Alface Mimosa Verde Kyrybaty', preco: '128: R$20,00 | 200: R$25,00', imagem: 'images/kyrybaty.jpg', categoria: 'alface' },
    { nome: 'Alface Mimosa Verde Angélica', preco: '128: R$20,00 | 200: R$18,00', imagem: 'images/angelica.jpg', categoria: 'alface' },
    { nome: 'Alface Mimosa Verde Nataly', preco: '128: R$20,00 | 200: R$18,00', imagem: 'images/nataly.jpg', categoria: 'alface' },
    { nome: 'Alface Mimosa Roxa Mila', preco: '128: R$20,00 | 200: R$18,00', imagem: 'images/mila.jpg', categoria: 'alface' },
    { nome: 'Alface Mimosa Roxa Betânia', preco: '128: R$20,00 | 200: R$18,00', imagem: 'images/betania.jpg', categoria: 'alface' },
    { nome: 'Alface Caipira', preco: '128: R$20,00 | 200: R$18,00', imagem: 'images/caipira.jpg', categoria: 'alface' },
    { nome: 'Alface Gabriela', preco: '128: R$20,00 | 200: R$18,00', imagem: 'images/gabriela.jpg', categoria: 'alface' },
    { nome: 'Alface Frize', preco: '128: R$20,00 | 200: R$20,00', imagem: 'images/frize.jpg', categoria: 'alface' },
    { nome: 'Alface Lisa Stela', preco: '128: R$20,00 | 200: R$18,00', imagem: 'images/stela.jpg', categoria: 'alface' },
    { nome: 'Alface Lisa Larissa', preco: '128: R$20,00 | 200: R$18,00', imagem: 'images/larissa.jpg', categoria: 'alface' },
    { nome: 'Agrião da Terra', preco: '200: R$20,00', imagem: 'images/agriao.jpg', categoria: 'folhosas' },
    { nome: 'Batavia', preco: '128: R$20,00', imagem: 'images/batavia 128.jpg', categoria: 'folhosas' },
    { nome: 'Romana', preco: '128: R$20,00', imagem: 'images/romana 128.jpg', categoria: 'folhosas' },
    { nome: 'Pão de Açúcar', preco: '128: R$20,00', imagem: 'images/pao de açucar 128.jpg', categoria: 'folhosas' },
    { nome: 'Beterraba', preco: '128: R$20,00 | 200: R$22,00', imagem: 'images/beterraba.jpg', categoria: 'folhosas' },
    { nome: 'Radicci Todo Ano', preco: '128: R$20,00 | 200: R$22,00', imagem: 'images/radici todo ano.jpg', categoria: 'folhosas' },
    { nome: 'Radicci Pisacan', preco: '128: R$20,00 | 200: R$22,00', imagem: 'images/pisacan.jpg', categoria: 'folhosas' },
    { nome: 'Rúcula', preco: '128: R$20,00 | 200: R$18,00', imagem: 'images/rucula.jpg', categoria: 'folhosas' },
    { nome: 'Brócolis', preco: '128: R$20,00 | 200: R$29,00', imagem: 'images/brocolis.jpg', categoria: 'brassicas' },
    { nome: 'Couve-flor', preco: '128: R$20,00 | 200: R$47,00', imagem: 'images/couve flor.jpg', categoria: 'brassicas' },
    { nome: 'Couve-folha', preco: '128: R$20,00', imagem: 'images/couve folha.jpg', categoria: 'brassicas' },
    { nome: 'Chicória', preco: '128: R$20,00 | 200: R$18,00', imagem: 'images/chicoria.jpg', categoria: 'folhosas' },
    { nome: 'Chicória Roxa Indigo', preco: '200: R$50,00', imagem: 'images/chicoria roxa.jpg', categoria: 'folhosas' },
    { nome: 'Couve-chineza', preco: '200: R$23,00', imagem: 'images/couve chineza.jpg', categoria: 'brassicas' },
    { nome: 'Cebolinha', preco: '128: R$20,00 | 200: R$25,00', imagem: 'images/cebolinha.jpg', categoria: 'temperos' },
    { nome: 'Salsinha', preco: '128: R$20,00 | 200: R$25,00', imagem: 'images/salsinha.jpg', categoria: 'temperos' },
    { nome: 'Coentro', preco: '200: R$20,00', imagem: 'images/coentro.jpg', categoria: 'temperos' },
    { nome: 'Repolho Verde', preco: '128: R$20,00 | 200: R$23,00', imagem: 'images/repolho verde.jpg', categoria: 'brassicas' },
    { nome: 'Repolho Coração de boi', preco: '128: R$20,00', imagem: 'images/boi.jpg', categoria: 'brassicas' },
    { nome: 'Repolho Roxo', preco: '128: R$20,00 | 200: R$30,00', imagem: 'images/repolho roxo.jpg', categoria: 'brassicas' }
];

const categorias = {
    alface: 'Alface',
    folhosas: 'Folhosa',
    brassicas: 'Brássica',
    temperos: 'Tempero'
};

let filtroAtual = 'todos';

function abrirMenu() {
    const menu = document.getElementById('menuLateral');
    if (!menu) return;
    menu.classList.add('aberto');
    menu.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-aberto');
}

function fecharMenu() {
    const menu = document.getElementById('menuLateral');
    if (!menu) return;
    menu.classList.remove('aberto');
    menu.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-aberto');
}

function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

function configurarTema() {
    const botaoTema = document.getElementById('themeToggle');
    const icone = botaoTema?.querySelector('.theme-icon');
    const temaSalvo = localStorage.getItem('viveiro-tema');
    const prefereEscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const temaInicial = temaSalvo || (prefereEscuro ? 'dark' : 'light');

    document.body.classList.toggle('dark', temaInicial === 'dark');
    if (icone) icone.textContent = temaInicial === 'dark' ? '🌙' : '☀️';

    botaoTema?.addEventListener('click', () => {
        const escuro = document.body.classList.toggle('dark');
        localStorage.setItem('viveiro-tema', escuro ? 'dark' : 'light');
        if (icone) icone.textContent = escuro ? '🌙' : '☀️';
    });
}

function configurarMenu() {
    const menu = document.getElementById('menuLateral');
    menu?.addEventListener('click', (evento) => {
        if (evento.target === menu) fecharMenu();
    });

    document.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape') {
            fecharMenu();
            fecharBoasVindas();
        }
    });
}

function configurarCarrosseis() {
    document.querySelectorAll('[data-carousel]').forEach((carousel) => {
        const shell = carousel.closest('.carousel-shell');
        const imagens = [...carousel.querySelectorAll('.carousel-img')];
        const btnPrev = shell?.querySelector('[data-carousel-prev]');
        const btnNext = shell?.querySelector('[data-carousel-next]');
        const dotsContainer = shell?.querySelector('[data-carousel-dots]');
        let indice = 0;
        let intervalo;

        if (!imagens.length) return;

        function mostrar(novoIndice) {
            indice = (novoIndice + imagens.length) % imagens.length;
            imagens.forEach((img, i) => img.classList.toggle('active', i === indice));
            dotsContainer?.querySelectorAll('button').forEach((dot, i) => dot.classList.toggle('active', i === indice));
        }

        imagens.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.setAttribute('aria-label', `Mostrar foto ${i + 1}`);
            dot.addEventListener('click', () => {
                mostrar(i);
                reiniciarIntervalo();
            });
            dotsContainer?.appendChild(dot);
        });

        function proximo() { mostrar(indice + 1); }
        function anterior() { mostrar(indice - 1); }

        function reiniciarIntervalo() {
            clearInterval(intervalo);
            intervalo = setInterval(proximo, 5000);
        }

        btnNext?.addEventListener('click', () => { proximo(); reiniciarIntervalo(); });
        btnPrev?.addEventListener('click', () => { anterior(); reiniciarIntervalo(); });

        mostrar(0);
        reiniciarIntervalo();
    });
}

function renderizarProdutos() {
    const grid = document.getElementById('produtosGrid');
    const busca = document.getElementById('buscaProduto');
    const semResultados = document.getElementById('semResultados');
    if (!grid) return;

    const termo = normalizarTexto(busca?.value || '');
    const filtrados = produtos.filter((produto) => {
        const combinaCategoria = filtroAtual === 'todos' || produto.categoria === filtroAtual;
        const combinaBusca = normalizarTexto(produto.nome).includes(termo);
        return combinaCategoria && combinaBusca;
    });

    grid.innerHTML = filtrados.map((produto) => `
        <article class="produto-card">
            <img src="${produto.imagem}" alt="${produto.nome}">
            <div class="produto-card-content">
                <div class="produto-meta">
                    <span>${categorias[produto.categoria]}</span>
                    <span>Bandeja</span>
                </div>
                <h3>${produto.nome}</h3>
                <p>${produto.preco}</p>
                <a class="btn secundario" href="https://wa.me/5554996621990" target="_blank" rel="noopener">Pedir pelo WhatsApp</a>
            </div>
        </article>
    `).join('');

    if (semResultados) semResultados.hidden = filtrados.length > 0;
}

function configurarProdutos() {
    const busca = document.getElementById('buscaProduto');
    const botoesFiltro = document.querySelectorAll('.filter-btn');

    busca?.addEventListener('input', renderizarProdutos);

    botoesFiltro.forEach((botao) => {
        botao.addEventListener('click', () => {
            filtroAtual = botao.dataset.filter || 'todos';
            botoesFiltro.forEach((b) => b.classList.remove('active'));
            botao.classList.add('active');
            renderizarProdutos();
        });
    });

    renderizarProdutos();
}

function fecharBoasVindas() {
    const overlay = document.getElementById('welcomeOverlay');
    if (!overlay) return;
    overlay.hidden = true;
    document.body.classList.remove('modal-aberto');
}

document.addEventListener('DOMContentLoaded', () => {
    configurarTema();
    configurarMenu();
    configurarCarrosseis();
    configurarProdutos();
});
