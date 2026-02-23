// ===================== STARS GENERATOR =====================
function generateStars() {
  const container = document.getElementById('stars');
  const count = 120;
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    const size = Math.random() * 2.5 + 0.5;
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.top = Math.random() * 100 + 'vh';
    star.style.left = Math.random() * 100 + 'vw';
    star.style.animationDuration = (Math.random() * 4 + 2) + 's';
    star.style.animationDelay = (Math.random() * 5) + 's';
    container.appendChild(star);
  }
}
generateStars();

// ===================== TYPING EFFECT =====================
const typingTexts = ['Software Enginering', 'Web Developer', 'UI/UX Designer'];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typed-text');

function typeEffect() {
  const current = typingTexts[textIndex];
  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === current.length) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % typingTexts.length;
    speed = 400;
  }
  setTimeout(typeEffect, speed);
}
setTimeout(typeEffect, 1000);

// ===================== SCROLL REVEAL =====================
const revealEls = document.querySelectorAll('.skill-card, .project-card, .contact-card, .about-text, .photo-card');
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80 * i);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===================== ACTIVE NAV LINK =====================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let scrollY = window.scrollY;
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + id) {
          link.classList.add('active');
        }
      });
    }
  });
});

// ===================== HAMBURGER MENU =====================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');
let menuOpen = false;

hamburger.addEventListener('click', () => {
  menuOpen = !menuOpen;
  if (menuOpen) {
    mobileMenu.classList.add('open');
    mobileMenu.style.display = 'flex';
  } else {
    mobileMenu.style.display = 'none';
  }
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    menuOpen = false;
    mobileMenu.style.display = 'none';
  });
});

// ===================== SEND MESSAGE BUTTON =====================
const sendBtn = document.querySelector('.send-btn');
sendBtn.addEventListener('click', () => {
  const fname = document.querySelector('input[placeholder="First Name"]').value;
  const email = document.querySelector('input[placeholder="Email Address"]').value;
  const message = document.querySelector('textarea').value;

  if (!fname || !email || !message) {
    sendBtn.textContent = 'Please fill all fields!';
    sendBtn.style.background = '#ffb347';
    setTimeout(() => {
      sendBtn.textContent = 'Send Message';
      sendBtn.style.background = '';
    }, 2000);
    return;
  }

  sendBtn.textContent = 'Message Sent! ✓';
  sendBtn.style.background = '#22c55e';
  sendBtn.style.color = 'white';
  setTimeout(() => {
    sendBtn.textContent = 'Send Message';
    sendBtn.style.background = '';
    sendBtn.style.color = '';
  }, 3000);
});

// ===================== SMOOTH SCROLL =====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===================== SECTION STAGGER REVEAL =====================
const sectionTitles = document.querySelectorAll('.section-title, .section-title-cyan');
sectionTitles.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

const titleObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.2 });

sectionTitles.forEach(el => titleObserver.observe(el));
