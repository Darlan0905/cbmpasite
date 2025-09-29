// Dados simulados para preencher o modal
const captacoesData = {
    1: {
        title: "Projeto de Modernização de Equipamentos",
        source: "Governo do Estado do Pará",
        value: "R$ 5.000.000,00",
        description: `
            <p>O recurso visa a aquisição de novos veículos de resgate e combate a incêndio, além da modernização dos sistemas de comunicação em todas as unidades do CBMPA. A previsão de entrega é de 12 meses.</p>
            <p>Detalhes do convênio: <a href="#">Acesse o Diário Oficial.</a></p>
        `
    },
    2: {
        title: "Intercâmbio e Treinamento Internacional",
        source: "União Europeia - Fundo de Apoio a Desastres",
        value: "€ 2.500.000,00",
        description: `
            <p>Este fundo será utilizado para enviar 30 bombeiros para treinamento especializado em resgate em altura e desastres naturais na Alemanha e Espanha.</p>
            <p>A iniciativa visa aumentar a capacidade de resposta da Coordenadoria Estadual de Defesa Civil a eventos extremos.</p>
        `
    },
    3: {
        title: "Intercâmbio e Treinamento Internacional",
        source: "União Europeia - Fundo de Apoio a Desastres",
        value: "€ 2.500.000,00",
        description: `
            <p>Este fundo será utilizado para enviar 30 bombeiros para treinamento especializado em resgate em altura e desastres naturais na Alemanha e Espanha.</p>
            <p>A iniciativa visa aumentar a capacidade de resposta da Coordenadoria Estadual de Defesa Civil a eventos extremos.</p>
        `
    },
    4: {
        title: "Intercâmbio e Treinamento Internacional",
        source: "União Europeia - Fundo de Apoio a Desastres",
        value: "€ 2.500.000,00",
        description: `
            <p>Este fundo será utilizado para enviar 30 bombeiros para treinamento especializado em resgate em altura e desastres naturais na Alemanha e Espanha.</p>
            <p>A iniciativa visa aumentar a capacidade de resposta da Coordenadoria Estadual de Defesa Civil a eventos extremos.</p>
        `
    }
    // Adicione mais objetos de dados aqui, com IDs sequenciais (3, 4, etc.)
};













