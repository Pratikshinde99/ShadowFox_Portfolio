// Multi-page Portfolio JavaScript functionality for Pratik Shinde
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initPageNavigation();
    initNavigation();
    initTypingAnimation();
    initParticles();
    initScrollAnimations();
    initSkillBars();
    initContactForm();
    initCertificateModal();
    initScrollToTop();
    initProjectFilters();
    initImageFallbacks();
    initScrollProgress();
    showLoadingAnimation();
    initAnimations();
});

// Initialize animations when page loads or section changes
function initAnimations() {
    // Get all elements with animation classes
    const animatedElements = document.querySelectorAll(
        '.animate-fade-in, .animate-slide-left, .animate-slide-right, .animate-scale-in'
    );

    // Create an Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // If element is in viewport
            if (entry.isIntersecting) {
                // Add class to trigger animation
                entry.target.style.visibility = 'visible';
                // Unobserve after animation is triggered
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 }); // Trigger when at least 10% of the element is visible

    // Hide all animated elements initially
    animatedElements.forEach(el => {
        el.style.visibility = 'hidden';
        // Observe each element
        observer.observe(el);
    });
}

// Initialize scroll progress indicator
function initScrollProgress() {
    const progressBar = document.getElementById('scroll-progress');
    
    if (!progressBar) return;
    
    window.addEventListener('scroll', function() {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Initialize image fallbacks for profile photos
function initImageFallbacks() {
    // Handle all profile images with fallback initials
    const profileImages = document.querySelectorAll('.profile-pic img, .profile-pic-small img, .profile-pic-large img');
    
    profileImages.forEach(img => {
        img.addEventListener('error', function() {
            this.style.display = 'none';
            const fallback = this.nextElementSibling;
            if (fallback && fallback.classList.contains('fallback-initials')) {
                fallback.style.display = 'flex';
            }
        });
        
        // Check if image loads successfully
        img.addEventListener('load', function() {
            const fallback = this.nextElementSibling;
            if (fallback && fallback.classList.contains('fallback-initials')) {
                fallback.style.display = 'none';
            }
        });
    });
}

// Navigation functions for hero buttons
function navigateToProjects() {
    showPage('projects');
    updateActiveNavLink('projects');
    history.pushState({page: 'projects'}, '', '#projects');
    
    // Show notification
    showNotification('Navigating to Projects page...', 'info');
    
    // Trigger project animations
    setTimeout(() => {
        triggerPageAnimations('projects');
    }, 100);
}

// Multi-page navigation system
function initPageNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    
    // Show home page by default
    showPage('home');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.getAttribute('href').substring(1);
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Show target page
            showPage(targetPage);
            
            // Close mobile menu if open
            closeMobileMenu();
            
            // Update URL without triggering page reload
            history.pushState({page: targetPage}, '', `#${targetPage}`);
        });
    });
    
    // Handle browser back/forward buttons
    window.addEventListener('popstate', function(e) {
        const page = e.state ? e.state.page : 'home';
        showPage(page);
        updateActiveNavLink(page);
    });
    
    // Handle direct URL navigation
    const hash = window.location.hash.substring(1);
    if (hash && document.getElementById(hash)) {
        showPage(hash);
        updateActiveNavLink(hash);
    }
}

function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    const targetPage = document.getElementById(pageId);
    
    // Hide all pages
    pages.forEach(page => {
        page.classList.remove('active');
        page.style.display = 'none';
    });
    
    // Show target page
    if (targetPage) {
        targetPage.style.display = pageId === 'home' ? 'flex' : 'block';
        setTimeout(() => {
            targetPage.classList.add('active');
            
            // Trigger animations for the visible page
            triggerPageAnimations(pageId);
        }, 50);
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
}

function updateActiveNavLink(pageId) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${pageId}`) {
            link.classList.add('active');
        }
    });
}

function triggerPageAnimations(pageId) {
    if (pageId === 'skills') {
        // Trigger skill bar animations
        setTimeout(() => {
            const skillBars = document.querySelectorAll('.skill-progress');
            skillBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                bar.style.width = width;
            });
        }, 300);
    }
    
    // Trigger fade-in animations for page elements
    const pageElements = document.querySelectorAll(`#${pageId} .fade-in`);
    pageElements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('visible');
        }, index * 100);
    });
}

function closeMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}

