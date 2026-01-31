// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger
    const spans = navToggle.querySelectorAll('span');
    spans.forEach((span, index) => {
      if (navMenu.classList.contains('active')) {
        if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
        if (index === 1) span.style.opacity = '0';
        if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
      } else {
        span.style.transform = 'none';
        span.style.opacity = '1';
      }
    });
  });
}

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    const spans = navToggle.querySelectorAll('span');
    spans.forEach(span => {
      span.style.transform = 'none';
      span.style.opacity = '1';
    });
  });
});

// Smooth Scroll for Anchor Links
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

// Active Navigation Link on Scroll
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document.querySelectorAll('.nav-menu a').forEach(link => {
        link.classList.remove('active');
      });
      if (navLink) navLink.classList.add('active');
    }
  });

  // Navbar shadow on scroll
  const navbar = document.querySelector('.navbar');
  if (scrollY > 50) {
    navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
  } else {
    navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
  }
});

// Service Card Click Handler
function handleServiceClick(serviceType) {
  const serviceMessages = {
    transfer: 'Money Transfer service is coming soon! You will be able to transfer funds instantly to any bank account.',
    withdrawal: 'Withdrawal service is available at all our branches and ATMs. Visit the nearest location.',
    deposit: 'Bank Deposit service allows you to earn great interest rates. Visit our branch to open a deposit account.',
    payment: 'Online Payment service is available through our mobile app and internet banking.'
  };

  alert(serviceMessages[serviceType] || 'Service information coming soon!');
}

