// Mobile menu toggle
const mobileMenu = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^=\"#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        // Close mobile menu if open
        navLinks.classList.remove('mobile-open');
    });
});

// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const body = document.body;

function setTheme(theme) {
    const isDark = theme === 'dark';
    body.classList.toggle('dark', isDark);
    themeIcon.textContent = isDark ? '☾' : '☀';
    themeToggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} theme`);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

themeToggle.addEventListener('click', () => {
    setTheme(body.classList.contains('dark') ? 'light' : 'dark');
});

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
setTheme(savedTheme);

// CTA button scroll
document.querySelector('.cta-btn').addEventListener('click', () => {
    document.querySelector('#about').scrollIntoView({ behavior: 'smooth' });
});

// Account registration form
const contactForm = document.querySelector('.contact-form');
const formStatus = contactForm.querySelector('.form-status');
const submitButton = contactForm.querySelector('[type="submit"]');

if (window.location.protocol === 'file:') {
    formStatus.textContent = 'Database signup requires Apache and PHP. Open this page at http://localhost/script/web/.';
    submitButton.disabled = true;
}

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    formStatus.textContent = 'Creating your account…';
    submitButton.disabled = true;

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: new FormData(contactForm),
            headers: { Accept: 'application/json' }
        });
        const responseText = await response.text();
        let result;

        try {
            result = JSON.parse(responseText);
        } catch {
            if (responseText.trimStart().startsWith('<?php')) {
                throw new Error('The server is returning PHP source instead of running it. Configure PHP in Apache before using signup.');
            }
            throw new Error('The server returned an invalid response. Make sure Apache and PHP are configured correctly.');
        }

        if (!response.ok) {
            throw new Error(result.message || 'Unable to create your account.');
        }

        formStatus.textContent = result.message;
        contactForm.reset();
        passwordInput.type = 'password';
        passwordToggle.textContent = 'Show';
        passwordToggle.setAttribute('aria-label', 'Show password');
        passwordToggle.setAttribute('aria-pressed', 'false');
    } catch (error) {
        formStatus.textContent = error.message || 'Could not connect to the server. Please try again.';
    } finally {
        submitButton.disabled = false;
    }
});

// Password visibility toggle
const passwordInput = document.getElementById('pwd');
const passwordToggle = document.querySelector('.toggle-password');

passwordToggle.addEventListener('click', () => {
    const isPasswordVisible = passwordInput.type === 'text';
    passwordInput.type = isPasswordVisible ? 'password' : 'text';
    passwordToggle.textContent = isPasswordVisible ? 'Show' : 'Hide';
    passwordToggle.setAttribute('aria-label', `${isPasswordVisible ? 'Show' : 'Hide'} password`);
    passwordToggle.setAttribute('aria-pressed', String(!isPasswordVisible));
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255,255,255,0.98)';
        body.dark && (header.style.background = 'rgba(15,23,42,0.98)');
    } else {
        header.style.background = 'rgba(255,255,255,0.95)';
        body.dark && (header.style.background = 'rgba(15,23,42,0.95)');
    }
});

// Animate on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
        }
    });
}, observerOptions);

// Observe service cards and stats
document.querySelectorAll('.service-card, .stat').forEach(el => {
    observer.observe(el);
});