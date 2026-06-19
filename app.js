document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // NAVBAR SCROLL EFFECT & ACTIVE SECTION HIGHLIGHTER
  // ==========================================================================
  const navbar = document.getElementById('main-nav');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    // Scroll dynamic height/background
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Highlight active nav links on scroll
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.clientHeight;
      if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });

  // ==========================================================================
  // MOBILE MENU TOGGLE
  // ==========================================================================
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const navLinksContainer = document.getElementById('nav-links-container');
  
  if (mobileMenuToggle && navLinksContainer) {
    mobileMenuToggle.addEventListener('click', () => {
      navLinksContainer.classList.toggle('active');
      const icon = mobileMenuToggle.querySelector('i');
      if (navLinksContainer.classList.contains('active')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });
    
    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('active');
        mobileMenuToggle.querySelector('i').className = 'fa-solid fa-bars';
      });
    });
  }

  // ==========================================================================
  // MENU FILTER LOGIC
  // ==========================================================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const menuCards = document.querySelectorAll('.menu-card');
  
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Set active button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      
      const filterValue = button.getAttribute('data-filter');
      
      menuCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          // Trigger slight reflow to allow animations to run if cards are shown
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          // Wait for transition before hiding completely
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // ==========================================================================
  // CONTACT & BOOKING FORM WITH TOAST NOTIFICATION
  // ==========================================================================
  const bookingForm = document.getElementById('truck-booking-form');
  const toastContainer = document.getElementById('toast-container');
  
  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = document.createElement('i');
    icon.className = type === 'success' ? 'fa-solid fa-circle-check toast-icon' : 'fa-solid fa-circle-exclamation toast-icon';
    
    const textSpan = document.createElement('span');
    textSpan.innerText = message;
    
    toast.appendChild(icon);
    toast.appendChild(textSpan);
    toastContainer.appendChild(toast);
    
    // Auto-remove toast after 4 seconds
    setTimeout(() => {
      toast.classList.add('hide');
      setTimeout(() => {
        toast.remove();
      }, 500);
    }, 4000);
  }
  
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Simulate API submission
      const submitBtn = document.getElementById('form-submit-btn');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Submitting...';
      
      const formData = new FormData(bookingForm);
      const name = formData.get('name');
      const email = formData.get('email');
      
      setTimeout(() => {
        showToast(`Thank you, ${name}! Your inquiry has been sent to Paul's team. We'll reply to ${email} within 24 hours.`, 'success');
        bookingForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }, 1500);
    });
  }

  // ==========================================================================
  // INTERSECTIONOBSERVER FALLBACK FOR SCROLL REVEALS
  // ==========================================================================
  // Check if browser supports CSS Scroll-Driven Animations
  const supportsScrollAnimations = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  
  if (!supportsScrollAnimations) {
    const revealElements = document.querySelectorAll('.reveal');
    
    revealElements.forEach(el => {
      el.classList.add('reveal-hidden');
    });
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target); // Animates once
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px' // Slightly trigger before element fully enters
    });
    
    revealElements.forEach(el => {
      revealObserver.observe(el);
    });
  }
});