// Navigation functionality
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navbar = document.getElementById('navbar');

    // Hamburger menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Navbar blur effect on scroll
    window.addEventListener('scroll', function() {
        const scrollY = window.scrollY;
        
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Typing animation for hero section
function initTypingAnimation() {
    const typingText = document.getElementById('typing-text');
    if (!typingText) return;
    
    const texts = [
        'Software Engineer',
        'Full-Stack Developer',
        'AI Enthusiast',
        'Cybersecurity Specialist',
        'Problem Solver'
    ];
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeText() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typingText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingText.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentText.length) {
            setTimeout(() => {
                isDeleting = true;
            }, 2000);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
        }

        setTimeout(typeText, typingSpeed);
    }

    typeText();
}

// Particle animation system
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 30;

    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        particle.style.animationDelay = Math.random() * 2 + 's';
        particlesContainer.appendChild(particle);

        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 6000);
    }

    // Create initial particles
    for (let i = 0; i < particleCount; i++) {
        setTimeout(createParticle, i * 100);
    }

    // Continuously create new particles
    setInterval(createParticle, 400);
}

// Project filtering functionality
function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active filter button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter projects
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    card.style.display = 'block';
                } else {
                    card.classList.add('hidden');
                    setTimeout(() => {
                        if (card.classList.contains('hidden')) {
                            card.style.display = 'none';
                        }
                    }, 300);
                }
            });
            
            // Show notification
            const filterText = filter === 'all' ? 'All Projects' : filter;
            showNotification(`Showing ${filterText}`, 'info');
        });
    });
}

// Scroll-triggered animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add fade-in animation to elements
    const animatedElements = document.querySelectorAll('.stat-item, .experience-card, .project-card, .achievement-stat, .contact-card, .timeline-item, .certificate-card');
    
    animatedElements.forEach((el, index) => {
        el.classList.add('fade-in');
        el.style.transitionDelay = (index * 0.1) + 's';
        observer.observe(el);
    });
}

// Skill bars animation
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const skillObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const width = skillBar.getAttribute('data-width');
                setTimeout(() => {
                    skillBar.style.width = width;
                }, 200);
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });
}

