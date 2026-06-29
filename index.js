document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  //   1. NAVBAR SCROLL EFFECT
  // =========================================================================
  const navbar = document.querySelector('.navbar');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run once in case page loads scrolled

  // =========================================================================
  //   2. MOBILE NAVIGATION MENU
  // =========================================================================
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const body = document.body;

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
      
      // Prevent body scrolling when menu is open
      if (navLinks.classList.contains('active')) {
        body.style.overflow = 'hidden';
      } else {
        body.style.overflow = '';
      }
    });

    // Close menu when clicking a link
    const links = document.querySelectorAll('.nav-link, .nav-cta');
    links.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
        body.style.overflow = '';
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('active') && !navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
        body.style.overflow = '';
      }
    });
  }

  // =========================================================================
  //   3. ACCORDION (FAQ)
  // =========================================================================
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');

    if (trigger && panel) {
      trigger.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all other FAQ items first
        faqItems.forEach(otherItem => {
          if (otherItem !== item && otherItem.classList.contains('active')) {
            otherItem.classList.remove('active');
            const otherPanel = otherItem.querySelector('.faq-panel');
            if (otherPanel) {
              otherPanel.style.maxHeight = '0';
              otherPanel.style.opacity = '0';
            }
          }
        });

        // Toggle current item
        if (isActive) {
          item.classList.remove('active');
          panel.style.maxHeight = '0';
          panel.style.opacity = '0';
        } else {
          item.classList.add('active');
          panel.style.maxHeight = panel.scrollHeight + 'px';
          panel.style.opacity = '1';
        }
      });
    }
  });

  // =========================================================================
  //   4. INTERSECTION OBSERVER (SCROLL REVEAL)
  // =========================================================================
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Unobserve once animated to keep performance clean
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // =========================================================================
  //   5. SMOOTH SCROLLING FOR ANCHORS
  // =========================================================================
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        // Smoothly scroll to element with a custom offset for the header
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // =========================================================================
  //   6. APPOINTMENT FORM SUBMISSION
  // =========================================================================
  const appointmentForm = document.getElementById('appointment-form');
  if (appointmentForm) {
    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitButton = appointmentForm.querySelector('.submit-btn');
      submitButton.disabled = true;
      submitButton.textContent = 'Отправка...';
      
      // Get form data
      const name = document.getElementById('form-name').value;
      
      // Simulate API submission
      setTimeout(() => {
        // Restore submit button
        submitButton.disabled = false;
        submitButton.textContent = 'Отправить запрос';
        
        // Show success toast
        const toast = document.createElement('div');
        toast.style.position = 'fixed';
        toast.style.bottom = '2rem';
        toast.style.right = '2rem';
        toast.style.backgroundColor = '#141715';
        toast.style.color = '#EBEBE6';
        toast.style.border = '1px solid #E6C79C';
        toast.style.padding = '1.25rem 2rem';
        toast.style.borderRadius = '4px';
        toast.style.boxShadow = '0 20px 40px rgba(0,0,0,0.5)';
        toast.style.zIndex = '1000';
        toast.style.fontFamily = 'Outfit, sans-serif';
        toast.style.fontSize = '0.9rem';
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        toast.style.transition = 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        
        toast.innerHTML = `
          <div style="font-family: Playfair Display, serif; font-size: 1.2rem; color: #E6C79C; margin-bottom: 0.25rem;">Заявка отправлена</div>
          Спасибо, ${name}. Я свяжусь с вами в течение двух часов.
        `;
        
        document.body.appendChild(toast);
        
        // Trigger reflow
        toast.offsetHeight;
        
        // Show toast
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
        
        // Reset form
        appointmentForm.reset();
        
        // Fade out toast after 4 seconds
        setTimeout(() => {
          toast.style.opacity = '0';
          toast.style.transform = 'translateY(-20px)';
          setTimeout(() => {
            toast.remove();
          }, 500);
        }, 4000);
      }, 1200);
    });
  }

  // Keyboard accessibility for FAQ triggers
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach(trigger => {
    trigger.setAttribute('aria-expanded', 'false');
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.parentElement.classList.contains('active');
      trigger.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
    });
  });
});
