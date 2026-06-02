// Gallery Filter Functionality
document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");
  const viewButtons = document.querySelectorAll(".view-btn");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const closeLightbox = document.getElementById("closeLightbox");
  const prevImage = document.getElementById("prevImage");
  const nextImage = document.getElementById("nextImage");
  let currentImageIndex = 0;
  let visibleImages = [];
  let visibleItems = [];

  // Initialize all items as visible
  galleryItems.forEach((item) => {
    item.style.display = "block";
    item.classList.add("show");
  });

  // Filter functionality
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      // Add active class to clicked button
      button.classList.add("active");

      const filter = button.getAttribute("data-filter");

      if (filter === "all") {
        // Show all items
        galleryItems.forEach((item) => {
          item.style.display = "block";
          setTimeout(() => {
            item.classList.add("show");
          }, 10);
        });
      } else {
        // Filter items by category
        galleryItems.forEach((item) => {
          const category = item.getAttribute("data-category");
          if (category === filter) {
            item.style.display = "block";
            setTimeout(() => {
              item.classList.add("show");
            }, 10);
          } else {
            item.classList.remove("show");
            setTimeout(() => {
              item.style.display = "none";
            }, 300);
          }
        });
      }
    });
  });

  // Get all images that are currently visible
  function getVisibleImages() {
    visibleItems = Array.from(galleryItems).filter(
      (item) => item.style.display !== "none",
    );
    return visibleItems.map((item) =>
      item.querySelector("img").getAttribute("src"),
    );
  }

  // View button functionality
  viewButtons.forEach((button, index) => {
    button.addEventListener("click", (e) => {
      e.stopPropagation(); // Prevent event bubbling
      visibleImages = getVisibleImages();
      const imgSrc = button.closest(".gallery-item").querySelector("img").src;
      currentImageIndex = visibleImages.indexOf(imgSrc);
      openLightbox(imgSrc);
    });
  });

  // Also allow clicking on the entire gallery item to open lightbox
  galleryItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      // Don't trigger if clicking on the view button
      if (!e.target.closest(".view-btn")) {
        visibleImages = getVisibleImages();
        const imgSrc = item.querySelector("img").src;
        currentImageIndex = visibleImages.indexOf(imgSrc);
        openLightbox(imgSrc);
      }
    });
  });

  // Lightbox functions
  function openLightbox(imgSrc) {
    lightboxImage.src = imgSrc;
    lightboxImage.alt = "Gallery Image";
    lightbox.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  function closeLightboxModal() {
    lightbox.style.display = "none";
    document.body.style.overflow = "auto";
  }

  function showNextImage() {
    if (visibleImages.length > 0) {
      currentImageIndex = (currentImageIndex + 1) % visibleImages.length;
      lightboxImage.src = visibleImages[currentImageIndex];
    }
  }

  function showPrevImage() {
    if (visibleImages.length > 0) {
      currentImageIndex =
        (currentImageIndex - 1 + visibleImages.length) % visibleImages.length;
      lightboxImage.src = visibleImages[currentImageIndex];
    }
  }

  // Event listeners for lightbox
  closeLightbox.addEventListener("click", closeLightboxModal);
  nextImage.addEventListener("click", showNextImage);
  prevImage.addEventListener("click", showPrevImage);

  // Close lightbox when clicking outside the image
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightboxModal();
    }
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (lightbox.style.display === "flex") {
      switch (e.key) {
        case "ArrowLeft":
          showPrevImage();
          break;
        case "ArrowRight":
          showNextImage();
          break;
        case "Escape":
          closeLightboxModal();
          break;
      }
    }
  });

  // Preload images for smoother lightbox transitions
  function preloadImages() {
    const images = document.querySelectorAll(".gallery-image-wrapper img");
    images.forEach((img) => {
      const tempImg = new Image();
      tempImg.src = img.src;
    });
  }

  // Preload images on page load
  window.addEventListener("load", preloadImages);
});
