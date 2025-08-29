document.addEventListener('DOMContentLoaded', function() {
  // Mobile menu functionality
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  
  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener('click', function() {
      mobileMenu.classList.toggle('hidden');
      
      const isExpanded = mobileMenu.classList.contains('hidden') ? 'false' : 'true';
      mobileMenuButton.setAttribute('aria-expanded', isExpanded);
    });
  }

  // Close mobile menu when clicking on links
  const mobileMenuLinks = mobileMenu?.querySelectorAll('a');
  if (mobileMenuLinks) {
    mobileMenuLinks.forEach(link => {
      link.addEventListener('click', function() {
        mobileMenu.classList.add('hidden');
        mobileMenuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Smooth scrolling for anchor links
  const scrollLinks = document.querySelectorAll('a[href^="#"]');
  scrollLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        const offsetTop = targetElement.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Observe elements for scroll animations
  const animateElements = document.querySelectorAll('.animate-on-scroll');
  animateElements.forEach(el => {
    observer.observe(el);
  });

  // Enhanced feature card hover effects
  const featureCards = document.querySelectorAll('.feature-card');
  featureCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px)';
      this.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.15)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
      this.style.boxShadow = '';
    });
  });

  // CTA button enhancements
  const ctaButtons = document.querySelectorAll('.cta-primary, .cta-secondary');
  ctaButtons.forEach(button => {
    button.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.05) translateY(-2px)';
    });
    
    button.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1) translateY(0)';
    });
  });

  // Navbar hide/show on scroll
  const navbar = document.querySelector('nav');
  let lastScrollTop = 0;
  let ticking = false;
  
  function updateNavbar() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
      navbar.style.transform = 'translateY(-100%)';
    } else {
      navbar.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop;
    ticking = false;
  }

  window.addEventListener('scroll', function() {
    if (!ticking) {
      requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  });

  // Demo typing animation
  const demoOutput = document.getElementById('demo-output');
  if (demoOutput) {
    const sampleData = {
      "profile": {
        "username": "elonmusk",
        "display_name": "Elon Musk",
        "bio": "CEO of Tesla, SpaceX, and more",
        "followers_count": 150420000,
        "following_count": 339,
        "verified": true,
        "location": "Austin, Texas",
        "website": "https://tesla.com"
      },
      "recent_tweets": [
        {
          "id": "1234567890",
          "text": "Mars needs memes",
          "created_at": "2025-01-15T10:30:00Z",
          "retweet_count": 45230,
          "like_count": 892340,
          "reply_count": 12450
        },
        {
          "id": "1234567891",
          "text": "Working on Neuralink progress",
          "created_at": "2025-01-14T15:22:00Z",
          "retweet_count": 23100,
          "like_count": 567890,
          "reply_count": 8920
        }
      ],
      "engagement_metrics": {
        "avg_likes_per_tweet": 729615,
        "avg_retweets_per_tweet": 34165,
        "engagement_rate": 4.8
      }
    };

    function typeJSON(obj, element, delay = 50) {
      const jsonString = JSON.stringify(obj, null, 2);
      let i = 0;
      
      function typeChar() {
        if (i < jsonString.length) {
          element.textContent = jsonString.slice(0, i + 1);
          i++;
          setTimeout(typeChar, delay);
        } else {
          // Add syntax highlighting after typing is complete
          highlightJSON(element);
        }
      }
      
      typeChar();
    }

    function highlightJSON(element) {
      let content = element.textContent;
      
      // Highlight strings (green)
      content = content.replace(/"([^"]*)":/g, '<span class="json-key">"$1"</span>:');
      content = content.replace(/: "([^"]*)"/g, ': <span class="json-string">"$1"</span>');
      
      // Highlight numbers (yellow)
      content = content.replace(/: (\d+\.?\d*)/g, ': <span class="json-number">$1</span>');
      
      // Highlight booleans (red)
      content = content.replace(/: (true|false)/g, ': <span class="json-boolean">$1</span>');
      
      element.innerHTML = content;
    }

    // Start typing animation after a short delay
    setTimeout(() => {
      typeJSON(sampleData, demoOutput, 30);
    }, 1000);
  }

  // Parallax effect for floating elements
  window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-json, .floating-icon');
    
    parallaxElements.forEach((element, index) => {
      const speed = 0.5 + (index * 0.1);
      const yPos = -(scrolled * speed);
      element.style.transform = `translateY(${yPos}px)`;
    });
  });

  // Add loading states to buttons
  const buttons = document.querySelectorAll('button, .btn');
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      // Don't add loading state to navigation links
      if (this.getAttribute('href') && this.getAttribute('href').startsWith('#')) {
        return;
      }
      
      const originalText = this.textContent;
      this.textContent = 'Loading...';
      this.disabled = true;
      
      setTimeout(() => {
        this.textContent = originalText;
        this.disabled = false;
      }, 2000);
    });
  });

  // Add stagger animation to feature cards
  const cards = document.querySelectorAll('.feature-card');
  cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    card.classList.add('animate-on-scroll');
  });

  // Performance optimization: Debounce scroll events
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  // Add entrance animations with stagger
  const sections = document.querySelectorAll('section');
  sections.forEach((section, index) => {
    section.style.animationDelay = `${index * 0.2}s`;
  });

  // Add pulse animation to primary CTAs
  const primaryCTAs = document.querySelectorAll('.cta-primary');
  primaryCTAs.forEach(cta => {
    setInterval(() => {
      cta.style.boxShadow = '0 0 0 0 rgba(59, 130, 246, 0.7)';
      setTimeout(() => {
        cta.style.boxShadow = '0 0 0 10px rgba(59, 130, 246, 0)';
      }, 100);
    }, 3000);
  });

  // Add typing cursor effect to demo
  const cursor = document.createElement('span');
  cursor.textContent = '|';
  cursor.style.animation = 'blink 1s infinite';
  cursor.style.color = '#3b82f6';
  
  if (demoOutput) {
    setTimeout(() => {
      demoOutput.appendChild(cursor);
      setTimeout(() => {
        cursor.remove();
      }, 5000);
    }, 4000);
  }
});