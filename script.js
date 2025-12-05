// ===========================
// MARALBA - Premium GSAP Animations
// Golden Hour Serenity
// ===========================

// ====================
// 1. GSAP REGISTRATION & CONFIG
// ====================

gsap.registerPlugin(ScrollTrigger);

// Respect user preferences for reduced motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefersReducedMotion) {
    gsap.globalTimeline.timeScale(0.01);
    ScrollTrigger.config({ limitCallbacks: true });
}

// Device detection
const isMobile = window.innerWidth < 768;
const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
const isTouch = 'ontouchstart' in window;

// ====================
// 2. UTILITY FUNCTIONS
// ====================

function createRipple(element, clientX, clientY) {
    const rect = element.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    element.appendChild(ripple);

    gsap.fromTo(ripple,
        { scale: 0, opacity: 0.4 },
        {
            scale: 2.5,
            opacity: 0,
            duration: 1.2,
            ease: 'power2.out',
            onComplete: () => ripple.remove()
        }
    );
}

// ====================
// 3. MAGNETIC BUTTONS
// ====================

function initMagneticButtons() {
    if (isTouch) return; // Skip on touch devices

    const magneticButtons = document.querySelectorAll('.nav-cta, .form-submit');

    magneticButtons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(btn, {
                x: x * 0.2,
                y: y * 0.2,
                duration: 0.6,
                ease: 'power2.out'
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.8,
                ease: 'power2.out'
            });
        });

        // Ripple on click
        btn.addEventListener('click', (e) => {
            createRipple(btn, e.clientX, e.clientY);
        });
    });
}

// ====================
// 5. SCROLL TRIGGERED ANIMATIONS
// ====================

function initScrollAnimations() {
    // Section labels and titles
    gsap.utils.toArray('.section-label').forEach(label => {
        if (label.closest('.interior-perspectives') || label.closest('.early-bird')) return;
        gsap.from(label, {
            opacity: 0,
            x: -30,
            duration: 1.0,
            ease: 'power2.out',
            immediateRender: false,
            scrollTrigger: {
                trigger: label,
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        });
    });

    gsap.utils.toArray('.section-title').forEach(title => {
        // Skip sections with dedicated or no animation to avoid fade resets
        if (title.closest('.essence') || title.closest('.early-bird') || title.closest('.interior-perspectives')) return;

        gsap.from(title, {
            opacity: 0,
            y: 40,
            duration: 1.2,
            ease: 'power2.out',
            immediateRender: false,
            scrollTrigger: {
                trigger: title,
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        });
    });

    // Essence text
    gsap.from('.essence-text p', {
        opacity: 0,
        y: 30,
        duration: 1.0,
        stagger: 0.2,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
            trigger: '.essence-text',
            start: 'top 80%',
            toggleActions: 'play none none none'
        }
    });

    // Feature cards - staggered rise
    gsap.from('.feature-item', {
        y: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
            trigger: '.essence-features',
            start: 'top 90%',
            toggleActions: 'play none none none'
        }
    });

    // Gallery - asymmetric reveal
    gsap.from('.gallery-item', {
        y: 60,
        opacity: 0,
        scale: 0.95,
        duration: 1.0,
        stagger: {
            each: 0.15,
            from: 'start',
            ease: 'power1.out'
        },
        immediateRender: false,
        scrollTrigger: {
            trigger: '.gallery',
            start: 'top 70%',
            toggleActions: 'play none none none'
        }
    });

    // Residences section
    gsap.from('.residences-header', {
        opacity: 0,
        y: 40,
        duration: 1.2,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
            trigger: '.residences',
            start: 'top 70%',
            toggleActions: 'play none none none'
        }
    });

    gsap.from('.residence-info .info-block', {
        opacity: 0,
        y: 30,
        duration: 1.0,
        stagger: 0.2,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
            trigger: '.residence-info',
            start: 'top 75%',
            toggleActions: 'play none none none'
        }
    });

    gsap.from('.spec-card', {
        x: 40,
        opacity: 0,
        duration: 1.0,
        stagger: 0.2,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform',
        scrollTrigger: {
            trigger: '.residence-specs',
            start: 'top 75%',
            toggleActions: 'play none none none'
        }
    });

    // Amenities list
    gsap.from('.amenities-list li', {
        opacity: 0,
        x: -20,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
            trigger: '.amenities-list',
            start: 'top 80%',
            toggleActions: 'play none none none'
        }
    });

    // Location highlights
    gsap.from('.highlight', {
        y: 40,
        opacity: 0,
        duration: 1.0,
        stagger: 0.15,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
            trigger: '.location-highlights',
            start: 'top 75%',
            toggleActions: 'play none none none'
        }
    });

    // Interior Perspectives section
    // Early Bird Benefits section
    gsap.from('.early-bird-cta', {
        opacity: 0,
        y: 30,
        scale: 0.95,
        duration: 1.0,
        ease: 'back.out(1.3)',
        immediateRender: false,
        scrollTrigger: {
            trigger: '.early-bird-cta',
            start: 'top 80%',
            toggleActions: 'play none none none'
        }
    });

    // Development Summary card animation
    gsap.from('.dev-summary-card', {
        opacity: 0,
        x: 50,
        duration: 1.2,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
            trigger: '.early-bird',
            start: 'top 70%',
            toggleActions: 'play none none none'
        }
    });

    // Contact section
    gsap.from('.contact-header', {
        opacity: 0,
        y: 30,
        duration: 1.2,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 70%',
            toggleActions: 'play none none none'
        }
    });

    gsap.from('.form-group', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
            trigger: '.contact-form',
            start: 'top 75%',
            toggleActions: 'play none none none'
        }
    });

    gsap.from('.contact-info .info-item', {
        opacity: 0,
        x: 30,
        duration: 1.0,
        stagger: 0.2,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
            trigger: '.contact-info',
            start: 'top 75%',
            toggleActions: 'play none none none'
        }
    });
}