// Certificate modal functionality
function initCertificateModal() {
    const modal = document.getElementById('certificate-modal');
    const modalTitle = document.getElementById('certificate-title');
    const modalDetails = document.getElementById('certificate-details');

    // Check if modal elements exist
    if (!modal || !modalTitle || !modalDetails) {
        console.warn('Certificate modal elements not found');
        return;
    }

    // Certificate data
    const certificates = {
        'TECHSURF 2025': {
            organizer: 'ContentStack',
            type: 'Certificate of Excellence',
            date: '2025',
            description: 'Achieved Certificate of Excellence in TECHSURF 2025 hackathon organized by ContentStack. This hackathon focused on innovative technology solutions and creative problem-solving using modern web technologies.',
            highlights: ['Excellence in Innovation', 'Technical Problem Solving', 'Creative Solution Development', 'Advanced Web Technologies']
        },
        'Code4EdTech Hack-A-Thon 2025': {
            organizer: 'Innomatics Research Labs',
            type: 'Certificate of Participation',
            date: '21st-22nd September 2025',
            description: '24 hours Code4EdTech Hack-A-Thon Challenge conducted by Innomatics Research Labs. Focused on educational technology solutions and innovative learning platforms that can transform the education sector.',
            highlights: ['24-hour Intensive Hackathon', 'Educational Technology Focus', 'Collaborative Problem Solving', 'Innovation in Learning']
        },
        'AETHER 2025 HACKCONQUEST': {
            organizer: 'TCET Mumbai (SKILLSPECTRUM & TSDW)',
            type: 'Certificate of Participation',
            date: '26th September 2025',
            location: 'Thakur College of Engineering & Technology, Kandivali, Mumbai',
            description: 'Participated in AETHER 2025 HACKCONQUEST hackathon at TCET Mumbai. This event brought together innovative minds to solve real-world technical challenges and showcase cutting-edge solutions.',
            highlights: ['Technical Innovation', 'Real-world Problem Solving', 'Collaborative Development', 'Industry Networking']
        },
        'BUILD-A-THON 2025': {
            organizer: 'PCCOE (LFDT India Student Society)',
            type: 'Certificate of Participation',
            date: '2025',
            theme: 'Where Agents Shape Tomorrow',
            description: 'Participated in BUILD-A-THON 2025 organized by LFDT India Student Society PCCOE Chapter. Recognized for outstanding innovation, teamwork, and problem-solving skills in the theme "Where Agents Shape Tomorrow".',
            highlights: ['Outstanding Innovation', 'Exceptional Teamwork', 'Advanced Problem-solving', 'Future-focused Solutions', 'Agent-based Technologies']
        }
    };

    window.openCertificate = function(certificateName) {
        try {
            // Check if modal elements exist
            if (!modal || !modalTitle || !modalDetails) {
                console.error('Certificate modal elements not found');
                showNotification('Unable to display certificate. Please refresh the page.', 'error');
                return;
            }

            const cert = certificates[certificateName];
            if (!cert) {
                console.error('Certificate data not found for:', certificateName);
                showNotification('Certificate information not available.', 'error');
                return;
            }
            
            modalTitle.textContent = certificateName;
            
            let detailsHTML = `
                <div class="certificate-modal-content">
                    <div class="cert-info-grid">
                        <div class="cert-info-item">
                            <span class="cert-label">🏢 Organizer:</span>
                            <span class="cert-value">${cert.organizer}</span>
                        </div>
                        <div class="cert-info-item">
                            <span class="cert-label">🏆 Type:</span>
                            <span class="cert-value">${cert.type}</span>
                        </div>
                        <div class="cert-info-item">
                            <span class="cert-label">📅 Date:</span>
                            <span class="cert-value">${cert.date}</span>
                        </div>
                        ${cert.location ? `<div class="cert-info-item"><span class="cert-label">📍 Location:</span><span class="cert-value">${cert.location}</span></div>` : ''}
                        ${cert.theme ? `<div class="cert-info-item"><span class="cert-label">🎯 Theme:</span><span class="cert-value">${cert.theme}</span></div>` : ''}
                    </div>
                    <div class="cert-description">
                        <h4>📝 Description</h4>
                        <p>${cert.description}</p>
                    </div>
                    <div class="cert-highlights">
                        <h4>✨ Key Highlights</h4>
                        <ul>
                            ${cert.highlights.map(highlight => `<li><span class="highlight-bullet">▸</span> ${highlight}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            `;
            
            modalDetails.innerHTML = detailsHTML;
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            
            // Track certificate view
            if (typeof trackEvent === 'function') {
                trackEvent('Certificate', 'View', certificateName);
            }
        } catch (error) {
            console.error('Error opening certificate:', error);
            showNotification('An error occurred while displaying the certificate. Please try again.', 'error');
        }
    };

    window.closeCertificateModal = function() {
        try {
            if (modal) {
                modal.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }
        } catch (error) {
            console.error('Error closing modal:', error);
        }
    };

    // Close modal on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeCertificateModal();
        }
    });
}

// Contact form functionality
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');

        // Basic validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }

        // Simulate form submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // Create mailto link for actual email sending
        const mailtoLink = `mailto:ps175581@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
        
        setTimeout(() => {
            // Open email client
            window.open(mailtoLink);
            
            showNotification('Opening your email client to send the message!', 'success');
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Track form submission
            trackEvent('Contact', 'Form Submit', 'Email Client');
        }, 1000);
    });
}

