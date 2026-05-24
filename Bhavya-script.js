// ==========================================
// SKILLS DATA - GitHub Repository Links
// ==========================================

const skillsData = {
    'html':       { repo: 'https://github.com/Bhavya1234566/html' },
    'css':        { repo: 'https://github.com/Bhavya1234566/BR-Architect-template/tree/main/BR-Architect-template-main' },
    'javascript': { repo: 'https://github.com/Bhavya1234566/dark-portfolio-template' },
    'react':      { repo: 'https://github.com/Bhavya1234566/E-Commerce' },
    'nodejs':     { repo: 'https://github.com/Bhavya1234566/E-Commerce' },
    'java':       { repo: 'https://github.com/Bhavya1234566/java' },
    'cpp':        { repo: 'https://github.com/Bhavya1234566/cpp-program' },
    'c':          { repo: 'https://github.com/Bhavya1234566/c-program' },
    'mysql':      { repo: 'https://github.com/Bhavya1234566/java' },
    'bootstrap':  { repo: 'https://github.com/Bhavya1234566/html' }
};

// ==========================================
// CLICKABLE SKILLS - Direct GitHub redirect
// ==========================================

document.querySelectorAll('.clickable-skill').forEach(skill => {
    const skillName = skill.getAttribute('data-skill');

    skill.setAttribute('tabindex', '0');
    skill.setAttribute('role', 'button');
    skill.setAttribute('aria-label', `View ${skill.textContent.trim()} projects on GitHub`);

    skill.addEventListener('click', () => {
        if (skillName && skillsData[skillName]) {
            window.open(skillsData[skillName].repo, '_blank');
        }
    });

    skill.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            skill.click();
        }
    });
});

// ==========================================
// MOBILE NAVIGATION
// ==========================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ==========================================
// ACTIVE NAV LINK ON SCROLL
// ==========================================

const sections = document.querySelectorAll('section');

function updateActiveLink() {
    let current = '';
    sections.forEach(section => {
        if (pageYOffset >= section.offsetTop - 200) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

// ==========================================
// SMOOTH SCROLL
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            window.scrollTo({ top: document.querySelector(href).offsetTop - 70, behavior: 'smooth' });
        }
    });
});

// ==========================================
// SCROLL ANIMATIONS
// ==========================================

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            entry.target.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -80px 0px' });

['.project-card', '.skill-category', '.education-card', '.timeline-item'].forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        observer.observe(el);
    });
});

// ==========================================
// PROGRESS BAR ANIMATION
// ==========================================

const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            const width = entry.target.style.width;
            entry.target.style.width = '0';
            setTimeout(() => { entry.target.style.width = width; }, 100);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.progress-bar').forEach(bar => progressObserver.observe(bar));

// ==========================================
// NAVBAR SHADOW ON SCROLL
// ==========================================

const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    navbar.style.boxShadow = window.scrollY > 50
        ? '0 4px 12px rgba(0,0,0,0.1)'
        : '0 2px 8px rgba(0,0,0,0.05)';
});

// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================

const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.style.cssText = `
    position:fixed; bottom:30px; right:30px; width:50px; height:50px;
    background-color:#0066cc; color:white; border:none; border-radius:50%;
    cursor:pointer; display:none; justify-content:center; align-items:center;
    font-size:1.3rem; z-index:999; transition:all 0.3s ease;
    box-shadow:0 4px 12px rgba(0,102,204,0.3);
`;
document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    scrollTopBtn.style.display = window.scrollY > 300 ? 'flex' : 'none';
});
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
scrollTopBtn.addEventListener('mouseover', () => { scrollTopBtn.style.backgroundColor = '#0052a3'; scrollTopBtn.style.transform = 'scale(1.1)'; });
scrollTopBtn.addEventListener('mouseout', () => { scrollTopBtn.style.backgroundColor = '#0066cc'; scrollTopBtn.style.transform = 'scale(1)'; });

// ==========================================
// TYPING ANIMATION - HERO SUBTITLE
// ==========================================

window.addEventListener('load', () => {
    const subtitle = document.querySelector('.hero-subtitle');
    if (!subtitle) return;
    const text = subtitle.textContent;
    subtitle.textContent = '';
    let i = 0;
    setTimeout(function type() {
        if (i < text.length) {
            subtitle.textContent += text.charAt(i++);
            setTimeout(type, 50);
        }
    }, 600);
});

// ==========================================
// PAGE LOAD ANIMATION
// ==========================================

window.addEventListener('load', () => {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(30px)';
        heroContent.style.transition = 'all 0.8s ease-out';
        setTimeout(() => {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 100);
    }
});

// ==========================================
// KEYBOARD NAV - CLOSE MENU ON ESC
// ==========================================

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

console.log('Portfolio loaded successfully!');