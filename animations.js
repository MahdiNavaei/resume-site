// Typing Animation
const typingTexts = {
    fa: ['Senior AI/ML Engineer', 'مهندس هوش مصنوعی', 'متخصص یادگیری ماشین'],
    en: ['Senior AI/ML Engineer', 'AI Specialist', 'Machine Learning Expert']
};

// Use global currentLang from script.js, or get from localStorage if not available
let currentTextIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

// Function to get current language
function getCurrentLang() {
    return typeof currentLang !== 'undefined' ? currentLang : (localStorage.getItem('language') || 'fa');
}

function typeText() {
    const lang = getCurrentLang();
    const texts = typingTexts[lang];
    const currentText = texts[currentTextIndex];
    const typingElement = document.getElementById('typingText');
    
    if (!typingElement) return;
    
    if (isDeleting) {
        typingElement.textContent = currentText.substring(0, currentCharIndex - 1);
        currentCharIndex--;
        typingSpeed = 50;
    } else {
        typingElement.textContent = currentText.substring(0, currentCharIndex + 1);
        currentCharIndex++;
        typingSpeed = 100;
    }
    
    if (!isDeleting && currentCharIndex === currentText.length) {
        typingSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentTextIndex = (currentTextIndex + 1) % texts.length;
        typingSpeed = 500;
    }
    
    setTimeout(typeText, typingSpeed);
}

// Counter Animation for Stats
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (target === 98 ? '%' : '+');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (target === 98 ? '%' : '+');
        }
    }, 16);
}

// Intersection Observer for Stats
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Progress Bar Animation
function animateProgressBar(bar) {
    const progress = parseInt(bar.getAttribute('data-progress'));
    let current = 0;
    const increment = progress / 50;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= progress) {
            bar.style.width = progress + '%';
            clearInterval(timer);
        } else {
            bar.style.width = current + '%';
        }
    }, 20);
}

const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.progress-fill');
            progressBars.forEach(bar => {
                if (!bar.classList.contains('animated')) {
                    bar.classList.add('animated');
                    animateProgressBar(bar);
                }
            });
        }
    });
}, { threshold: 0.3 });

// Project Filter
function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectsGrid = document.querySelector('.projects-grid');
    
    // Create empty state element
    const emptyState = document.createElement('div');
    emptyState.className = 'empty-state';
    emptyState.style.display = 'none';
    emptyState.style.textAlign = 'center';
    emptyState.style.padding = '3rem';
    emptyState.style.color = 'var(--text-light)';
    emptyState.setAttribute('role', 'status');
    emptyState.setAttribute('aria-live', 'polite');
    const emptyIcon = document.createElement('i');
    emptyIcon.className = 'fas fa-filter';
    emptyIcon.style.cssText = 'font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;';
    emptyIcon.setAttribute('aria-hidden', 'true');
    const emptyText = document.createElement('p');
    emptyText.setAttribute('data-i18n', 'projects.noResults');
    emptyText.textContent = 'هیچ پروژه‌ای یافت نشد';
    emptyState.appendChild(emptyIcon);
    emptyState.appendChild(emptyText);
    if (projectsGrid) {
        projectsGrid.appendChild(emptyState);
    }
    
    // Function to filter projects
    function filterProjects(filter) {
        const projectCards = document.querySelectorAll('.project-card');
        let visibleCount = 0;
        
        projectCards.forEach(card => {
            const cardFilterAttr = card.getAttribute('data-filter');
            
            // Handle cards without data-filter attribute
            if (!cardFilterAttr) {
                if (filter === 'all') {
                    card.style.display = 'flex';
                    card.style.opacity = '1';
                    card.style.visibility = 'visible';
                    card.style.transform = 'translateY(0)';
                    visibleCount++;
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                        card.style.visibility = 'hidden';
                    }, 300);
                }
                return;
            }
            
            const cardFilters = cardFilterAttr.split(' ');
            
            if (filter === 'all' || cardFilters.includes(filter)) {
                card.style.display = 'flex';
                card.style.opacity = '1';
                card.style.visibility = 'visible';
                card.style.transform = 'translateY(0)';
                visibleCount++;
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                    card.style.visibility = 'hidden';
                }, 300);
            }
        });
        
        // Show/hide empty state
        if (emptyState && projectsGrid) {
            if (visibleCount === 0) {
                emptyState.style.display = 'block';
            } else {
                emptyState.style.display = 'none';
            }
        }
    }
    
    // Initialize: show all projects by default
    // Force show all projects on page load - IMMEDIATE with !important equivalent
    const allCards = document.querySelectorAll('.project-card');
    allCards.forEach((card, index) => {
        // Use setProperty with important flag
        card.style.setProperty('display', 'flex', 'important');
        card.style.setProperty('opacity', '1', 'important');
        card.style.setProperty('visibility', 'visible', 'important');
        card.style.setProperty('transform', 'translateY(0)', 'important');
        // Remove any conflicting styles
        card.style.removeProperty('display');
        card.style.removeProperty('opacity');
        card.style.removeProperty('visibility');
        card.style.removeProperty('transform');
        // Set again without important (browser may not support important in JS)
        card.style.display = 'flex';
        card.style.opacity = '1';
        card.style.visibility = 'visible';
        card.style.transform = 'translateY(0)';
    });
    console.log(`Total projects found: ${allCards.length}`);
    
    // Also call filter function to ensure proper initialization
    setTimeout(() => {
        filterProjects('all');
        // Double check after filter
        const checkCards = document.querySelectorAll('.project-card');
        checkCards.forEach(card => {
            if (card.style.display === 'none' || window.getComputedStyle(card).display === 'none') {
                card.style.display = 'flex';
                card.style.opacity = '1';
                card.style.visibility = 'visible';
            }
        });
    }, 50);
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            filterProjects(filter);
        });
    });
}

