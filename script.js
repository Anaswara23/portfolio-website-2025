document.addEventListener('DOMContentLoaded', () => {
  initCustomCursor();
  initWorkExperienceSlideshows();
  initScrollNavigation();
  initProjectCarousel();
  initTestimonialCarousel();
  initContactForm();
});

// Custom Cursor Logic
function initCustomCursor() {
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorOutline = document.querySelector('.cursor-outline');

  if (!cursorDot || !cursorOutline) return;

  window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot follows instantly
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline follows with slight delay
    cursorOutline.animate({
      left: `${posX}px`,
      top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
  });
}

// Work Experience Slideshows
function initWorkExperienceSlideshows() {
  const slideshows = document.querySelectorAll('.timeline-slideshow');
  
  slideshows.forEach((slideshow) => {
    const images = slideshow.querySelectorAll('.slideshow-image');
    if (images.length === 0) return;
    
    let currentIndex = 0;
    
    setInterval(() => {
      images[currentIndex].classList.remove('active');
      currentIndex = (currentIndex + 1) % images.length;
      images[currentIndex].classList.add('active');
    }, 3500);
  });
}

// Smooth Scroll Navigation
function initScrollNavigation() {
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      
      // Skip if it's external or file link
      if (!href.startsWith('#')) return;
      
      e.preventDefault();
      const targetId = href.substring(1);
      const targetSection = document.getElementById(targetId);
      
      if (targetSection) {
        const headerOffset = 80;
        const elementPosition = targetSection.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Project Carousel Logic
function initProjectCarousel() {
  const track = document.getElementById('projectTrack');
  const prevBtn = document.getElementById('prevProject');
  const nextBtn = document.getElementById('nextProject');
  
  if (!track || !prevBtn || !nextBtn) return;

  const cards = track.children;
  const cardWidth = cards[0].offsetWidth; // assumes all cards same width
  const gap = 20; // from CSS gap: 20px
  const moveAmount = cardWidth + gap;
  
  let currentPosition = 0;
  
  // Calculate max scroll (total width - visible width)
  // But easier logic: index based.
  // Visible cards: 3 on desktop, 1 on mobile. 
  // Let's implement index-based scrolling.
  
  let currentIndex = 0;
  let visibleCards = window.innerWidth >= 768 ? 3 : 1;
  const totalCards = cards.length;

  window.addEventListener('resize', () => {
    visibleCards = window.innerWidth >= 768 ? 3 : 1;
    updateCarousel();
  });

  function updateCarousel() {
    // Ensure index is within bounds
    const maxIndex = totalCards - visibleCards;
    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;
    
    // Simpler: Just translate by item width + gap in pixels
    const itemWidth = cards[0].offsetWidth;
    // We need to account for the gap in the track flexbox
    const trackGap = 20; 
    const move = (itemWidth + trackGap) * currentIndex;
    
    track.style.transform = `translateX(-${move}px)`;
    
    // Update buttons
    prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
    prevBtn.style.pointerEvents = currentIndex === 0 ? 'none' : 'auto';
    
    nextBtn.style.opacity = currentIndex >= maxIndex ? '0.5' : '1';
    nextBtn.style.pointerEvents = currentIndex >= maxIndex ? 'none' : 'auto';
  }

  nextBtn.addEventListener('click', () => {
    currentIndex++;
    updateCarousel();
  });

  prevBtn.addEventListener('click', () => {
    currentIndex--;
    updateCarousel();
  });
  
  // Initialize
  // Wait a moment for layout
  setTimeout(updateCarousel, 100);
}

// Testimonial Carousel Logic
function initTestimonialCarousel() {
  const track = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  
  if (!track || !prevBtn || !nextBtn) return;
  
  const slides = track.children;
  let currentIndex = 0;
  
  function updateSlide() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    
    prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
    prevBtn.style.pointerEvents = currentIndex === 0 ? 'none' : 'auto';
    
    nextBtn.style.opacity = currentIndex === slides.length - 1 ? '0.5' : '1';
    nextBtn.style.pointerEvents = currentIndex === slides.length - 1 ? 'none' : 'auto';
  }
  
  nextBtn.addEventListener('click', () => {
    if (currentIndex < slides.length - 1) {
      currentIndex++;
      updateSlide();
    }
  });

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateSlide();
    }
  });
  
  updateSlide();
}

// Contact Form Logic (EmailJS)
function initContactForm() {
  // Initialize EmailJS
  emailjs.init("UAxfcEEWtWpQurl9C"); // Using original Public Key from script.js
  
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  if (!form || !submitBtn) return;

  const btnText = submitBtn.querySelector('.btn-text');
  const btnLoading = submitBtn.querySelector('.btn-loading');
  const formStatus = document.getElementById('form-status');
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Show loading state
    if(btnText) btnText.style.display = 'none';
    if(btnLoading) btnLoading.style.display = 'inline';
    submitBtn.disabled = true;
    if(formStatus) formStatus.innerHTML = '';
    
    // Send email using EmailJS
    emailjs.sendForm(
      'service_8v80k9j',    // Service ID from script.js
      'template_w6e343y',   // Template ID from script.js
      form
    ).then(function(response) {
      // Success
      console.log('SUCCESS!', response.status, response.text);
      if(formStatus) formStatus.innerHTML = '<p style="color: #4CAF50;">✅ Message sent successfully! I\'ll get back to you soon.</p>';
      form.reset();
    }, function(error) {
      // Error
      console.log('FAILED...', error);
      if(formStatus) formStatus.innerHTML = '<p style="color: #f44336;">❌ Failed to send message. Please try again or email me directly.</p>';
    }).finally(function() {
      // Reset button state
      if(btnText) btnText.style.display = 'inline';
      if(btnLoading) btnLoading.style.display = 'none';
      submitBtn.disabled = false;
    });
  });
}
