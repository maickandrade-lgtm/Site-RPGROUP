
document.addEventListener('DOMContentLoaded', () => {
    console.log('Site RP Group carregado com sucesso!');

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Phone Mask
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function (e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 11) value = value.slice(0, 11);

            if (value.length > 2) {
                value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
            }
            if (value.length > 7) {
                value = `${value.slice(0, 9)}-${value.slice(9)}`;
            }

            e.target.value = value;
        });
    }

    // WhatsApp Close Logic
    const closeWa = document.getElementById('close-wa');
    const waFloat = document.getElementById('whatsapp-float');

    if (closeWa && waFloat) {
        closeWa.addEventListener('click', () => {
            waFloat.style.display = 'none';
        });
    }

    // MODAL LOGIC (Sobre Nós & Política de Privacidade)
    const modals = {
        'btn-about': 'modal-about',
        'btn-privacy': 'modal-privacy'
    };

    Object.keys(modals).forEach(btnId => {
        const btn = document.getElementById(btnId);
        const modalId = modals[btnId];
        const modal = document.getElementById(modalId);

        if (btn && modal) {
            // Open Modal
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent background scrolling
            });

            // Close Modal (Button)
            const closeBtn = modal.querySelector('.modal-close');
            if (closeBtn) {
                closeBtn.addEventListener('click', () => {
                    modal.classList.remove('active');
                    document.body.style.overflow = '';
                });
            }

            // Close Modal (Overlay Click)
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        }
    });

    // Close with Escape key (Global)
    document.addEventListener('keydown', (e) => {
        const activeModal = document.querySelector('.modal-overlay.active');
        if (e.key === 'Escape' && activeModal) {
            activeModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1, // Trigger when 10% visible
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before bottom
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Animate only once
            }
        });
    }, observerOptions);

    // Select elements to animate
    const animateElements = document.querySelectorAll('section h2, .hero-text, .hero-video, .stat-card, .method-card, .result-card, .solution-card, .testimonial-card, .culture-card, .diagnostic-form-wrapper, .mvp-card');

    animateElements.forEach(el => {
        el.classList.add('reveal'); // Set initial state
        observer.observe(el);       // Start watching
    });

    // Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');

    // Check for saved theme
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');

        // Update Icon
        if (body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
        }
    });
});