// Navigation Toggle for Mobile
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Experience Tabs
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.experience-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    const tabId = btn.getAttribute('data-tab');
    document.getElementById(tabId).classList.add('active');
  });
});

// Intersection Observer for fade-in animations
const fadeElements = document.querySelectorAll('.fade-in');
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

fadeElements.forEach(element => fadeObserver.observe(element));

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;
  const mailtoLink = `mailto:mahaveer07sisodiya@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
  window.location.href = mailtoLink;
  contactForm.reset();
});

// ===========================
// THEME SYSTEM
// ===========================

// Theme Toggle (Dark/Light)
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
const savedColor = localStorage.getItem('colorTheme') || 'purple';
html.setAttribute('data-theme', savedTheme);
html.setAttribute('data-color', savedColor);
updateThemeIcon();

themeToggle.addEventListener('click', () => {
  const currentTheme = html.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeIcon();
});

function updateThemeIcon() {
  const currentTheme = html.getAttribute('data-theme');
  themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
}

// Color Theme Picker
const colorOptions = document.querySelectorAll('.color-option');
colorOptions.forEach(option => {
  option.addEventListener('click', () => {
    const color = option.getAttribute('data-color');
    html.setAttribute('data-color', color);
    localStorage.setItem('colorTheme', color);

    // Update active state
    colorOptions.forEach(o => o.classList.remove('active'));
    option.classList.add('active');
  });

  // Set initial active state
  if (option.getAttribute('data-color') === savedColor) {
    option.classList.add('active');
  }
});

// ===========================
// CURSOR ANIMATION
// ===========================

const cursorGlow = document.querySelector('.cursor-glow');
const cursorDot = document.querySelector('.cursor-dot');

if (cursorGlow && cursorDot && window.innerWidth > 768) {
  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Immediate dot movement
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });

  // Smooth glow following
  function animateGlow() {
    glowX += (mouseX - glowX) * 0.1;
    glowY += (mouseY - glowY) * 0.1;

    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top = glowY + 'px';

    requestAnimationFrame(animateGlow);
  }
  animateGlow();

  // Hover effect on interactive elements
  const interactiveElements = document.querySelectorAll('a, button, .btn, .skill-category, .project-card, .award-card, .education-card, .contact-method');

  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => cursorDot.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursorDot.classList.remove('hover'));
  });
}

// ===========================
// DEVELOPER BACKGROUND GRAPHICS
// ===========================

// Create floating code symbols
const devBg = document.querySelector('.dev-bg');
if (devBg) {
  const codeSymbols = ['<>', '/>', '{', '}', '()', '=>', '[]', '&&', '||', '!=', '==', '++', '--', '/**/', '#', '@', '...', 'fn', 'var', 'let', 'const', 'async', 'await', 'return', 'class', '.NET', 'C#', 'SQL', 'API', 'MVC'];

  function createCodeSymbol() {
    const symbol = document.createElement('div');
    symbol.className = 'code-symbol';
    symbol.textContent = codeSymbols[Math.floor(Math.random() * codeSymbols.length)];
    symbol.style.left = Math.random() * 100 + '%';
    symbol.style.animationDuration = (15 + Math.random() * 20) + 's';
    symbol.style.animationDelay = Math.random() * 5 + 's';
    symbol.style.fontSize = (1 + Math.random() * 1.5) + 'rem';
    devBg.appendChild(symbol);

    // Remove after animation
    setTimeout(() => symbol.remove(), 35000);
  }

  // Initial symbols
  for (let i = 0; i < 15; i++) {
    setTimeout(createCodeSymbol, i * 500);
  }

  // Continuous creation
  setInterval(createCodeSymbol, 2000);
}

// Active nav link highlighting
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
});

// Typing effect for hero
const heroTitle = document.querySelector('.hero-title span');
if (heroTitle) {
  const text = heroTitle.textContent;
  heroTitle.textContent = '';
  let i = 0;
  function typeWriter() {
    if (i < text.length) {
      heroTitle.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 50);
    }
  }
  setTimeout(typeWriter, 1000);
}

// Console greeting
console.log('%c👨‍💻 Mahaveer Sisodiya - Full Stack .NET Developer', 'color: #ff6b00; font-size: 20px; font-weight: bold;');
console.log('%cThanks for checking out my portfolio!', 'color: #ffd700; font-size: 14px;');
