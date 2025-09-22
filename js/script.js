// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Trading widget tabs functionality
const tabs = document.querySelectorAll('.tab');
const tabContent = document.querySelector('.widget-content');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Update button text based on active tab
        const buyButton = document.querySelector('.btn-buy');
        if (tab.textContent === 'Buy') {
            buyButton.textContent = 'Buy Order';
            buyButton.style.background = 'linear-gradient(135deg, #00d4aa, #00b894)';
        } else {
            buyButton.textContent = 'Sell Order';
            buyButton.style.background = 'linear-gradient(135deg, #ff6b6b, #ee5a52)';
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 11, 15, 0.98)';
    } else {
        navbar.style.background = 'rgba(10, 11, 15, 0.95)';
    }
});

// Animate numbers when in view
const animateNumbers = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const finalValue = target.textContent;
            const isPrice = finalValue.includes('$');
            const isPercentage = finalValue.includes('%');
            
            if (isPrice || isPercentage) {
                const numericValue = parseFloat(finalValue.replace(/[$%,]/g, ''));
                let currentValue = 0;
                const increment = numericValue / 50;
                
                const updateNumber = () => {
                    currentValue += increment;
                    if (currentValue < numericValue) {
                        if (isPrice) {
                            target.textContent = `$${currentValue.toFixed(2)}`;
                        } else if (isPercentage) {
                            target.textContent = `${currentValue.toFixed(2)}%`;
                        }
                        requestAnimationFrame(updateNumber);
                    } else {
                        target.textContent = finalValue;
                    }
                };
                updateNumber();
            }
            observer.unobserve(target);
        }
    });
};

// Create intersection observer for number animations
const numberObserver = new IntersectionObserver(animateNumbers, {
    threshold: 0.5
});

// Observe price elements
document.querySelectorAll('.price, .change').forEach(el => {
    numberObserver.observe(el);
});

// Mini chart generation
const generateMiniChart = (canvas, trend = 'up') => {
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = trend === 'up' ? '#00d4aa' : '#ff6b6b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    const points = 8;
    const baseValue = height * 0.7;
    const variance = height * 0.4;
    
    for (let i = 0; i < points; i++) {
        const x = (width / (points - 1)) * i;
        let y;
        
        if (trend === 'up') {
            y = baseValue - (variance * (i / points)) + Math.sin(i * 0.5) * 5;
        } else {
            y = baseValue * 0.5 + (variance * 0.3 * (i / points)) + Math.sin(i * 0.7) * 8;
        }
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    
    ctx.stroke();
    
    // Add glow effect
    ctx.shadowBlur = 10;
    ctx.shadowColor = trend === 'up' ? '#00d4aa' : '#ff6b6b';
    ctx.stroke();
};

// Initialize mini charts
document.querySelectorAll('.mini-chart').forEach((canvas, index) => {
    const trend = index === 3 ? 'down' : 'up'; // Make the last chart show downward trend
    generateMiniChart(canvas, trend);
});

// FAQ accordion functionality (if you want to add it)
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    const question = item.querySelector('h4');
    const answer = item.querySelector('p');
    
    question.style.cursor = 'pointer';
    answer.style.maxHeight = 'none';
    answer.style.overflow = 'visible';
    
    question.addEventListener('click', () => {
        item.classList.toggle('expanded');
        
        if (item.classList.contains('expanded')) {
            answer.style.maxHeight = answer.scrollHeight + 'px';
        } else {
            answer.style.maxHeight = 'none';
        }
    });
});

// Form validation for newsletter
const newsletterForm = document.querySelector('.newsletter-form');
const emailInput = newsletterForm.querySelector('input[type="email"]');
const nameInput = newsletterForm.querySelector('input[placeholder="Your Name"]');
const cityInput = newsletterForm.querySelector('input[placeholder="Your City"]');
const submitBtn = newsletterForm.querySelector('.btn-subscribe');

submitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    const name = nameInput.value.trim();
    const city = cityInput.value.trim();
    
    if (!email || !name || !city) {
        alert('Please fill in all fields');
        return;
    }
    
    if (!isValidEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Simulate form submission
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        alert('Thank you for subscribing!');
        emailInput.value = '';
        nameInput.value = '';
        cityInput.value = '';
        submitBtn.textContent = 'Send Message';
        submitBtn.disabled = false;
    }, 2000);
});

// Email validation helper function
const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Add loading animation to buttons
const addLoadingAnimation = (button) => {
    const originalText = button.textContent;
    button.textContent = 'Loading...';
    button.disabled = true;
    
    setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
    }, 1500);
};

// Add click handlers for trade buttons
document.querySelectorAll('.btn-trade').forEach(btn => {
    btn.addEventListener('click', () => {
        addLoadingAnimation(btn);
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    const cryptoIcons = document.querySelectorAll('.crypto-icon');
    
    // Parallax effect for background
    heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    
    // Individual parallax for crypto icons
    cryptoIcons.forEach((icon, index) => {
        const speed = 0.3 + (index * 0.1);
        icon.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.05}deg)`;
    });
});

// Intersection Observer for fade-in animations
const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

// Apply fade-in animation to sections
document.querySelectorAll('.feature-card, .module-card, .faq-item, .crypto-row').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    fadeInObserver.observe(el);
});

// Add hover effects to crypto rows
document.querySelectorAll('.crypto-row:not(.header)').forEach(row => {
    row.addEventListener('mouseenter', () => {
        row.style.backgroundColor = 'rgba(0, 212, 170, 0.05)';
        row.style.transform = 'translateX(5px)';
    });
    
    row.addEventListener('mouseleave', () => {
        row.style.backgroundColor = 'transparent';
        row.style.transform = 'translateX(0)';
    });
});

// Real-time price simulation (for demo purposes)
const simulatePriceUpdates = () => {
    const priceElements = document.querySelectorAll('.price');
    const changeElements = document.querySelectorAll('.change');
    
    setInterval(() => {
        priceElements.forEach((priceEl, index) => {
            const currentPrice = parseFloat(priceEl.textContent.replace('$', ''));
            const changePercent = (Math.random() - 0.5) * 0.1; // -5% to +5% change
            const newPrice = currentPrice * (1 + changePercent);
            
            priceEl.textContent = `$${newPrice.toFixed(2)}`;
            
            // Update corresponding change element
            if (changeElements[index]) {
                const changeValue = (changePercent * 100).toFixed(2);
                changeElements[index].textContent = `${changeValue >= 0 ? '+' : ''}${changeValue}%`;
                changeElements[index].className = `change ${changeValue >= 0 ? 'positive' : 'negative'}`;
            }
        });
    }, 5000); // Update every 5 seconds
};

// Start price simulation after page load
window.addEventListener('load', () => {
    setTimeout(simulatePriceUpdates, 3000);
});

console.log('CryptoDive website loaded successfully! 🚀');