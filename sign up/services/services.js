// Tab Navigation
function showCategory(categoryId) {
  // Hide all categories
  const categories = document.querySelectorAll('.service-category');
  categories.forEach(category => {
    category.classList.remove('active');
  });
  
  // Remove active class from all tabs
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(tab => {
    tab.classList.remove('active');
  });
  
  // Show selected category
  const selectedCategory = document.getElementById(categoryId);
  if (selectedCategory) {
    selectedCategory.classList.add('active');
  }
  
  // Add active class to clicked tab
  event.target.classList.add('active');
  
  // Scroll to top of category
  window.scrollTo({
    top: selectedCategory.offsetTop - 100,
    behavior: 'smooth'
  });
}

// Service Application Modal
let currentService = '';

function applyForService(serviceName) {
  currentService = serviceName;
  const modal = document.getElementById('serviceModal');
  const title = document.getElementById('serviceTitle');
  const serviceType = document.getElementById('serviceType');
  
  title.textContent = serviceName + ' Application';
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

// Schedule Appointment Modal
function openScheduleModal() {
  applyForService('Schedule Appointment');
}

// Success Modal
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
    console.log('Service Application Data:', formData);
    
    // Close service modal
    closeServiceModal();
    
    // Determine success message based on service type
    let successTitle = 'Application Submitted Successfully!';
    let successMessage = '';
    
    if (formData.serviceType.includes('Account')) {
      successMessage = 'Thank you for your interest in opening an account with us. Our team will contact you within 24-48 hours to complete the application process.';
    } else if (formData.serviceType.includes('Loan')) {
      successMessage = 'Your loan application has been received. Our loan officer will review your application and contact you within 2-3 business days.';
    } else if (formData.serviceType.includes('Card')) {
      successMessage = 'Your card application has been submitted. We will process it and get back to you within 3-5 business days with further details.';
    } else if (formData.serviceType.includes('Banking')) {
      successMessage = 'Your digital banking registration request has been received. You will receive activation details via SMS and email within 24 hours.';
    } else if (formData.serviceType.includes('Appointment')) {
      successMessage = 'Your appointment request has been received. Our representative will call you to confirm the date and time.';
    } else {
      successMessage = 'Thank you for your interest in our services. Our team will contact you shortly to assist you further.';
    }
    
    // Show success modal
    openSuccessModal(successTitle, successMessage);
    
    // Reset button
    submitBtn.textContent = 'Submit Application';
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
    const cards = document.querySelectorAll('.service-card, .vas-card');
    
    cards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;
      const cardBottom = card.getBoundingClientRect().bottom;
      
      if (cardTop < window.innerHeight - 100 && cardBottom > 0) {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }
    });
  };
  
  // Initialize animation styles
  const animatedCards = document.querySelectorAll('.service-card, .vas-card');
  animatedCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.05}s, transform 0.6s ease ${index * 0.05}s`;
  });
  
  // Trigger animation on scroll
  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll(); // Initial call
  
  // Add ripple effect to buttons
  const buttons = document.querySelectorAll(
    '.btn-service-apply, .btn-vas, .btn-cta-primary, ' +
    '.btn-cta-secondary, .btn-submit, .tab-btn'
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
  
  // Service card hover effects
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
  });
  
  // Tab keyboard navigation
  const tabButtons = document.querySelectorAll('.tab-btn');
  tabButtons.forEach((tab, index) => {
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const nextTab = tabButtons[(index + 1) % tabButtons.length];
        nextTab.focus();
        nextTab.click();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prevTab = tabButtons[(index - 1 + tabButtons.length) % tabButtons.length];
        prevTab.focus();
        prevTab.click();
      }
    });
  });
  
  // Lazy loading for service sections
  const observeCategories = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
      }
    });
  }, { threshold: 0.1 });
  
  const categories = document.querySelectorAll('.service-category');
  categories.forEach(category => {
    category.style.transition = 'opacity 0.8s ease';
    observeCategories.observe(category);
  });
  
  // Service card click analytics (optional - for tracking)
  serviceCards.forEach(card => {
    card.addEventListener('click', function() {
      const serviceName = this.querySelector('h4').textContent;
      console.log('User interested in:', serviceName);
      // Here you can send analytics data to your backend
    });
  });
  
  // Add tooltips for service benefits
  const benefits = document.querySelectorAll('.service-benefits li');
  benefits.forEach(benefit => {
    benefit.setAttribute('title', benefit.textContent);
  });
  
  // Auto-suggest for email domains
  const emailInput = document.getElementById('serviceEmail');
  if (emailInput) {
    emailInput.addEventListener('input', function() {
      const value = this.value;
      if (value.includes('@') && !value.includes('.')) {
        // Could add auto-suggest functionality here
      }
    });
  }
  
  // Count and display number of services
  const totalServices = document.querySelectorAll('.service-card').length;
  console.log(`Total banking services available: ${totalServices}`);
  
  // Service comparison feature (optional)
  let selectedServices = [];
  
  function toggleServiceComparison(serviceName) {
    const index = selectedServices.indexOf(serviceName);
    if (index > -1) {
      selectedServices.splice(index, 1);
    } else {
      if (selectedServices.length < 3) {
        selectedServices.push(serviceName);
      } else {
        alert('You can compare up to 3 services at a time');
      }
    }
    console.log('Services selected for comparison:', selectedServices);
  }
  
  // Sticky service navigation enhancement
  const serviceNav = document.querySelector('.service-nav');
  let lastScrollY = window.pageYOffset;
  
  window.addEventListener('scroll', () => {
    const currentScrollY = window.pageYOffset;
    
    if (currentScrollY > 200) {
      serviceNav.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.15)';
    } else {
      serviceNav.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScrollY = currentScrollY;
  });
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

// Calculate EMI (for loan services)
function calculateEMI(principal, rate, tenure) {
  const monthlyRate = rate / 12 / 100;
  const months = tenure * 12;
  
  if (monthlyRate === 0) {
    return principal / months;
  }
  
  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
              (Math.pow(1 + monthlyRate, months) - 1);
  
  return Math.round(emi);
}

// Service recommendation engine (basic)
function recommendServices(userProfile) {
  const recommendations = [];
  
  if (userProfile.age >= 60) {
    recommendations.push('Senior Citizen Account');
  }
  
  if (userProfile.employed) {
    recommendations.push('Salary Account');
  }
  
  if (userProfile.hasChildren) {
    recommendations.push('Minor Account');
  }
  
  if (userProfile.needsLoan) {
    if (userProfile.loanPurpose === 'home') {
      recommendations.push('Home Loan');
    } else if (userProfile.loanPurpose === 'business') {
      recommendations.push('Business Loan');
    }
  }
  
  return recommendations;
}

// Console welcome message
console.log('%c Welcome to State Bank of Salem Services! ', 'background: #1e3a8a; color: white; font-size: 16px; padding: 10px;');
console.log('%c Explore our comprehensive banking solutions ', 'color: #3b82f6; font-size: 14px;');
console.log(`%c ${document.querySelectorAll('.service-card').length} services available`, 'color: #10b981; font-size: 12px;');