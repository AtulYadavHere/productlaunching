// ===================================
// CAFE LANDING - ENHANCED INTERACTIVE FEATURES
// Premium Animations with Scroll Coffee Effects
// ===================================

document.addEventListener('DOMContentLoaded', function () {

    // ===================================
    // CREATE SCROLL COFFEE CUP ELEMENT
    // ===================================

    const scrollCoffee = document.createElement('div');
    scrollCoffee.className = 'scroll-coffee';
    scrollCoffee.innerHTML = `
        <div class="scroll-coffee-steam">
            <span></span>
            <span></span>
            <span></span>
        </div>
        <div class="scroll-coffee-cup"></div>
    `;
    document.body.appendChild(scrollCoffee);

    // ===================================
    // CREATE FLOATING BEANS CONTAINER
    // ===================================

    const beansContainer = document.createElement('div');
    beansContainer.className = 'floating-beans-container';
    document.body.appendChild(beansContainer);

    // Create floating beans that react to scroll
    const floatingBeans = [];
    for (let i = 0; i < 12; i++) {
        const bean = document.createElement('div');
        bean.className = 'floating-bean';
        bean.style.left = Math.random() * 100 + '%';
        bean.style.top = Math.random() * 100 + '%';
        bean.style.transform = `rotate(${Math.random() * 360}deg) scale(${0.6 + Math.random() * 0.6})`;
        beansContainer.appendChild(bean);
        floatingBeans.push({
            element: bean,
            baseX: Math.random() * 100,
            baseY: Math.random() * 100,
            speed: 0.5 + Math.random() * 1,
            rotation: Math.random() * 360
        });
    }

    // ===================================
    // NAVBAR SCROLL EFFECT
    // ===================================

    const navbar = document.getElementById('navbar');
    let lastScroll = 0;
    let scrollProgress = 0;

    window.addEventListener('scroll', function () {
        const currentScroll = window.pageYOffset;
        const maxScroll = document.body.scrollHeight - window.innerHeight;
        scrollProgress = currentScroll / maxScroll;

        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Show/Hide scroll coffee based on scroll position
        if (currentScroll > 200) {
            scrollCoffee.classList.add('visible');
        } else {
            scrollCoffee.classList.remove('visible');
        }

        // Animate scroll coffee based on scroll
        const wobble = Math.sin(currentScroll * 0.02) * 5;
        const scale = 1 + Math.sin(currentScroll * 0.01) * 0.05;
        scrollCoffee.style.transform = `translateY(0) rotate(${wobble}deg) scale(${scale})`;

        // Animate floating beans on scroll
        floatingBeans.forEach((bean, index) => {
            const scrollOffset = currentScroll * bean.speed * 0.1;
            const xOffset = Math.sin(currentScroll * 0.01 + index) * 30;
            const yOffset = Math.cos(currentScroll * 0.01 + index) * 20;
            const rotation = bean.rotation + currentScroll * 0.2;

            bean.element.style.left = `${bean.baseX + xOffset}%`;
            bean.element.style.top = `${(bean.baseY + scrollOffset) % 120 - 10}%`;
            bean.element.style.transform = `rotate(${rotation}deg) scale(${0.6 + Math.sin(currentScroll * 0.02) * 0.2})`;

            // Show beans when scrolling
            if (currentScroll > 100) {
                bean.element.classList.add('active');
            } else {
                bean.element.classList.remove('active');
            }
        });

        lastScroll = currentScroll;
    });

    // ===================================
    // SMOOTH SCROLL NAVIGATION
    // ===================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===================================
    // INTERSECTION OBSERVER FOR ANIMATIONS
    // ===================================

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all animated elements
    const animatedElements = document.querySelectorAll(
        '.about-text, .about-image, .menu-item, .offer-card, .review-card, .contact-info, .contact-map'
    );

    animatedElements.forEach(el => observer.observe(el));

    // ===================================
    // ANIMATED COFFEE BEANS IN HERO
    // ===================================

    function createCoffeeBean() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        const bean = document.createElement('div');
        bean.className = 'coffee-bean';

        // Random horizontal position
        const randomX = Math.random() * window.innerWidth;
        bean.style.left = randomX + 'px';
        bean.style.bottom = '-50px';

        // Random animation duration
        const duration = 8 + Math.random() * 8;
        bean.style.animationDuration = duration + 's';

        // Random delay
        const delay = Math.random() * 3;
        bean.style.animationDelay = delay + 's';

        // Random size variation
        const scale = 0.6 + Math.random() * 0.5;
        bean.style.transform = `scale(${scale})`;

        hero.appendChild(bean);

        // Remove bean after animation completes
        setTimeout(() => {
            bean.remove();
        }, (duration + delay) * 1000);
    }

    // Create initial beans
    for (let i = 0; i < 10; i++) {
        setTimeout(() => createCoffeeBean(), i * 800);
    }

    // Continuously create new beans
    setInterval(() => {
        createCoffeeBean();
    }, 2500);

    // ===================================
    // MENU ITEM STAGGER ANIMATION
    // ===================================

    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.12}s`;
    });

    // ===================================
    // OFFER CARDS STAGGER ANIMATION
    // ===================================

    const offerCards = document.querySelectorAll('.offer-card');
    offerCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.2}s`;
    });

    // ===================================
    // REVIEW CARDS STAGGER ANIMATION
    // ===================================

    const reviewCards = document.querySelectorAll('.review-card');
    reviewCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.12}s`;
    });

    // ===================================
    // PARALLAX EFFECT FOR HERO
    // ===================================

    const heroContent = document.querySelector('.hero-content');
    const latteContainer = document.querySelector('.latte-art-container');

    window.addEventListener('scroll', function () {
        const scrolled = window.pageYOffset;

        if (heroContent && scrolled < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.4}px)`;
            heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.8;
        }

        // Latte art parallax
        if (latteContainer && scrolled < window.innerHeight) {
            latteContainer.style.transform = `translateY(${scrolled * -0.2}px) rotate(${scrolled * 0.02}deg)`;
        }
    });

    // ===================================
    // DYNAMIC STEAM ANIMATION
    // ===================================

    function createSteamParticle(container) {
        const particle = document.createElement('div');
        particle.className = 'steam';

        // Random horizontal offset
        const offset = -30 + Math.random() * 60;
        particle.style.left = `calc(50% + ${offset}px)`;

        // Random animation delay
        const delay = Math.random() * 1.5;
        particle.style.animationDelay = delay + 's';

        // Random size
        const size = 8 + Math.random() * 6;
        particle.style.width = size + 'px';
        particle.style.height = (60 + Math.random() * 40) + 'px';

        container.appendChild(particle);

        // Remove after animation
        setTimeout(() => {
            particle.remove();
        }, 3000 + delay * 1000);
    }

    // Add extra steam particles
    const steamContainers = document.querySelectorAll('.steam-container');
    steamContainers.forEach(container => {
        setInterval(() => {
            createSteamParticle(container);
        }, 800);
    });

    // ===================================
    // HOVER EFFECTS FOR MENU ITEMS
    // ===================================

    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function () {
            this.style.zIndex = '10';
        });

        item.addEventListener('mouseleave', function () {
            this.style.zIndex = '1';
        });
    });

    // ===================================
    // DYNAMIC YEAR IN FOOTER
    // ===================================

    const footerText = document.querySelector('.footer-text');
    if (footerText) {
        const currentYear = new Date().getFullYear();
        footerText.innerHTML = footerText.innerHTML.replace('2024', currentYear);
    }

    // ===================================
    // SMOOTH LOADING ANIMATION
    // ===================================

    window.addEventListener('load', function () {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.6s ease-in-out';
            document.body.style.opacity = '1';
        }, 100);
    });

    // ===================================
    // PERFORMANCE OPTIMIZATION
    // ===================================

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (prefersReducedMotion.matches) {
        document.body.classList.add('reduce-motion');

        const style = document.createElement('style');
        style.textContent = `
            .reduce-motion * {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
        `;
        document.head.appendChild(style);
    }

    // ===================================
    // INTERACTIVE LATTE ART
    // ===================================

    const latteArt = document.querySelector('.latte-art-container img');
    if (latteArt) {
        latteArt.addEventListener('mouseenter', function () {
            this.style.transform = 'scale(1.08) rotate(5deg)';
            this.style.transition = 'transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        });

        latteArt.addEventListener('mouseleave', function () {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    }

    // ===================================
    // FEATURE ITEMS HOVER EFFECT
    // ===================================

    const featureItems = document.querySelectorAll('.feature-item');
    featureItems.forEach(item => {
        item.addEventListener('mouseenter', function () {
            const icon = this.querySelector('.feature-icon');
            if (icon) {
                icon.style.transform = 'scale(1.3) rotate(360deg)';
                icon.style.transition = 'transform 0.7s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            }
        });

        item.addEventListener('mouseleave', function () {
            const icon = this.querySelector('.feature-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });

    // ===================================
    // SOCIAL LINKS ANIMATION
    // ===================================

    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach((link, index) => {
        link.style.animationDelay = `${index * 0.1}s`;
    });

    // ===================================
    // CTA BUTTON RIPPLE EFFECT
    // ===================================

    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.7);
                width: 20px;
                height: 20px;
                left: ${e.offsetX}px;
                top: ${e.offsetY}px;
                transform: translate(-50%, -50%);
                animation: ripple 0.7s ease-out;
                pointer-events: none;
            `;

            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 700);
        });

        // Add ripple animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ripple {
                to {
                    width: 250px;
                    height: 250px;
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // ===================================
    // CURSOR TRAIL EFFECT (DESKTOP ONLY)
    // ===================================

    if (window.innerWidth > 768) {
        const trail = [];
        const trailLength = 8;

        for (let i = 0; i < trailLength; i++) {
            const dot = document.createElement('div');
            dot.style.cssText = `
                position: fixed;
                width: ${10 - i}px;
                height: ${10 - i}px;
                border-radius: 50%;
                background: rgba(245, 196, 78, ${0.6 - i * 0.07});
                pointer-events: none;
                z-index: 9999;
                transition: transform 0.1s ease;
                opacity: 0;
            `;
            document.body.appendChild(dot);
            trail.push(dot);
        }

        let mouseX = 0, mouseY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateTrail() {
            let x = mouseX;
            let y = mouseY;

            trail.forEach((dot, index) => {
                const nextDot = trail[index + 1] || trail[0];
                dot.style.left = x + 'px';
                dot.style.top = y + 'px';
                dot.style.opacity = '1';

                x += (parseFloat(nextDot.style.left) - x) * 0.35;
                y += (parseFloat(nextDot.style.top) - y) * 0.35;
            });

            requestAnimationFrame(animateTrail);
        }

        animateTrail();
    }

    // ===================================
    // SECTION REVEAL ON SCROLL
    // ===================================

    const sections = document.querySelectorAll('section');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.8s ease-out';
        sectionObserver.observe(section);
    });

    // Make hero visible immediately
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.opacity = '1';
        hero.style.transform = 'translateY(0)';
    }

    // ===================================
    // MAGNETIC BUTTONS
    // ===================================

    const magneticButtons = document.querySelectorAll('.cta-button, .social-link');

    magneticButtons.forEach(btn => {
        btn.addEventListener('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            this.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
        });

        btn.addEventListener('mouseleave', function () {
            this.style.transform = 'translate(0, 0)';
        });
    });

    // ===================================
    // CONSOLE MESSAGE
    // ===================================

    console.log('%c☕ Welcome to Aroma Café! ☕', 'font-size: 24px; color: #5D3A1A; font-weight: bold; text-shadow: 2px 2px 4px rgba(245, 196, 78, 0.5);');
    console.log('%cCrafted with premium taste!', 'font-size: 14px; color: #C9A86C; font-style: italic;');
});
