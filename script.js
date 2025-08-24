// Dados dos passos
const passos = [
    {
        icon: 'fa-search',
        title: 'Encontre o Serviço',
        text: 'Descreva seu problema ou procure por categoria'
    },
    {
        icon: 'fa-calendar-check',
        title: 'Agendamento',
        text: 'Escolha o melhor dia e horário para você'
    },
    {
        icon: 'fa-user-check',
        title: 'Confirmação',
        text: 'Nós enviaremos o profissional confirmado'
    },
    {
        icon: 'fa-tools',
        title: 'Execução',
        text: 'Serviço realizado com qualidade e garantia'
    }
];

// Dados dos diferenciais
const diferenciais = [
    {
        icon: 'fa-clock',
        title: 'Rapidez',
        text: 'Atendimento rápido e eficiente'
    },
    {
        icon: 'fa-shield-alt',
        title: 'Garantia',
        text: 'Todos os serviços com garantia'
    },
    {
        icon: 'fa-users',
        title: 'Profissionais',
        text: 'Equipe altamente qualificada'
    },
    {
        icon: 'fa-tools',
        title: 'Variedade',
        text: 'Diversos serviços em um só lugar'
    }
];

// Função para gerar os passos
const generatePassos = () => {
    const container = document.querySelector('.passos-container');
    container.innerHTML = passos.map(passo => `
        <div class="passo-card">
            <i class="fas ${passo.icon} fa-2x"></i>
            <h3>${passo.title}</h3>
            <p>${passo.text}</p>
        </div>
    `).join('');
};

// Função para gerar os diferenciais
const generateDiferenciais = () => {
    const container = document.querySelector('.diferenciais-grid');
    container.innerHTML = diferenciais.map(dif => `
        <div class="diferencial-card">
            <i class="fas ${dif.icon}"></i>
            <h3>${dif.title}</h3>
            <p>${dif.text}</p>
        </div>
    `).join('');
};

// Função para mover o carrossel
const moveCarrossel = (container, direction) => {
    const cards = container.querySelectorAll('.review-card, .diferencial-card');
    const cardWidth = cards[0].offsetWidth + 16; // Inclui a margem
    const cardsPerScroll = window.innerWidth < 768 ? 1 : 3; // Ajusta o número de cards por scroll
    const scrollAmount = cardWidth * cardsPerScroll * direction;

    const maxScroll = container.scrollWidth - container.clientWidth;
    const newScroll = container.scrollLeft + scrollAmount;

    if (newScroll < 0) {
        container.scrollTo({ left: maxScroll, behavior: 'smooth' });
    } else if (newScroll > maxScroll) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
};

