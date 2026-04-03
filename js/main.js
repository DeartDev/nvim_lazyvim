/**
 * NV-Code - Interactividad Principal
 * Landing page para Editores Modales en Termux Android
 */

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar todas las funciones
    initNavigation();
    initMobileMenu();
    initScrollEffects();
    initComparator();
    initRecommendationSelector();
    initCopyButtons();
    initFAQ();
    initSmoothScroll();
});

/**
 * Navegación sticky con cambio de estilo al hacer scroll
 */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Agregar clase scrolled después de 50px
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

/**
 * Menú hamburguesa para móvil
 */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Cerrar menú al hacer click en un enlace
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Cerrar menú al hacer click fuera
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
}

/**
 * Efectos de scroll (botón scroll to top)
 */
function initScrollEffects() {
    const scrollTopBtn = document.getElementById('scroll-top');

    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

/**
 * Comparador visual de editores
 */
function initComparator() {
    const tabs = document.querySelectorAll('.comp-tab');
    const panels = document.querySelectorAll('.comp-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.target;

            // Desactivar todas las tabs
            tabs.forEach(t => t.classList.remove('active'));

            // Activar la tab seleccionada
            tab.classList.add('active');

            // Mostrar el panel correspondiente
            panels.forEach(panel => {
                if (panel.id === target) {
                    panel.classList.add('active');
                } else {
                    panel.classList.remove('active');
                }
            });
        });
    });
}

/**
 * Selector de recomendaciones por tipo de desarrollo
 */
function initRecommendationSelector() {
    const selectorBtns = document.querySelectorAll('.selector-btn');
    const useCases = document.querySelectorAll('.use-case');
    const recResult = document.getElementById('rec-result');

    // Datos de recomendaciones
    const recommendations = {
        beginner: {
            title: 'Principiante',
            text: '<strong>NvChad</strong> es tu mejor opción. Setup en minutos, UI hermosa, funciona out-of-the-box. Ideal para familiarizarte con Vim sin complicaciones.',
            icon: '🌟'
        },
        web: {
            title: 'Desarrollo Web',
            text: '<strong>LazyVim</strong> es ideal para JS/TS, React, Vue. Soporte LSP nativo, Telescope para búsqueda, Treesitter para syntax highlighting.',
            icon: '🌐'
        },
        backend: {
            title: 'Backend',
            text: '<strong>LazyVim</strong> con Mason para instalar LSP servers. Excelente para Python, Go, Rust, Node.js. Diagnostic preciso y refactoring.',
            icon: '⚙️'
        },
        mobile: {
            title: 'Desarrollo Mobile',
            text: '<strong>NvChad</strong> por su velocidad extrema (~0.02s). Perfecto para Flutter/Dart y React Native en dispositivos Android.',
            icon: '📱'
        },
        systems: {
            title: 'Sistemas',
            text: '<strong>Neovim Base</strong> o <strong>LazyVim</strong> para C/C++/Rust. Requiere más configuración pero control total sobre tooling.',
            icon: '🔧'
        },
        data: {
            title: 'Data Science',
            text: '<strong>LazyVim</strong> con pylsp para Python. Excelente soporte para Jupyter, virtual environments y数据分析.',
            icon: '📊'
        }
    };

    selectorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const profile = btn.dataset.profile;

            // Actualizar botones
            selectorBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Actualizar resultado
            if (recResult && recommendations[profile]) {
                const rec = recommendations[profile];
                recResult.innerHTML = `
                    <div class="use-case active">
                        <h4>${rec.icon} ${rec.title}</h4>
                        <p>${rec.text}</p>
                    </div>
                `;
            }

            // Mostrar el use-case correspondiente
            useCases.forEach(useCase => {
                if (useCase.dataset.profile === profile) {
                    useCase.style.display = 'block';
                    useCase.classList.add('active');
                } else {
                    useCase.style.display = 'none';
                    useCase.classList.remove('active');
                }
            });
        });
    });

    // Inicializar con el primer perfil
    if (selectorBtns.length > 0) {
        selectorBtns[0].click();
    }
}

/**
 * Botones de copiar comandos
 */
function initCopyButtons() {
    const copyButtons = document.querySelectorAll('.copy-btn');

    copyButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            let textToCopy = btn.dataset.copy;
            
            // Si el botón es el grande, obtener el texto del código
            if (!textToCopy) {
                const codeBlock = btn.closest('.code-block') || btn.closest('.command-card');
                const code = codeBlock.querySelector('code');
                if (code) {
                    textToCopy = code.textContent.trim();
                }
            }

            // Copiar al portapapeles
            if (textToCopy) {
                copyToClipboard(textToCopy, btn);
            }
        });
    });
}

/**
 * Función para copiar al portapapeles
 */
function copyToClipboard(text, btn) {
    // Intentar usar la API moderna
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showCopyFeedback(btn);
        }).catch(err => {
            // Fallback para navegadores más antiguos
            fallbackCopy(text, btn);
        });
    } else {
        // Fallback
        fallbackCopy(text, btn);
    }
}

/**
 * Fallback para copiar (método tradicional)
 */
function fallbackCopy(text, btn) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
        document.execCommand('copy');
        showCopyFeedback(btn);
    } catch (err) {
        console.error('Error al copiar:', err);
    }

    document.body.removeChild(textArea);
}

/**
 * Mostrar feedback visual de copiado
 */
function showCopyFeedback(btn) {
    const originalText = btn.textContent;
    btn.textContent = '¡Copiado!';
    btn.classList.add('copied');

    setTimeout(() => {
        btn.textContent = originalText;
        btn.classList.remove('copied');
    }, 1500);
}

/**
 * FAQ - Acordeones
 */
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        if (question) {
            question.addEventListener('click', () => {
                // Cerrar otros items (opcional - comportamiento accordion)
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });

                // Toggle item actual
                item.classList.toggle('active');
            });
        }
    });
}

/**
 * Smooth scroll para navegación interna
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            if (href && href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);

                if (target) {
                    const offsetTop = target.offsetTop - 80; // Compensar navbar fija

                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

/**
 * Animaciones de aparición al hacer scroll (Intersection Observer)
 */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const elements = document.querySelectorAll('.feature-card, .step, .command-card, .plugin-item');
    elements.forEach(el => observer.observe(el));
}

// Inicializar animaciones de scroll
initScrollAnimations();