// Scroll Progress Bar
function initScrollProgress() {
    const progressBar = document.getElementById('scrollProgress');
    if (!progressBar) return;
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Particles Background
function initParticles() {
    const canvas = document.getElementById('particlesCanvas');
    if (!canvas) return;
    
    // Check if device can handle particles (reduce on mobile/low-end devices)
    const isMobile = window.innerWidth < 768;
    const isLowEnd = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;
    
    if (isMobile || isLowEnd) {
        // Disable particles on low-end devices for better performance
        canvas.style.display = 'none';
        return;
    }
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    // Reduce particle count for better performance
    const particleCount = 30;
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 2 - 1;
            this.speedY = Math.random() * 2 - 1;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }
        
        draw() {
            ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        // Draw connections
        particles.forEach((particle, i) => {
            particles.slice(i + 1).forEach(otherParticle => {
                const dx = particle.x - otherParticle.x;
                const dy = particle.y - otherParticle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    ctx.strokeStyle = `rgba(255, 255, 255, ${0.2 * (1 - distance / 150)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particle.x, particle.y);
                    ctx.lineTo(otherParticle.x, otherParticle.y);
                    ctx.stroke();
                }
            });
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Loading Screen
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (!loadingScreen) return;
    
    let hideTimeout;
    
    const hideLoading = () => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            loadingScreen.setAttribute('aria-hidden', 'true');
        }, 500);
    };
    
    // Check if page is already loaded
    if (document.readyState === 'complete') {
        hideTimeout = setTimeout(hideLoading, 500);
        return;
    }
    
    // Wait for page to load
    window.addEventListener('load', () => {
        if (hideTimeout) clearTimeout(hideTimeout);
        hideTimeout = setTimeout(hideLoading, 500);
    });
    
    // Fallback: hide after 2 seconds regardless (reduced from 3)
    setTimeout(() => {
        if (loadingScreen.style.display !== 'none') {
            if (hideTimeout) clearTimeout(hideTimeout);
            hideLoading();
        }
    }, 2000);
}

// Contact Form with Real Validation
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const subjectInput = document.getElementById('contactSubject');
    const messageInput = document.getElementById('contactMessage');
    const formMessage = document.getElementById('formMessage');
    
    // Real-time validation
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    function validateName(name) {
        return name.trim().length >= 2;
    }
    
    function validateMessage(message) {
        return message.trim().length >= 10;
    }
    
    function showFieldError(input, message) {
        input.style.borderColor = '#ef4444';
        const errorMsg = input.parentElement.querySelector('.field-error');
        if (errorMsg) {
            errorMsg.textContent = message;
        } else {
            const error = document.createElement('span');
            error.className = 'field-error';
            error.textContent = message;
            error.style.cssText = 'color: #ef4444; font-size: 0.85rem; display: block; margin-top: 0.25rem;';
            input.parentElement.appendChild(error);
        }
    }
    
    function clearFieldError(input) {
        input.style.borderColor = '';
        const errorMsg = input.parentElement.querySelector('.field-error');
        if (errorMsg) {
            errorMsg.remove();
        }
    }
    
    // Real-time validation listeners
    nameInput.addEventListener('blur', () => {
        if (!validateName(nameInput.value)) {
            showFieldError(nameInput, 'نام باید حداقل ۲ کاراکتر باشد');
        } else {
            clearFieldError(nameInput);
        }
    });
    
    emailInput.addEventListener('blur', () => {
        if (!validateEmail(emailInput.value)) {
            showFieldError(emailInput, 'لطفاً یک ایمیل معتبر وارد کنید');
        } else {
            clearFieldError(emailInput);
        }
    });
    
    messageInput.addEventListener('blur', () => {
        if (!validateMessage(messageInput.value)) {
            showFieldError(messageInput, 'پیام باید حداقل ۱۰ کاراکتر باشد');
        } else {
            clearFieldError(messageInput);
        }
    });
    
    // Form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Clear previous messages
        formMessage.textContent = '';
        formMessage.className = 'form-message';
        
        // Validate all fields
        let isValid = true;
        
        if (!validateName(nameInput.value)) {
            showFieldError(nameInput, 'نام باید حداقل ۲ کاراکتر باشد');
            isValid = false;
        }
        
        if (!validateEmail(emailInput.value)) {
            showFieldError(emailInput, 'لطفاً یک ایمیل معتبر وارد کنید');
            isValid = false;
        }
        
        if (!validateMessage(messageInput.value)) {
            showFieldError(messageInput, 'پیام باید حداقل ۱۰ کاراکتر باشد');
            isValid = false;
        }
        
        if (!isValid) {
            formMessage.textContent = 'لطفاً تمام فیلدها را به درستی پر کنید';
            formMessage.className = 'form-message error';
            return;
        }
        
        const submitBtn = form.querySelector('.btn-submit');
        const originalText = submitBtn.innerHTML;
        const lang = getCurrentLang();
        const sendingText = getTranslation('contact.sending', lang);
        const successText = getTranslation('contact.success', lang);
        const errorText = getTranslation('contact.error', lang);
        
        // Show sending state
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>${sendingText}</span> <i class="fas fa-spinner fa-spin"></i>`;
        
        // Get form data
        const formData = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            subject: subjectInput.value.trim() || 'بدون موضوع',
            message: messageInput.value.trim()
        };
        
        // Form submission (you can use Formspree, EmailJS, or your own backend)
        try {
            // Option 1: Using Formspree (uncomment and add your form ID)
            // const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(formData)
            // });
            
            // Option 2: Using EmailJS (uncomment and configure)
            // emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData)
            //     .then(() => { ... });
            
            // Simulate API call for now
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            formMessage.textContent = successText;
            formMessage.className = 'form-message success';
            form.reset();
            
            // Clear all field errors
            [nameInput, emailInput, subjectInput, messageInput].forEach(clearFieldError);
            
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            
            setTimeout(() => {
                formMessage.textContent = '';
                formMessage.className = 'form-message';
            }, 5000);
        } catch (error) {
            formMessage.textContent = errorText + ': ' + error.message;
            formMessage.className = 'form-message error';
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    });
}

// Dark Mode
function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const darkModeIcon = document.getElementById('darkModeIcon');
    const html = document.documentElement;
    
    // Load saved theme (default: dark)
    const savedTheme = localStorage.getItem('theme') || 'dark';
    const isDark = savedTheme === 'dark';
    
    if (isDark) {
        html.classList.add('dark-mode');
        darkModeIcon.classList.remove('fa-moon');
        darkModeIcon.classList.add('fa-sun');
    }
    
    darkModeToggle.setAttribute('aria-pressed', isDark);
    
    darkModeToggle.addEventListener('click', () => {
        const isNowDark = html.classList.toggle('dark-mode');
        
        darkModeToggle.setAttribute('aria-pressed', isNowDark);
        
        if (isNowDark) {
            localStorage.setItem('theme', 'dark');
            darkModeIcon.classList.remove('fa-moon');
            darkModeIcon.classList.add('fa-sun');
        } else {
            localStorage.setItem('theme', 'light');
            darkModeIcon.classList.remove('fa-sun');
            darkModeIcon.classList.add('fa-moon');
        }
    });
}

// Parallax Effect - DISABLED to allow hero to scroll normally
function initParallax() {
    // Parallax disabled - hero should scroll normally and completely exit viewport
    // const hero = document.querySelector('.hero');
    // if (!hero) return;
    // 
    // window.addEventListener('scroll', () => {
    //     const scrolled = window.pageYOffset;
    //     const rate = scrolled * 0.5;
    //     hero.style.transform = `translateY(${rate}px)`;
    // });
}

// Initialize all animations
document.addEventListener('DOMContentLoaded', () => {
    // Initialize loading screen first
    initLoadingScreen();
    
    // Start typing animation after a delay
    setTimeout(() => {
        typeText();
    }, 1500);
    
    // Observe stats section
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
    
    // Observe progress bars
    const skillsSection = document.querySelector('#skills');
    if (skillsSection) {
        progressObserver.observe(skillsSection);
    }
    
    // Initialize features
    initProjectFilters();
    initScrollProgress();
    initParticles();
    // initContactForm(); // Contact form removed
    initDarkMode();
    initParallax();
    
    // Update typing text when language changes
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            setTimeout(() => {
                // Reset typing animation when language changes
                currentTextIndex = 0;
                currentCharIndex = 0;
                isDeleting = false;
            }, 300);
        });
    }
});

// Also initialize when window loads (fallback)
window.addEventListener('load', () => {
    initLoadingScreen();
});

// Helper function to get translation
function getTranslation(key, lang) {
    if (typeof translations === 'undefined') return key;
    const keys = key.split('.');
    let value = translations[lang];
    for (const k of keys) {
        value = value?.[k];
    }
    return value || key;
}

// Reset typing animation
window.resetTypingAnimation = function() {
    currentTextIndex = 0;
    currentCharIndex = 0;
    isDeleting = false;
    typingSpeed = 100;
    const typingElement = document.getElementById('typingText');
    if (typingElement) {
        typingElement.textContent = '';
    }
};

