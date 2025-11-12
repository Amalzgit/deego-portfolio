/* ============================================
   SOUND ENGINEER PORTFOLIO - JAVASCRIPT
   Features: Scroll animations, Nav interactions,
   Form validation, Smooth scrolling
   ============================================ */

// ============================================
// 1. INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
// ============================================

/**
 * Detects when elements come into view and applies animations
 */
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // Add animation delay based on position in parent
      const parent = entry.target.parentElement;
      const children = Array.from(parent.children).filter(
        (child) =>
          child.classList.contains("fade-in") ||
          child.classList.contains("service-card") ||
          child.classList.contains("project-card") ||
          child.classList.contains("testimonial-card") ||
          child.classList.contains("stat-card")
      );

      const index = children.indexOf(entry.target);
      const delay = index * 100; // Stagger animation by 100ms

      entry.target.style.animationDelay = `${delay}ms`;
      entry.target.classList.add("fade-in");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

/**
 * Initialize observer on all fade-in elements and cards
 */
function initializeAnimations() {
  const elementsToObserve = document.querySelectorAll(
    ".fade-in, .service-card, .project-card, .testimonial-card, .stat-card"
  );

  elementsToObserve.forEach((element) => {
    observer.observe(element);
  });
}

// ============================================
// 2. NAVIGATION BAR INTERACTIONS
// ============================================

/**
 * Setup mobile hamburger menu functionality
 */
function setupMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!hamburger) return;

  // Toggle menu on hamburger click
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  // Close menu when a nav link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });
}

/**
 * Update active nav link based on scroll position
 */
function updateActiveNavLink() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

// Update active link on scroll
window.addEventListener("scroll", updateActiveNavLink, { passive: true });

// ============================================
// 3. SMOOTH SCROLLING FOR NAVIGATION
// ============================================

/**
 * Smooth scroll to sections when nav links are clicked
 */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");

    // Only prevent default for anchor links with section IDs
    if (href !== "#" && document.querySelector(href)) {
      e.preventDefault();

      const target = document.querySelector(href);
      const offsetTop = target.offsetTop - 80; // Account for fixed navbar

      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  });
});

// ============================================
// 4. CONTACT FORM HANDLING
// ============================================

/**
 * Validate email format
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Show form message (success or error)
 */
function showFormMessage(message, isSuccess = true) {
  const formMessage = document.getElementById("formMessage");
  formMessage.textContent = message;
  formMessage.className = `form-message ${isSuccess ? "success" : "error"}`;

  // Auto-hide message after 5 seconds
  setTimeout(() => {
    formMessage.textContent = "";
    formMessage.className = "form-message";
  }, 5000);
}

/**
 * Handle contact form submission
 */
function setupContactForm() {
  const contactForm = document.getElementById("contactForm");

  if (!contactForm) return;

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validation
    if (!name || !email || !subject || !message) {
      showFormMessage("Please fill in all fields.", false);
      return;
    }

    if (!isValidEmail(email)) {
      showFormMessage("Please enter a valid email address.", false);
      return;
    }

    if (message.length < 10) {
      showFormMessage("Message must be at least 10 characters long.", false);
      return;
    }

    // Simulate form submission (in production, send to server)
    // For demo purposes, we'll just show a success message
    showFormMessage(
      "Thank you! Your message has been sent successfully. I'll get back to you soon!",
      true
    );

    // Reset form
    contactForm.reset();

    // Log form data (in production, send to server)
    console.log("Form Data:", { name, email, subject, message });

    // Optional: You can uncomment the code below to send the form via FormSubmit.co (free service)
    /*
        const formData = new FormData(contactForm);
        fetch('https://formsubmit.co/your-email@example.com', {
            method: 'POST',
            body: formData
        })
        .then(response => {
            if (response.ok) {
                showFormMessage('Thank you! Your message has been sent successfully.', true);
                contactForm.reset();
            }
        })
        .catch(error => {
            showFormMessage('An error occurred. Please try again later.', false);
        });
        */
  });
}

// ============================================
// 5. PROJECT AUDIO PLAYER INTERACTIONS
// ============================================

/**
 * Setup play button interactions for projects
 */
function setupProjectPlayButtons() {
  const playButtons = document.querySelectorAll(".play-btn");

  playButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();

      // In a real implementation, this would play audio
      // For demo, we'll just show a message
      const projectTitle = this.closest(".project-card").querySelector(
        ".project-content h3"
      ).textContent;

      console.log(`Playing audio for: ${projectTitle}`);

      // Visual feedback
      this.style.transform = "scale(0.9)";
      setTimeout(() => {
        this.style.transform = "scale(1)";
      }, 100);

      // Optional: Show a notification
      showNotification(`Now playing: ${projectTitle}`);
    });
  });
}

