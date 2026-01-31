// Global variable to track current service
let currentService = '';

// Service Modal Functions
function openServiceModal(serviceName) {
  currentService = serviceName;
  const modal = document.getElementById('serviceModal');
  const title = document.getElementById('serviceTitle');
  const serviceType = document.getElementById('serviceType');
  
  title.textContent = serviceName;
  serviceType.value = serviceName;
  
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeServiceModal() {
  const modal = document.getElementById('serviceModal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
  document.getElementById('serviceForm').reset();
}

// Registration Modal (for digital banking services)
function openRegistrationModal(serviceName) {
  openServiceModal(serviceName + ' Registration');
}

// Account Type Modal
function openAccountTypeModal(accountType) {
  openServiceModal('Open ' + accountType);
}

// Card Application Modal
function openCardModal(cardType) {
  openServiceModal(cardType + ' Application');
}

// Investment Modal
function openInvestmentModal(investmentType) {
  openServiceModal(investmentType + ' Investment');
}

// Service Request
function openServiceRequest(serviceType) {
  openServiceModal(serviceType + ' Request');
}

// Success Modal Functions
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

// Form Submission Handler
function submitServiceForm(event) {
  event.preventDefault();
  
  const submitBtn = event.target.querySelector('.btn-submit');
  submitBtn.textContent = 'Processing...';
  submitBtn.style.opacity = '0.7';
  submitBtn.style.pointerEvents = 'none';
  
  // Get form data
  const formData = {
    name: document.getElementById('serviceName').value,
    email: document.getElementById('serviceEmail').value,
    phone: document.getElementById('servicePhone').value,
    serviceType: document.getElementById('serviceType').value,
    message: document.getElementById('serviceMessage').value
  };
  
  // Simulate API call
  setTimeout(() => {
    console.log('Service Request Data:', formData);
    
    // Close service modal
    closeServiceModal();
    
    // Determine success message based on service type
    let successTitle = 'Request Submitted Successfully!';
    let successMessage = '';
    
    if (formData.serviceType.includes('Account')) {
      successMessage = 'Thank you for your interest in opening an account. Our team will contact you within 24 hours to complete the process.';
    } else if (formData.serviceType.includes('Card')) {
      successMessage = 'Your card application has been received. We will process it and get back to you within 3-5 business days.';
    } else if (formData.serviceType.includes('Banking')) {
      successMessage = 'Your registration request has been received. You will receive activation details via SMS and email shortly.';
    } else if (formData.serviceType.includes('Investment')) {
      successMessage = 'Thank you for your interest. Our investment advisor will contact you to discuss the best options for you.';
    } else {
      successMessage = 'Thank you for your request. Our team will contact you shortly to assist you further.';
    }
    
    // Show success modal
    openSuccessModal(successTitle, successMessage);
    
    // Reset button
    submitBtn.textContent = 'Submit Request';
    submitBtn.style.opacity = '1';
    submitBtn.style.pointerEvents = 'auto';
  }, 2000);
  
  return false;
}

// Close modal when clicking outside
window.onclick = function(event) {
  const serviceModal = document.getElementById('serviceModal');
  const successModal = document.getElementById('successModal');
  
  if (event.target == serviceModal) {
    closeServiceModal();
  } else if (event.target == successModal) {
    closeSuccessModal();
  }
}

// Close modal on Escape key
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    closeServiceModal();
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
  
  // Real-time validation feedback
  const inputs = document.querySelectorAll('.form-group input, .form-group textarea');
  inputs.forEach(input => {
    input.addEventListener('blur', function() {
      if (this.value && this.checkValidity()) {
        this.style.borderColor = '#10b981';
      } else if (this.value && !this.checkValidity()) {
        this.style.borderColor = '#ef4444';
      }
    });
    
    input.addEventListener('focus', function() {
      this.style.borderColor = '#3b82f6';
    });
  });
  
  // Scroll animations
  const animateOnScroll = () => {
    const elements = document.querySelectorAll(
      '.quick-card, .digital-card, .account-card, .card-product, ' +
      '.investment-card, .service-item, .support-card'
    );
    
    elements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const elementBottom = element.getBoundingClientRect().bottom;
      
      if (elementTop < window.innerHeight - 100 && elementBottom > 0) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
      }
    });
  };
  
  // Initialize animation styles
  const animatedElements = document.querySelectorAll(
    '.quick-card, .digital-card, .account-card, .card-product, ' +
    '.investment-card, .service-item, .support-card'
  );
  
  animatedElements.forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
  });
  
  // Trigger animation on scroll
  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll(); // Initial call
  
  // Add ripple effect to buttons
  const buttons = document.querySelectorAll(
    '.btn-quick, .btn-feature, .btn-account, .btn-card, ' +
    '.btn-invest, .btn-service, .btn-submit'
  );
  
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
  
  // Add parallax effect to header
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('.features-header');
    if (header && scrolled < 500) {
      header.style.transform = `translateY(${scrolled * 0.5}px)`;
      header.style.opacity = 1 - scrolled / 500;
    }
  });
  
  // Progress bar for page scroll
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
  
  // Back to top button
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
  
  // Card hover effects
  const cards = document.querySelectorAll('.quick-card, .digital-card, .account-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
  });
  
  // Interactive card flip on double click (optional feature)
  const accountCards = document.querySelectorAll('.account-card');
  accountCards.forEach(card => {
    let clickCount = 0;
    let clickTimer = null;
    
    card.addEventListener('click', function() {
      clickCount++;
      if (clickCount === 1) {
        clickTimer = setTimeout(() => {
          clickCount = 0;
        }, 400);
      } else if (clickCount === 2) {
        clearTimeout(clickTimer);
        clickCount = 0;
        
        // Add a subtle scale animation on double click
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
          this.style.transform = 'translateY(-10px) scale(1)';
        }, 200);
      }
    });
  });
  
  // Auto-suggest for email domains
  const emailInput = document.getElementById('serviceEmail');
  if (emailInput) {
    const commonDomains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com'];
    
    emailInput.addEventListener('input', function() {
      const value = this.value;
      if (value.includes('@') && !value.includes('.')) {
        const username = value.split('@')[0];
        // Could add auto-suggest functionality here
      }
    });
  }
});

// Helper function to format currency
function formatCurrency(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

// Helper function to validate Indian mobile number
function validateIndianMobile(mobile) {
  const regex = /^[6-9]\d{9}$/;
  return regex.test(mobile);
}

// Helper function to validate email
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Console welcome message
console.log('%c Welcome to State Bank of Salem Features! ', 'background: #1e3a8a; color: white; font-size: 16px; padding: 10px;');
console.log('%c Explore our comprehensive banking solutions ', 'color: #3b82f6; font-size: 14px;');