document.addEventListener("DOMContentLoaded", () => {
  emailjs.init({
    publicKey: "WWDWm_Ap48YM1AiGY",
  });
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

  // 6. EmailJS Contact Form
  const form = document.querySelector(".contact-form");

  if (form) {
    const submitButton = form.querySelector('button[type="submit"]');
    const formStatus = document.getElementById("form-status");

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const name = form.elements.from_name.value.trim();
      const email = form.elements.from_email.value.trim();
      const message = form.elements.message.value.trim();

      if (!name || !email || !message) {
        alert("Please complete all fields before submitting.");
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }

      if (!window.emailjs) {
        if (formStatus) {
          formStatus.textContent =
            "Email service is unavailable. Please try again later.";
        }
        return;
      }

      const originalButtonText = submitButton ? submitButton.innerHTML : "";

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
      }

      if (formStatus) {
        formStatus.textContent = "";
      }

      try {
        await emailjs.sendForm("service_0r5j05h", "template_2v0gvvk", form);

        if (formStatus) {
          formStatus.textContent = "Message sent successfully!";
          formStatus.style.color = "green";
        }

        form.reset();
      } catch (error) {
        console.error("EmailJS Error:", error);

        if (formStatus) {
          formStatus.textContent =
            "Message could not be sent. Please try again.";
          formStatus.style.color = "red";
        }
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.innerHTML = originalButtonText;
        }
      }
    });
  }
});
