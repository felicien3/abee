// Language switching functionality
let currentLang = "en";

// Get all elements with language data attributes
const langElements = document.querySelectorAll(
  "[data-en], [data-fr], [data-kr]"
);

// Language button elements
const langButtons = document.querySelectorAll(".lang-btn");

// Initialize language on page load
document.addEventListener("DOMContentLoaded", () => {
  // Set default language
  setLanguage("en");

  // Add click event listeners to language buttons
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      setLanguage(lang);
    });
  });

  // Mobile menu toggle
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    // Close menu when clicking on a link
    document.querySelectorAll(".nav-link, .btn-donate").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Navbar scroll effect
  let lastScroll = 0;
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    lastScroll = currentScroll;
  });

  // Initialize hero slideshow
  initHeroSlideshow();

  // Initialize theme
  const preferredTheme = getPreferredTheme();
  setTheme(preferredTheme);

  // Add event listener for mode toggle
  const modeToggle = document.getElementById("modeToggle");
  if (modeToggle) {
    modeToggle.addEventListener("click", toggleTheme);
  }

  // Listen for system theme changes
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (e) => {
      if (!localStorage.getItem("theme")) {
        setTheme(e.matches ? "dark" : "light");
      }
    });

  // Initialize contact links
  initContactLinks();

  // Add scroll animations
  initScrollAnimations();
});

// Function to set language
function setLanguage(lang) {
  currentLang = lang;

  // Update all elements with language data
  langElements.forEach((element) => {
    const text = element.getAttribute(`data-${lang}`);
    if (text) {
      // Check if element is input/textarea or other
      if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
        element.value = text;
      } else {
        element.textContent = text;
      }
    }
  });

  // Update active language button
  langButtons.forEach((btn) => {
    if (btn.getAttribute("data-lang") === lang) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  // Update HTML lang attribute
  document.documentElement.lang = lang === "kr" ? "rn" : lang;

  // Save language preference to localStorage
  localStorage.setItem("preferredLanguage", lang);
}

// Load saved language preference
window.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("preferredLanguage");
  if (savedLang && ["en", "fr", "kr"].includes(savedLang)) {
    setLanguage(savedLang);
  }
});

// Add fade-in animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe all cards and sections
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(
    ".about-card, .activity-card, .development-card, .feature-item, .contact-item, .value-card, .mission-box, .vision-box, .donate-box, .blog-card"
  );

  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });
});

// Handle donate button click
function handleDonate() {
  // Scroll to contact section for donation information
  const contactSection = document.querySelector("#contact");
  if (contactSection) {
    contactSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  // Show alert with donation information
  const currentLang = localStorage.getItem("preferredLanguage") || "en";
  const messages = {
    en: "Thank you for your interest in supporting ABEE! Please contact us for donation information.",
    fr: "Merci de votre intérêt à soutenir ABEE! Veuillez nous contacter pour les informations de don.",
    kr: "Murakoze kwifuza gufasha ABEE! Nyamuneka tuvugane kugira ubwoba bw'umusanzu.",
  };

  alert(messages[currentLang] || messages.en);
}

// Open blog in new page when clicking "Read More"
function openBlogPage(button) {
  const blogCard = button.closest(".blog-card");
  const blogId = blogCard.getAttribute("data-id");

  // Open the blog detail page with the blog ID
  window.open(`blog-detail.html?id=${blogId}`, "_blank");
}

// Hero Slideshow Functionality
function initHeroSlideshow() {
  const slides = document.querySelectorAll(".hero-slide");
  const indicators = document.querySelectorAll(".indicator");
  let currentSlide = 0;
  const totalSlides = slides.length;

  if (slides.length === 0) return;

  function showSlide(index) {
    // Remove active class from all slides and indicators
    slides.forEach((slide) => slide.classList.remove("active"));
    indicators.forEach((indicator) => indicator.classList.remove("active"));

    // Add active class to current slide and indicator
    slides[index].classList.add("active");
    indicators[index].classList.add("active");
    currentSlide = index;
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
  }

  // Add click events to indicators
  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
      showSlide(index);
    });
  });

  // Auto-rotate slides every 5 seconds
  setInterval(nextSlide, 5000);

  // Show first slide
  showSlide(0);
}