// Enhanced resume download functionality
function downloadResume() {
    // Create a comprehensive resume content with proper formatting
    const resumeContent = `PRATIK SHINDE - SOFTWARE ENGINEER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CONTACT INFORMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📧 Email: ps175581@gmail.com
📱 Phone: +91-8551875002
📍 Location: Pune, Maharashtra, India
💼 LinkedIn: linkedin.com/in/pratik-shinde-a95a23222
🔗 GitHub: github.com/Pratikshinde99

PROFESSIONAL SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Aspiring Software Engineer with strong foundations in full-stack development, AI, and 
cybersecurity. Looking to leverage my internship experiences and technical skills to 
contribute meaningfully to a tech-driven organization. Proven track record in multiple 
hackathons and real-world project implementations.

EDUCATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎓 B.E in Information Technology (2024-2027)
   JSPM's Jayawantrao Sawant College of Engineering, Pune
   CGPA: 9.32/10 (Excellent Academic Performance)

🎓 Diploma in Computer Engineering (2021-2024)
   Government Polytechnic Chh. Sambhajinagar
   Percentage: 89.06% (First Class with Distinction)

PROFESSIONAL EXPERIENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔐 CYBERSECURITY INTERN | OneStop Internship (Mar 2025 – May 2025)
• Developed comprehensive Phishing Awareness Simulation System using Laravel framework
• Built advanced Info Gathering & Recon Tool using Python and BeautifulSoup libraries
• Automated web penetration testing processes and vulnerability assessments
• Enhanced cybersecurity awareness through practical simulation exercises

🤖 AI INTERN | Techsaksham Program - Microsoft & SAP (Jan 2025 – Feb 2025)
• Created AI-powered Health Assistant Chatbot using OpenAI API integration
• Focused on increasing healthcare awareness in rural and semi-urban India
• Implemented advanced symptom checking and medical triage functionality
• Developed multi-language support for better accessibility

📱 ANDROID DEVELOPER INTERN | MountReach Solutions Pvt. Ltd. (Sep 2023 – Dec 2023)
• Built comprehensive 'FITHUB: Gym Management System' Android application
• Implemented member management, trainer scheduling, and payment tracking features
• Successfully deployed as Final Year Diploma project and real-world gym solution
• Utilized Java, XML, and SQLite for robust application architecture

TECHNICAL SKILLS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Programming Languages:
• Python (90%) - Advanced proficiency in data structures, algorithms, AI/ML
• Java (85%) - Object-oriented programming, Android development, Spring
• JavaScript (80%) - ES6+, DOM manipulation, asynchronous programming
• HTML/CSS (95%) - Responsive design, modern CSS frameworks, animations
• C++ (75%) - System programming, competitive programming concepts
• C (75%) - Memory management, embedded systems programming
• SQL (80%) - Database design, complex queries, optimization

Frameworks & Libraries:
• React.js (85%) - Component-based architecture, hooks, state management
• Node.js (80%) - Server-side JavaScript, RESTful APIs, microservices
• Next.js (75%) - Full-stack React framework, SSR, static generation
• Laravel (75%) - PHP framework, MVC architecture, authentication
• Flask (70%) - Python web framework, API development, database integration
• TensorFlow (65%) - Machine learning, neural networks, model deployment

Tools & Technologies:
• VS Code (95%) - Professional development environment, extensions
• Git (85%) - Version control, collaborative development, branching strategies
• MySQL (80%) - Database administration, query optimization, normalization
• Firebase (75%) - Real-time databases, authentication, cloud functions
• Supabase (70%) - Backend-as-a-service, PostgreSQL, real-time subscriptions
• OpenAI API (80%) - AI integration, natural language processing

FEATURED PROJECTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🤖 AI-POWERED RESUME ANALYZER
• Intelligent web application analyzing resumes using advanced AI algorithms
• Features: Resume upload, AI analysis, job match scoring, downloadable reports
• Tech Stack: Next.js, Supabase, OpenAI API, Tailwind CSS
• Impact: Automated resume screening process with 95% accuracy rate

🔐 PERSONAL DATA GUARDIAN
• AI-powered Chrome extension detecting PII requests with blockchain logging
• Features: PII detection, blockchain audit trail, privacy controls, real-time alerts
• Tech Stack: React, Flask, Solidity, Ethereum blockchain
• Innovation: Immutable privacy decision logging for enhanced data protection

🏋️ FITHUB: GYM MANAGEMENT SYSTEM
• Comprehensive Android application for complete gym operations management
• Features: Member management, trainer scheduling, payment tracking, analytics
• Tech Stack: Java, Android SDK, XML, SQLite database
• Deployment: Successfully implemented in real-world gym environment

🏥 AI HEALTHCARE ASSISTANT CHATBOT
• Intelligent medical assistance chatbot for rural healthcare awareness
• Features: Symptom analysis, doctor recommendations, health guidance, multilingual
• Tech Stack: Python, OpenAI API, Flask, Natural Language Processing
• Social Impact: Bridging healthcare gap in underserved communities

🔒 CYBERSECURITY SIMULATION TOOLS
• Comprehensive security toolkit with phishing simulation and recon capabilities
• Features: Phishing awareness training, vulnerability scanning, automated recon
• Tech Stack: Laravel, PHP, Python, BeautifulSoup, cybersecurity frameworks
• Application: Enhanced organizational security awareness and threat detection

ACHIEVEMENTS & HACKATHONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🏆 TECHSURF 2025 - Certificate of Excellence (ContentStack)
   • Outstanding performance in innovative technology solutions
   • Recognition for creative problem-solving and technical excellence

🏅 Code4EdTech Hack-A-Thon 2025 - Certificate of Participation
   • 24-hour intensive hackathon by Innomatics Research Labs
   • Focus on educational technology and innovative learning platforms

🎯 AETHER 2025 HACKCONQUEST - Certificate of Participation
   • Technical innovation showcase at TCET Mumbai
   • Collaborative problem-solving in competitive environment

🚀 BUILD-A-THON 2025 - Certificate of Participation (PCCOE)
   • Theme: "Where Agents Shape Tomorrow"
   • Recognition for outstanding innovation and teamwork excellence

💻 Code Clash – AlgoRhythm 2025
   • Successfully cleared multiple coding rounds
   • Demonstrated proficiency in logic and number theory problems

ACADEMIC EXCELLENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Consistent academic performance with 9.32 CGPA in B.E.
• First Class with Distinction (89.06%) in Diploma
• Multiple academic awards and recognitions
• Active participation in technical clubs and events

KEY STRENGTHS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✓ Problem-solving and analytical thinking
✓ Full-stack development expertise
✓ AI and machine learning implementation
✓ Cybersecurity awareness and implementation
✓ Team collaboration and leadership
✓ Continuous learning and adaptation
✓ Project management and delivery
✓ Strong communication and presentation skills

STATISTICS AT A GLANCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎯 4+ Hackathons Participated with Multiple Recognitions
🏢 3 Professional Internships Completed Successfully
💼 5+ Major Projects Developed and Deployed
📚 9.32 CGPA in Current Engineering Program
🎓 89.06% in Diploma with First Class Distinction
🔧 15+ Technologies and Frameworks Mastered
🌟 Multiple Certificates and Academic Achievements

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

"Passionate about creating innovative solutions that make a real difference in people's lives 
through technology, AI, and secure systems."

Generated on: ${new Date().toLocaleDateString()}
Portfolio: https://pratikshinde-portfolio.vercel.app`;

    // Create and download the file
    const blob = new Blob([resumeContent], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Pratik_Shinde_Complete_Resume.txt';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
    
    showNotification('Complete resume downloaded successfully! 📄', 'success');
    trackEvent('Resume', 'Download', 'Complete Resume');
}

// Utility function to validate email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Enhanced notification system
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    
    let backgroundColor, icon;
    switch(type) {
        case 'success':
            backgroundColor = '#10b981';
            icon = '✅ ';
            break;
        case 'error':
            backgroundColor = '#ef4444';
            icon = '❌ ';
            break;
        case 'info':
            backgroundColor = '#3b82f6';
            icon = 'ℹ️ ';
            break;
        default:
            backgroundColor = '#6b7280';
            icon = '';
    }
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${backgroundColor};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 3000;
        max-width: 350px;
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        font-size: 14px;
        line-height: 1.4;
    `;
    notification.textContent = icon + message;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);

    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Scroll to top functionality
function initScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '↑';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.setAttribute('aria-label', 'Scroll to top');
    scrollBtn.addEventListener('click', scrollToTop);
    document.body.appendChild(scrollBtn);

    // Show/hide based on scroll position
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Loading animation
function showLoadingAnimation() {
    const loader = document.createElement('div');
    loader.className = 'loader';
    loader.innerHTML = `
        <div class="loader-spinner"></div>
        <p style="margin: 0; font-weight: 500;">Loading Pratik's Portfolio...</p>
    `;
    document.body.appendChild(loader);

    // Hide loader after content loads
    window.addEventListener('load', function() {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                if (loader.parentNode) {
                    loader.parentNode.removeChild(loader);
                }
                // Show welcome notification
                setTimeout(() => {
                    showNotification('Welcome to Pratik Shinde\'s Portfolio! 🚀', 'success');
                }, 500);
            }, 500);
        }, 1200);
    });
}

// Analytics event tracking
function trackEvent(category, action, label) {
    console.log('📊 Event tracked:', { 
        category, 
        action, 
        label,
        timestamp: new Date().toISOString()
    });
    
    // Here you could integrate with Google Analytics, Mixpanel, etc.
    // Example: gtag('event', action, { category, label });
}

// Add event tracking to important interactions
document.addEventListener('DOMContentLoaded', function() {
    // Track navigation clicks
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            trackEvent('Navigation', 'Page Visit', this.getAttribute('href'));
        });
    });

    // Track hero button clicks
    setTimeout(() => {
        const heroButtons = document.querySelectorAll('.hero-buttons .btn');
        heroButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                trackEvent('Hero', 'Button Click', this.textContent.trim());
            });
        });
    }, 100);

    // Track project links
    document.querySelectorAll('.project-link').forEach(link => {
        link.addEventListener('click', function() {
            const projectTitle = this.closest('.project-card').querySelector('h3').textContent;
            trackEvent('Project', 'Link Click', `${projectTitle} - ${this.textContent}`);
        });
    });

    // Track social link clicks
    document.querySelectorAll('.social-link').forEach(link => {
        link.addEventListener('click', function() {
            trackEvent('Social', 'Click', this.textContent.trim());
        });
    });

    // Track contact info clicks
    document.querySelectorAll('.contact-card a').forEach(link => {
        link.addEventListener('click', function() {
            const contactType = this.closest('.contact-card').querySelector('h3').textContent;
            trackEvent('Contact', 'Info Click', contactType);
        });
    });
});

// Keyboard navigation enhancements
document.addEventListener('keydown', function(e) {
    // Navigate between pages with arrow keys (when not in form inputs)
    if (!['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) {
        const pages = ['home', 'about', 'skills', 'projects', 'achievements', 'resume', 'contact'];
        const currentPage = document.querySelector('.page.active')?.id;
        const currentIndex = pages.indexOf(currentPage);
        
        if (e.key === 'ArrowRight' && currentIndex < pages.length - 1) {
            const nextPage = pages[currentIndex + 1];
            showPage(nextPage);
            updateActiveNavLink(nextPage);
            history.pushState({page: nextPage}, '', `#${nextPage}`);
            showNotification(`Navigated to ${nextPage.charAt(0).toUpperCase() + nextPage.slice(1)} →`, 'info');
        } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
            const prevPage = pages[currentIndex - 1];
            showPage(prevPage);
            updateActiveNavLink(prevPage);
            history.pushState({page: prevPage}, '', `#${prevPage}`);
            showNotification(`← Navigated to ${prevPage.charAt(0).toUpperCase() + prevPage.slice(1)}`, 'info');
        }
    }
});

