// Language Management
let currentLang = localStorage.getItem('language') || 'en';

// Initialize language on page load
document.addEventListener('DOMContentLoaded', () => {
    setLanguage(currentLang);
    if (typeof initializeAnimations === 'function') {
        initializeAnimations();
    }
});

// Function to get nested translation value
function getTranslation(key, lang) {
    const keys = key.split('.');
    let value = translations[lang];
    for (const k of keys) {
        value = value?.[k];
    }
    return value || key;
}

// Function to translate a single element
function translateElement(element, key, lang) {
    const translation = getTranslation(key, lang);
    if (element && translation) {
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            element.value = translation;
        } else {
            element.textContent = translation;
        }
    }
}

// Function to translate list items
function translateList(container, key, lang) {
    const items = getTranslation(key, lang);
    if (Array.isArray(items) && container) {
        container.innerHTML = '';
        items.forEach(item => {
            const li = document.createElement('li');
            li.innerHTML = `<i class="fas fa-check-circle"></i> ${item}`;
            container.appendChild(li);
        });
    }
}

// Function to set language
function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'fa' ? 'rtl' : 'ltr');
    
    // Update language toggle button
    const langText = document.getElementById('langText');
    if (langText) {
        langText.textContent = lang === 'fa' ? 'EN' : 'FA';
    }
    
    // Translate all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        translateElement(element, key, lang);
    });
    
    // Translate all placeholders with data-i18n-placeholder attribute
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        const translation = getTranslation(key, lang);
        if (translation && element) {
            element.setAttribute('placeholder', translation);
        }
    });
    
    // Translate all lists with data-i18n-list attribute
    document.querySelectorAll('[data-i18n-list]').forEach(container => {
        const key = container.getAttribute('data-i18n-list');
        translateList(container, key, lang);
    });
    
    // Translate empty state if it exists
    const emptyState = document.querySelector('.empty-state p[data-i18n]');
    if (emptyState) {
        const key = emptyState.getAttribute('data-i18n');
        translateElement(emptyState, key, lang);
    }
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
        metaDescription.setAttribute('content', 
            lang === 'fa' 
                ? 'رزومه مهدی نوایی - Senior AI/ML Engineer'
                : 'Mahdi Navaei Resume - Senior AI/ML Engineer'
        );
    }
    
    // Update page title
    document.title = lang === 'fa' 
        ? 'مهدی نوایی | Senior AI/ML Engineer'
        : 'Mahdi Navaei | Senior AI/ML Engineer';
    
    // Trigger typing animation reset if it exists
    if (typeof window.resetTypingAnimation === 'function') {
        window.resetTypingAnimation();
    }
}

// Language toggle button
const langToggle = document.getElementById('langToggle');
if (langToggle) {
    langToggle.addEventListener('click', () => {
        const newLang = currentLang === 'fa' ? 'en' : 'fa';
        setLanguage(newLang);
    });
}

// Navigation Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        const isActive = navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', isActive);
    });
}

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        if (hamburger) {
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Active navigation link on scroll
const sections = document.querySelectorAll('.section, .hero');
const navLinksArray = Array.from(navLinks);

window.addEventListener('scroll', () => {
    let current = '';
    const navbar = document.getElementById('navbar');
    const navbarHeight = navbar ? navbar.offsetHeight : 70;
    const scrollOffset = navbarHeight + 100; // Offset for active link detection
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset + scrollOffset >= sectionTop && 
            window.pageYOffset + scrollOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinksArray.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Smooth scroll for navigation links
navLinksArray.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            // Get navbar height dynamically
            const navbar = document.getElementById('navbar');
            const navbarHeight = navbar ? navbar.offsetHeight : 70;
            const offsetTop = targetSection.offsetTop - navbarHeight - 30; // Extra 30px for breathing room
            
            window.scrollTo({
                top: Math.max(0, offsetTop), // Ensure we don't scroll to negative values
                behavior: 'smooth'
            });
        }
    });
});