// Dark/Light Mode Functions
function getPreferredTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    return savedTheme;
  }

  // Check for system preference
  if (
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }

  return "light";
}

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);

  // Update icon
  const modeToggle = document.getElementById("modeToggle");
  const modeIcon = modeToggle?.querySelector("i");

  if (modeIcon) {
    modeIcon.textContent = theme === "dark" ? "light_mode" : "dark_mode";
    modeToggle.title =
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  }
}

function toggleTheme() {
  const currentTheme =
    document.documentElement.getAttribute("data-theme") || "light";
  const newTheme = currentTheme === "light" ? "dark" : "light";
  setTheme(newTheme);
}

// Contact Links Functions
function initContactLinks() {
  // Email links - allow default behavior but add animation
  document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      // Add click animation
      link.style.transform = "scale(0.95)";
      setTimeout(() => {
        link.style.transform = "";
      }, 200);
    });
  });

  // Phone links - allow default behavior but add animation
  document.querySelectorAll('a[href^="tel:"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      // Add click animation
      link.style.transform = "scale(0.95)";
      setTimeout(() => {
        link.style.transform = "";
      }, 200);
    });
  });

  // WhatsApp links - add animation
  document
    .querySelectorAll('a[href*="whatsapp.com"], a[href*="wa.me"]')
    .forEach((link) => {
      if (!link.classList.contains("whatsapp-float")) {
        link.addEventListener("click", (e) => {
          // Add click animation
          link.style.transform = "scale(0.95)";
          setTimeout(() => {
            link.style.transform = "";
          }, 200);
        });
      }
    });
}

// Format phone number for WhatsApp
function formatWhatsAppNumber(phoneNumber) {
  // Remove all non-digit characters
  return phoneNumber.replace(/\D/g, "");
}

// Send email with language-specific subject
function sendEmail(email) {
  const currentLang = localStorage.getItem("preferredLanguage") || "en";
  const subjects = {
    en: "Inquiry about ABEE",
    fr: "Demande de renseignements sur ABEE",
    kr: "Kubaza kuri ABEE",
  };
  const subject = encodeURIComponent(subjects[currentLang] || subjects.en);
  const body = encodeURIComponent(
    `Hello ABEE team,\n\nI would like to get more information about your organization.\n\nBest regards,`
  );

  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
}

// Make phone call
function makePhoneCall(phoneNumber) {
  window.location.href = `tel:${phoneNumber}`;
}

// Open WhatsApp with pre-filled message
function openWhatsApp(phoneNumber, message = "") {
  const currentLang = localStorage.getItem("preferredLanguage") || "en";
  const defaultMessages = {
    en: "Hello ABEE team, I would like to get more information about your organization.",
    fr: "Bonjour équipe ABEE, je souhaiterais obtenir plus d'informations sur votre organisation.",
    kr: "Muraho itsinda rya ABEE, ndashaka kumenya byinshi kuri ishyirahamwe ryanyu.",
  };

  const text = message || defaultMessages[currentLang] || defaultMessages.en;
  const formattedNumber = formatWhatsAppNumber(phoneNumber);
  const encodedMessage = encodeURIComponent(text);

  window.open(
    `https://wa.me/${formattedNumber}?text=${encodedMessage}`,
    "_blank"
  );
}

// Scroll Animations
function initScrollAnimations() {
  // Add animation classes to elements
  const sections = document.querySelectorAll(".section");
  sections.forEach((section, index) => {
    if (index % 2 === 0) {
      section.classList.add("animate-slide-left");
    } else {
      section.classList.add("animate-slide-right");
    }
  });

  // Add float animation to value cards on hover
  const valueCards = document.querySelectorAll(".value-card");
  valueCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.classList.add("animate-float");
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("animate-float");
    });
  });

  // Add pulse animation to donate button
  const donateBtn = document.querySelector(".btn-donate-large");
  if (donateBtn) {
    donateBtn.classList.add("animate-pulse");
  }
}

// Parallax effect for hero section
window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero");
  const scrolled = window.pageYOffset;
  const rate = scrolled * -0.5;

  if (hero) {
    hero.style.transform = `translate3d(0, ${rate}px, 0)`;
  }
});
