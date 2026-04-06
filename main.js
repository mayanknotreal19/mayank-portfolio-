/**
 * Mayank Kumar Portfolio - Core Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Custom Cursor Logic ---
    const cursor = document.getElementById('cursor');
    const cursorBlur = document.getElementById('cursor-blur');
    const interactiveElements = document.querySelectorAll('a, button, .glass-card, .btn, .contact-link-card');

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let blurX = 0;
    let blurY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Immediate position for main cursor
        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;
    });

    // Smooth lerp for the blur circle
    function animateCursor() {
        // Lerp factor
        const blurLerp = 0.15;
        
        blurX += (mouseX - blurX - 20) * blurLerp;
        blurY += (mouseY - blurY - 20) * blurLerp;
        
        cursorBlur.style.left = `${blurX}px`;
        cursorBlur.style.top = `${blurY}px`;
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effects for cursor
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(6)';
            cursor.style.mixBlendMode = 'difference';
            cursorBlur.style.transform = 'scale(1.5)';
            cursorBlur.style.borderColor = 'rgba(255, 255, 255, 0.5)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.mixBlendMode = 'normal';
            cursorBlur.style.transform = 'scale(1)';
            cursorBlur.style.borderColor = 'rgba(255, 255, 255, 0.2)';
        });
    });

    // --- Reveal Animations (Intersection Observer) ---
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: stop observing after reveal
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- Magnetic Effect (Subtle) ---
    const magneticElements = document.querySelectorAll('.btn-primary, .logo, .scroll-top');
    
    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = `translate(0, 0)`;
        });
    });

    // --- Scrolling Header Effect ---
    const nav = document.querySelector('.nav-minimal');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(5, 5, 5, 0.8)';
            nav.style.borderBottom = '1px solid rgba(255, 255, 255, 0.05)';
        } else {
            nav.style.background = 'transparent';
            nav.style.borderBottom = 'none';
        }
    });

    // --- Handle CV Download Placeholder ---
    const cvLink = document.getElementById('link-cv');
    if (cvLink) {
        cvLink.addEventListener('click', (e) => {
            if (cvLink.getAttribute('href') === '#') {
                e.preventDefault();
                alert('CV download will be available soon! Please reach out via Email for the latest copy.');
            }
        });
    }

    // --- Smooth Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

});
