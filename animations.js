/* ============================================
   MAHDI NAVAEI - PROFESSIONAL ANIMATIONS
   Vanta.js Neural Network + GSAP Animations
   ============================================ */

// ============================================
// TYPING ANIMATION
// ============================================
const typingTexts = {
    fa: ['Senior AI/ML Engineer', 'مهندس هوش مصنوعی', 'متخصص یادگیری ماشین', 'Agentic AI Developer'],
    en: ['Senior AI/ML Engineer', 'AI Specialist', 'Machine Learning Expert', 'Agentic AI Developer']
};

let currentTextIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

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
        typingSpeed = 2500;
        isDeleting = true;
    } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentTextIndex = (currentTextIndex + 1) % texts.length;
        typingSpeed = 500;
    }
    
    setTimeout(typeText, typingSpeed);
}

// ============================================
// VANTA.JS NEURAL NETWORK BACKGROUND
// ============================================
let vantaEffect = null;

function initVantaBackground() {
    const vantaContainer = document.getElementById('vanta-bg');
    if (!vantaContainer || typeof VANTA === 'undefined') {
        console.log('Vanta.js not loaded or container not found');
        return;
    }
    
    // Check if mobile or low-end device
    const isMobile = window.innerWidth < 768;
    const isLowEnd = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;
    
    try {
        vantaEffect = VANTA.NET({
            el: vantaContainer,
            mouseControls: !isMobile,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            scale: 1.00,
            scaleMobile: 0.75,
            // Ocean Breeze + Cyber colors
            color: 0x22d3ee,        // Primary cyan
            backgroundColor: 0x0f0f23, // Dark background
            points: isMobile || isLowEnd ? 8 : 12,
            maxDistance: isMobile || isLowEnd ? 20 : 25,
            spacing: isMobile || isLowEnd ? 18 : 15,
            showDots: true
        });
        console.log('Vanta.js NET background initialized');
    } catch (error) {
        console.log('Vanta.js initialization error:', error);
    }
}

// ============================================
// GSAP SCROLL ANIMATIONS
// ============================================
function initGSAPAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.log('GSAP not loaded');
        // Fallback: make sure all elements are visible
        document.querySelectorAll('.section-header, .featured-card, .project-card, .timeline-item, .skill-category, .education-card, .tech-icon-item, .testimonial-card, .contact-card').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
        return;
    }
    
    gsap.registerPlugin(ScrollTrigger);
    
    // Set default visibility first
    gsap.set('.section-header, .featured-card, .project-card, .timeline-item, .skill-category, .education-card, .tech-icon-item, .testimonial-card, .contact-card', {
        opacity: 1,
        visibility: 'visible'
    });
    
    // Section headers animation
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header, {
            scrollTrigger: {
                trigger: header,
                start: 'top 90%',
                toggleActions: 'play none none none'
            },
            y: 30,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out'
        });
    });
    
    // Featured cards stagger animation
    gsap.utils.toArray('.featured-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 95%',
                toggleActions: 'play none none none'
            },
            y: 40,
            opacity: 0,
            duration: 0.5,
            delay: i * 0.1,
            ease: 'power3.out'
        });
    });
    
    // Project cards animation
    gsap.utils.toArray('.project-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 95%',
                toggleActions: 'play none none none'
            },
            y: 30,
            opacity: 0,
            duration: 0.4,
            delay: (i % 3) * 0.08,
            ease: 'power2.out'
        });
    });
    
    // Timeline items animation
    gsap.utils.toArray('.timeline-item').forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 95%',
                toggleActions: 'play none none none'
            },
            y: 30,
            opacity: 0,
            duration: 0.5,
            ease: 'power2.out'
        });
    });
    
    // Skill categories animation
    gsap.utils.toArray('.skill-category').forEach((cat, i) => {
        gsap.from(cat, {
            scrollTrigger: {
                trigger: cat,
                start: 'top 95%',
                toggleActions: 'play none none none'
            },
            y: 30,
            opacity: 0,
            duration: 0.4,
            delay: i * 0.08,
            ease: 'power2.out'
        });
    });
    
    // Education cards animation
    gsap.utils.toArray('.education-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 95%',
                toggleActions: 'play none none none'
            },
            scale: 0.95,
            opacity: 0,
            duration: 0.4,
            delay: i * 0.1,
            ease: 'back.out(1.5)'
        });
    });
    
    // Achievement items animation
    gsap.utils.toArray('.achievement-item').forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                toggleActions: 'play none none none'
            },
            y: 30,
            opacity: 0,
            duration: 0.5,
            delay: i * 0.1,
            ease: 'power2.out'
        });
    });
    
    // Publication items animation
    gsap.utils.toArray('.publication-item').forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                toggleActions: 'play none none none'
            },
            x: -40,
            opacity: 0,
            duration: 0.5,
            delay: i * 0.1,
            ease: 'power2.out'
        });
    });
    
    // Testimonial cards animation
    gsap.utils.toArray('.testimonial-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                toggleActions: 'play none none none'
            },
            y: 50,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.15,
            ease: 'power3.out'
        });
    });
    
    // GitHub stats animation
    const githubStats = document.querySelector('.github-stats-card');
    if (githubStats) {
        gsap.from(githubStats, {
            scrollTrigger: {
                trigger: githubStats,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            scale: 0.95,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out'
        });
    }
    
    // CTA hero animation
    const ctaHero = document.querySelector('.cta-hero');
    if (ctaHero) {
        gsap.from(ctaHero, {
            scrollTrigger: {
                trigger: ctaHero,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        });
    }
    
    // Contact cards stagger animation
    gsap.utils.toArray('.contact-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                toggleActions: 'play none none none'
            },
            y: 30,
            opacity: 0,
            duration: 0.5,
            delay: i * 0.1,
            ease: 'power2.out'
        });
    });
    
    // Social links animation
    gsap.utils.toArray('.social-link-card').forEach((link, i) => {
        gsap.from(link, {
            scrollTrigger: {
                trigger: link,
                start: 'top 95%',
                toggleActions: 'play none none none'
            },
            scale: 0,
            opacity: 0,
            duration: 0.4,
            delay: i * 0.05,
            ease: 'back.out(1.7)'
        });
    });
    
    // Radar chart container animation
    const radarChart = document.querySelector('.radar-chart-container');
    if (radarChart) {
        gsap.from(radarChart, {
            scrollTrigger: {
                trigger: radarChart,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            x: -50,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        });
    }
    
    console.log('GSAP ScrollTrigger animations initialized');
}