/**
 * Show temporary notification
 */
function showNotification(message) {
  const notification = document.createElement("div");
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    left: 50%;
    transform: translateX(-50%);
    background: linear-gradient(135deg, var(--secondary-blue), var(--accent-purple));
    color: var(--primary-dark);
    padding: 15px 30px;
    border-radius: 50px;
    font-weight: 600;
    z-index: 2000;
    box-shadow: 0 0 20px rgba(214,161,91,0.18);
    animation: slideDown 0.3s ease;
    `;
  notification.textContent = message;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = "slideUp 0.3s ease";
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 2000);
}

// Add CSS animations for notifications
const style = document.createElement("style");
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

// ============================================
// 6. KEYBOARD NAVIGATION SUPPORT
// ============================================

/**
 * Close mobile menu on ESC key
 */
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.querySelector(".nav-menu");

    if (hamburger && navMenu) {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    }
  }
});

// ============================================
// 7. PARALLAX EFFECT ON HERO SECTION
// ============================================

/**
 * Add subtle parallax effect to hero graphic
 */
function setupParallax() {
  const heroGraphic = document.querySelector(".hero-graphic");

  if (!heroGraphic) return;

  window.addEventListener(
    "scroll",
    () => {
      const scrollY = window.scrollY;

      // Only apply parallax in hero section
      if (scrollY < 1000) {
        const offset = scrollY * 0.5;
        heroGraphic.style.transform = `translateY(${offset}px)`;
      }
    },
    { passive: true }
  );
}

// ============================================
// 8. LAZY LOAD IMAGES
// ============================================

/**
 * Lazy load images as they come into view (performance optimization)
 */
function setupLazyLoading() {
  const images = document.querySelectorAll("img");

  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.classList.add("loaded");
          observer.unobserve(img);
        }
      });
    });

    images.forEach((img) => imageObserver.observe(img));
  }
}

// ============================================
// 9. DOCUMENT READY - INITIALIZE ALL FEATURES
// ============================================

/**
 * Initialize all features when DOM is ready
 */
function initializeApp() {
  console.log("🎵 Sound Engineer Portfolio loaded successfully!");

  // Initialize animations
  initializeAnimations();

  // Setup mobile menu
  setupMobileMenu();

  // Setup contact form
  setupContactForm();

  // Setup project play buttons
  setupProjectPlayButtons();

  // Setup parallax effect
  setupParallax();

  // Setup lazy loading
  setupLazyLoading();

  // Update active nav link on initial load
  updateActiveNavLink();
}

// Wait for DOM to be fully loaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp);
} else {
  initializeApp();
}

// ============================================
// 10. UTILITY FUNCTIONS
// ============================================

/**
 * Debounce function for performance optimization
 */
function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

/**
 * Throttle function for scroll events
 */
function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Log analytics or track user interactions
 */
function trackEvent(eventName, eventData = {}) {
  console.log(`📊 Event: ${eventName}`, eventData);
  // In production, send to analytics service (Google Analytics, Mixpanel, etc.)
}

// Track when users click on social media links
document
  .querySelectorAll(".social-icons a, .footer-social a")
  .forEach((link) => {
    link.addEventListener("click", () => {
      const platform = link.querySelector("i").className;
      trackEvent("social_link_click", { platform });
    });
  });

// Track when users click CTA buttons
document.querySelectorAll(".btn").forEach((button) => {
  button.addEventListener("click", () => {
    trackEvent("button_click", { button_text: button.textContent });
  });
});

// ============================================
// 11. ACCESSIBILITY IMPROVEMENTS
// ============================================

/**
 * Add focus management for keyboard navigation
 */
document.querySelectorAll("a, button, input, textarea").forEach((element) => {
  element.addEventListener("focus", function () {
    this.style.outline = "2px solid var(--secondary-blue)";
    this.style.outlineOffset = "2px";
  });

  element.addEventListener("blur", function () {
    this.style.outline = "none";
  });
});

/**
 * Announce section changes to screen readers
 */
const liveRegion = document.createElement("div");
liveRegion.setAttribute("aria-live", "polite");
liveRegion.setAttribute("aria-atomic", "true");
liveRegion.className = "sr-only";
document.body.appendChild(liveRegion);

// ============================================
// 12. PERFORMANCE MONITORING
// ============================================

/**
 * Monitor page performance and log Core Web Vitals
 */
if ("web-vital" in window) {
  window.addEventListener("load", () => {
    console.log("✅ Page fully loaded");

    // Log performance metrics
    if (window.performance && window.performance.timing) {
      const perfData = window.performance.timing;
      const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
      console.log(`⏱️ Page Load Time: ${pageLoadTime}ms`);
    }
  });
}

// ============================================
// END OF SCRIPT
// ============================================
