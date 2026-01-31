// Contact Form Submission
function submitContactForm(event) {
  event.preventDefault();
  
  const submitBtn = event.target.querySelector('.btn-submit-contact');
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  submitBtn.style.pointerEvents = 'none';
  
  // Get form data
  const formData = {
    firstName: document.getElementById('firstName').value,
    lastName: document.getElementById('lastName').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    subject: document.getElementById('subject').value,
    message: document.getElementById('message').value
  };
  
  // Simulate API call
  setTimeout(() => {
    console.log('Contact Form Data:', formData);
    
    // Reset form
    event.target.reset();
    
    // Show success modal
    openSuccessModal(
      'Message Sent Successfully!',
      'Thank you for contacting us. We have received your message and will get back to you within 24 hours.'
    );
    
    // Reset button
    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    submitBtn.style.pointerEvents = 'auto';
  }, 2000);
  
  return false;
}

// Live Chat Function
function openLiveChat() {
  alert('Live chat will open here!\n\nOur customer service representatives are available:\nMonday - Friday: 9:00 AM - 6:00 PM\nSaturday: 9:00 AM - 2:00 PM');
  // In production, this would open a live chat widget
}

// Branch Location Functions
function searchLocation() {
  const searchTerm = document.getElementById('locationSearch').value.toLowerCase();
  const branches = document.querySelectorAll('.branch-card');
  
  branches.forEach(branch => {
    const text = branch.textContent.toLowerCase();
    if (text.includes(searchTerm)) {
      branch.style.display = 'block';
      setTimeout(() => {
        branch.style.opacity = '1';
        branch.style.transform = 'translateY(0)';
      }, 10);
    } else {
      branch.style.opacity = '0';
      branch.style.transform = 'translateY(20px)';
      setTimeout(() => {
        branch.style.display = 'none';
      }, 300);
    }
  });
}

function filterLocations(type) {
  const branches = document.querySelectorAll('.branch-card');
  const buttons = document.querySelectorAll('.filter-btn');
  
  // Update button states
  buttons.forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  
  // Filter branches
  branches.forEach(branch => {
    if (type === 'all' || branch.dataset.type === type) {
      branch.style.display = 'block';
      setTimeout(() => {
        branch.style.opacity = '1';
        branch.style.transform = 'translateY(0)';
      }, 10);
    } else {
      branch.style.opacity = '0';
      branch.style.transform = 'translateY(20px)';
      setTimeout(() => {
        branch.style.display = 'none';
      }, 300);
    }
  });
}

function getDirections(branchName) {
  alert(`Getting directions to ${branchName}...\n\nThis would open Google Maps or your preferred navigation app.`);
  // In production, this would open Google Maps with the branch location
  // window.open(`https://www.google.com/maps/search/${encodeURIComponent(branchName)}`, '_blank');
}