// ====================
// 6. MICROINTERACTIONS
// ====================

function initMicrointeractions() {
    // Feature card subtle 3D tilt
    if (!isMobile) {
        document.querySelectorAll('.feature-item').forEach(card => {
            card.style.transformStyle = 'preserve-3d';

            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const rotateX = (y - rect.height / 2) / rect.height * 3;
                const rotateY = (x - rect.width / 2) / rect.width * -3;

                gsap.to(card, {
                    rotateX,
                    rotateY,
                    transformPerspective: 1000,
                    duration: 0.8,
                    ease: 'power1.out'
                });
            });

            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    rotateX: 0,
                    rotateY: 0,
                    duration: 1.0,
                    ease: 'power2.out'
                });
            });
        });
    }

    // Gallery hover - refined Ken Burns effect
    document.querySelectorAll('.gallery-item').forEach(item => {
        const img = item.querySelector('img');

        item.addEventListener('mouseenter', () => {
            gsap.to(img, {
                scale: 1.06,
                duration: 2.5,
                ease: 'power1.out'
            });
        });

        item.addEventListener('mouseleave', () => {
            gsap.to(img, {
                scale: 1,
                duration: 1.8,
                ease: 'power2.out'
            });
        });

        // Ripple on click
        item.addEventListener('click', (e) => {
            createRipple(item, e.clientX, e.clientY);
        });
    });

    // Unit card 3D tilt
    if (!isMobile) {
        document.querySelectorAll('.unit-card').forEach(card => {
            card.style.transformStyle = 'preserve-3d';

            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const rotateX = (y - rect.height / 2) / rect.height * 2.5;
                const rotateY = (x - rect.width / 2) / rect.width * -2.5;

                gsap.to(card, {
                    rotateX,
                    rotateY,
                    transformPerspective: 1200,
                    duration: 0.8,
                    ease: 'power1.out'
                });
            });

            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    rotateX: 0,
                    rotateY: 0,
                    duration: 1.0,
                    ease: 'power2.out'
                });
            });
        });
    }

    // Floor plan item hover
    document.querySelectorAll('.floor-plan-item').forEach(item => {
        item.addEventListener('mouseenter', () => {
            gsap.to(item, {
                scale: 1.02,
                duration: 0.6,
                ease: 'power2.out'
            });
        });

        item.addEventListener('mouseleave', () => {
            gsap.to(item, {
                scale: 1,
                duration: 0.8,
                ease: 'power2.out'
            });
        });
    });

    // Event link arrow animation
    document.querySelectorAll('.event-link').forEach(link => {
        link.addEventListener('mouseenter', () => {
            const arrow = link.querySelector('::after');
            gsap.to(link, {
                x: 3,
                duration: 0.4,
                ease: 'power2.out'
            });
        });

        link.addEventListener('mouseleave', () => {
            gsap.to(link, {
                x: 0,
                duration: 0.5,
                ease: 'power2.out'
            });
        });
    });
}

// ====================
// 7. FORM INTERACTIONS
// ====================