// 4. FUNCIONALIDADE DO CARROSSEL AUTOMÁTICO
document.addEventListener('DOMContentLoaded', () => {
    const carouselTrack = document.getElementById('captacoesCarousel');
    const cards = document.querySelectorAll('.captacao-card');
    
    if (!carouselTrack || cards.length === 0) return;

    let currentIndex = 0;
    let cardWidth = 0;
    
    // FUNÇÃO ROBUSTA PARA CALCULAR A LARGURA TOTAL DO CARD (incluindo margens)
    function calculateCardWidth() {
        if (cards.length > 0) {
            const cardElement = cards[0];
            const style = window.getComputedStyle(cardElement);
            const marginLeft = parseFloat(style.marginLeft);
            const marginRight = parseFloat(style.marginRight);
            // offsetWidth é a largura do conteúdo + padding + borda
            cardWidth = cardElement.offsetWidth + marginLeft + marginRight;
        }
    }
    
    // Recalcula a largura ao carregar
    calculateCardWidth();

    function moveToNextCard() {
        // Se a largura não foi calculada corretamente, tenta novamente.
        if (cardWidth === 0) {
            calculateCardWidth();
            if (cardWidth === 0) return; // Se ainda for zero, para.
        }

        // Se estiver no último card, prepara para voltar ao início
        if (currentIndex >= cards.length) {
            currentIndex = 0;
            // Transição instantânea para o início
            carouselTrack.style.transition = 'none'; 
            carouselTrack.style.transform = `translateX(0)`;
            
            // Reabilita a transição e avança para o próximo card (index 1) após um breve momento
            setTimeout(() => {
                carouselTrack.style.transition = 'transform 0.5s ease-in-out';
                currentIndex = 1;
                const offset = -currentIndex * cardWidth;
                carouselTrack.style.transform = `translateX(${offset}px)`;
            }, 50);
            return;
        }
        
        const offset = -currentIndex * cardWidth;
        carouselTrack.style.transform = `translateX(${offset}px)`;
        currentIndex++;
    }

    // Chama a função pela primeira vez
    setTimeout(moveToNextCard, 100); 

    // Gira o carrossel a cada 5 segundos
    setInterval(moveToNextCard, 5000); 
    
    // ATUALIZA A LARGURA E REINICIA O CARROSSEL QUANDO A JANELA É REDIMENSIONADA
    window.addEventListener('resize', () => {
        calculateCardWidth();
        currentIndex = 0; 
        carouselTrack.style.transition = 'none';
        carouselTrack.style.transform = `translateX(0)`;
        
        setTimeout(() => {
             carouselTrack.style.transition = 'transform 0.5s ease-in-out';
        }, 50);
    });

    // 5 & 6. FUNCIONALIDADE DO MODAL (CARD GRANDE) - MANTIDO INTACTO
    const modalBackdrop = document.getElementById('modalBackdrop');
    const closeModalBtn = document.getElementById('closeModal');
    
    const modalTitle = document.getElementById('modalTitle');
    const modalSource = document.getElementById('modalSource');
    const modalValue = document.getElementById('modalValue');
    const modalDescription = document.getElementById('modalDescription');

    // Função para abrir o modal
    function openModal(captacaoId) {
        const data = captacoesData[captacaoId];
        if (!data) return;
        
        // Preenche o modal com os dados
        modalTitle.textContent = data.title;
        modalSource.innerHTML = `<strong>Fonte:</strong> ${data.source}`;
        modalValue.innerHTML = `<strong>Valor:</strong> ${data.value}`;
        modalDescription.innerHTML = data.description;
        
        // Exibe o modal e escurece a tela
        modalBackdrop.classList.add('is-visible');
        modalBackdrop.style.display = 'flex';
        // Impede a rolagem do corpo da página enquanto o modal estiver aberto
        document.body.style.overflow = 'hidden'; 
    }

    // Função para fechar o modal
    function closeModal() {
        modalBackdrop.classList.remove('is-visible');
        modalBackdrop.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restaura a rolagem
    }

    // Adiciona event listeners aos botões "Ver mais Detalhes"
    document.querySelectorAll('.btn-detalhes').forEach(button => {
        button.addEventListener('click', (event) => {
            const captacaoId = event.target.getAttribute('data-captacao-id');
            openModal(captacaoId);
        });
    });

    // Event listener para fechar ao clicar no X
    closeModalBtn.addEventListener('click', closeModal);

    // Event listener para fechar ao clicar fora do modal (no fundo escuro)
    modalBackdrop.addEventListener('click', (event) => {
        if (event.target === modalBackdrop) {
            closeModal();
        }
    });
});




















// --- ELEMENTOS GLOBAIS DO MODAL DE CONTATO ---
const contatoModalBackdrop = document.getElementById('contatoModalBackdrop');
const closeContatoModalBtn = document.getElementById('closeContatoModal');
// Botões de abertura de cada seção
const openContatoModal1Btn = document.getElementById('openContatoModal1');
const openContatoModal2Btn = document.getElementById('openContatoModal2');

// =================================================================
// --- INICIALIZAÇÃO DO MODAL ---
// =================================================================
if (contatoModalBackdrop && closeContatoModalBtn) {
    // Função para abrir o modal
    const openModal = () => {
        contatoModalBackdrop.classList.add('is-visible');
        contatoModalBackdrop.style.display = 'flex';
        document.body.style.overflow = 'hidden'; 
    };

    // Função para fechar o modal
    const closeModal = () => {
        contatoModalBackdrop.classList.remove('is-visible');
        contatoModalBackdrop.style.display = 'none';
        document.body.style.overflow = 'auto';
    };

    // Conecta os botões de ABRIR
    if (openContatoModal1Btn) openContatoModal1Btn.addEventListener('click', openModal);
    if (openContatoModal2Btn) openContatoModal2Btn.addEventListener('click', openModal);

    // Conecta o botão de FECHAR (X)
    closeContatoModalBtn.addEventListener('click', closeModal);

    // Fechar ao clicar fora do modal
    contatoModalBackdrop.addEventListener('click', (event) => {
        if (event.target === contatoModalBackdrop) {
            closeModal();
        }
    });
}


// =================================================================
// --- CARROSSEL DE PROPAGANDA (SEÇÃO 1) ---
// =================================================================
const propagandaCarouselTrack = document.getElementById('propagandaCarouselTrack');
const propagandaIndicatorsContainer = document.getElementById('propagandaIndicators');
const propagandaSlides = document.querySelectorAll('.propaganda-slide');

