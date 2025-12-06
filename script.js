// ========== DOM Elements ==========
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTop = document.getElementById('back-to-top');
const contactForm = document.getElementById('contact-form');
const skillBars = document.querySelectorAll('.skill-progress');

// ========== Mobile Navigation Toggle ==========
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// ========== Active Navigation on Scroll ==========
const sections = document.querySelectorAll('section[id]');

function highlightNavOnScroll() {
  const scrollY = window.pageYOffset;
  
  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
    
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach(link => link.classList.remove('active'));
      if (navLink) navLink.classList.add('active');
    }
  });
}

// ========== Navbar Background on Scroll ==========
function handleNavbarScroll() {
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(10, 10, 18, 0.95)';
    navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
  } else {
    navbar.style.background = 'rgba(10, 10, 18, 0.8)';
    navbar.style.boxShadow = 'none';
  }
}

// ========== Back to Top Button ==========
function handleBackToTop() {
  if (window.scrollY > 500) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========== Animate Skill Bars ==========
function animateSkillBars() {
  const skillsSection = document.querySelector('.skills');
  if (!skillsSection) return;
  
  const sectionTop = skillsSection.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;
  
  if (sectionTop < windowHeight * 0.8) {
    skillBars.forEach(bar => {
      const progress = bar.getAttribute('data-progress');
      bar.style.width = `${progress}%`;
    });
  }
}

// ========== Contact Form Submission ==========
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;
  
  // Basic validation
  if (!name || !email || !message) {
    alert('Please fill in all fields.');
    return;
  }
  
  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }
  
  
});

// ========== Scroll Event Listeners ==========
window.addEventListener('scroll', () => {
  highlightNavOnScroll();
  handleNavbarScroll();
  handleBackToTop();
  animateSkillBars();
});

// ========== Initial Calls ==========
document.addEventListener('DOMContentLoaded', () => {
  handleNavbarScroll();
  animateSkillBars();
});

// ========== Smooth Reveal Animation ==========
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

// Add reveal animation to elements
document.querySelectorAll('.project-card, .about-text, .skills, .contact-info, .contact-form').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'all 0.6s ease-out';
  observer.observe(el);
});




// Add this to your script.js if you want navigation to work on the showcase page too
document.addEventListener('DOMContentLoaded', function() {
  // Check if we're on the showcase page
  if (window.location.pathname.includes('ui-showcase.html') || document.querySelector('.showcase-container')) {
    // Initialize any showcase page specific functionality here
    console.log('UI Showcase page loaded');
    
    // You can add scroll animations for the image cards
    const imageCards = document.querySelectorAll('.image-card');
    imageCards.forEach((card, index) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      card.style.transition = 'all 0.6s ease-out ' + (index * 0.1) + 's';
      
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 100);
    });
  }
});