// Scroll to Top Button
const scrollTopBtn = document.getElementById('scrollTop');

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

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Initialize animations
function initializeAnimations() {
    const animatedElements = document.querySelectorAll(
        '.project-card, .timeline-item, .education-card, .skill-category, .publication-item, .achievement-item, .language-item'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
}

// Add click effect to social links
const socialLinks = document.querySelectorAll('.social-link, .contact-social-link');
socialLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple effect styles dynamically
const style = document.createElement('style');
style.textContent = `
    .social-link, .contact-social-link {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Enhanced Lazy Loading for Images
function initLazyLoading() {
    const images = document.querySelectorAll('img');
    
    if ('loading' in HTMLImageElement.prototype) {
        // Native lazy loading supported
        images.forEach(img => {
            if (img !== document.querySelector('.hero-profile-img')) {
                img.loading = 'lazy';
            }
        });
    } else {
        // Fallback: Intersection Observer
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            if (img !== document.querySelector('.hero-profile-img')) {
                if (img.dataset.src) {
                    imageObserver.observe(img);
                }
            }
        });
    }
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', () => {
    initLazyLoading();
});

// Add project thumbnails dynamically
function addProjectThumbnails() {
    const projectCards = document.querySelectorAll('.project-card');
    const thumbnailIcons = {
        'mlops': 'fas fa-cogs',
        'recommender': 'fas fa-thumbs-up',
        'rag': 'fas fa-search',
        'medical': 'fas fa-heartbeat',
        'finance': 'fas fa-chart-line',
        'nlp': 'fas fa-language',
        'computer-vision': 'fas fa-eye'
    };
    
    projectCards.forEach(card => {
        // Check if thumbnail already exists
        if (card.querySelector('.project-thumbnail')) return;
        
        const filters = card.getAttribute('data-filter')?.split(' ') || [];
        // Prioritize computer-vision and nlp filters
        let mainFilter = filters.find(f => f === 'computer-vision' || f === 'nlp') || filters[0] || 'mlops';
        const icon = thumbnailIcons[mainFilter] || 'fas fa-code';
        
        const thumbnail = document.createElement('div');
        thumbnail.className = 'project-thumbnail';
        thumbnail.innerHTML = `<div class="project-thumbnail-placeholder"><i class="${icon}"></i></div>`;
        
        // Insert thumbnail at the beginning
        const header = card.querySelector('.project-header');
        if (header) {
            card.insertBefore(thumbnail, header);
        } else {
            card.insertBefore(thumbnail, card.firstChild);
        }
    });
}

// GitHub Stats API
async function fetchGitHubStats() {
    try {
        const response = await fetch('https://api.github.com/users/MahdiNavaei');
        if (!response.ok) throw new Error('GitHub API error');
        
        const data = await response.json();
        
        // Update stats
        const reposEl = document.getElementById('githubRepos');
        const followersEl = document.getElementById('githubFollowers');
        
        if (reposEl) reposEl.textContent = data.public_repos || '0';
        if (followersEl) followersEl.textContent = data.followers || '0';
        
        // Fetch additional stats (commits, stars) - requires different endpoints
        // For now, we'll use placeholder values
        const commitsEl = document.getElementById('githubCommits');
        const starsEl = document.getElementById('githubStars');
        
        if (commitsEl) commitsEl.textContent = '500+'; // Placeholder
        if (starsEl) starsEl.textContent = '100+'; // Placeholder
        
        // Show the section
        const statsSection = document.getElementById('github-stats');
        if (statsSection) {
            statsSection.style.display = 'block';
        }
    } catch (error) {
        console.log('GitHub stats unavailable:', error);
        // Hide section if API fails
        const statsSection = document.getElementById('github-stats');
        if (statsSection) {
            statsSection.style.display = 'none';
        }
    }
}

// Initialize project thumbnails and GitHub stats
document.addEventListener('DOMContentLoaded', () => {
    addProjectThumbnails();
    fetchGitHubStats();
    
    // Ensure all projects are visible on load
    setTimeout(() => {
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach(card => {
            card.style.display = 'flex';
            card.style.opacity = '1';
            card.style.visibility = 'visible';
        });
        console.log(`Projects initialized: ${projectCards.length} cards found`);
    }, 200);
});

// Console message
console.log('%c👋 Welcome to Mahdi Navaei Resume Website!', 'color: #2563eb; font-size: 16px; font-weight: bold;');
console.log('%cCheck out my code on GitHub: https://github.com/MahdiNavaei', 'color: #6b7280; font-size: 12px;');
