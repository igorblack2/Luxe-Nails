document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Menu Mobile (Hambúrguer) ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // Alterna ícone entre barras e X
        const icon = hamburger.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Fechar o menu ao clicar em um link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // --- 2. Animação de Scroll (Fade In) ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Aciona quando 15% do elemento estiver visível
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Para de observar após animar uma vez
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // --- 3. Simulação de Envio de Formulário ---
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o recarregamento da página
        
        const name = document.getElementById('name').value;
        const service = document.getElementById('service').value;
        
        // Aqui você integraria com um backend real ou API de e-mail
        // Por enquanto, vamos simular um redirecionamento para o WhatsApp com a mensagem pronta
        
        const phone = "5511999999999"; // Substitua pelo número real do salão
        const message = `Olá! Meu nome é ${name}. Gostaria de agendar um horário para ${service}.`;
        const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
        
        alert(`Obrigado, ${name}! Você será redirecionado para o WhatsApp para finalizar seu agendamento.`);
        
        window.open(whatsappUrl, '_blank');
        contactForm.reset();
    });

    // --- 4. Efeito de Header ao Rolar ---
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.5)";
            header.style.padding = "10px 0";
        } else {
            header.style.boxShadow = "none";
            header.style.padding = "15px 0";
        }
    });
});