if (propagandaCarouselTrack && propagandaSlides.length > 0) {
    let currentPropagandaIndex = 0;
    let propagandaInterval;

    function createPropagandaIndicators() {
        propagandaIndicatorsContainer.innerHTML = '';
        propagandaSlides.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.classList.add('propaganda-dot');
            dot.addEventListener('click', () => manualMovePropagandaSlide(index));
            propagandaIndicatorsContainer.appendChild(dot);
        });
        updatePropagandaIndicators();
    }

    function updatePropagandaIndicators() {
        document.querySelectorAll('.propaganda-dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === currentPropagandaIndex);
        });
    }

    function movePropagandaCarousel(index, smooth = true) {
        currentPropagandaIndex = index;
        const offset = -currentPropagandaIndex * 100;
        propagandaCarouselTrack.style.transition = smooth ? 'transform 0.8s ease-in-out' : 'none';
        propagandaCarouselTrack.style.transform = `translateX(${offset}%)`;
        updatePropagandaIndicators();
    }

    function nextPropagandaSlide() {
        let nextIndex = (currentPropagandaIndex + 1) % propagandaSlides.length;
        movePropagandaCarousel(nextIndex);
    }
    
    function manualMovePropagandaSlide(index) {
        clearInterval(propagandaInterval);
        movePropagandaCarousel(index);
        startPropagandaAutoSlide();
    }

    function startPropagandaAutoSlide() {
        clearInterval(propagandaInterval);
        propagandaInterval = setInterval(nextPropagandaSlide, 7000); 
    }

    createPropagandaIndicators();
    startPropagandaAutoSlide();
    movePropagandaCarousel(0, false); 
}

// =================================================================
// --- CARROSSEL DE GALERIA (SEÇÃO 2) ---
// =================================================================
const galleryCarouselTrack = document.getElementById('galleryCarouselTrack');
const galleryIndicatorsContainer = document.getElementById('galleryIndicators');
const gallerySlides = document.querySelectorAll('.gallery-slide');

if (galleryCarouselTrack && gallerySlides.length > 0) {
    let currentGalleryIndex = 0;
    let galleryInterval;

    function createGalleryIndicators() {
        galleryIndicatorsContainer.innerHTML = '';
        gallerySlides.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.classList.add('gallery-dot');
            dot.addEventListener('click', () => manualMoveGallerySlide(index));
            galleryIndicatorsContainer.appendChild(dot);
        });
        updateGalleryIndicators();
    }

    function updateGalleryIndicators() {
        document.querySelectorAll('.gallery-dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === currentGalleryIndex);
        });
    }

    function moveGalleryCarousel(index, smooth = true) {
        currentGalleryIndex = index;
        const offset = -currentGalleryIndex * 100;
        galleryCarouselTrack.style.transition = smooth ? 'transform 0.8s ease-in-out' : 'none';
        galleryCarouselTrack.style.transform = `translateX(${offset}%)`;
        updateGalleryIndicators();
    }

    function nextGallerySlide() {
        let nextIndex = (currentGalleryIndex + 1) % gallerySlides.length;
        moveGalleryCarousel(nextIndex);
    }
    
    function manualMoveGallerySlide(index) {
        clearInterval(galleryInterval);
        moveGalleryCarousel(index);
        startGalleryAutoSlide();
    }

    function startGalleryAutoSlide() {
        clearInterval(galleryInterval);
        galleryInterval = setInterval(nextGallerySlide, 5000); 
    }

    createGalleryIndicators();
    startGalleryAutoSlide();
    moveGalleryCarousel(0, false); 
}






















// --- FUNCIONALIDADE DA CALCULADORA DE IMPACTO DE DOAÇÃO ---

