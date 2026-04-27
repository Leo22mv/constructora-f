// ===== German Construcciones - Main JavaScript =====

document.addEventListener('DOMContentLoaded', function() {
    // ===== Header Scroll Effect =====
    const header = document.getElementById('header');
    
    function handleScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    // ===== Mobile Menu Toggle =====
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const nav = document.getElementById('nav');
    
    mobileMenuBtn.addEventListener('click', function() {
        this.classList.toggle('active');
        nav.classList.toggle('active');
        document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            mobileMenuBtn.classList.remove('active');
            nav.classList.remove('active');
            document.body.style.overflow = '';
            
            navLinks.forEach(function(l) { l.classList.remove('active'); });
            this.classList.add('active');
        });
    });
    
    // ===== Smooth Scroll for Anchor Links =====
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            var targetId = this.getAttribute('href');
            var target = document.querySelector(targetId);
            
            if (target) {
                var headerHeight = header.offsetHeight;
                var targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===== Active Navigation Link on Scroll =====
    var sections = document.querySelectorAll('section[id]');
    
    function updateActiveNav() {
        var scrollPosition = window.scrollY + 150;
        
        sections.forEach(function(section) {
            var sectionTop = section.offsetTop;
            var sectionHeight = section.offsetHeight;
            var sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(function(link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    
    // ===== Counter Animation =====
    var statNumbers = document.querySelectorAll('.stat-card-number');
    var countersAnimated = false;
    
    function animateCounters() {
        statNumbers.forEach(function(stat) {
            var target = parseInt(stat.getAttribute('data-count'));
            var duration = 2000;
            var step = target / (duration / 16);
            var current = 0;
            
            function updateCounter() {
                current += step;
                if (current < target) {
                    stat.textContent = Math.floor(current) + (target === 100 ? '%' : '+');
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.textContent = target + (target === 100 ? '%' : '+');
                }
            }
            
            updateCounter();
        });
    }
    
    // Intersection Observer for counter animation
    var statsSection = document.getElementById('proyectos');
    
    var statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting && !countersAnimated) {
                animateCounters();
                countersAnimated = true;
            }
        });
    }, { threshold: 0.3 });
    
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
    
    // ===== Scroll Reveal Animation =====
    var revealElements = document.querySelectorAll('.service-card, .testimonial-card, .stat-card, .about-content, .about-image');
    
    var revealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    revealElements.forEach(function(el) {
        el.style.opacity = '0';
        revealObserver.observe(el);
    });
    
    // ===== Contact Form Handling =====
    var contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            var formData = new FormData(this);
            var data = {};
            formData.forEach(function(value, key) {
                data[key] = value;
            });
            
            var isValid = true;
            var inputs = this.querySelectorAll('input, select, textarea');
            
            inputs.forEach(function(input) {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#ef4444';
                } else {
                    input.style.borderColor = '';
                }
            });
            
            if (!isValid) {
                return;
            }
            
            contactForm.innerHTML = '<div class="form-success">' +
                '<div class="form-success-icon">' +
                    '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                        '<path d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.709 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98232 16.07 2.85999M22 4L12 14.01L9 11.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
                    '</svg>' +
                '</div>' +
                '<h3>¡Mensaje enviado!</h3>' +
                '<p>Gracias por contactarnos, ' + data.name + '. Te responderemos pronto.</p>' +
            '</div>';
            
            console.log('Form submitted:', data);
        });
        
        contactForm.querySelectorAll('input, select, textarea').forEach(function(input) {
            input.addEventListener('input', function() {
                this.style.borderColor = '';
            });
        });
    }
    
    // ===== Service Cards Hover Effect =====
    var serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
    });
    
    // ===== Parallax Effect for Hero =====
    var heroBg = document.querySelector('.hero-bg img');
    
    if (heroBg && window.innerWidth > 768) {
        window.addEventListener('scroll', function() {
            var scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                heroBg.style.transform = 'translateY(' + (scrolled * 0.3) + 'px)';
            }
        });
    }
    
    // ===== Keyboard Navigation =====
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && nav.classList.contains('active')) {
            mobileMenuBtn.classList.remove('active');
            nav.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // ===== Console Welcome Message =====
    console.log('%cGerman Construcciones', 'font-size: 24px; font-weight: bold; color: #d97706;');
    console.log('%cConstruimos tus sueños con calidad', 'font-size: 14px; color: #737373;');
});
