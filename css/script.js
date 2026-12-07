document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");

      menuButton.setAttribute("aria-expanded", String(isOpen));

      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation",
      );
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  // 2. Scroll Progress Bar
  const progressBar = document.querySelector(".scroll-progress");

  // 3. Back To Top Button
  const topButton = document.querySelector(".back-to-top");

  const updateScrollUI = () => {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }

    if (topButton) {
      topButton.classList.toggle("show", window.scrollY > 350);
    }
  };

  window.addEventListener("scroll", updateScrollUI, {
    passive: true,
  });

  updateScrollUI();

  // 4. Back To Top Action
  if (topButton) {
    topButton.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  // 5. Automatic Copyright Year
  const year = document.getElementById("current-year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // 6. Contact Form Validation
  const form = document.querySelector(".contact-form");

  if (form) {
    form.addEventListener("submit", (event) => {
      const name = form.elements.name.value.trim();

      const email = form.elements.email.value.trim();

      const message = form.elements.message.value.trim();

      if (!name || !email || !message) {
        event.preventDefault();

        alert("Please complete all fields before submitting.");

        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        event.preventDefault();

        alert("Please enter a valid email address.");
      }
    });
  }
});