document.addEventListener('DOMContentLoaded', () => {
    // ... (Outras inicializações de modal/carrossel podem estar aqui) ...

    const valorDoacaoInput = document.getElementById('valorDoacao');
    const simularImpactoBtn = document.getElementById('simularImpactoBtn');
    const impactoCardsContainer = document.querySelector('.impacto-cards');

    const viaturasValue = document.getElementById('viaturasValue');
    const equipamentosValue = document.getElementById('equipamentosValue');
    const pessoasValue = document.getElementById('pessoasValue');
    const vidasValue = document.getElementById('vidasValue');

    const CUSTOS = {
        CUSTO_VIATURA: 100000,
        CUSTO_EQUIPAMENTO: 1500,
        CUSTO_PESSOA: 50,
        CUSTO_VIDA: 100,
    };

    /// NOVO: Função para disparar os confetes de forma contínua por um tempo determinado
function shootConfetti() {
    // 1. Defina a duração total do efeito (em milissegundos)
    var duration = 1000; // 4 segundos de confetes
    var end = Date.now() + duration;

    // 2. Defina as cores da sua marca
    var colors = ['#ff0d0d', '#cc0000', '#ffffff', '#333333']; 

    // 3. Verifica se a biblioteca está carregada (melhor prática)
    if (typeof confetti === 'undefined') {
        console.error("A biblioteca confetti.js não foi carregada corretamente.");
        return;
    }

    // A função recursiva que dispara os confetes a cada frame
    (function frame() {
        // Disparo do lado esquerdo
        confetti({
            particleCount: 2,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: colors
        });
        
        // Disparo do lado direito
        confetti({
            particleCount: 2,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: colors
        });

        // Continua o loop até o tempo final
        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}










    // Função que faz o número contar
    function animateValue(element, start, end, duration, isLastElement) {
        if (start === end) {
            element.textContent = end.toLocaleString('pt-BR');
            // Se o valor final for 0, mas é o último, ainda dispara o confete
            if (isLastElement) {
                 shootConfetti();
            }
            return;
        }
        
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            
            const currentValue = Math.floor(progress * (end - start) + start);
            element.textContent = currentValue.toLocaleString('pt-BR');

            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                element.textContent = end.toLocaleString('pt-BR');
                
                // CRÍTICO: Se for o ÚLTIMO elemento a contar, dispara os confetes!
                if (isLastElement) {
                    shootConfetti(); 
                }
            }
        };
        window.requestAnimationFrame(step);
    }

    // Função de simulação principal
    function simularImpacto() {
        const valorTexto = valorDoacaoInput.value.replace('.', '').replace(',', '.');
        const valorDoacao = parseFloat(valorTexto);

        if (isNaN(valorDoacao) || valorDoacao <= 0) {
            viaturasValue.textContent = '0';
            equipamentosValue.textContent = '0';
            pessoasValue.textContent = '0';
            vidasValue.textContent = '0';
            impactoCardsContainer.classList.remove('visible');
            impactoCardsContainer.style.display = 'none';
            return; 
        }

        // --- CÁLCULOS DE IMPACTO ---
        const numViaturas = Math.floor(valorDoacao / CUSTOS.CUSTO_VIATURA);
        const numEquipamentos = Math.floor(valorDoacao / CUSTOS.CUSTO_EQUIPAMENTO);
        const numPessoas = Math.floor(valorDoacao / CUSTOS.CUSTO_PESSOA);
        const numVidas = Math.floor(valorDoacao / CUSTOS.CUSTO_VIDA);

        // EXIBIR OS CARDS
        impactoCardsContainer.style.display = 'flex';
        impactoCardsContainer.classList.add('visible');
        
        // --- INICIA AS ANIMAÇÕES ---
        const animationDuration = 1000; 
        
        // Limpa antes de animar
        viaturasValue.textContent = '0';
        equipamentosValue.textContent = '0';
        pessoasValue.textContent = '0';
        vidasValue.textContent = '0';
        
        // O último elemento (Vidas Salvas) irá disparar os confetes
        animateValue(viaturasValue, 0, numViaturas, animationDuration, false);
        animateValue(equipamentosValue, 0, numEquipamentos, animationDuration, false);
        animateValue(pessoasValue, 0, numPessoas, animationDuration, false);
        animateValue(vidasValue, 0, numVidas, animationDuration, true); // O último a rodar!
    }

    // --- EVENT LISTENERS ---
    simularImpactoBtn.addEventListener('click', simularImpacto);
    valorDoacaoInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            simularImpacto();
        }
    });
    
    // Garante que os cards estão escondidos ao carregar
    if (impactoCardsContainer) {
        impactoCardsContainer.classList.remove('visible');
        impactoCardsContainer.style.display = 'none';
    }
});