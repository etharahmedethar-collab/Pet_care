// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Service category filter
const filterButtons = document.querySelectorAll('.filter-btn');
const serviceCards = document.querySelectorAll('.service-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const filterValue = button.getAttribute('data-filter');

    serviceCards.forEach((card) => {
      const category = card.getAttribute('data-category');
      if (filterValue === 'all' || category === filterValue) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Booking modal controls
const bookingModal = document.getElementById('bookingModal');
const bookingForm = document.getElementById('bookingForm');
const bookingSuccess = document.getElementById('bookingSuccess');
const selectedServiceInput = document.getElementById('selectedService');

function openBookingModal(serviceName = 'Wellness Checkups') {
  selectedServiceInput.value = serviceName;
  bookingForm.classList.remove('hidden');
  bookingSuccess.classList.add('hidden');
  bookingModal.classList.add('show');
}

function closeBookingModal() {
  bookingModal.classList.remove('show');
}

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  bookingForm.classList.add('hidden');
  bookingSuccess.classList.remove('hidden');
  bookingForm.reset();
});

// Tip modal controls
const tipModal = document.getElementById('tipModal');
const tipTitle = document.getElementById('tipTitle');
const tipBody = document.getElementById('tipBody');

function openTipModal(title, body) {
  tipTitle.textContent = title;
  tipBody.textContent = body;
  tipModal.classList.add('show');
}

function closeTipModal() {
  tipModal.classList.remove('show');
}

// Close modals on backdrop click
window.addEventListener('click', (e) => {
  if (e.target === bookingModal) closeBookingModal();
  if (e.target === tipModal) closeTipModal();
});