
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// Typing animation
const typingText = document.getElementById("typingText");
const titles = [
  "Aspiring Data Analyst",
  "MCA Student",
  "Data Enthusiast"
];

let titleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {
  const currentTitle = titles[titleIndex];

  if (!deleting) {
    typingText.textContent = currentTitle.substring(0, characterIndex + 1);
    characterIndex++;

    if (characterIndex === currentTitle.length) {
      deleting = true;
      setTimeout(typeEffect, 1300);
      return;
    }
  } else {
    typingText.textContent = currentTitle.substring(0, characterIndex - 1);
    characterIndex--;

    if (characterIndex === 0) {
      deleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
    }
  }

  setTimeout(typeEffect, deleting ? 45 : 85);
}

typeEffect();

// Scroll reveal animation
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach(element => {
  revealObserver.observe(element);
});

// Active navigation link
const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-link");

function updateActiveLink() {
  let currentSection = "home";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;

    if (window.scrollY >= sectionTop) {
      currentSection = section.id;
    }
  });

  navigationLinks.forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${currentSection}`
    );
  });
}

// Back to top button
const backToTop = document.getElementById("backToTop");

function handleScroll() {
  updateActiveLink();
  backToTop.classList.toggle("show", window.scrollY > 400);
}

window.addEventListener("scroll", handleScroll);

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// WhatsApp contact form

const whatsappForm = document.getElementById("whatsappForm");

whatsappForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("visitorName").value.trim();
  const company = document.getElementById("companyName").value.trim();
  const message = document.getElementById("visitorMessage").value.trim();

  if (!name || !company || !message) {
    alert("Please fill in all the fields.");
    return;
  }

  const phoneNumber = "918591105658";

  const whatsappMessage =
    `Hello Priyal,\n\n` +
    `Name: ${name}\n` +
    `Company Name: ${company}\n` +
    `Message: ${message}`;

  const whatsappURL =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});
