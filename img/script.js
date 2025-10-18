document.addEventListener('DOMContentLoaded', () => {
    
    // --- ELEMENTOS DOS MODAIS GERAIS ---
    const corpo = document.body;
    
    // --- GALERIA ---
    const btnAbrirGaleria = document.querySelectorAll('#btn-abrir-galeria'); 
    const btnFecharGaleria = document.getElementById('btn-fechar-galeria');
    const galeria = document.getElementById('galeria-overlay');
    
    // --- EVENTOS ---
    const btnAbrirEventos = document.getElementById('btn-abrir-eventos');
    const btnFecharEventos = document.getElementById('btn-fechar-eventos');
    const eventos = document.getElementById('eventos-overlay');
    // NOVO: Pega o iframe do Spotify pelo ID
    const spotifyIframe = document.getElementById('spotify-iframe');
    
    // --- CONTACTO (CARROSSEL) ---
    const btnAbrirContacto = document.getElementById('btn-abrir-contacto');
    const btnFecharContacto = document.getElementById('btn-fechar-contacto');
    const contacto = document.getElementById('contacto-overlay');
    
    // --- ELEMENTOS DO NOVO CARROSSEL DE CONTACTO ---
    const slides = document.querySelectorAll('.carousel-item');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    
    let slideIndex = 0; 

    // =========================================================================
    // --- FUNÇÕES DE ABERTURA E FECHAMENTO GERAIS ---

    function openModal(modal) {
        if (modal) {
            modal.classList.add('visivel');
            corpo.classList.add('modal-aberto'); 
            
            // Lógica específica para o modal Contacto
            if (modal === contacto) {
                slideIndex = 0; 
                showSlide(slideIndex);
            }
            
            // LÓGICA DA MÚSICA: FORÇA A RECARGA DO IFRAME
            if (modal === eventos && spotifyIframe) {
                const originalSrc = spotifyIframe.src;
                
                // 1. Remove o src (pausa/reseta)
                spotifyIframe.src = ''; 
                
                // 2. Adiciona de volta o src com um pequeno atraso (tenta autoplay)
                setTimeout(() => {
                    spotifyIframe.src = originalSrc;
                }, 100); 
            }
        }
    }
    
    function closeModal(modal) {
        if (modal) {
            modal.classList.remove('visivel');
            corpo.classList.remove('modal-aberto');
        }
    }
    
    // =========================================================================
    // --- LÓGICA DO CARROSSEL DE CONTACTO ---

    function showSlide(n) {
        if (slides.length === 0) return;

        // Calcula o novo índice
        if (n >= slides.length) {
            slideIndex = 0; 
        } else if (n < 0) {
            slideIndex = slides.length - 1; 
        } else {
            slideIndex = n;
        }

        // 1. Esconde todos os slides e remove 'active'
        slides.forEach(slide => {
            slide.classList.remove('active');
        });

        // 2. Mostra o slide ativo
        const currentSlide = slides[slideIndex];
        currentSlide.classList.add('active');
        
        // 3. TROCA A IMAGEM DE FUNDO DO MODAL
        const newBackground = currentSlide.getAttribute('data-img');
        if (newBackground) {
            // Usa background-image (compatível com data-img="url(...)")
            contacto.style.backgroundImage = newBackground;
        }
    }
    
    function changeSlide(n) {
        showSlide(slideIndex + n);
    }
    
    // =========================================================================
    // --- EVENT LISTENERS GERAIS E DO CARROSSEL ---

    // Botões de navegação do carrossel
    if (btnPrev) {
        btnPrev.addEventListener('click', (e) => {
            e.preventDefault();
            changeSlide(-1);
        });
    }
    if (btnNext) {
        btnNext.addEventListener('click', (e) => {
            e.preventDefault();
            changeSlide(1);
        });
    }

    // Abertura e fechamento dos modais
    
    // Galeria
    btnAbrirGaleria.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault(); 
            closeModal(contacto); 
            closeModal(eventos); 
            openModal(galeria);
        });
    });
    if (btnFecharGaleria) {
        btnFecharGaleria.addEventListener('click', () => closeModal(galeria));
    }
    if (galeria) {
        galeria.addEventListener('click', (e) => {
            if (e.target === galeria) closeModal(galeria);
        });
    }

    // Contacto
    if (btnAbrirContacto) {
        btnAbrirContacto.addEventListener('click', (e) => {
            e.preventDefault();
            closeModal(galeria); 
            closeModal(eventos); 
            openModal(contacto);
        });
    }
    if (btnFecharContacto) {
        btnFecharContacto.addEventListener('click', () => closeModal(contacto));
    }
    if (contacto) {
        contacto.addEventListener('click', (e) => {
            if (e.target === contacto) closeModal(contacto);
        });
    }

    // Eventos
    if (btnAbrirEventos) {
        btnAbrirEventos.addEventListener('click', (e) => {
            e.preventDefault();
            closeModal(galeria); 
            closeModal(contacto); 
            openModal(eventos); 
        });
    }
    if (btnFecharEventos) {
        btnFecharEventos.addEventListener('click', () => closeModal(eventos));
    }
    if (eventos) {
        eventos.addEventListener('click', (e) => {
            if (e.target === eventos) closeModal(eventos);
        });
    }

    // Inicialização: Apenas inicializa o carrossel, NUNCA abre um modal.
    if (slides.length > 0) {
        showSlide(slideIndex);
    }
});