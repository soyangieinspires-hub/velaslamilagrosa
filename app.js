/**
 * Velas La Milagrosa — Landing Page Interactive Script
 */

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initScrollHeader();
    initScrollReveal();
    initSparksBackground();
    initBackgroundParallax();
    initCursorGlow();
});

/**
 * 1. Mobile Menu / Navigation Toggle
 */
function initMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!navToggle || !navMenu) return;

    // Toggle menu visibility
    navToggle.addEventListener('click', () => {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');
        document.body.style.overflow = isExpanded ? '' : 'hidden'; // Lock body scroll when menu open
    });

    // Close menu when clicking on any link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.setAttribute('aria-expanded', 'false');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/**
 * 2. Sticky Header Styling on Scroll
 */
function initScrollHeader() {
    const header = document.querySelector('.main-header');
    if (!header) return;

    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial run in case of reload in the middle of page
    handleScroll();
}

/**
 * 3. Intersection Observer Scroll Reveal Animation
 */
function initScrollReveal() {
    // Aplicar retraso escalonado (stagger) de forma dinámica a las grillas de productos y tiendas
    const grids = document.querySelectorAll('.products-grid, .locations-grid');
    grids.forEach(grid => {
        const items = grid.querySelectorAll('.scroll-reveal');
        items.forEach((item, index) => {
            item.style.transitionDelay = `${index * 0.15}s`;
        });
    });

    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    if (revealElements.length === 0) return;

    const observerOptions = {
        root: null, // Viewport
        rootMargin: '0px',
        threshold: 0.10 // Activación ligeramente antes (10%) para mayor fluidez
    };

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Una vez revelado, dejamos de observarlo
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(revealCallback, observerOptions);

    revealElements.forEach(element => {
        observer.observe(element);
    });
}

/**
 * 4. Ambient Sparkles / Candlelight Particles Canvas Background
 */
function initSparksBackground() {
    const canvas = document.getElementById('sparks-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    // Adjust particle density based on screen size for performance
    const maxParticles = width < 768 ? 35 : 75;

    // Handle Window Resize
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    // Particle Class Definition
    class SparkParticle {
        constructor() {
            this.reset();
            // Stagger initial Y coordinate so they don't all start from the bottom at startup
            this.y = Math.random() * height;
        }

        reset() {
            this.x = Math.random() * width;
            this.y = height + Math.random() * 20;
            this.size = Math.random() * 2 + 0.5; // Small glowing sparks
            this.speedY = -(Math.random() * 0.7 + 0.2); // Slow upward float
            this.speedX = Math.random() * 0.4 - 0.2; // Gentle side sway
            this.alpha = Math.random() * 0.6 + 0.1; // Initial transparency
            this.fadeSpeed = Math.random() * 0.003 + 0.001; // Slow fade speed
            this.hue = 38; // Gold/Amber hue in HSL
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX;

            // Slowly fade out as it reaches the top
            if (this.y < height * 0.8) {
                this.alpha -= this.fadeSpeed;
            }

            // Reset when completely faded or out of bounds
            if (this.alpha <= 0 || this.y < -10 || this.x < -10 || this.x > width + 10) {
                this.reset();
            }
        }

        draw() {
            ctx.beginPath();
            // Create circular spark with glowing radial effect
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${this.hue}, 70%, 60%, ${this.alpha})`;
            
            // Add slight shadow blur to simulate candle light glow
            ctx.shadowBlur = this.size * 3;
            ctx.shadowColor = `rgba(201, 151, 58, ${this.alpha})`;
            
            ctx.fill();
            // Reset shadow to not impact performance on other draw calls
            ctx.shadowBlur = 0;
        }
    }

    // Initialize particles array
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new SparkParticle());
    }

    // Animation Loop
    function animate() {
        // Clear canvas with a transparent layer to prevent particle ghosting
        ctx.clearRect(0, 0, width, height);

        // Update and draw particles
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        requestAnimationFrame(animate);
    }

    // Start background particle drift
    animate();
}

/**
 * 5. Ambient Warm Glow Background Orbs Parallax Effect
 */
function initBackgroundParallax() {
    const container = document.querySelector('.ambient-glow-container');
    if (!container) return;
    
    // Solo aplicar parallax en pantallas que no tengan lag de scroll excesivo (computadoras y móviles modernos)
    let lastKnownScrollPosition = 0;
    let ticking = false;

    window.addEventListener('scroll', () => {
        lastKnownScrollPosition = window.scrollY;

        if (!ticking) {
            window.requestAnimationFrame(() => {
                // Mover los orbes a un 12% de la velocidad de scroll para efecto 3D sutil
                container.style.transform = `translateY(${lastKnownScrollPosition * 0.12}px)`;
                ticking = false;
            });

            ticking = true;
        }
    });
}

/**
 * 6. Interactive Cursor Glow Effect (Option 2)
 */
function initCursorGlow() {
    // Solo omitir en pantallas pequeñas de celulares, pero mantener activo en computadoras táctiles
    if (window.innerWidth <= 768) return;

    const glow = document.querySelector('.cursor-glow');
    if (!glow) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    const speed = 0.06; // Inercia física más suave y tersa
    let isMoving = false;

    // Escuchar el movimiento del cursor en toda la ventana
    window.addEventListener('mousemove', (e) => {
        // Revelar el halo con transición suave en el primer movimiento
        if (glow.style.opacity === '' || glow.style.opacity === '0') {
            glow.style.opacity = '1';
        }
        
        // Coordenadas respecto al viewport (visualización actual en pantalla)
        // ya que el elemento es fixed y no cambia con el scroll
        mouseX = e.clientX;
        mouseY = e.clientY;

        if (!isMoving) {
            isMoving = true;
            animateGlow();
        }
    });

    // Bucle de animación Lerp (Linear Interpolation) optimizado
    function animateGlow() {
        currentX += (mouseX - currentX) * speed;
        currentY += (mouseY - currentY) * speed;

        glow.style.left = `${currentX}px`;
        glow.style.top = `${currentY}px`;

        const distX = mouseX - currentX;
        const distY = mouseY - currentY;

        // Si la distancia es insignificante, frenamos el bucle para ahorrar rendimiento
        if (Math.abs(distX) < 0.1 && Math.abs(distY) < 0.1) {
            isMoving = false;
        } else {
            requestAnimationFrame(animateGlow);
        }
    }
}