// Função para adicionar indicadores de progresso
const addIndicators = (container, grid) => {
    const indicatorsContainer = document.createElement('div');
    indicatorsContainer.className = 'carrossel-indicadores';
    const cards = grid.querySelectorAll('.review-card, .diferencial-card');
    cards.forEach((card, index) => {
        const indicator = document.createElement('div');
        indicator.className = 'carrossel-indicador';
        indicator.addEventListener('click', () => {
            grid.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
        });
        indicatorsContainer.appendChild(indicator);
    });
    container.appendChild(indicatorsContainer);

    grid.addEventListener('scroll', () => {
        const indicators = indicatorsContainer.querySelectorAll('.carrossel-indicador');
        indicators.forEach((indicator, index) => {
            if (grid.scrollLeft >= cards[index].offsetLeft && grid.scrollLeft < cards[index].offsetLeft + cards[index].offsetWidth) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    });
};

// Função para configurar eventos de toque
const setupTouchEvents = (container) => {
    let startX;
    let scrollLeft;

    container.addEventListener('touchstart', (e) => {
        startX = e.touches[0].pageX;
        scrollLeft = container.scrollLeft;
    });

    container.addEventListener('touchmove', (e) => {
        const x = e.touches[0].pageX;
        const walk = (x - startX) * 2; // Ajusta a sensibilidade do scroll
        container.scrollLeft = scrollLeft - walk;
    });
};

// VERSÃO ALTERNATIVA para abrir o modal (se necessário)
const openModal = () => {
    const modal = document.getElementById('orcamentoModal');
    modal.style.display = 'block';
    
    // Método alternativo para prevenir scroll de fundo
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    
    resetForm();
};

// VERSÃO ALTERNATIVA para fechar o modal (se necessário)
const closeModal = () => {
    const modal = document.getElementById('orcamentoModal');
    modal.style.display = 'none';
    
    // Restaurar scroll
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    
    resetForm();
};

// Função para expandir/retrair os serviços
function expandirServico(card) {
    const detalhes = card.querySelector('.servico-detalhes');
    const isOpen = card.classList.contains('ativo');
    
    if (isOpen) {
        detalhes.style.maxHeight = '0';
        card.classList.remove('ativo');
    } else {
        // Fecha outros cards abertos
        document.querySelectorAll('.servico-card.ativo').forEach(aberto => {
            if (aberto !== card) {
                aberto.querySelector('.servico-detalhes').style.maxHeight = '0';
                aberto.classList.remove('ativo');
            }
        });
        
        // Abre o atual
        detalhes.style.maxHeight = detalhes.scrollHeight + 'px';
        card.classList.add('ativo');
    }
}


// Resetar formulário
const resetForm = () => {
    document.getElementById('contactForm').reset();
    hideMessage();
    document.querySelectorAll('.error-message').forEach(el => el.style.display = 'none');
    document.querySelectorAll('input, select, textarea').forEach(el => el.classList.remove('error'));
};

// Mostrar mensagem
const showMessage = (type, text) => {
    const messageEl = document.getElementById('formMessage');
    messageEl.textContent = text;
    messageEl.className = 'form-message ' + type;
};

// Esconder mensagem
const hideMessage = () => {
    const messageEl = document.getElementById('formMessage');
    messageEl.style.display = 'none';
};

// Validar email
const isValidEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

// Validar telefone (formato básico)
const isValidPhone = (phone) => {
    const re = /^[\d\s\(\)\-\+]{10,}$/;
    return re.test(phone);
};

// Configurar máscara de telefone
const setupPhoneMask = () => {
    const telefoneInput = document.getElementById('telefone');
    if (telefoneInput) {
        telefoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 11) value = value.slice(0, 11);
            
            if (value.length > 0) {
                if (value.length <= 2) {
                    value = `(${value}`;
                } else if (value.length <= 7) {
                    value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
                } else if (value.length <= 11) {
                    value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
                }
            }
            
            e.target.value = value;
        });
    }
};

// Configurar envio do formulário
const setupFormSubmit = () => {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obter valores dos campos
            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const telefone = document.getElementById('telefone').value.trim();
            const servico = document.getElementById('servico').value;
            const mensagem = document.getElementById('mensagem').value.trim();
            
            // Validar campos
            let isValid = true;
            
            if (!nome) {
                document.getElementById('nomeError').style.display = 'block';
                document.getElementById('nome').classList.add('error');
                isValid = false;
            } else {
                document.getElementById('nomeError').style.display = 'none';
                document.getElementById('nome').classList.remove('error');
            }
            
            if (!email || !isValidEmail(email)) {
                document.getElementById('emailError').style.display = 'block';
                document.getElementById('email').classList.add('error');
                isValid = false;
            } else {
                document.getElementById('emailError').style.display = 'none';
                document.getElementById('email').classList.remove('error');
            }
            
            if (!telefone || !isValidPhone(telefone)) {
                document.getElementById('telefoneError').style.display = 'block';
                document.getElementById('telefone').classList.add('error');
                isValid = false;
            } else {
                document.getElementById('telefoneError').style.display = 'none';
                document.getElementById('telefone').classList.remove('error');
            }
            
            if (!servico) {
                document.getElementById('servicoError').style.display = 'block';
                document.getElementById('servico').classList.add('error');
                isValid = false;
            } else {
                document.getElementById('servicoError').style.display = 'none';
                document.getElementById('servico').classList.remove('error');
            }
            
            if (!mensagem) {
                document.getElementById('mensagemError').style.display = 'block';
                document.getElementById('mensagem').classList.add('error');
                isValid = false;
            } else {
                document.getElementById('mensagemError').style.display = 'none';
                document.getElementById('mensagem').classList.remove('error');
            }
            
            if (!isValid) {
                showMessage('error', 'Por favor, preencha todos os campos corretamente.');
                return;
            }
            
            // Mostrar estado de carregamento
            document.getElementById('submitText').style.display = 'none';
            document.getElementById('loadingSpinner').style.display = 'inline';
            showMessage('sending', 'Enviando sua solicitação...');
            
            // Preparar parâmetros para o EmailJS
            const templateParams = {
                from_name: nome,
                from_email: email,
                telefone: telefone,
                servico: servico,
                message: mensagem,
                to_email: "quebroumechama@gmail.com"
            };
            
            // Enviar email usando EmailJS
            emailjs.send('service_2uhw6j6', 'template_yb6pqoy', templateParams)
                .then(function(response) {
                    console.log('SUCCESS!', response.status, response.text);
                    showMessage('success', 'Solicitação enviada com sucesso! Entraremos em contato em breve.');
                    document.getElementById('contactForm').reset();
                    
                    // Restaurar botão
                    document.getElementById('submitText').style.display = 'inline';
                    document.getElementById('loadingSpinner').style.display = 'none';
                    
                    // Fechar modal após 3 segundos
                    setTimeout(closeModal, 3000);
                }, function(error) {
                    console.log('FAILED...', error);
                    showMessage('error', 'Erro ao enviar solicitação. Tente novamente ou entre em contato diretamente pelo WhatsApp.');
                    
                    // Restaurar botão
                    document.getElementById('submitText').style.display = 'inline';
                    document.getElementById('loadingSpinner').style.display = 'none';
                });
        });
    }
};

