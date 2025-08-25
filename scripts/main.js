/**
 * Portfolio Website JavaScript
 * Handles animations, interactions, and dynamic content
 */

class PortfolioApp {
    constructor() {
        this.init();
        this.bindEvents();
        this.setupAnimations();
    }

    init() {
        // Initialize navigation
        this.navbar = document.getElementById('navbar');
        this.navMenu = document.getElementById('nav-menu');
        this.hamburger = document.getElementById('hamburger');
        
        // Initialize modal
        this.modal = document.getElementById('certModal');
        this.modalClose = document.querySelector('.modal-close');
        this.certImage = document.getElementById('certImage');
        
        // Initialize counters and progress bars
        this.countersAnimated = false;
        this.progressBarsAnimated = false;
        
        // Initialize scroll position
        this.lastScrollTop = 0;
        
        // Initialize intersection observer for animations
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '-50px 0px'
        };
        this.observer = new IntersectionObserver(this.handleIntersection.bind(this), this.observerOptions);
        
        // Set up elements to observe
        this.setupObserver();
    }

    bindEvents() {
        // Navigation events
        this.hamburger.addEventListener('click', this.toggleMobileMenu.bind(this));
        
        // Scroll events
        window.addEventListener('scroll', this.throttle(this.handleScroll.bind(this), 16));
        
        // Navigation link events
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', this.handleNavClick.bind(this));
        });
        
        // Modal events
        if (this.modalClose) {
            this.modalClose.addEventListener('click', this.closeModal.bind(this));
        }
        
        window.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.closeModal();
            }
        });
        
        // Certificate view events
        document.querySelectorAll('.cert-card').forEach(card => {
            card.addEventListener('click', this.handleCertificateClick.bind(this));
        });
        
        // Tab events
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', this.handleTabClick.bind(this));
        });
        
        // Blog filter events
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', this.handleBlogFilter.bind(this));
        });
        
        // Resume download event
        const downloadBtn = document.getElementById('downloadResume');
        if (downloadBtn) {
            downloadBtn.addEventListener('click', this.downloadResume.bind(this));
        }
        
        // Smooth scrolling for internal links
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', this.handleSmoothScroll.bind(this));
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', this.handleKeydown.bind(this));
        
        // Resize events
        window.addEventListener('resize', this.throttle(this.handleResize.bind(this), 100));
    }

    setupAnimations() {
        // Add animation classes to elements
        document.querySelectorAll('.skill-item, .project-card, .achievement-item, .cert-card').forEach(el => {
            el.classList.add('animate-on-scroll');
        });
        
        // Initialize typing animation for hero section
        this.initTypeAnimation();
    }

    setupObserver() {
        // Observe elements for scroll animations
        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            this.observer.observe(el);
        });
        
        // Observe sections for navigation highlighting
        document.querySelectorAll('section[id]').forEach(section => {
            this.observer.observe(section);
        });
        
        // Observe skill bars and counters
        const skillsSection = document.getElementById('skills');
        const aboutSection = document.getElementById('about');
        
        if (skillsSection) this.observer.observe(skillsSection);
        if (aboutSection) this.observer.observe(aboutSection);
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Handle scroll animations
                if (entry.target.classList.contains('animate-on-scroll')) {
                    entry.target.classList.add('animate');
                    this.observer.unobserve(entry.target);
                }
                
                // Handle skill bar animations
                if (entry.target.id === 'skills' && !this.progressBarsAnimated) {
                    this.animateProgressBars();
                    this.progressBarsAnimated = true;
                }
                
                // Handle counter animations
                if (entry.target.id === 'about' && !this.countersAnimated) {
                    this.animateCounters();
                    this.countersAnimated = true;
                }
                
                // Handle navigation highlighting
                if (entry.target.tagName === 'SECTION') {
                    this.updateActiveNavLink(entry.target.id);
                }
            }
        });
    }

    animateProgressBars() {
        const progressBars = document.querySelectorAll('#skills .skill-progress');
        progressBars.forEach(bar => {
            const targetWidth = bar.getAttribute('data-width');
            bar.style.width = targetWidth + '%';
        });
    }
    

    handleScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Handle navbar background
        if (scrollTop > 50) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }
        
        // Handle scroll direction for mobile menu
        if (scrollTop > this.lastScrollTop && scrollTop > 100) {
            this.navbar.style.transform = 'translateY(-100%)';
        } else {
            this.navbar.style.transform = 'translateY(0)';
        }
        
        this.lastScrollTop = scrollTop;
    }

    toggleMobileMenu() {
        this.navMenu.classList.toggle('active');
        this.hamburger.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = this.navMenu.classList.contains('active') ? 'hidden' : '';
    }

    handleNavClick(e) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href');
        
        if (targetId && targetId.startsWith('#')) {
            this.scrollToSection(targetId);
            
            // Close mobile menu if open
            this.navMenu.classList.remove('active');
            this.hamburger.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    handleSmoothScroll(e) {
        const targetId = e.target.getAttribute('href');
        
        if (targetId && targetId.startsWith('#')) {
            e.preventDefault();
            this.scrollToSection(targetId);
        }
    }

    scrollToSection(targetId) {
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    updateActiveNavLink(sectionId) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            
            if (link.getAttribute('href') === `#${sectionId}`) {
                link.classList.add('active');
            }
        });
    }

    animateCounters() {
        document.querySelectorAll('.stat-number').forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000;
            const start = 0;
            const increment = target / (duration / 16);
            
            let current = start;
            
            const timer = setInterval(() => {
                current += increment;
                
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                
                counter.textContent = Math.floor(current);
            }, 16);
        });
    }

    animateProgressBars() {
        document.querySelectorAll('.skill-progress').forEach((bar, index) => {
            setTimeout(() => {
                const width = bar.getAttribute('data-width');
                bar.style.width = width + '%';
            }, index * 100);
        });
    }

    initTypeAnimation() {
        const codeLines = document.querySelectorAll('.code-line');
        
        codeLines.forEach((line, index) => {
            setTimeout(() => {
                line.style.opacity = '1';
            }, (index + 1) * 500);
        });
    }

    handleCertificateClick(e) {
        const certCard = e.currentTarget;
        const certId = certCard.getAttribute('data-cert');
        
        if (certId) {
            this.openCertificateModal(certId);
        }
    }

    openCertificateModal(certId) {
        // In a real application, you would load the actual certificate image
        // For this demo, we'll show a placeholder
        const imageSrc = `assets/certificates/${certId}.jpg`;
        
        this.certImage.src = imageSrc;
        this.certImage.alt = `Certificate ${certId}`;
        
        this.modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Handle image load error
        this.certImage.onerror = () => {
            this.certImage.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjMUYyOTM3Ii8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjQ0JENUUxIiBmb250LWZhbWlseT0iSW50ZXIiIGZvbnQtc2l6ZT0iMTgiPkNlcnRpZmljYXRlIEltYWdlPC90ZXh0Pgo8L3N2Zz4K';
        };
    }

    closeModal() {
        this.modal.style.display = 'none';
        document.body.style.overflow = '';
    }

    handleTabClick(e) {
        const tabBtn = e.target;
        const tabId = tabBtn.getAttribute('data-tab');
        
        // Update active tab button
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        tabBtn.classList.add('active');
        
        // Update active tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        const targetTab = document.getElementById(tabId);
        if (targetTab) {
            targetTab.classList.add('active');
        }
    }

    handleBlogFilter(e) {
        const filterBtn = e.target;
        const filter = filterBtn.getAttribute('data-filter');
        
        // Update active filter button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        filterBtn.classList.add('active');
        
        // Filter blog cards
        const blogCards = document.querySelectorAll('.blog-card');
        
        blogCards.forEach(card => {
            const category = card.getAttribute('data-category');
            
            if (filter === 'all' || category === filter) {
                card.classList.remove('hidden');
                card.classList.add('visible');
                card.style.display = 'block';
            } else {
                card.classList.remove('visible');
                card.classList.add('hidden');
                setTimeout(() => {
                    if (card.classList.contains('hidden')) {
                        card.style.display = 'none';
                    }
                }, 300);
            }
        });
        
        // Add animation delay for visible cards
        setTimeout(() => {
            const visibleCards = document.querySelectorAll('.blog-card.visible');
            visibleCards.forEach((card, index) => {
                card.style.animationDelay = `${index * 0.1}s`;
                card.classList.add('animate');
            });
        }, 100);
    }

    downloadResume() {
        // Create a temporary link element
        const link = document.createElement('a');
        link.href = 'assets/resume.pdf';
        link.download = 'Your_Name_Resume.pdf';
        
        // Trigger download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Show download feedback
        this.showNotification('Resume download started!', 'success');
    }

    handleKeydown(e) {
        // Handle Escape key for modal
        if (e.key === 'Escape' && this.modal.style.display === 'block') {
            this.closeModal();
        }
        
        // Handle Enter key for certificate cards
        if (e.key === 'Enter' && e.target.classList.contains('cert-card')) {
            this.handleCertificateClick(e);
        }
    }

    handleResize() {
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 768) {
            this.navMenu.classList.remove('active');
            this.hamburger.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        // Reset navbar transform on resize
        this.navbar.style.transform = 'translateY(0)';
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '12px 24px',
            background: type === 'success' ? '#10b981' : '#6366f1',
            color: 'white',
            borderRadius: '8px',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            zIndex: '9999',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease-in-out'
        });
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Animate out and remove
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // Utility function for throttling
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // Utility function for debouncing
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Utility functions for enhanced animations
class AnimationUtils {
    static fadeIn(element, duration = 300) {
        element.style.opacity = '0';
        element.style.display = 'block';
        
        const start = performance.now();
        
        const fade = (timestamp) => {
            const elapsed = timestamp - start;
            const progress = Math.min(elapsed / duration, 1);
            
            element.style.opacity = progress;
            
            if (progress < 1) {
                requestAnimationFrame(fade);
            }
        };
        
        requestAnimationFrame(fade);
    }
    
