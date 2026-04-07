import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Logic
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const closeMenuBtn = document.getElementById('close-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  
  const toggleMenu = () => {
    mobileMenu.classList.toggle('hidden');
    // small timeout to allow display:block to apply before transition
    setTimeout(() => {
      mobileMenu.classList.toggle('translate-x-full');
    }, 10);
    // Prevent scrolling when menu is open
    document.body.classList.toggle('overflow-hidden');
  };

  if (mobileMenuBtn && closeMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleMenu);
    closeMenuBtn.addEventListener('click', toggleMenu);
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (!mobileMenu.classList.contains('hidden')) {
        toggleMenu(); // close menu when link is clicked
      }
    });
  });

  // Scroll to Top Button
  const scrollToTopBtn = document.getElementById('scrollToTopBtn');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollToTopBtn.classList.remove('opacity-0', 'translate-y-20');
      scrollToTopBtn.classList.add('opacity-100', 'translate-y-0');
    } else {
      scrollToTopBtn.classList.add('opacity-0', 'translate-y-20');
      scrollToTopBtn.classList.remove('opacity-100', 'translate-y-0');
    }
  });

  scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Active Link Highlighting
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollY >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('text-rose-400');
      link.classList.add('text-white');
      if (link.getAttribute('href').includes(current) && current !== '') {
        link.classList.add('text-rose-400');
        link.classList.remove('text-white');
      }
    });
  });

  // Scroll Reveal Animations
  const revealElements = document.querySelectorAll('.reveal, .reveal-right');
  
  // Set initial styles for reveal
  revealElements.forEach(el => {
    if (el.classList.contains('reveal')) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(50px)';
    } else if (el.classList.contains('reveal-right')) {
      el.style.opacity = '0';
      el.style.transform = 'translateX(50px)';
    }
    el.style.transition = 'all 0.8s ease-out';
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translate(0)';
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(el => revealObserver.observe(el));
});
