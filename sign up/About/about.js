// Animated Counter for Statistics
function animateCounter(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = formatNumber(target);
      clearInterval(timer);
    } else {
      element.textContent = formatNumber(Math.floor(current));
    }
  }, 16);
}

// Format numbers with appropriate suffixes
function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 100000) {
    return (num / 100000).toFixed(0) + 'L';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(0) + 'K';
  }
  return num.toString();
}

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.3,
  rootMargin: '0px 0px -100px 0px'
};

// Stats Counter Observer
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
      const target = parseInt(entry.target.dataset.target);
      animateCounter(entry.target, target);
      entry.target.classList.add('counted');
    }
  });
}, observerOptions);

// General Animation Observer
const fadeInObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Initialize animations on page load
document.addEventListener('DOMContentLoaded', function() {
  
  // Observe stat numbers for animation
  const statNumbers = document.querySelectorAll('.stat-number');
  statNumbers.forEach(stat => {
    statsObserver.observe(stat);
  });

  // Add fade-in animations to cards
  const animatedElements = document.querySelectorAll(
    '.value-card, .team-card, .award-card, .impact-item, .mv-card, .timeline-item'
  );
  
  animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    fadeInObserver.observe(element);
  });

  // Stagger animation for timeline items
  const timelineItems = document.querySelectorAll('.timeline-item');
  timelineItems.forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.1}s`;
  });

  // Add parallax effect to header
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('.about-header');
    if (header && scrolled < 500) {
      header.style.transform = `translateY(${scrolled * 0.5}px)`;
      header.style.opacity = 1 - scrolled / 500;
    }
  });

  // Add hover effect enhancement for cards
  const cards = document.querySelectorAll('.value-card, .team-card, .award-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Add active state to timeline items when scrolled into view
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.5 });

  timelineItems.forEach(item => {
    timelineObserver.observe(item);
  });

  // Add loading animation to images
  const imagePlaceholders = document.querySelectorAll('.image-placeholder');
  imagePlaceholders.forEach(placeholder => {
    placeholder.style.opacity = '0';
    placeholder.style.transform = 'scale(0.9)';
    setTimeout(() => {
      placeholder.style.transition = 'all 0.6s ease';
      placeholder.style.opacity = '1';
      placeholder.style.transform = 'scale(1)';
    }, 300);
  });

  // Add pulse animation to stat icons
  const statIcons = document.querySelectorAll('.stat-icon');
  setInterval(() => {
    statIcons.forEach((icon, index) => {
      setTimeout(() => {
        icon.style.transform = 'scale(1.2)';
        setTimeout(() => {
          icon.style.transform = 'scale(1)';
        }, 300);
      }, index * 200);
    });
  }, 5000);

  // Progress bar for page scroll (optional)
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 4px;
    background: linear-gradient(90deg, #1e3a8a 0%, #3b82f6 100%);
    z-index: 9999;
    transition: width 0.1s ease;
  `;
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
  });

  // Add number suffix animation
  function addSuffix(number) {
    if (number >= 500000) {
      return number.toLocaleString();
    }
    return number.toString();
  }

  // Update stat numbers format
  statNumbers.forEach(stat => {
    const target = parseInt(stat.dataset.target);
    stat.setAttribute('data-suffix', target >= 1000 ? '+' : '');
  });

  // Lazy load effect for sections
  const sections = document.querySelectorAll('section');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
      }
    });
  }, { threshold: 0.1 });

  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transition = 'opacity 0.8s ease';
    sectionObserver.observe(section);
  });
});

// Add ripple effect to buttons
document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-back');
  
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        pointer-events: none;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
      `;
      
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    });
  });
  
  // Add ripple animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
});

// Team card flip effect (optional enhancement)
document.addEventListener('DOMContentLoaded', () => {
  const teamCards = document.querySelectorAll('.team-card');
  
  teamCards.forEach(card => {
    card.addEventListener('click', function() {
      this.style.transform = this.style.transform === 'rotateY(180deg)' 
        ? 'rotateY(0deg)' 
        : 'rotateY(180deg)';
    });
  });
});

// Print page functionality
function printPage() {
  window.print();
}

// Share page functionality
function sharePage() {
  if (navigator.share) {
    navigator.share({
      title: 'State Bank of Salem - About Us',
      text: 'Learn more about State Bank of Salem',
      url: window.location.href
    }).catch(err => console.log('Error sharing:', err));
  } else {
    // Fallback for browsers that don't support Web Share API
    alert('Copy this link to share: ' + window.location.href);
  }
}