// ============================================
// COUNTER ANIMATION FOR STATS
// ============================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                if (target) {
                    animateCounter(stat, target);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// ============================================
// PROGRESS BAR ANIMATION
// ============================================
function animateProgressBar(bar) {
    const progress = parseInt(bar.getAttribute('data-progress'));
    bar.style.width = progress + '%';
}

const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.progress-fill');
            progressBars.forEach((bar, index) => {
                if (!bar.classList.contains('animated')) {
                    bar.classList.add('animated');
                    setTimeout(() => animateProgressBar(bar), index * 100);
                }
            });
        }
    });
}, { threshold: 0.3 });

// ============================================
// PROJECT FILTERS
// ============================================
function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectsGrid = document.querySelector('.projects-grid');
    
    if (!projectsGrid) return;
    
    // Create empty state
    let emptyState = projectsGrid.querySelector('.empty-state');
    if (!emptyState) {
        emptyState = document.createElement('div');
        emptyState.className = 'empty-state';
        emptyState.style.display = 'none';
        emptyState.innerHTML = `
            <i class="fas fa-filter"></i>
            <p data-i18n="projects.noResults">هیچ پروژه‌ای یافت نشد</p>
        `;
        projectsGrid.appendChild(emptyState);
    }
    
    function filterProjects(filter) {
        const projectCards = document.querySelectorAll('.project-card');
        let visibleCount = 0;
        
        projectCards.forEach(card => {
            const cardFilterAttr = card.getAttribute('data-filter');
            
            if (!cardFilterAttr) {
                if (filter === 'all') {
                    card.style.display = 'flex';
                    card.style.opacity = '1';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
                return;
            }
            
            const cardFilters = cardFilterAttr.split(' ');
            
            if (filter === 'all' || cardFilters.includes(filter)) {
                card.style.display = 'flex';
                card.style.opacity = '1';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });
        
        if (emptyState) {
            emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
        }
    }
    
    // Show all on load
    filterProjects('all');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            filterProjects(button.getAttribute('data-filter'));
        });
    });
}

// ============================================
// SCROLL PROGRESS BAR
// ============================================
function initScrollProgress() {
    const progressBar = document.getElementById('scrollProgress');
    if (!progressBar) return;
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// ============================================
// LOADING SCREEN
// ============================================
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (!loadingScreen) return;
    
    const hideLoading = () => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    };
    
    if (document.readyState === 'complete') {
        setTimeout(hideLoading, 800);
        return;
    }
    
    window.addEventListener('load', () => {
        setTimeout(hideLoading, 800);
    });
    
    // Fallback
    setTimeout(() => {
        if (loadingScreen.style.display !== 'none') {
            hideLoading();
        }
    }, 3000);
}

