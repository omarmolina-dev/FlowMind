// Smooth scroll navbar styling on scroll
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// Smooth link navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      const target = document.querySelector(href);
      const offsetTop = target.offsetTop - 60;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// Parallax effect on hero glows
window.addEventListener('mousemove', (e) => {
  const heroGlow = document.querySelector('.hero-glow');
  const heroGlow2 = document.querySelector('.hero-glow2');
  
  if (window.scrollY < window.innerHeight) {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    heroGlow.style.transform = `translate(calc(-50% + ${mouseX * 30}px), calc(-60% + ${mouseY * 30}px))`;
    heroGlow2.style.transform = `translate(calc(0px + ${mouseX * 40}px), calc(0px + ${mouseY * 40}px))`;
  }
});

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe all feature cards and plan cards
document.querySelectorAll('.feature, .plan').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Add hover effect to dashboard bar dots
document.querySelectorAll('.dash-dot').forEach(dot => {
  dot.addEventListener('mouseenter', function() {
    this.style.boxShadow = `0 0 16px ${this.style.background}`;
  });
  
  dot.addEventListener('mouseleave', function() {
    this.style.boxShadow = 'none';
  });
});

// Add random animation to bars on hover
const bars = document.querySelectorAll('.bar');
bars.forEach(bar => {
  bar.addEventListener('mouseenter', function() {
    const newHeight = Math.random() * 80 + 20;
    this.style.height = newHeight + '%';
  });
});
