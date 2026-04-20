document.addEventListener('DOMContentLoaded', () => {
    // Preloader
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.classList.add('fade-out');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 400); // Reduced from 800ms to 400ms for speed
        }
    });

    // Initialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800, // Faster animations
            easing: 'ease-out-cubic',
            once: true,
            offset: 50, // Trigger sooner
            disable: 'mobile' // Best for performance on phones
        });
    }

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
            
            // Hamburger to X animation
            const spans = menuToggle.querySelectorAll('span');
            if (menuToggle.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // Navigation Smooth Scroll
    document.querySelectorAll('.nav-links a, a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#') && href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    window.scrollTo({
                        top: target.offsetTop - navbarHeight,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Realistic Growth Stats Logic (Slowed down)
    const now = new Date().getTime();
    const lastUpdate = parseInt(localStorage.getItem('sb_pro_last_update') || '0');
    let sbVisits = parseInt(localStorage.getItem('sb_pro_growth_factor') || '0');
    
    // Only increment once every 24 hours (86400000 ms)
    if (now - lastUpdate > 86400000) {
        sbVisits++;
        localStorage.setItem('sb_pro_growth_factor', sbVisits.toString());
        localStorage.setItem('sb_pro_last_update', now.toString());
    }

    const clientsEl = document.querySelector('[data-target="232"]');
    const projectsEl = document.querySelector('[data-target="532"]');
    
    // Realistic increments: 1 client and 1.5 projects avg per daily increment
    if (clientsEl) clientsEl.setAttribute('data-target', (232 + sbVisits).toString());
    if (projectsEl) projectsEl.setAttribute('data-target', (532 + Math.floor(sbVisits * 1.5)).toString());

    // Counter Animation
    const counters = document.querySelectorAll('.number');
    const speed = 200;

    const startCounter = (counter) => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 10);
            } else {
                counter.innerText = target + (target === 99 ? '%' : '+');
            }
        };
        updateCount();
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    // Magnetic Buttons
    const magneticBtns = document.querySelectorAll('.btn');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const position = btn.getBoundingClientRect();
            const x = e.clientX - position.left - position.width / 2;
            const y = e.clientY - position.top - position.height / 2;
            
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.5}px)`;
        });

        btn.addEventListener('mouseout', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });

    // Spotlight Effect for Cards
    const cards = document.querySelectorAll('.service-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--x', `${x}px`);
            card.style.setProperty('--y', `${y}px`);
        });
    });

    // Newsletter Submission (Demo)
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = newsletterForm.querySelector('button');
            const input = newsletterForm.querySelector('input');
            const card = newsletterForm.closest('.newsletter-card');
            if (card) card.classList.add('success-glow');
            btn.innerText = 'Subscribed!';
            btn.style.background = '#22c55e';
            input.value = '';
            setTimeout(() => {
                btn.innerText = 'Subscribe';
                btn.style.background = '';
            }, 3000);
        });
    }

    // Scroll Progress Indicator
    const scrollProgress = document.querySelector('.scroll-progress');
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (scrollProgress) {
            scrollProgress.style.width = scrolled + "%";
        }
    });

    // Liquid Tax Calculator Logic
    const revenueSlider = document.getElementById('revenueSlider');
    const revenueDisplay = document.getElementById('revenueDisplay');
    const taxSavings = document.getElementById('taxSavings');
    const hoursSaved = document.getElementById('hoursSaved');

    if (revenueSlider) {
        revenueSlider.addEventListener('input', (e) => {
            const revenue = parseInt(e.target.value);
            
            // Format Display
            revenueDisplay.innerText = revenue.toLocaleString();
            
            // Calculate Savings (Dynamic formula)
            // Assuming avg 12% tax optimization and 1 hour saved per $4k revenue
            const estimatedSavings = Math.floor(revenue * 0.12);
            const estimatedHours = Math.floor(revenue / 4000);
            
            taxSavings.innerText = '$' + estimatedSavings.toLocaleString();
            hoursSaved.innerText = estimatedHours + ' hrs';
        });
    }

    // Custom Chat Toggle
    const customChatBtn = document.getElementById('customChatBtn');
    if (customChatBtn) {
        customChatBtn.addEventListener('click', () => {
            if (typeof Tawk_API !== 'undefined') {
                document.body.classList.add('chat-open');
                Tawk_API.showWidget();
                Tawk_API.maximize();
            }
        });
    }

    // Gemini Aura Tracking (Desktop & Mobile Touch)
    const aura = document.querySelector('.gemini-glow');
    if (aura) {
        let mouseX = 0, mouseY = 0;
        let auraX = 0, auraY = 0;
        let isTouching = false;
        
        // Desktop Mouse Tracking
        document.addEventListener('mousemove', (e) => {
            if (!isTouching) {
                mouseX = e.clientX;
                mouseY = e.clientY;
                aura.style.opacity = '0.8'; // Much brighter
            }
        });

        // Mobile Touch Tracking
        document.addEventListener('touchstart', (e) => {
            isTouching = true;
            mouseX = e.touches[0].clientX;
            mouseY = e.touches[0].clientY;
            aura.style.opacity = '1'; // Full brightness for touch
        }, {passive: true});

        document.addEventListener('touchmove', (e) => {
            mouseX = e.touches[0].clientX;
            mouseY = e.touches[0].clientY;
        }, {passive: true});

        document.addEventListener('touchend', () => {
            isTouching = false;
            aura.style.opacity = '0';
        });

        document.addEventListener('mouseleave', () => {
            aura.style.opacity = '0';
        });

        let lastX = 0, lastY = 0;
        let speed = 0;
        let angle = 0;

        const animateAura = () => {
            // Smooth LERP (Linear Interpolation) for fluid motion
            const deltaX = mouseX - auraX;
            const deltaY = mouseY - auraY;
            
            auraX += deltaX * 0.08; // Fluid trailing speed
            auraY += deltaY * 0.08;
            
            // Calculate Velocity for stretching effect
            const distX = auraX - lastX;
            const distY = auraY - lastY;
            speed = Math.min(Math.sqrt(distX * distX + distY * distY) * 0.1, 0.8);
            angle = Math.atan2(distY, distX) * 180 / Math.PI;

            // Apply Fluid Transformation
            const scale = 1 + speed;
            const invScale = 1 - (speed * 0.3);
            
            aura.style.left = `${auraX}px`;
            aura.style.top = `${auraY}px`;
            aura.style.transform = `translate(-50%, -50%) rotate(${angle}deg) scale(${scale}, ${invScale})`;
            
            lastX = auraX;
            lastY = auraY;
            
            requestAnimationFrame(animateAura);
        };
        animateAura();
    }

    // Form Submission (AJAX for Formspree)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;
            
            // UI Feedback
            btn.innerText = 'Sending...';
            btn.disabled = true;

            const formData = new FormData(contactForm);
            
            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    contactForm.classList.add('success-glow');
                    btn.innerText = 'Message Sent!';
                    btn.style.background = '#22c55e'; // Green success
                    contactForm.reset();
                } else {
                    throw new Error('Form submission failed');
                }
            } catch (error) {
                btn.innerText = 'Error! Try again.';
                btn.style.background = '#ef4444'; // Red error
            } finally {
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 3000);
            }
        });
    }
});