// Performance optimization - lazy loading
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Error handling for missing elements
function handleMissingElements() {
    const requiredElements = ['navbar', 'nav-menu', 'hamburger', 'typing-text', 'particles'];
    
    requiredElements.forEach(id => {
        if (!document.getElementById(id)) {
            console.warn(`⚠️  Warning: Element with ID '${id}' not found`);
        }
    });
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', function() {
    initLazyLoading();
    handleMissingElements();
    
    // Add keyboard navigation hint
    setTimeout(() => {
        const hint = document.createElement('div');
        hint.innerHTML = '💡 Tip: Use ← → arrow keys to navigate between pages';
        hint.style.cssText = `
            position: fixed;
            bottom: 10px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0, 0, 0, 0.8);
            color: #f5f5f5;
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 12px;
            z-index: 999;
            opacity: 0.8;
            backdrop-filter: blur(10px);
            pointer-events: none;
            font-family: 'Inter', sans-serif;
            transition: opacity 1s ease;
        `;
        
        document.body.appendChild(hint);
        
        // Hide hint after 5 seconds
        setTimeout(() => {
            hint.style.opacity = '0';
            setTimeout(() => {
                if (hint.parentNode) {
                    hint.parentNode.removeChild(hint);
                }
            }, 1000);
        }, 5000);
    }, 3000);
});

// Enhanced error handling with user feedback
window.addEventListener('error', function(e) {
    console.error('Application Error:', e.error);
    showNotification('An error occurred. Please refresh the page if issues persist.', 'error');
});

// Service worker registration for PWA capabilities (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Uncomment below lines if you have a service worker file
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(registrationError => console.log('SW registration failed'));
    });
}

// Add smooth scrolling for internal links
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Initialize theme handling (for future dark/light mode toggle)
function initTheme() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
}

// Initialize theme
initTheme();

// Add dynamic copyright year
document.addEventListener('DOMContentLoaded', function() {
    const footerText = document.querySelector('.footer p');
    if (footerText) {
        footerText.innerHTML = `&copy; ${new Date().getFullYear()} Pratik Shinde. All rights reserved.`;
    }
});

console.log('🚀 Pratik Shinde Portfolio - Fully Loaded and Ready!');
console.log('📧 Contact: ps175581@gmail.com');
console.log('💼 LinkedIn: https://linkedin.com/in/pratik-shinde-a95a23222');
console.log('🔗 GitHub: https://github.com/Pratikshinde99');