// ============================================
// DARK MODE
// ============================================
function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const darkModeIcon = document.getElementById('darkModeIcon');
    const html = document.documentElement;
    
    if (!darkModeToggle) return;
    
    const savedTheme = localStorage.getItem('theme') || 'dark';
    const isDark = savedTheme === 'dark';
    
    if (isDark) {
        html.classList.add('dark-mode');
        html.classList.remove('light-mode');
        if (darkModeIcon) {
            darkModeIcon.classList.remove('fa-moon');
            darkModeIcon.classList.add('fa-sun');
        }
    } else {
        html.classList.remove('dark-mode');
        html.classList.add('light-mode');
        if (darkModeIcon) {
            darkModeIcon.classList.remove('fa-sun');
            darkModeIcon.classList.add('fa-moon');
        }
    }
    
    darkModeToggle.setAttribute('aria-pressed', isDark);
    
    darkModeToggle.addEventListener('click', () => {
        const isNowDark = !html.classList.contains('light-mode');
        
        if (isNowDark) {
            // Switch to light
            html.classList.remove('dark-mode');
            html.classList.add('light-mode');
            localStorage.setItem('theme', 'light');
            if (darkModeIcon) {
                darkModeIcon.classList.remove('fa-sun');
                darkModeIcon.classList.add('fa-moon');
            }
            darkModeToggle.setAttribute('aria-pressed', 'false');
        } else {
            // Switch to dark
            html.classList.add('dark-mode');
            html.classList.remove('light-mode');
            localStorage.setItem('theme', 'dark');
            if (darkModeIcon) {
                darkModeIcon.classList.remove('fa-moon');
                darkModeIcon.classList.add('fa-sun');
            }
            darkModeToggle.setAttribute('aria-pressed', 'true');
        }
        
        // Reinitialize Vanta with new colors if needed
        if (vantaEffect) {
            vantaEffect.destroy();
            initVantaBackground();
        }
        
        // Update radar chart theme
        updateRadarChartTheme();
    });
}

// ============================================
// MAGNETIC BUTTONS (Micro-interaction)
// ============================================
function initMagneticButtons() {
    const magneticElements = document.querySelectorAll('.magnetic-btn');
    
    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'translate(0, 0)';
        });
    });
}

// ============================================
// FEATURED CARDS HOVER EFFECT
// ============================================
function initFeaturedCardsEffect() {
    const cards = document.querySelectorAll('.featured-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            
            card.style.setProperty('--mouse-x', `${x}%`);
            card.style.setProperty('--mouse-y', `${y}%`);
        });
    });
}

// ============================================
// SKILL RADAR CHART
// ============================================
let skillRadarChart = null;