// Inicializar EmailJS
const initEmailJS = () => {
    emailjs.init("P33INZ9GlM0F6R4uQ"); // Substitua pelo seu Public Key do EmailJS
};


// Função para melhorar a experiência em mobile
const improveMobileExperience = () => {
    const modal = document.getElementById('orcamentoModal');
    if (!modal) return;
    
    // Prevenir que toques no modal fechem-no acidentalmente
    modal.addEventListener('touchstart', function(e) {
        e.stopPropagation();
    });
    
    // Permitir scroll dentro do modal
    const modalContent = modal.querySelector('.modal-content');
    if (modalContent) {
        modalContent.addEventListener('touchmove', function(e) {
            e.stopPropagation();
        });
    }
};



// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    generatePassos();
    generateDiferenciais();

    // Configura os carrosséis
    const carrosselAvaliacoes = document.querySelector('.avaliacoes .carrossel');
    const gridAvaliacoes = carrosselAvaliacoes.querySelector('.avaliacoes-grid');
    const prevBtnAvaliacoes = carrosselAvaliacoes.querySelector('.prev');
    const nextBtnAvaliacoes = carrosselAvaliacoes.querySelector('.next');

    if (prevBtnAvaliacoes && nextBtnAvaliacoes) {
        prevBtnAvaliacoes.addEventListener('click', () => moveCarrossel(gridAvaliacoes, -1));
        nextBtnAvaliacoes.addEventListener('click', () => moveCarrossel(gridAvaliacoes, 1));
        addIndicators(carrosselAvaliacoes, gridAvaliacoes);
        setupTouchEvents(gridAvaliacoes);
    }

    const carrosselDiferenciais = document.querySelector('.diferenciais .carrossel');
    const gridDiferenciais = carrosselDiferenciais.querySelector('.diferenciais-grid');
    const prevBtnDiferenciais = carrosselDiferenciais.querySelector('.prev');
    const nextBtnDiferenciais = carrosselDiferenciais.querySelector('.next');

    if (prevBtnDiferenciais && nextBtnDiferenciais) {
        prevBtnDiferenciais.addEventListener('click', () => moveCarrossel(gridDiferenciais, -1));
        nextBtnDiferenciais.addEventListener('click', () => moveCarrossel(gridDiferenciais, 1));
        addIndicators(carrosselDiferenciais, gridDiferenciais);
        setupTouchEvents(gridDiferenciais);
    }

    // Configura o modal de orçamento
    const modal = document.getElementById('orcamentoModal');
    if (modal) {
        modal.querySelector('.close').addEventListener('click', closeModal);
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // ========== NOVAS INICIALIZAÇÕES ==========
    initNavigation();
    optimizeImageLoading();
    manageLoadingPriority();
    enhanceFormInteraction();
    
    // Carregar recursos não críticos após o carregamento principal
    if ('requestIdleCallback' in window) {
        requestIdleCallback(loadNonCriticalResources);
    } else {
        setTimeout(loadNonCriticalResources, 2000);
    }
    // ========== FIM DAS NOVAS INICIALIZAÇÕES ==========

    // Configurar formulário
    initEmailJS();
    setupPhoneMask();
    setupFormSubmit();
    improveMobileExperience();
});

