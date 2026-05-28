document.addEventListener('DOMContentLoaded', () => {
    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.add('scrolled'); // keep it solid on mobile or adapt as needed
            if(window.scrollY < 10) navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if(hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // --- Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Unobserve if you only want it to animate once
                // observer.unobserve(entry.target);
                
                // If it's a counter, animate it
                if (entry.target.classList.contains('stat-item')) {
                    const counter = entry.target.querySelector('.counter');
                    if(counter && !counter.classList.contains('counted')) {
                        animateCounter(counter);
                        counter.classList.add('counted');
                    }
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up, .fade-in, .stat-item').forEach(el => {
        observer.observe(el);
    });

    // --- Counter Animation ---
    function animateCounter(element) {
        const target = +element.getAttribute('data-target');
        const duration = 2000; // ms
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.innerText = Math.ceil(current) + (target > 100 ? '+' : '');
                requestAnimationFrame(updateCounter);
            } else {
                element.innerText = target + (target > 100 ? '+' : '');
            }
        };
        updateCounter();
    }

    // --- Portfolio Filtering ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                if (filter === 'all' || item.classList.contains(filter)) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // --- Modal Logic ---
    const modal = document.getElementById('video-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    const viewBtns = document.querySelectorAll('.view-btn');
    const playHeroBtn = document.querySelector('.play-btn');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');

    function openModal(title, desc) {
        modalTitle.innerText = title;
        modalDesc.innerText = desc;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    viewBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            const item = e.target.closest('.portfolio-item');
            const title = item.querySelector('h3').innerText;
            const desc = item.querySelector('p').innerText;
            openModal(title, desc);
        });
    });

    if (playHeroBtn) {
        playHeroBtn.addEventListener('click', () => {
            openModal('Studio Workspace Showreel', 'A glimpse into the cinematic grading and editing workflow.');
        });
    }

    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // --- Contact Form Logic ---
    const contactForm = document.getElementById('contact-form');
    const toast = document.getElementById('toast');

    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Mock form submission
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            btn.innerText = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                // Show toast
                toast.classList.add('show');
                
                // Reset form
                contactForm.reset();
                btn.innerText = originalText;
                btn.disabled = false;

                // Hide toast after 3 seconds
                setTimeout(() => {
                    toast.classList.remove('show');
                }, 3000);
            }, 1000);
        });
    }
});
