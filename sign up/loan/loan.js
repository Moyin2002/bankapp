// EMI Calculator Function
function calculateEMI() {
  // Get input values
  const principal = parseFloat(document.getElementById('loanAmount').value);
  const annualRate = parseFloat(document.getElementById('interestRate').value);
  const years = parseFloat(document.getElementById('loanTenure').value);

  // Convert annual rate to monthly rate and years to months
  const monthlyRate = annualRate / 12 / 100;
  const months = years * 12;

  // Calculate EMI using formula: EMI = [P x R x (1+R)^N]/[(1+R)^N-1]
  let emi;
  if (monthlyRate === 0) {
    emi = principal / months;
  } else {
    emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
          (Math.pow(1 + monthlyRate, months) - 1);
  }

  // Calculate total amount and interest
  const totalAmount = emi * months;
  const totalInterest = totalAmount - principal;

  // Display results
  document.getElementById('emiAmount').textContent = '₹' + formatNumber(Math.round(emi));
  document.getElementById('totalInterest').textContent = '₹' + formatNumber(Math.round(totalInterest));
  document.getElementById('totalAmount').textContent = '₹' + formatNumber(Math.round(totalAmount));
}

// Format number with commas
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Sync slider with input field
document.addEventListener('DOMContentLoaded', function() {
  // Loan Amount Sync
  const loanAmountInput = document.getElementById('loanAmount');
  const loanAmountSlider = document.getElementById('loanAmountSlider');
  
  loanAmountInput.addEventListener('input', function() {
    loanAmountSlider.value = this.value;
    calculateEMI();
  });
  
  loanAmountSlider.addEventListener('input', function() {
    loanAmountInput.value = this.value;
    calculateEMI();
  });

  // Interest Rate Sync
  const interestRateInput = document.getElementById('interestRate');
  const interestRateSlider = document.getElementById('interestRateSlider');
  
  interestRateInput.addEventListener('input', function() {
    interestRateSlider.value = this.value;
    calculateEMI();
  });
  
  interestRateSlider.addEventListener('input', function() {
    interestRateInput.value = this.value;
    calculateEMI();
  });

  // Loan Tenure Sync
  const loanTenureInput = document.getElementById('loanTenure');
  const loanTenureSlider = document.getElementById('loanTenureSlider');
  
  loanTenureInput.addEventListener('input', function() {
    loanTenureSlider.value = this.value;
    calculateEMI();
  });
  
  loanTenureSlider.addEventListener('input', function() {
    loanTenureInput.value = this.value;
    calculateEMI();
  });

  // Calculate EMI on page load
  calculateEMI();

  // Form submission handler
  const form = document.getElementById('loanApplicationForm');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = {
        loanType: document.getElementById('loanType').textContent,
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        loanAmount: document.getElementById('loanAmountApply').value,
        employment: document.getElementById('employment').value
      };

      // Show success message
      alert('Thank you for your application! Our team will contact you within 24 hours.');
      
      // Close modal and reset form
      closeApplyModal();
      form.reset();
    });
  }
});

// Modal Functions
function openApplyModal(loanType) {
  const modal = document.getElementById('applyModal');
  const loanTypeSpan = document.getElementById('loanType');
  
  loanTypeSpan.textContent = loanType;
  modal.style.display = 'block';
  
  // Prevent body scroll when modal is open
  document.body.style.overflow = 'hidden';
}

function closeApplyModal() {
  const modal = document.getElementById('applyModal');
  modal.style.display = 'none';
  
  // Restore body scroll
  document.body.style.overflow = 'auto';
}

// Close modal when clicking outside of it
window.onclick = function(event) {
  const modal = document.getElementById('applyModal');
  if (event.target == modal) {
    closeApplyModal();
  }
}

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

// Add animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe loan cards
document.addEventListener('DOMContentLoaded', function() {
  const cards = document.querySelectorAll('.loan-card, .benefit-item, .eligibility-card');
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
  });
});