    static slideUp(element, duration = 300) {
        const height = element.offsetHeight;
        element.style.height = height + 'px';
        element.style.overflow = 'hidden';
        element.style.transition = `height ${duration}ms ease-out`;
        
        setTimeout(() => {
            element.style.height = '0px';
            setTimeout(() => {
                element.style.display = 'none';
            }, duration);
        }, 10);
    }
    
    static slideDown(element, duration = 300) {
        element.style.display = 'block';
        const height = element.scrollHeight;
        element.style.height = '0px';
        element.style.overflow = 'hidden';
        element.style.transition = `height ${duration}ms ease-out`;
        
        setTimeout(() => {
            element.style.height = height + 'px';
            setTimeout(() => {
                element.style.height = 'auto';
                element.style.overflow = 'visible';
            }, duration);
        }, 10);
    }
}

// Performance monitoring
class PerformanceMonitor {
    constructor() {
        this.metrics = {
            loadTime: 0,
            renderTime: 0,
            interactionTime: 0
        };
        
        this.init();
    }
    
    init() {
        // Monitor page load time
        window.addEventListener('load', () => {
            this.metrics.loadTime = performance.now();
            this.logMetrics();
        });
        
        // Monitor largest contentful paint
        if ('PerformanceObserver' in window) {
            const observer = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                const lastEntry = entries[entries.length - 1];
                this.metrics.renderTime = lastEntry.startTime;
            });
            
            observer.observe({ entryTypes: ['largest-contentful-paint'] });
        }
    }
    
    logMetrics() {
        console.log('Performance Metrics:', this.metrics);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new PortfolioApp();
    const perfMonitor = new PerformanceMonitor();
    
    // Add loading animation
    const loader = document.createElement('div');
    loader.id = 'page-loader';
    loader.innerHTML = `
        <div style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: #0f172a;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            transition: opacity 0.5s ease-out;
        ">
            <div style="
                width: 50px;
                height: 50px;
                border: 3px solid #374151;
                border-top: 3px solid #6366f1;
                border-radius: 50%;
                animation: spin 1s linear infinite;
            "></div>
        </div>
        <style>
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        </style>
    `;
    
    document.body.appendChild(loader);
    
    // Remove loader after page is fully loaded
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                if (loader.parentNode) {
                    loader.parentNode.removeChild(loader);
                }
            }, 500);
        }, 500);
    });
});

// Service Worker registration for better performance (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PortfolioApp, AnimationUtils, PerformanceMonitor };
}
