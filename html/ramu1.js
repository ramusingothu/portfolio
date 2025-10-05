// Mobile Navigation Toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Active Link Highlight on Scroll
const sections = document.querySelectorAll("main section");
const navItems = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 70;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// Skills Progress Animation
const skills = document.querySelectorAll(".progress");
window.addEventListener("scroll", () => {
  skills.forEach(skill => {
    const rect = skill.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const value = skill.getAttribute("data-value");
      skill.querySelector("i").style.width = value + "%";
    }
  });
});

// Footer Year
document.getElementById("year").textContent = new Date().getFullYear();