function initFormInteractions() {
    const inputs = document.querySelectorAll('.form-group input, .form-group textarea');

    inputs.forEach(input => {
        // Focus glow effect
        input.addEventListener('focus', () => {
            gsap.to(input, {
                boxShadow: '0 0 0 4px rgba(24, 131, 118, 0.08), 0 4px 12px rgba(24, 131, 118, 0.15)',
                y: -2,
                duration: 0.5,
                ease: 'power2.out'
            });
        });

        input.addEventListener('blur', () => {
            gsap.to(input, {
                boxShadow: '0 0 0 0px rgba(24, 131, 118, 0)',
                y: 0,
                duration: 0.6,
                ease: 'power2.out'
            });
        });
    });

    // Form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);

            const submitButton = contactForm.querySelector('.form-submit');
            const originalText = submitButton.textContent;

            // Animate to loading state
            gsap.to(submitButton, {
                scale: 0.95,
                duration: 0.2,
                onComplete: () => {
                    submitButton.textContent = 'Sending...';
                    gsap.to(submitButton, {
                        scale: 1,
                        duration: 0.3,
                        ease: 'back.out(1.7)'
                    });
                }
            });

            // Simulate API call
            setTimeout(() => {
                submitButton.textContent = 'Message Sent!';
                gsap.to(submitButton, {
                    backgroundColor: '#188376',
                    scale: 1.05,
                    duration: 0.4,
                    ease: 'back.out(1.7)'
                });

                contactForm.reset();

                // Reset after 3 seconds
                setTimeout(() => {
                    submitButton.textContent = originalText;
                    gsap.to(submitButton, {
                        backgroundColor: '',
                        scale: 1,
                        duration: 0.4
                    });
                }, 3000);
            }, 1500);

            console.log('Form submitted:', data);
        });
    }
}

function initGallerySlider() {
    const gallery = document.querySelector('.gallery-splide');
    if (!gallery || typeof Splide === 'undefined') return;

    new Splide(gallery, {
        type: 'loop',
        perPage: 1,
        perMove: 1,
        gap: '1.5rem',
        arrows: true,
        pagination: true,
        autoplay: true,
        pauseOnHover: true,
        interval: 6000,
        speed: 700,
        lazyLoad: 'nearby',
        breakpoints: {
            768: {
                arrows: false,
                gap: '1rem'
            }
        }
    }).mount();
}

function initResidenceModal() {
    const visual = document.querySelector('.residence-visual img');
    const modal = document.getElementById('residence-modal');
    if (!visual || !modal) return;

    const modalImg = modal.querySelector('img');
    const closeBtn = modal.querySelector('.image-modal-close');

    const openModal = () => {
        modalImg.src = visual.getAttribute('src');
        modal.classList.add('visible');
        modal.setAttribute('aria-hidden', 'false');
    };

    const closeModal = () => {
        modal.classList.remove('visible');
        modal.setAttribute('aria-hidden', 'true');
    };

    visual.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
}

// ====================
// 8. NAVIGATION
// ====================

function initNavigation() {
    const nav = document.querySelector('.nav');

    // Smooth scroll with offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 100;
                const targetPosition = target.offsetTop - offset;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navigation background on scroll
    ScrollTrigger.create({
        start: 'top -100',
        end: 99999,
        toggleClass: { className: 'scrolled', targets: '.nav' }
    });
}

function initHeroCover() {
    const heroVideo = document.querySelector('.hero-video');
    if (!heroVideo) return;

    // Blur hero video as user scrolls down
    gsap.to(heroVideo, {
        filter: 'blur(10px)',
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        }
    });
}

// ====================
// 9. MOBILE OPTIMIZATIONS
// ====================

function applyMobileOptimizations() {
    if (isMobile || isTablet) {
        // Reduce parallax scrub speed
        ScrollTrigger.getAll().forEach(st => {
            if (st.vars.scrub) {
                st.vars.scrub = 2.5;
            }
        });

        // Reduce 3D transform perspective
        gsap.set('.feature-item', {
            transformPerspective: 500
        });
    }
}

// ====================
// 10. INITIALIZE ALL
// ====================

function init() {
    initMagneticButtons();
    initScrollAnimations();
    initGallerySlider();
    initMicrointeractions();
    initFormInteractions();
    initNavigation();
    initHeroCover();
    applyMobileOptimizations();
    initResidenceModal();

    // Refresh ScrollTrigger after images load
    window.addEventListener('load', () => {
        ScrollTrigger.refresh();
        // Additional refresh after layout settles
        setTimeout(() => ScrollTrigger.refresh(), 100);
    });

    console.log('%c MARALBA ', 'background: linear-gradient(135deg, #188376, #F1B849); color: white; font-size: 24px; padding: 10px 20px; font-family: serif;');
    console.log('%c Dawn over Pristine Bay — Where the sea meets the dawn ', 'color: #188376; font-size: 12px; font-style: italic;');
}

// Start everything when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
