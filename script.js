// Set current year in footer
const yearEl = document.getElementById('yr');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Toggle footer functionality
const toggleButton = document.getElementById('toggle-logos');
const footer = document.querySelector('footer');

if (toggleButton && footer) {
  toggleButton.addEventListener('click', () => {
    footer.classList.toggle('footer-hidden');
    toggleButton.textContent = footer.classList.contains('footer-hidden') ? 'Show Footer' : 'Hide Footer';
  });
}

// Lightbox functionality
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbClose = document.getElementById('lb-close');
const galleryCards = document.querySelectorAll('.card');

if (lightbox && lbImg && lbClose && galleryCards.length) {
  galleryCards.forEach(card => {
    card.addEventListener('click', () => {
      lbImg.src = card.getAttribute('data-full');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  lbClose.addEventListener('click', () => {
    lightbox.setAttribute('aria-hidden', 'true');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.getAttribute('aria-hidden') === 'false') {
      lightbox.setAttribute('aria-hidden', 'true');
    }
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.setAttribute('aria-hidden', 'true');
    }
  });
}

// Contact form handling
const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

if (contactForm && formFeedback) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Simple validation
    if (!name || !email || !message) {
      showFeedback('Please fill in all fields.', 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showFeedback('Please enter a valid email address.', 'error');
      return;
    }

    // Simulate form submission (in a real app, send to server)
    showFeedback('Thank you for your message! We will get back to you soon.', 'success');

    // Reset form
    contactForm.reset();
  });
}

function showFeedback(message, type) {
  formFeedback.textContent = message;
  formFeedback.className = type;
  formFeedback.style.display = 'block';

  // Hide after 5 seconds
  setTimeout(() => {
    formFeedback.style.display = 'none';
  }, 5000);
}
