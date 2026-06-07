/* -------------------------------------------------------------
 * PREMIUM PORTFOLIO INTERACTIVITY
 * Md Ahnaf Quayum Portfolio
 * ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  
  // --- 1. Ambient Mouse Glow Effect for Cards ---
  const glowingCards = document.querySelectorAll('.project-card, .skill-category-card, .contact-card');
  
  glowingCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // --- 2. Scroll-Reveal Animations (Intersection Observer) ---
  const sections = document.querySelectorAll('section');
  
  const revealOptions = {
    root: null,
    threshold: 0.12,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Trigger once
      }
    });
  }, revealOptions);

  sections.forEach(section => {
    revealObserver.observe(section);
  });

  // --- 3. Active Nav Link Highlighting & Smooth Scrolling ---
  const navLinksList = document.querySelectorAll('.nav-links a');
  
  window.addEventListener('scroll', () => {
    let currentSection = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 220)) {
        currentSection = section.getAttribute('id');
      }
    });
    
    navLinksList.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });

  // --- 4. Mobile Menu Toggler ---
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinksContainer = document.querySelector('.nav-links');
  
  if (menuToggle && navLinksContainer) {
    menuToggle.addEventListener('click', () => {
      navLinksContainer.classList.toggle('active');
      
      // Animate Hamburger Icon to Close
      const svg = menuToggle.querySelector('svg');
      if (navLinksContainer.classList.contains('active')) {
        svg.innerHTML = `
          <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        `;
      } else {
        svg.innerHTML = `
          <line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <line x1="4" y1="6" x2="20" y2="6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <line x1="4" y1="18" x2="20" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        `;
      }
    });
    
    // Close Mobile Menu on Click on Links
    navLinksList.forEach(link => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('active');
        const svg = menuToggle.querySelector('svg');
        svg.innerHTML = `
          <line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <line x1="4" y1="6" x2="20" y2="6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <line x1="4" y1="18" x2="20" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        `;
      });
    });
  }

  // --- 5. Clipboard Integration for Email Copying ---
  const copyBtn = document.querySelector('.btn-copy-email');
  const toastNotification = document.getElementById('toast');
  const targetEmailAddress = 'quayum.ahnaf25@gmail.com';
  
  if (copyBtn && toastNotification) {
    copyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      
      navigator.clipboard.writeText(targetEmailAddress).then(() => {
        // Show Toast Feedback
        toastNotification.classList.add('show');
        
        // Auto-Hide Toast after 3 seconds
        setTimeout(() => {
          toastNotification.classList.remove('show');
        }, 3000);
      }).catch(err => {
        console.error('Failed to copy text: ', err);
      });
    });
  }
});
