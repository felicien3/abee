// Language switching functionality
let currentLang = "en";

// Get all elements with language data attributes
const langElements = document.querySelectorAll(
  "[data-en], [data-fr], [data-kr]",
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
    ".about-card, .activity-card, .development-card, .feature-item, .contact-item, .value-card, .mission-box, .vision-box, .donate-box, .blog-card",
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
    .querySelectorAll(
      'a[href*="whatsapp.com"], a[href*="wa.me"], .whatsapp-float',
    )
    .forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();

        // Add click animation
        link.style.transform = "scale(0.95)";
        setTimeout(() => {
          link.style.transform = "";
        }, 200);

        showQuickMessage(getWhatsAppMessage());
        window.open(link.href, "_blank");
      });
    });
}

function getWhatsAppMessage() {
  const currentLang = localStorage.getItem("preferredLanguage") || "en";
  const messages = {
    en: "ABEE supports disadvantaged children in Burundi through education and youth-led community action.",
    fr: "ABEE soutient les enfants défavorisés au Burundi grâce à l'éducation et à l'action communautaire menée par des jeunes.",
    kr: "ABEE ifasha abana batishoboye mu Burundi binyuze mu burezi no mu bikorwa by'abato byo gufasha abaturage.",
  };

  return messages[currentLang] || messages.en;
}

