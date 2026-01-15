// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add loading animation to service cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        observer.observe(card);
    });

    // Observe feature items
    const featureItems = document.querySelectorAll('.feature-item');
    featureItems.forEach(item => {
        observer.observe(item);
    });

    // Observe area items
    const areaItems = document.querySelectorAll('.area-item');
    areaItems.forEach(item => {
        observer.observe(item);
    });

    // Phone number formatting and validation
    const phoneNumbers = document.querySelectorAll('a[href^="tel:"]');
    phoneNumbers.forEach(link => {
        link.addEventListener('click', function() {
            // Track phone call clicks for analytics
            if (typeof gtag !== 'undefined') {
                gtag('event', 'phone_call_click', {
                    'event_category': 'contact',
                    'event_label': 'phone_number_click',
                    'value': 1
                });
            }
        });
    });

    // WhatsApp link tracking
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    whatsappLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Track WhatsApp clicks for analytics
            if (typeof gtag !== 'undefined') {
                gtag('event', 'whatsapp_click', {
                    'event_category': 'contact',
                    'event_label': 'whatsapp_button_click',
                    'value': 1
                });
            }
        });
    });

    // Add floating animation to fixed contact buttons
    const fixedButtons = document.querySelectorAll('.fixed-contact-buttons a');
    fixedButtons.forEach((button, index) => {
        // Add staggered animation delay
        button.style.animationDelay = `${index * 0.5}s`;
        
        // Add click feedback
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    // Add typing effect to hero title
    const heroTitle = document.querySelector('.hero-text h1');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < originalText.length) {
                heroTitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        // Start typing effect after a brief delay
        setTimeout(typeWriter, 1000);
    }

    // Add counter animation for service areas
    const areaGrid = document.querySelector('.areas-grid');
    if (areaGrid) {
        observer.observe(areaGrid);
        
        areaGrid.addEventListener('animateIn', function() {
            const items = this.querySelectorAll('.area-item');
            items.forEach((item, index) => {
                setTimeout(() => {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    item.style.transition = 'all 0.5s ease';
                    
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 50);
                }, index * 100);
            });
        });
    }

    // Add parallax effect to hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.backgroundPosition = `center ${rate}px`;
        }
    });

    // Add click effect to service cards
    const allServiceCards = document.querySelectorAll('.service-card');
    allServiceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add loading state for images (if any are added later)
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
            this.style.transition = 'opacity 0.5s ease';
        });
        
        img.addEventListener('error', function() {
            this.style.display = 'none';
        });
    });

    // Add copy phone number functionality
    const phoneSpans = document.querySelectorAll('.phone-number span');
    phoneSpans.forEach(span => {
        span.addEventListener('click', function() {
            navigator.clipboard.writeText(this.textContent).then(function() {
                // Show success message
                const originalText = span.textContent;
                span.textContent = 'تم النسخ!';
                span.style.color = '#4CAF50';
                
                setTimeout(() => {
                    span.textContent = originalText;
                    span.style.color = '';
                }, 2000);
            }).catch(function(err) {
                console.log('Could not copy text: ', err);
            });
        });
        
        // Add hover effect for copy functionality
        span.style.cursor = 'pointer';
        span.title = 'انقر لنسخ رقم الهاتف';
    });

    // Add emergency notification banner (can be enabled during peak times)
    const createEmergencyBanner = () => {
        const banner = document.createElement('div');
        banner.style.cssText = `
            background: linear-gradient(90deg, #ff6b35, #e55a2e);
            color: white;
            text-align: center;
            padding: 10px;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 9999;
            font-weight: 600;
            transform: translateY(-100%);
            transition: transform 0.5s ease;
        `;
        banner.textContent = '🚨 خدمة طوارئ متاحة الآن - استجابة سريعة في أقل من 30 دقيقة';
        
        document.body.appendChild(banner);
        
        // Show banner after page load
        setTimeout(() => {
            banner.style.transform = 'translateY(0)';
            document.body.style.paddingTop = banner.offsetHeight + 'px';
        }, 2000);
        
        // Auto hide after 10 seconds
        setTimeout(() => {
            banner.style.transform = 'translateY(-100%)';
            setTimeout(() => {
                document.body.style.paddingTop = '0';
                banner.remove();
            }, 500);
        }, 10000);
    };

    // Uncomment to enable emergency banner
    // createEmergencyBanner();

    // Add scroll to top functionality
    const createScrollToTop = () => {
        const scrollButton = document.createElement('button');
        scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
        scrollButton.style.cssText = `
            position: fixed;
            bottom: 150px;
            left: 30px;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            box-shadow: 0 4px 15px rgba(0,0,0,0.3);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 999;
            font-size: 18px;
        `;
        
        scrollButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        document.body.appendChild(scrollButton);
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) {
                scrollButton.style.opacity = '1';
                scrollButton.style.visibility = 'visible';
            } else {
                scrollButton.style.opacity = '0';
                scrollButton.style.visibility = 'hidden';
            }
        });
    };
    
    createScrollToTop();

    // Add performance monitoring
    if ('performance' in window) {
        window.addEventListener('load', function() {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            console.log(`Page load time: ${loadTime}ms`);
            
            // Track load time for optimization
            if (typeof gtag !== 'undefined') {
                gtag('event', 'page_load_time', {
                    'event_category': 'performance',
                    'event_label': 'load_time_ms',
                    'value': loadTime
                });
            }
        });
    }
});

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: slideInUp 0.6s ease forwards;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .service-card,
    .feature-item,
    .area-item {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .service-card.animate-in,
    .feature-item.animate-in,
    .area-item.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);