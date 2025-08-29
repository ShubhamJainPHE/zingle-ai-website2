document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling to all links with hash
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

    // Sticky benefits bar
    const stickyBenefits = document.querySelector('.sticky-benefits');
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Navbar effects
        if (scrollTop > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
        
        // Sticky benefits bar
        if (scrollTop > 800) {
            stickyBenefits.classList.add('show');
        } else {
            stickyBenefits.classList.remove('show');
        }
    });

    // ROI Calculator functionality
    const aiSpendSlider = document.getElementById('ai-spend');
    const accuracySlider = document.getElementById('accuracy');
    const spendValue = document.getElementById('spend-value');
    const accuracyValue = document.getElementById('accuracy-value');
    const wasteAmount = document.getElementById('waste-amount');
    const savingsAmount = document.getElementById('savings-amount');

    function updateCalculator() {
        const spend = parseInt(aiSpendSlider.value);
        const accuracy = parseInt(accuracySlider.value);
        
        spendValue.textContent = spend.toLocaleString();
        accuracyValue.textContent = accuracy;
        
        // Calculate waste (assuming 94% is target accuracy)
        const wastePercentage = (94 - accuracy) / 100;
        const waste = Math.floor(spend * wastePercentage);
        const savings = Math.floor(waste * 0.85); // Zingle saves 85% of waste
        
        wasteAmount.textContent = waste.toLocaleString();
        savingsAmount.textContent = savings.toLocaleString();
    }

    if (aiSpendSlider && accuracySlider) {
        aiSpendSlider.addEventListener('input', updateCalculator);
        accuracySlider.addEventListener('input', updateCalculator);
        updateCalculator(); // Initialize
    }

    // Demo interaction
    const demoBtn = document.querySelector('.demo-btn');
    if (demoBtn) {
        demoBtn.addEventListener('click', function() {
            const results = document.querySelector('.demo-results');
            if (results) {
                results.style.opacity = '0.5';
                setTimeout(() => {
                    results.style.opacity = '1';
                    results.style.transform = 'scale(1.02)';
                    setTimeout(() => {
                        results.style.transform = 'scale(1)';
                    }, 300);
                }, 500);
            }
        });
    }

    // Intersection observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe animated elements
    document.querySelectorAll('.result-item, .value-item, .flow-step, .demo-card, .calculator-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Counter animation for urgency
    const counterNumber = document.querySelector('.counter-number');
    if (counterNumber) {
        let count = 23;
        setInterval(() => {
            if (Math.random() < 0.3 && count > 5) { // 30% chance to decrease if count > 5
                count--;
                counterNumber.textContent = count;
                counterNumber.style.animation = 'pulse 0.5s ease';
                setTimeout(() => {
                    counterNumber.style.animation = '';
                }, 500);
            }
        }, 30000); // Every 30 seconds
    }

    // AI Accuracy Quiz functionality
    let quizData = { score: 0, cost: 0 };
    let currentQuestion = 1;
    
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.addEventListener('click', function() {
            const question = this.closest('.quiz-question');
            const questionNum = parseInt(question.dataset.question);
            
            // Store quiz data
            if (this.dataset.score) {
                quizData.score = parseInt(this.dataset.score);
            }
            if (this.dataset.cost) {
                quizData.cost = parseInt(this.dataset.cost);
            }
            
            // Move to next question or show results
            question.classList.remove('active');
            if (questionNum < 2) {
                document.querySelector(`[data-question="${questionNum + 1}"]`).classList.add('active');
            } else {
                // Show results
                const accuracy = 100 - quizData.score;
                const waste = Math.floor(quizData.cost * (quizData.score / 100));
                const savings = Math.floor(waste * 0.85);
                
                document.getElementById('current-accuracy').textContent = accuracy + '%';
                document.getElementById('monthly-waste').textContent = '$' + waste.toLocaleString();
                document.getElementById('yearly-impact').textContent = '$' + (waste * 12).toLocaleString();
                document.getElementById('potential-savings').textContent = '$' + (savings * 12).toLocaleString();
                
                document.querySelector('.quiz-results').style.display = 'block';
            }
        });
    });

    // Demo tabs functionality
    document.querySelectorAll('.tab-btn').forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            // Remove active from all tabs and contents
            document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            // Add active to clicked tab and corresponding content
            this.classList.add('active');
            document.getElementById(targetTab + '-tab').classList.add('active');
        });
    });

    // Industry tabs functionality
    document.querySelectorAll('.industry-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const targetIndustry = this.dataset.industry;
            
            // Remove active from all tabs and contents
            document.querySelectorAll('.industry-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.industry-content').forEach(c => c.classList.remove('active'));
            
            // Add active to clicked tab and corresponding content
            this.classList.add('active');
            document.getElementById(targetIndustry + '-content').classList.add('active');
        });
    });

    // FAQ functionality
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            faqItem.classList.toggle('open');
        });
    });

    // Live stats counter animation
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }

    // Trigger counter animation when visible
    const liveStats = document.querySelectorAll('.live-number');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseFloat(entry.target.dataset.target);
                animateCounter(entry.target, target);
                statsObserver.unobserve(entry.target);
            }
        });
    });

    liveStats.forEach(stat => statsObserver.observe(stat));

    // Video testimonial click
    document.querySelector('.video-placeholder')?.addEventListener('click', function() {
        alert('📹 Customer video testimonial would play here!\n\n"See how John from TechFlow improved their AI accuracy from 60% to 94% in just one week."');
    });

    // Pricing toggle
    const annualToggle = document.getElementById('annual-toggle');
    if (annualToggle) {
        annualToggle.addEventListener('change', function() {
            const starterPrice = document.querySelector('.pricing-tier:nth-child(1) .price-amount');
            const proPrice = document.querySelector('.pricing-tier:nth-child(2) .price-amount');
            
            if (this.checked) {
                starterPrice.textContent = '$79';
                proPrice.textContent = '$239';
            } else {
                starterPrice.textContent = '$99';
                proPrice.textContent = '$299';
            }
        });
    }

    // Exit intent detection
    let exitIntentShown = false;
    document.addEventListener('mouseout', function(e) {
        if (e.clientY < 50 && !exitIntentShown) {
            document.getElementById('exit-popup').style.display = 'block';
            exitIntentShown = true;
        }
    });

    // Close exit popup
    document.querySelector('.popup-close')?.addEventListener('click', function() {
        document.getElementById('exit-popup').style.display = 'none';
    });

    // Close popup when clicking overlay
    document.querySelector('.popup-overlay')?.addEventListener('click', function(e) {
        if (e.target === this) {
            document.getElementById('exit-popup').style.display = 'none';
        }
    });

    // Chat widget functionality
    const chatToggle = document.getElementById('chat-toggle');
    const chatBubble = document.querySelector('.chat-bubble');
    
    chatToggle?.addEventListener('click', function() {
        chatBubble.classList.toggle('show');
    });

    // Chat replies
    document.querySelectorAll('.chat-reply').forEach(reply => {
        reply.addEventListener('click', function() {
            const replyText = this.textContent.toLowerCase();
            if (replyText.includes('demo')) {
                alert('📅 Demo booking would open here!\n\nOur team would schedule a personalized walkthrough.');
            } else {
                alert('💬 Live chat would continue here!\n\nA real person would help explain Zingle.');
            }
        });
    });

    // Email capture functionality
    document.querySelector('.capture-btn')?.addEventListener('click', function() {
        const email = document.getElementById('audit-email').value;
        if (email && email.includes('@')) {
            alert('🎉 Audit requested!\n\nYou would receive a personalized AI accuracy report within 24 hours at: ' + email);
        } else {
            alert('Please enter a valid email address');
        }
    });

    // Popup email capture
    document.querySelector('.popup-cta')?.addEventListener('click', function() {
        const email = this.parentElement.querySelector('input').value;
        if (email && email.includes('@')) {
            alert('🎁 Special offer claimed!\n\n30-day free trial (instead of 14) will be sent to: ' + email);
            document.getElementById('exit-popup').style.display = 'none';
        } else {
            alert('Please enter a valid email address');
        }
    });

    // Add hover effects and click handlers for CTAs
    document.querySelectorAll('[class*="cta-"]').forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });

        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const buttonText = this.textContent.toLowerCase();
            
            if (buttonText.includes('free') || buttonText.includes('trial')) {
                alert('🎉 VS Code Extension installation would start here!\n\nYou would be redirected to the VS Code Marketplace.');
            } else if (buttonText.includes('demo') || buttonText.includes('watch')) {
                alert('📹 Demo video would open here!\n\nYou would see a 5-minute walkthrough of Zingle in action.');
            } else if (buttonText.includes('book') || buttonText.includes('schedule')) {
                // Integration with calendar booking
                alert('📅 Calendar booking would open here!\n\nCalendly widget would appear for demo scheduling.');
            } else if (buttonText.includes('sales') || buttonText.includes('contact')) {
                alert('📞 Sales contact form would open here!\n\nConnect with our enterprise team.');
            } else {
                alert('🚀 This would navigate to: ' + this.textContent);
            }
        });
    });
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    .demo-results {
        transition: all 0.3s ease;
    }
    
    .urgency-badge {
        animation: pulse 2s infinite;
    }
`;
document.head.appendChild(style);