function initSkillRadarChart() {
    const ctx = document.getElementById('skillRadarChart');
    if (!ctx || typeof Chart === 'undefined') {
        console.log('Chart.js not loaded or canvas not found');
        return;
    }
    
    const isDarkMode = document.documentElement.classList.contains('dark-mode') || 
                       !document.documentElement.classList.contains('light-mode');
    
    const colors = {
        primary: '#22d3ee',
        secondary: '#a855f7',
        text: isDarkMode ? '#f1f5f9' : '#1e293b',
        grid: isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
    };
    
    const data = {
        labels: [
            'Deep Learning',
            'LLMs & RAG',
            'MLOps',
            'Data Engineering',
            'Computer Vision',
            'NLP'
        ],
        datasets: [{
            label: 'Expertise',
            data: [92, 93, 85, 90, 80, 90],
            fill: true,
            backgroundColor: 'rgba(34, 211, 238, 0.15)',
            borderColor: colors.primary,
            borderWidth: 2,
            pointBackgroundColor: colors.primary,
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: colors.primary,
            pointRadius: 5,
            pointHoverRadius: 8
        }, {
            label: 'Experience',
            data: [88, 90, 80, 88, 75, 87],
            fill: true,
            backgroundColor: 'rgba(168, 85, 247, 0.1)',
            borderColor: colors.secondary,
            borderWidth: 2,
            pointBackgroundColor: colors.secondary,
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: colors.secondary,
            pointRadius: 4,
            pointHoverRadius: 7
        }]
    };
    
    const config = {
        type: 'radar',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: colors.text,
                        font: {
                            family: "'Inter', 'Vazirmatn', sans-serif",
                            size: 12
                        },
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(15, 15, 35, 0.95)',
                    titleColor: '#f1f5f9',
                    bodyColor: '#94a3b8',
                    borderColor: 'rgba(34, 211, 238, 0.3)',
                    borderWidth: 1,
                    padding: 12,
                    cornerRadius: 8,
                    titleFont: {
                        family: "'Inter', sans-serif",
                        size: 14,
                        weight: 600
                    },
                    bodyFont: {
                        family: "'JetBrains Mono', monospace",
                        size: 12
                    },
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${context.raw}%`;
                        }
                    }
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    min: 0,
                    ticks: {
                        stepSize: 20,
                        color: colors.text,
                        backdropColor: 'transparent',
                        font: {
                            family: "'JetBrains Mono', monospace",
                            size: 10
                        }
                    },
                    grid: {
                        color: colors.grid,
                        circular: true
                    },
                    angleLines: {
                        color: colors.grid
                    },
                    pointLabels: {
                        color: colors.text,
                        font: {
                            family: "'Inter', 'Vazirmatn', sans-serif",
                            size: 11,
                            weight: 500
                        }
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeOutQuart'
            },
            interaction: {
                intersect: false,
                mode: 'nearest'
            }
        }
    };
    
    skillRadarChart = new Chart(ctx, config);
    console.log('Skill Radar Chart initialized');
}

// Update chart colors on theme change
function updateRadarChartTheme() {
    if (!skillRadarChart) return;
    
    const isDarkMode = document.documentElement.classList.contains('dark-mode') || 
                       !document.documentElement.classList.contains('light-mode');
    
    const textColor = isDarkMode ? '#f1f5f9' : '#1e293b';
    const gridColor = isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';
    
    skillRadarChart.options.plugins.legend.labels.color = textColor;
    skillRadarChart.options.scales.r.ticks.color = textColor;
    skillRadarChart.options.scales.r.pointLabels.color = textColor;
    skillRadarChart.options.scales.r.grid.color = gridColor;
    skillRadarChart.options.scales.r.angleLines.color = gridColor;
    
    skillRadarChart.update();
}

// ============================================
// TECH STACK ICONS ANIMATION
// ============================================
function initTechStackAnimation() {
    const techIcons = document.querySelectorAll('.tech-icon-item');
    if (!techIcons.length) {
        console.log('No tech icons found');
        return;
    }
    
    // Ensure visibility first
    techIcons.forEach(icon => {
        icon.style.opacity = '1';
        icon.style.visibility = 'visible';
    });
    
    // Add stagger animation on scroll
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.set('.tech-icon-item', { opacity: 1, visibility: 'visible' });
        gsap.from('.tech-icon-item', {
            scrollTrigger: {
                trigger: '.tech-stack-showcase',
                start: 'top 95%',
                toggleActions: 'play none none none'
            },
            y: 20,
            opacity: 0,
            duration: 0.4,
            stagger: 0.04,
            ease: 'back.out(1.5)'
        });
    }
    
    // Add hover ripple effect
    techIcons.forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            icon.style.animation = 'none';
            setTimeout(() => {
                icon.style.animation = '';
            }, 10);
        });
    });
    
    console.log('Tech Stack animation initialized with', techIcons.length, 'icons');
}

// ============================================
// INITIALIZE ALL ANIMATIONS
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Loading screen first
    initLoadingScreen();
    
    // Initialize after short delay
    setTimeout(() => {
        // Vanta.js background
        initVantaBackground();
        
        // Typing animation
        typeText();
        
        // GSAP animations
        initGSAPAnimations();
        
        // Stats observer
        const statsSection = document.querySelector('.hero-stats');
        if (statsSection) {
            statsObserver.observe(statsSection);
        }
        
        // Progress bars observer
        const skillsSection = document.querySelector('#skills');
        if (skillsSection) {
            progressObserver.observe(skillsSection);
        }
        
        // Other initializations
        initProjectFilters();
        initScrollProgress();
        initDarkMode();
        initMagneticButtons();
        initFeaturedCardsEffect();
        initSkillRadarChart();
        initTechStackAnimation();
        
        console.log('All animations initialized');
    }, 500);
});

// Reset typing animation on language change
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

// Handle window resize for Vanta
window.addEventListener('resize', () => {
    if (vantaEffect) {
        vantaEffect.resize();
    }
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (vantaEffect) {
        vantaEffect.destroy();
    }
});