function showQuickMessage(message) {
  let toast = document.querySelector(".site-toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.className = "site-toast";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(window.siteToastTimer);
  window.siteToastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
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
    `Hello ABEE team,\n\nI would like to get more information about your organization.\n\nBest regards,`,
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
    en: "Hello ABEE team, I learned that ABEE was founded in 2012 by graduates from SOS High School, Lycée du Saint Esprit, Lycée Vugizo, and the International School of Bujumbura. I would like to know more about your mission to support the education of disadvantaged children in Burundi.",
    fr: "Bonjour équipe ABEE, je souhaiterais obtenir plus d'informations sur votre organisation.",
    kr: "Muraho itsinda rya ABEE, ndashaka kumenya byinshi kuri ishyirahamwe ryanyu.",
  };

  const text = message || defaultMessages[currentLang] || defaultMessages.en;
  const formattedNumber = formatWhatsAppNumber(phoneNumber);
  const encodedMessage = encodeURIComponent(text);

  window.open(
    `https://wa.me/${formattedNumber}?text=${encodedMessage}`,
    "_blank",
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

// Donation Form Submission
document.addEventListener("DOMContentLoaded", function () {
  const donationForm = document.getElementById("donationForm");
  const donationFormStatus = document.getElementById("donationFormStatus");

  if (donationForm) {
    // Set today's date as default
    const today = new Date().toISOString().split("T")[0];
    document.getElementById("transactionDate").value = today;

    donationForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      // Get form data
      const formData = {
        donorName: document.getElementById("donorName").value,
        beneficiaryAccount: document.getElementById("beneficiaryAccount").value,
        senderName: document.getElementById("senderName").value,
        destinationBank: document.getElementById("destinationBank").value,
        amount: document.getElementById("amount").value,
        transactionDate: document.getElementById("transactionDate").value,
        transactionType: document.getElementById("transactionType").value,
        email: document.getElementById("email").value,
        narration: document.getElementById("narration").value,
        timestamp: new Date().toISOString(),
      };

      // Format amount with commas
      const formattedAmount = parseFloat(formData.amount).toLocaleString(
        "en-US",
      );

      // Show loading state
      const submitBtn = donationForm.querySelector(".btn-submit");
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML =
        '<i class="fas fa-spinner fa-spin"></i> Processing...';
      submitBtn.disabled = true;

      try {
        // Send to Node.js backend
        const response = await fetch("/api/donation", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        if (response.ok) {
          // Show success message with details
          showDonationStatus("success", {
            amount: formattedAmount,
            bank: formData.destinationBank,
            email: formData.email,
          });
          donationForm.reset();
          // Reset date to today
          document.getElementById("transactionDate").value = today;
        } else {
          throw new Error("Server error");
        }
      } catch (error) {
        console.error("Error:", error);
        showDonationStatus("error");
      } finally {
        // Reset button state
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }
    });

    // Format amount input on blur
    const amountInput = document.getElementById("amount");
    if (amountInput) {
      amountInput.addEventListener("blur", function () {
        if (this.value) {
          const value = parseFloat(this.value);
          if (!isNaN(value)) {
            this.value = value.toFixed(0); // Remove decimals for BIF
          }
        }
      });
    }
  }

  // Function to show donation form status
  function showDonationStatus(type, details = {}) {
    const successEl = donationFormStatus.querySelector(".status-success");
    const errorEl = donationFormStatus.querySelector(".status-error");

    if (type === "success") {
      successEl.style.display = "flex";
      errorEl.style.display = "none";

      // Update success message with details
      const successMessage = successEl.querySelector(".status-content p");
      if (details.amount) {
        successMessage.innerHTML = `Thank you for your donation of <strong>BIF ${details.amount}</strong> to ABEE. Transaction processed via <strong>${details.bank}</strong>.`;
      }
    } else {
      successEl.style.display = "none";
      errorEl.style.display = "flex";
    }

    donationFormStatus.classList.remove("hidden");

    // Scroll to status
    donationFormStatus.scrollIntoView({ behavior: "smooth", block: "center" });

    // Hide after 15 seconds
    setTimeout(() => {
      donationFormStatus.classList.add("hidden");
    }, 15000);
  }

  // Handle other bank selection
  const destinationBank = document.getElementById("destinationBank");
  if (destinationBank) {
    destinationBank.addEventListener("change", function () {
      if (this.value === "other") {
        // Create input for other bank
        const otherInput = document.createElement("input");
        otherInput.type = "text";
        otherInput.name = "otherBank";
        otherInput.id = "otherBank";
        otherInput.placeholder = "Specify bank name";
        otherInput.className = "form-control";
        otherInput.style.marginTop = "10px";

        // Check if other input already exists
        const existingOtherInput = document.getElementById("otherBank");
        if (!existingOtherInput) {
          this.parentNode.appendChild(otherInput);
        }
      } else {
        // Remove other input if it exists
        const existingOtherInput = document.getElementById("otherBank");
        if (existingOtherInput) {
          existingOtherInput.remove();
        }
      }
    });
  }

  // Handle other transaction type
  const transactionType = document.getElementById("transactionType");
  if (transactionType) {
    transactionType.addEventListener("change", function () {
      if (this.value === "other") {
        // Create input for other transaction type
        const otherInput = document.createElement("input");
        otherInput.type = "text";
        otherInput.name = "otherTransactionType";
        otherInput.id = "otherTransactionType";
        otherInput.placeholder = "Specify transaction type";
        otherInput.className = "form-control";
        otherInput.style.marginTop = "10px";

        // Check if other input already exists
        const existingOtherInput = document.getElementById(
          "otherTransactionType",
        );
        if (!existingOtherInput) {
          this.parentNode.appendChild(otherInput);
        }
      } else {
        // Remove other input if it exists
        const existingOtherInput = document.getElementById(
          "otherTransactionType",
        );
        if (existingOtherInput) {
          existingOtherInput.remove();
        }
      }
    });
  }
});

// Fix for select options in dark mode
document.addEventListener("DOMContentLoaded", function () {
  // Set date picker to today by default
  const today = new Date().toISOString().split("T")[0];
  const dateInput = document.getElementById("transactionDate");
  if (dateInput) {
    dateInput.value = today;
    dateInput.max = today; // Don't allow future dates
  }

  // Handle select dropdown styling
  const selects = document.querySelectorAll("select");
  selects.forEach((select) => {
    // Update background color on change
    select.addEventListener("change", function () {
      this.style.backgroundColor = getComputedStyle(this).backgroundColor;
    });

    // Set initial background
    if (document.body.getAttribute("data-theme") === "dark") {
      select.style.backgroundColor = "rgba(255, 255, 255, 0.05)";
    }
  });

  // Monitor theme changes
  const modeToggle = document.getElementById("modeToggle");
  if (modeToggle) {
    modeToggle.addEventListener("click", function () {
      setTimeout(() => {
        const isDark = document.body.getAttribute("data-theme") === "dark";
        selects.forEach((select) => {
          select.style.backgroundColor = isDark
            ? "rgba(255, 255, 255, 0.05)"
            : "";
        });
      }, 100);
    });
  }
});