// Modal Functions - Account Opening
function openAccountModal() {
  const modal = document.getElementById('accountModal');
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeAccountModal() {
  const modal = document.getElementById('accountModal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
  document.getElementById('accountForm').reset();
}

// Modal Functions - Balance Check
function openBalanceModal() {
  const modal = document.getElementById('balanceModal');
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeBalanceModal() {
  const modal = document.getElementById('balanceModal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
  document.getElementById('balanceForm').reset();
}

// Modal Functions - Success
function openSuccessModal(title, message) {
  const modal = document.getElementById('successModal');
  document.getElementById('successTitle').textContent = title;
  document.getElementById('successMessage').textContent = message;
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeSuccessModal() {
  const modal = document.getElementById('successModal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Form Submission - Account Opening
function submitAccountForm(event) {
  event.preventDefault();
  
  const submitBtn = event.target.querySelector('.btn-submit');
  submitBtn.textContent = 'Processing...';
  submitBtn.style.opacity = '0.7';
  submitBtn.style.pointerEvents = 'none';
  
  // Get form data
  const formData = {
    fullName: document.getElementById('fullName').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    accountType: document.getElementById('accountType').value
  };
  
  // Simulate API call
  setTimeout(() => {
    console.log('Account Application Data:', formData);
    
    closeAccountModal();
    openSuccessModal(
      'Successfully Registered!',
      'Thank you for choosing State Bank of Salem. Our team will contact you within 24-48 hours to complete your account opening process.'
    );
    
    // Reset button
    submitBtn.textContent = 'Submit Application';
    submitBtn.style.opacity = '1';
    submitBtn.style.pointerEvents = 'auto';
  }, 2000);
  
  return false;
}

// Form Submission - Balance Check
function submitBalanceForm(event) {
  event.preventDefault();
  
  const submitBtn = event.target.querySelector('.btn-submit');
  submitBtn.textContent = 'Checking...';
  submitBtn.style.opacity = '0.7';
  submitBtn.style.pointerEvents = 'none';
  
  // Get form data
  const formData = {
    accountNumber: document.getElementById('accountNumber').value,
    mobileNumber: document.getElementById('mobileNumber').value
  };
  
  // Simulate API call
  setTimeout(() => {
    console.log('Balance Check Data:', formData);
    
    closeBalanceModal();
    
    // Generate random balance for demo
    const balance = (Math.random() * 100000 + 10000).toFixed(2);
    
    openSuccessModal(
      'Account Balance',
      `Your current account balance is ₹${balance}. Thank you for banking with us!`
    );
    
    // Reset button
    submitBtn.textContent = 'Check Balance';
    submitBtn.style.opacity = '1';
    submitBtn.style.pointerEvents = 'auto';
  }, 2000);
  
  return false;
}

// Close modal when clicking outside
window.onclick = function(event) {
  const accountModal = document.getElementById('accountModal');
  const balanceModal = document.getElementById('balanceModal');
  const successModal = document.getElementById('successModal');
  
  if (event.target == accountModal) {
    closeAccountModal();
  } else if (event.target == balanceModal) {
    closeBalanceModal();
  } else if (event.target == successModal) {
    closeSuccessModal();
  }
}

// Close modal on Escape key
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    closeAccountModal();
    closeBalanceModal();
    closeSuccessModal();
  }
});

// Form validation and formatting
document.addEventListener('DOMContentLoaded', function() {
  
  // Phone number formatting
  const phoneInputs = document.querySelectorAll('input[type="tel"]');
  phoneInputs.forEach(input => {
    input.addEventListener('input', function(e) {
      this.value = this.value.replace(/\D/g, '').slice(0, 10);
    });
  });
  
  // Account number formatting
  const accountInput = document.getElementById('accountNumber');
  if (accountInput) {
    accountInput.addEventListener('input', function(e) {
      this.value = this.value.replace(/\D/g, '').slice(0, 16);
    });
  }
  
  // Search functionality
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        const searchTerm = this.value.trim();
        if (searchTerm) {
          alert(`Searching for: ${searchTerm}\n\nSearch functionality coming soon!`);
          this.value = '';
        }
      }
    });
  }
  
  // Animate elements on scroll
  const animateOnScroll = () => {
    const elements = document.querySelectorAll('.service-card, .feature-card, .loan-card-home, .award-item');
    
    elements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const elementBottom = element.getBoundingClientRect().bottom;
      
      if (elementTop < window.innerHeight && elementBottom > 0) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
      }
    });
  };
  
  // Initialize animation
  document.querySelectorAll('.service-card, .feature-card, .loan-card-home, .award-item').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });
  
  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll(); // Initial call
  
  // Counter animation for hero stats
  const counters = document.querySelectorAll('.stat-item h3');
  let counterAnimated = false;
  
  const animateCounters = () => {
    const heroSection = document.querySelector('.hero-section');
    const heroTop = heroSection.getBoundingClientRect().top;
    
    if (heroTop < window.innerHeight && !counterAnimated) {
      counterAnimated = true;
      
      counters.forEach(counter => {
        const target = counter.textContent;
        const isPlus = target.includes('+');
        const numValue = parseInt(target.replace(/\D/g, ''));
        const suffix = isPlus ? '+' : '';
        
        let current = 0;
        const increment = numValue / 50;
        const timer = setInterval(() => {
          current += increment;
          if (current >= numValue) {
            counter.textContent = formatNumber(numValue) + suffix;
            clearInterval(timer);
          } else {
            counter.textContent = formatNumber(Math.floor(current)) + suffix;
          }
        }, 30);
      });
    }
  };
  
  function formatNumber(num) {
    if (num >= 1000) {
      return (num / 1000).toFixed(0) + 'K';
    }
    return num.toString();
  }
  
  window.addEventListener('scroll', animateCounters);
  animateCounters(); // Initial call
  
  // Add ripple effect to buttons
  const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-apply, .btn-cta, .btn-loan');
  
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
  
  // Parallax effect for hero section
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-section');
    if (hero && scrolled < 1000) {
      hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
  });
});

// Back to top button (optional)
const createBackToTop = () => {
  const button = document.createElement('button');
  button.innerHTML = '<i class="fas fa-arrow-up"></i>';
  button.className = 'back-to-top';
  button.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
    z-index: 1000;
    transition: all 0.3s ease;
  `;
  
  button.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
  
  button.addEventListener('mouseenter', () => {
    button.style.transform = 'translateY(-5px)';
  });
  
  button.addEventListener('mouseleave', () => {
    button.style.transform = 'translateY(0)';
  });
  
  document.body.appendChild(button);
  
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      button.style.display = 'flex';
    } else {
      button.style.display = 'none';
    }
  });
};

createBackToTop();