// Execute a pré-carga antes do DOM estar completamente carregado
if (document.readyState === 'loading') {
    preloadCriticalResources();
}

// ========== NOVO CÓDIGO - MELHORIAS DE PERFORMANCE/UX ==========

// Função para inicializar o menu de navegação
const initNavigation = () => {
    const nav = document.querySelector('.main-nav');
    if (!nav) return;
    
    // Rolagem suave para âncoras
    nav.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const navHeight = nav.offsetHeight;
                const totalOffset = headerHeight + navHeight;
                
                window.scrollTo({
                    top: targetElement.offsetTop - totalOffset,
                    behavior: 'smooth'
                });
                
                // Atualizar URL sem recarregar a página
                history.pushState(null, null, targetId);
            }
        });
    });
    
    // Destacar item do menu ativo durante a rolagem
    const sections = document.querySelectorAll('section[id]');
    const navLinks = nav.querySelectorAll('a[href^="#"]');
    
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => observer.observe(section));
};

// Função para melhorar o carregamento das imagens
const optimizeImageLoading = () => {
    // Adicionar loading lazy para imagens que não têm
    const images = document.querySelectorAll('img:not([loading])');
    images.forEach(img => {
        // Não aplicar lazy loading a imagens acima da dobra
        if (img.getBoundingClientRect().top < window.innerHeight * 2) {
            img.setAttribute('loading', 'lazy');
        }
    });
    
    // Pré-conectar a domínios externos
    const preconnectLinks = [
        'https://cdnjs.cloudflare.com',
        'https://fonts.googleapis.com',
        'https://fonts.gstatic.com'
    ];
    
    preconnectLinks.forEach(domain => {
        const link = document.createElement('link');
        link.rel = 'preconnect';
        link.href = domain;
        link.crossOrigin = '';
        document.head.appendChild(link);
    });
};

// Função para gerenciar a prioridade de carregamento
const manageLoadingPriority = () => {
    // Elementos críticos (acima da dobra)
    const criticalElements = [
        '.hero',
        'header',
        '.main-nav',
        '.whatsapp-float'
    ];
    
    // Elementos não críticos (abaixo da dobra)
    const nonCriticalElements = [
        '.avaliacoes',
        '.chamada-final',
        'footer'
    ];
    
    // Adiar carregamento de elementos não críticos
    if ('requestIdleCallback' in window) {
        requestIdleCallback(() => {
            nonCriticalElements.forEach(selector => {
                const elements = document.querySelectorAll(selector);
                elements.forEach(el => {
                    // Estratégias de carregamento diferido podem ser aplicadas aqui
                });
            });
        });
    }
};

// Função para melhorar a interação com o formulário
const enhanceFormInteraction = () => {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    // Salvar rascunho do formulário localmente
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        // Restaurar valores salvos
        const savedValue = localStorage.getItem(`formDraft_${input.name}`);
        if (savedValue) {
            input.value = savedValue;
        }
        
        // Salvar ao digitar
        input.addEventListener('input', () => {
            localStorage.setItem(`formDraft_${input.name}`, input.value);
        });
    });
    
    // Limpar rascunho após envio bem-sucedido
    form.addEventListener('submit', () => {
        inputs.forEach(input => {
            localStorage.removeItem(`formDraft_${input.name}`);
        });
    });
};

// Função para carregar recursos não críticos
const loadNonCriticalResources = () => {
    // Carregar Font Awesome se não estiver carregada
    if (!document.querySelector('link[href*="font-awesome"]')) {
        const faLink = document.createElement('link');
        faLink.rel = 'stylesheet';
        faLink.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css';
        document.head.appendChild(faLink);
    }
    
    // Carregar imagens com baixa prioridade
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    lazyImages.forEach(img => {
        if (img.getAttribute('src')) return; // Já carregada
        img.src = img.dataset.src || img.getAttribute('data-src');
    });
};

// Função para pré-carregar recursos importantes
const preloadCriticalResources = () => {
    // Pré-carregar a fonte principal
    const fontLink = document.createElement('link');
    fontLink.rel = 'preload';
    fontLink.as = 'font';
    fontLink.href = '/fonts/principal.woff2';
    fontLink.type = 'font/woff2';
    fontLink.crossOrigin = 'anonymous';
    document.head.appendChild(fontLink);
};