// Department Modal Functions
function openDeptModal(deptName) {
  const modal = document.getElementById('deptModal');
  document.getElementById('deptTitle').textContent = 'Contact ' + deptName;
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeDeptModal() {
  const modal = document.getElementById('deptModal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
  document.getElementById('deptForm').reset();
}

function submitDeptForm(event) {
  event.preventDefault();
  
  const submitBtn = event.target.querySelector('.btn-submit');
  submitBtn.textContent = 'Sending...';
  submitBtn.style.opacity = '0.7';
  submitBtn.style.pointerEvents = 'none';
  
  const formData = {
    name: document.getElementById('deptName').value,
    email: document.getElementById('deptEmail').value,
    phone: document.getElementById('deptPhone').value,
    subject: document.getElementById('deptSubject').value,
    message: document.getElementById('deptMessage').value
  };
  
  setTimeout(() => {
    console.log('Department Contact Data:', formData);
    
    closeDeptModal();
    openSuccessModal(
      'Message Sent to Department!',
      'Your message has been forwarded to the concerned department. They will contact you within 24 hours.'
    );
    
    submitBtn.textContent = 'Send Message';
    submitBtn.style.opacity = '1';
    submitBtn.style.pointerEvents = 'auto';
  }, 2000);
  
  return false;
}

// FAQ Functions
function toggleFAQ(element) {
  const faqItem = element.parentElement;
  const allFaqItems = document.querySelectorAll('.faq-item');
  
  // Close all other FAQs
  allFaqItems.forEach(item => {
    if (item !== faqItem) {
      item.classList.remove('active');
    }
  });
  
  // Toggle current FAQ
  faqItem.classList.toggle('active');
}

function scrollToForm() {
  const formSection = document.querySelector('.contact-form-section');
  formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Feedback Modal Functions
let selectedRating = 0;

function openFeedbackModal() {
  const modal = document.getElementById('feedbackModal');
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeFeedbackModal() {
  const modal = document.getElementById('feedbackModal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
  document.getElementById('feedbackForm').reset();
  selectedRating = 0;
  resetStars();
}

function resetStars() {
  const stars = document.querySelectorAll('.rating-stars i');
  stars.forEach(star => {
    star.classList.remove('fas', 'active');
    star.classList.add('far');
  });
}

function submitFeedbackForm(event) {
  event.preventDefault();
  
  if (selectedRating === 0) {
    alert('Please select a rating before submitting');
    return false;
  }
  
  const submitBtn = event.target.querySelector('.btn-submit');
  submitBtn.textContent = 'Submitting...';
  submitBtn.style.opacity = '0.7';
  submitBtn.style.pointerEvents = 'none';
  
  const formData = {
    name: document.getElementById('feedbackName').value,
    email: document.getElementById('feedbackEmail').value,
    rating: selectedRating,
    category: document.getElementById('feedbackCategory').value,
    message: document.getElementById('feedbackMessage').value
  };
  
  setTimeout(() => {
    console.log('Feedback Data:', formData);
    
    closeFeedbackModal();
    openSuccessModal(
      'Thank You for Your Feedback!',
      'We appreciate your valuable feedback. It helps us improve our services to serve you better.'
    );
    
    submitBtn.textContent = 'Submit Feedback';
    submitBtn.style.opacity = '1';
    submitBtn.style.pointerEvents = 'auto';
  }, 2000);
  
  return false;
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

// Close modals when clicking outside
window.onclick = function(event) {
  const successModal = document.getElementById('successModal');
  const deptModal = document.getElementById('deptModal');
  const feedbackModal = document.getElementById('feedbackModal');
  
  if (event.target == successModal) {
    closeSuccessModal();
  } else if (event.target == deptModal) {
    closeDeptModal();
  } else if (event.target == feedbackModal) {
    closeFeedbackModal();
  }
}

// Close modals on Escape key
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    closeSuccessModal();
    closeDeptModal();
    closeFeedbackModal();
  }
});

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
  
  // Phone number formatting
  const phoneInputs = document.querySelectorAll('input[type="tel"]');
  phoneInputs.forEach(input => {
    input.addEventListener('input', function(e) {
      this.value = this.value.replace(/\D/g, '').slice(0, 10);
    });
  });
  
  // Form validation feedback
  const inputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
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
  
  // Rating stars functionality
  const stars = document.querySelectorAll('.rating-stars i');
  stars.forEach(star => {
    star.addEventListener('click', function() {
      selectedRating = parseInt(this.dataset.rating);
      document.getElementById('rating').value = selectedRating;
      
      // Update stars display
      stars.forEach((s, index) => {
        if (index < selectedRating) {
          s.classList.remove('far');
          s.classList.add('fas', 'active');
        } else {
          s.classList.remove('fas', 'active');
          s.classList.add('far');
        }
      });
    });
    
    star.addEventListener('mouseenter', function() {
      const rating = parseInt(this.dataset.rating);
      stars.forEach((s, index) => {
        if (index < rating) {
          s.classList.add('fas');
          s.classList.remove('far');
        }
      });
    });
  });
  
  const ratingContainer = document.querySelector('.rating-stars');
  if (ratingContainer) {
    ratingContainer.addEventListener('mouseleave', function() {
      stars.forEach((s, index) => {
        if (index < selectedRating) {
          s.classList.add('fas', 'active');
          s.classList.remove('far');
        } else {
          s.classList.remove('fas', 'active');
          s.classList.add('far');
        }
      });
    });
  }
  
  // Scroll animations
  const animateOnScroll = () => {
    const elements = document.querySelectorAll(
      '.quick-contact-card, .branch-card, .department-card, .faq-item'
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
    '.quick-contact-card, .branch-card, .department-card, .faq-item'
  );
  
  animatedElements.forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = `opacity 0.6s ease ${index * 0.05}s, transform 0.6s ease ${index * 0.05}s`;
  });
  
  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll(); // Initial call
  
  // Add ripple effect to buttons
  const buttons = document.querySelectorAll(
    '.btn-submit-contact, .btn-dept, .btn-directions, ' +
    '.btn-submit, .btn-faq-contact, .btn-feedback, .btn-chat, .btn-search-location'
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
  
  // Auto-close success modal after 5 seconds
  let successModalTimer;
  const originalOpenSuccess = openSuccessModal;
  openSuccessModal = function(title, message) {
    originalOpenSuccess(title, message);
    clearTimeout(successModalTimer);
    successModalTimer = setTimeout(() => {
      closeSuccessModal();
    }, 5000);
  };
  
  // Real-time search for branch locator
  const locationSearch = document.getElementById('locationSearch');
  if (locationSearch) {
    locationSearch.addEventListener('input', function() {
      const searchTerm = this.value.toLowerCase();
      if (searchTerm.length > 0) {
        searchLocation();
      } else {
        // Show all branches if search is cleared
        const branches = document.querySelectorAll('.branch-card');
        branches.forEach(branch => {
          branch.style.display = 'block';
          branch.style.opacity = '1';
          branch.style.transform = 'translateY(0)';
        });
      }
    });
  }
  
  // Initialize branches animation
  const branches = document.querySelectorAll('.branch-card');
  branches.forEach(branch => {
    branch.style.transition = 'opacity 0.3s ease, transform 0.3s ease, display 0.3s ease';
  });
  
  // Department card click tracking
  const deptCards = document.querySelectorAll('.department-card');
  deptCards.forEach(card => {
    card.addEventListener('click', function() {
      const deptName = this.querySelector('h3').textContent;
      console.log('User interested in:', deptName);
    });
  });
  
  // FAQ tracking
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(question => {
    question.addEventListener('click', function() {
      const faqTitle = this.querySelector('h3').textContent;
      console.log('FAQ viewed:', faqTitle);
    });
  });
});

// Helper function to validate email
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Helper function to validate Indian mobile number
function validateIndianMobile(mobile) {
  const regex = /^[6-9]\d{9}$/;
  return regex.test(mobile);
}

// Console welcome message
console.log('%c Welcome to State Bank of Salem Contact Page! ', 'background: #1e3a8a; color: white; font-size: 16px; padding: 10px;');
console.log('%c We are here to help you 24/7 ', 'color: #3b82f6; font-size: 14px;');