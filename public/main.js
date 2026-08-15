
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
    initScrollAnimations();
    initSlider();
    initSliderDots();
    initCounters();
  }, 2200);
});

// ---- Page Router ----
window.showPage = function(pageId) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Show target page
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  // Update nav active state
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.dataset.page === pageId) link.classList.add('active');
  });
  

  setTimeout(initScrollAnimations, 100);

  if (pageId === 'home') {
    setTimeout(() => {
      countersStarted = false;
      initCounters();
    }, 300);
  }
};

// ---- Hamburger Menu ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });
  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    }
  });
}

// ---- Navbar scroll effect ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  }
});

// ---- Scroll Animations ----
function initScrollAnimations() {
  const elements = document.querySelectorAll('.animate-in, .animate-in-right, .animate-up');
  if (!elements.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = parseFloat(entry.target.style.animationDelay || '0') * 1000;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
  elements.forEach(el => {
    el.classList.remove('visible');
    observer.observe(el);
  });
}

// ---- Counter Animation ----
let countersStarted = false;

function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;
        counters.forEach(counter => animateCounter(counter));
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 2000;
  const step = 16;
  const totalSteps = duration / step;
  const increment = target / totalSteps;
  let current = 0;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      clearInterval(timer);
      el.textContent = target;
    } else {
      el.textContent = Math.floor(current);
    }
  }, step);
}

// ---- Testimonials Slider ----
let currentSlide = 0;
let totalSlides = 0;
let sliderTrack;

function initSlider() {
  sliderTrack = document.getElementById('testimonialsTrack');
  if (!sliderTrack) return;
  const cards = sliderTrack.querySelectorAll('.testimonial-card');
  totalSlides = cards.length;
  if (totalSlides === 0) return;
  initSliderDots();

  // Auto-play
  setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    moveSlider();
  }, 4000);
}

function initSliderDots() {
  const dotsContainer = document.getElementById('sliderDots');
  if (!dotsContainer || !sliderTrack) return;
  const cards = sliderTrack.querySelectorAll('.testimonial-card');
  dotsContainer.innerHTML = '';
  for (let i = 0; i < cards.length; i++) {
    const dot = document.createElement('button');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => {
      currentSlide = i;
      moveSlider();
    });
    dotsContainer.appendChild(dot);
  }
}

function moveSlider() {
  if (!sliderTrack) return;
  const cardWidth = sliderTrack.querySelector('.testimonial-card')?.offsetWidth || 350;
  const gap = 24;
  const offset = currentSlide * (cardWidth + gap);
  sliderTrack.style.transform = `translateX(-${offset}px)`;

  const dots = document.querySelectorAll('.slider-dot');
  dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
}

// ---- FAQ Accordion ----
window.toggleFaq = function(btn) {
  const isOpen = btn.classList.contains('open');
  // Close all
  document.querySelectorAll('.faq-question').forEach(q => {
    q.classList.remove('open');
    const answer = q.nextElementSibling;
    if (answer) answer.classList.remove('open');
  });
  // Open clicked (if it was closed)
  if (!isOpen) {
    btn.classList.add('open');
    const answer = btn.nextElementSibling;
    if (answer) answer.classList.add('open');
  }
};

// ---- Form Submissions ----




window.submitContact = function(e) {
  e.preventDefault();
  showToast('Message sent! We\'ll get back to you within 24 hours.');
  e.target.reset();
};

// ---- Toast ----
function showToast(message) {
  const toast = document.getElementById('toast');
  const msg = document.getElementById('toastMsg');
  if (!toast || !msg) return;
  msg.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

// ---- Init on DOMContentLoaded ----
document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initSlider();
  initCounters();

  // Handle resize for slider
  window.addEventListener('resize', moveSlider);
});

// ---- Handle nav link clicks (prevent default for hash links) ----
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href="#"]');
  if (link) e.preventDefault();
});




//form data submit

async function submitAppointment(event) {

    event.preventDefault();

    const formData = {
        patient_name: document.querySelector('[name="patient_name"]').value,
        contact_number: document.querySelector('[name="contact_number"]').value,
        email: document.querySelector('[name="email"]').value,
        address: document.querySelector('[name="address"]').value,
        location: document.querySelector('[name="location"]').value,
        service_required: document.querySelector('[name="service_required"]').value,
        preferred_date: document.querySelector('[name="preferred_date"]').value,
        care_duration: document.querySelector('[name="care_duration"]').value,
        additional_notes: document.querySelector('[name="additional_notes"]').value
    };

    try {

        const response = await fetch(
            "http://localhost:3000/appointments",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            }
        );

        const data = await response.json();

        document.getElementById("appointmentForm").reset();

    } catch (error) {
        console.error(error);
        alert("Server Error");
    }

  showToast('Appointment request sent! We\'ll call you within 30 minutes.');
 
}




//submit creer form data

async function submitCareer(event) {
    event.preventDefault();

    const formData = {
        fullName: document.getElementById("fullName").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("mail").value,
        position: document.getElementById("position").value,
        qualification: document.getElementById("qualification").value,
        experience: document.getElementById("experience").value,
        about: document.getElementById("about").value
    };    

    try {
        const response = await fetch("/career", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (result.success) {
            showToast('Application submitted! We\'ll review and contact you soon.');

             event.target.reset();

            
        } else {
            console.log("Failed to submit application");
        }

    } catch (error) {
        console.error(error);
        alert("Server Error");
    }

    
}



async function submitFeedback(event) {
    event.preventDefault();

    const form = document.getElementById("feedbackForm");

    const formData = {
        name: document.getElementById("feedbackName").value,
        email: document.getElementById("feedbackEmail").value,
        rating: document.getElementById("feedbackRating").value,
        message: document.getElementById("feedbackMessage").value
    };

    try {

        const response = await fetch(
            "/api/feedback",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            }
        );

        const result = await response.json();

        if (result.success) {
           showToast('Thank you for your feedback!');
            form.reset();
        } else {
            alert(result.message);
        }

    } catch (error) {
        console.error(error);
        alert("Server error. Please try again.");
    }
}
